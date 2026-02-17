import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { MessageBubble } from '../components/features/ExplanationCard';
import { UploadSection } from '../components/features/UploadSection';
import { useSidekick } from '../hooks/useSidekick';
import { useWallet } from '@solana/wallet-adapter-react';
import bs58 from 'bs58';
import { useAccount, useSignMessage as useSignMessageWagmi, useConnect } from 'wagmi';
import { injected } from 'wagmi/connectors';

export function Dashboard() {
  const { state } = useLocation();
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const chatContainerRef = useRef(null);

  const { explainMRI } = useSidekick();

  // Solana Hooks
  const { publicKey, signMessage } = useWallet();

  // EVM Hooks
  const { isConnected: isEvmConnected } = useAccount();
  const { signMessage: signMessageEvm } = useSignMessageWagmi();
  const { connect: connectEvm } = useConnect();

  useEffect(() => {
    // Handle file passed from Landing Page
    if (state?.file) {
      handleImageUpload(state.file);
      // Clear state so it doesn't re-run on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }

    // Load history from local storage
    const saved = localStorage.getItem('sidekick_history');
    if (saved) {
      try {
        setChatHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []); // Run once on mount

  const startNewChat = () => {
    setMessages([]);
    setCurrentChatId(null);
    setInput('');
  };

  const loadChat = (chat) => {
    setMessages(chat.messages);
    setCurrentChatId(chat.id);
  };

  const saveToHistory = (chatId, title, currentMessages, imageFile, category, suggestedDao) => {
    const newChat = {
      id: chatId,
      title: title || "New Analysis",
      messages: currentMessages,
      timestamp: new Date().toISOString(),
      imagePreview: imageFile ? URL.createObjectURL(imageFile) : null,
      category: category || "Other",
      suggestedDao: suggestedDao || "ResearchDAO"
    };

    setChatHistory(prev => {
      const updated = [newChat, ...prev];
      localStorage.setItem('sidekick_history', JSON.stringify(updated));
      return updated;
    });
  };

  const handleImageUpload = async (file) => {
    // Start a new chat context if one doesn't exist
    const newChatId = Date.now();
    setCurrentChatId(newChatId);

    // Add User Image Message
    const imageUrl = URL.createObjectURL(file);
    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: `<img src="${imageUrl}" class="rounded-lg max-w-full h-64 object-cover" alt="Uploaded MRI" /><br/>Analyze this scan please.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Optimistically update messages
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);

    setAnalyzing(true);

    try {
      const result = await explainMRI(file);

      const aiMsg = {
          id: Date.now() + 1,
          role: 'ai',
          content: result.explanation || (typeof result === 'string' ? result : JSON.stringify(result)),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          canSign: true,
          suggestedDao: result.suggestedDao,
          category: result.category
      };

      const finalMessages = [...updatedMessages, aiMsg];
      setMessages(finalMessages);

      // Save to History
      saveToHistory(newChatId, result.title, finalMessages, file, result.category, result.suggestedDao);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
          id: Date.now() + 1,
          role: 'ai',
          content: "Sorry, I encountered an error processing your request.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsTyping(true);

    // Mock response for follow-up text
    setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
            id: Date.now() + 1,
            role: 'ai',
            content: "I'm currently optimized for analyzing new images. Please upload another scan if you have more questions!",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
    }, 1000);
  };

  const handleSignToEarn = async (suggestedDao = 'ResearchDAO') => {
      // Logic split based on DAO/Chain
      if (suggestedDao === 'SpineDAO') {
          // Solana Logic
          if (!publicKey) {
              alert('Please connect your Phantom wallet (Solana)!');
              return;
          }
          if (!signMessage) {
              alert('Wallet does not support message signing!');
              return;
          }

          try {
              const message = new TextEncoder().encode(`I consent to share my anonymized spinal data with SpineDAO to help improve clinical research and earn $SPINE rewards.`);
              const signature = await signMessage(message);

              if (bs58.encode(signature)) {
                 alert(`Success! Message signed on Solana. Signature: ${bs58.encode(signature).slice(0, 20)}...`);
              }
          } catch (error) {
              console.error(error);
              alert('Signature failed or rejected: ' + error.message);
          }
      } else {
          // EVM Logic (AthenaDAO, VitaDAO, ResearchDAO, etc)
          if (!isEvmConnected) {
              connectEvm({ connector: injected() });
              return;
          }

          try {
             const message = `I consent to share my anonymized data with ${suggestedDao} for research rewards.`;
             await signMessageEvm({ message });
             alert(`Success! Message signed on EVM Network for ${suggestedDao}.`);
          } catch (error) {
              console.error(error);
              alert('EVM Signature failed: ' + error.message);
          }
      }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping, analyzing]);

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden font-display text-slate-900 dark:text-slate-100">
      {/* Sidebar with Props */}
      <Sidebar
        className="hidden md:flex"
        chatHistory={chatHistory}
        onNewChat={startNewChat}
        onLoadChat={loadChat}
        currentChatId={currentChatId}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 rounded-lg p-1.5 text-primary">
              <span className="material-symbols-outlined text-2xl">vital_signs</span>
            </div>
            <span className="font-bold text-slate-900 dark:text-white">Sidekick Global</span>
          </div>
          <button className="text-slate-500">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </header>

        {/* Top Bar - Dynamic Title */}
        <div className="bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {currentChatId ? (chatHistory.find(c => c.id === currentChatId)?.title || "Analyzing...") : "New Analysis"}
              <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">{new Date().toLocaleDateString()}</span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Dr. Smith • St. Mary's Imaging Center</p>
          </div>
          <div className="flex items-center gap-3">
             {/* Actions... */}
             <div className="flex flex-col items-end mr-2">
              <span className="text-xs font-medium text-primary uppercase tracking-wider">Report Processed</span>
              <div className="w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-primary w-full animate-pulse"></div>
              </div>
            </div>
            {/* ... other buttons ... */}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth" id="chat-container" ref={chatContainerRef}>
          {/* System Status Message */}
          <div className="flex justify-center my-4">
            <div className="bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs py-1.5 px-4 rounded-full border border-slate-200 dark:border-slate-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
              Sidekick Ready.
            </div>
          </div>

          {/* Empty State */}
          {messages.length === 0 && !analyzing && (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 opacity-50">
                  <span className="material-symbols-outlined text-6xl mb-4">image_search</span>
                  <p className="text-lg font-medium">Upload a medical scan to begin analysis.</p>
              </div>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <div key={msg.id} className="flex flex-col gap-2">
                <MessageBubble {...msg} />
                {msg.canSign && (
                    <div className="flex flex-col items-start ml-16 animate-[fadeInUp_0.5s_ease-out]">
                        <button
                            onClick={() => handleSignToEarn(msg.suggestedDao)}
                            className="group flex items-center gap-2 bg-gradient-to-r from-teal-500 to-primary hover:from-teal-400 hover:to-primary-dark text-white font-bold py-2.5 px-5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                        >
                            <span className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">verified_user</span>
                            Sign & Contribute to {msg.suggestedDao || 'DAO'}
                        </button>
                        <p className="text-xs text-slate-400 mt-2 ml-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">token</span>
                            Sign to verify and earn rewards on {msg.suggestedDao === 'SpineDAO' ? 'Solana' : 'Ethereum'}.
                        </p>
                    </div>
                )}
            </div>
          ))}

          {/* Analyzing Indicator */}
          {analyzing && (
            <div className="flex gap-4 max-w-3xl animate-[fadeIn_0.5s_ease-in_forwards]">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                <span className="material-symbols-outlined text-teal-700 dark:text-teal-300 animate-spin">sync</span>
              </div>
              <div className="bg-primary/10 dark:bg-primary/5 px-4 py-3 rounded-2xl message-bubble-tail-left flex items-center gap-3 w-fit">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Sidekick is scanning your data...</span>
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          )}

          {/* Typing Indicator */}
          {isTyping && !analyzing && (
            <div className="flex gap-4 max-w-3xl opacity-0 animate-[fadeIn_0.5s_ease-in_forwards] opacity-100">
               <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                <span className="material-symbols-outlined text-teal-700 dark:text-teal-300">smart_toy</span>
              </div>
              <div className="bg-primary/10 dark:bg-primary/5 px-4 py-3 rounded-2xl message-bubble-tail-left flex items-center gap-1 w-fit">
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}

          <div className="h-24"></div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 bg-surface-light dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800 p-4 sm:px-8 sm:py-6">
          <div className="max-w-4xl mx-auto relative flex items-center gap-3">
             <label className="p-3 text-slate-400 hover:text-primary transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer flex items-center justify-center" title="Upload Image/File">
              <span className="material-symbols-outlined">add_photo_alternate</span>
              <input type="file" className="hidden" accept="image/*" onChange={(e) => e.target.files[0] && handleImageUpload(e.target.files[0])} />
            </label>

            <div className="flex-1 relative">
              <input
                className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl pl-4 pr-12 py-3.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm placeholder:text-slate-400"
                placeholder="Ask a follow-up question..."
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-slate-900 p-2 rounded-lg transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
              </button>
            </div>
            <button className="p-3 text-slate-400 hover:text-primary transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full" title="Voice Input">
              <span className="material-symbols-outlined">mic</span>
            </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-3">
            Sidekick Global can make mistakes. Please consult with your doctor for medical advice.
          </p>
        </div>
      </main>
    </div>
  );
}
