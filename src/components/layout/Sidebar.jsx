import React from 'react';
import { NavLink } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';

export function Sidebar({ className, chatHistory = [], onNewChat, onLoadChat, currentChatId }) {
  const { connected, publicKey } = useWallet();

  const userDisplayName = connected && publicKey
    ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}`
    : 'Guest User';

  // Group history by category
  const groupedHistory = chatHistory.reduce((acc, chat) => {
    const category = chat.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(chat);
    return acc;
  }, {});

  const getCategoryIcon = (category) => {
      switch(category) {
          case 'Spine': return 'medical_services';
          case 'Hormone': return 'female';
          case 'Blood': return 'science';
          case 'Genomic': return 'dna';
          default: return 'description';
      }
  };

  return (
    <aside className={`w-64 bg-surface-light dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 z-20 h-screen ${className}`}>
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary/20 rounded-xl p-2 text-primary">
          <span className="material-symbols-outlined text-3xl">vital_signs</span>
        </div>
        <div>
          <h1 className="text-slate-900 dark:text-white font-bold text-lg leading-tight">Sidekick Global</h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Universal Medical Analysis</p>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="px-4 py-2">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 bg-primary text-slate-900 font-semibold py-3 px-4 rounded-xl hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20"
        >
          <span className="material-symbols-outlined">add_comment</span>
          <span>New Chat</span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-6">

        {/* DAO Marketplace Link */}
        <div className="mb-2">
           <NavLink
            to="/marketplace"
            className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-teal-500/10 to-primary/10 text-primary rounded-xl font-bold border border-primary/20 hover:shadow-md transition-all group"
          >
            <span className="material-symbols-outlined group-hover:scale-110 transition-transform">storefront</span>
            <span>DAO Marketplace</span>
          </NavLink>
        </div>

        {/* Current Chat Section (only if there are messages/active) */}
        <div>
           <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Current Chat</p>
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${currentChatId ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300'}`}>
              <span className="material-symbols-outlined filled">chat_bubble</span>
              <span className="truncate">{currentChatId ? (chatHistory.find(c => c.id === currentChatId)?.title || "Active Analysis") : "Waiting for Upload..."}</span>
            </div>
        </div>

        {/* History Section Grouped */}
        {Object.entries(groupedHistory).length > 0 && (
          <div className="space-y-6">
            {Object.entries(groupedHistory).map(([category, chats]) => (
              <div key={category}>
                <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{category}</p>
                <div className="space-y-1">
                  {chats.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => onLoadChat(chat)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-xl transition-colors font-medium group ${currentChatId === chat.id ? 'bg-slate-100 dark:bg-slate-800 text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    >
                      <span className="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors">
                        {getCategoryIcon(category)}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm">{chat.title}</p>
                        <p className="truncate text-xs text-slate-400">{new Date(chat.timestamp).toLocaleDateString()}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Settings Section */}
        <div>
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Settings</p>
           <NavLink
            to="/wallet"
            className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors font-medium group"
          >
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">account_balance_wallet</span>
            <span>DAO Wallet</span>
          </NavLink>
          <NavLink
            to="/settings"
            className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors font-medium group"
          >
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">settings</span>
            <span>Preferences</span>
          </NavLink>
        </div>

      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 shrink-0">
             <span className="material-symbols-outlined">person</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{userDisplayName}</p>
            <p className="text-xs text-slate-500 truncate">{connected ? 'Wallet Connected' : 'Connect Wallet'}</p>
          </div>
          <span className="material-symbols-outlined text-slate-400">more_vert</span>
        </div>
      </div>
    </aside>
  );
}
