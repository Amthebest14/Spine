import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { MessageBubble } from '../components/features/ExplanationCard';
import { Button } from '../components/ui/Button';
import { useSidekick } from '../hooks/useSidekick';

export function Dashboard() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      content: `Hello Michael! I've analyzed your MRI report. It looks like you have some questions about your lumbar spine. Specifically, the report mentions the <span class="border-b border-dashed border-primary cursor-help hover:bg-primary/20 transition-colors relative group">L4-L5 disc<span class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-slate-800 text-white text-xs p-2 rounded hidden group-hover:block z-50 shadow-lg">A specific disc in your lower back located between the 4th and 5th lumbar vertebrae.</span></span>.<br/><br/>Would you like me to explain the findings for this area first, or shall I give you a summary of the whole report?`,
      timestamp: '10:02 AM'
    },
    {
      id: 2,
      role: 'user',
      content: 'Please explain the L4-L5 findings first. What does "mild stenosis" mean?',
      timestamp: '10:04 AM'
    },
    {
      id: 3,
      role: 'ai',
      content: `Sure! The report mentions <strong>"mild stenosis"</strong> at L4-L5.<br/><br/>Think of your spinal canal like a garden hose carrying water (your nerves). "Stenosis" just means the hose is being squeezed a little bit, making the passage narrower. Because it is described as "mild," there is still plenty of room for the nerves, but it's a little tighter than usual.<br/><br/>This is very common and often happens as we age, like grey hair on the inside. It doesn't always cause pain.`,
      timestamp: '10:05 AM'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef(null);

  const { explainMRI } = useSidekick();

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await explainMRI(input);

      setMessages(prev => [...prev, {
          id: prev.length + 1,
          role: 'ai',
          content: response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
          id: prev.length + 1,
          role: 'ai',
          content: "Sorry, I encountered an error processing your request.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden font-display text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <Sidebar className="hidden md:flex" />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 rounded-lg p-1.5 text-primary">
              <span className="material-symbols-outlined text-2xl">medical_services</span>
            </div>
            <span className="font-bold text-slate-900 dark:text-white">Spine Sidekick</span>
          </div>
          <button className="text-slate-500">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </header>

        {/* Top Bar */}
        <div className="bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              Lumbar Spine Analysis
              <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">Sep 24, 2023</span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Dr. Smith • St. Mary's Imaging Center</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs font-medium text-primary uppercase tracking-wider">Report Processed</span>
              <div className="w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-primary w-full animate-pulse"></div>
              </div>
            </div>
            <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors" title="Export PDF">
              <span className="material-symbols-outlined text-[20px]">download</span>
            </button>
            <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors" title="Share Report">
              <span className="material-symbols-outlined text-[20px]">share</span>
            </button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth" id="chat-container" ref={chatContainerRef}>
          {/* System Status Message */}
          <div className="flex justify-center my-4">
            <div className="bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs py-1.5 px-4 rounded-full border border-slate-200 dark:border-slate-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
              Analysis complete. Ready to explain findings.
            </div>
          </div>

          {/* Messages */}
          {messages.map((msg) => (
            <MessageBubble key={msg.id} {...msg} />
          ))}

          {/* Typing Indicator */}
          {isTyping && (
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

          {/* Spacer for bottom input area */}
          <div className="h-24"></div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 bg-surface-light dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800 p-4 sm:px-8 sm:py-6">
          <div className="max-w-4xl mx-auto relative flex items-center gap-3">
            <button className="p-3 text-slate-400 hover:text-primary transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full" title="Upload Image/File">
              <span className="material-symbols-outlined">add_photo_alternate</span>
            </button>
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
            Spine Sidekick can make mistakes. Please consult with your doctor for medical advice.
          </p>
        </div>
      </main>
    </div>
  );
}
