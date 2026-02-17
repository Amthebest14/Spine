import React from 'react';
import { NavLink } from 'react-router-dom';

export function Sidebar({ className }) {
  return (
    <aside className={`w-64 bg-surface-light dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 z-20 h-screen ${className}`}>
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary/20 rounded-xl p-2 text-primary">
          <span className="material-symbols-outlined text-3xl">medical_services</span>
        </div>
        <div>
          <h1 className="text-slate-900 dark:text-white font-bold text-lg leading-tight">Spine Sidekick</h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Patient-First MRI AI</p>
        </div>
      </div>
      <div className="px-4 py-2">
        <button className="w-full flex items-center justify-center gap-2 bg-primary text-slate-900 font-semibold py-3 px-4 rounded-xl hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20">
          <span className="material-symbols-outlined">add</span>
          <span>Upload New MRI</span>
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu</p>
        <NavLink
          to="/dashboard"
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
        >
          <span className="material-symbols-outlined filled">chat_bubble</span>
          <span>Current Chat</span>
        </NavLink>
        <NavLink
          to="/history"
          className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors font-medium group"
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">history</span>
          <span>History</span>
        </NavLink>
        <NavLink
          to="/wallet"
          className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors font-medium group"
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">account_balance_wallet</span>
          <span>DAO Wallet</span>
          <span className="ml-auto bg-primary/20 text-teal-800 dark:text-teal-200 text-[10px] font-bold px-2 py-0.5 rounded-full">120 TOK</span>
        </NavLink>
        <div className="pt-6">
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Settings</p>
          <NavLink
            to="/settings"
            className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors font-medium group"
          >
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">settings</span>
            <span>Preferences</span>
          </NavLink>
        </div>
      </nav>
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
          <img alt="Profile Picture" className="w-10 h-10 rounded-full object-cover bg-slate-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKL2v3dsiweaPXXsoue0DM3n9m5arD3W3UwRskl_mQnU_yCEIUuRNhdn2NB_0BNrPezjMA1ZQjJKpzR9v4eHJww-EbWrDXivsQB6h3kf7Z1nzW7PPKqPvI0gCPvgC6wAF7DbTcEZV8fqUekTQERwUtHrVm-jY_miK2h5MNbG5m4Mn8ky9Nna5eIcL6iqU6KMo56V5NJK3Yy5kr56d4jS3odC3EVhoHow4dAcY78Eb80AUVJMwxMpBCK-aU3B0B3KXxiy_7uGzMJozu" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Michael Chen</p>
            <p className="text-xs text-slate-500 truncate">Patient Plan</p>
          </div>
          <span className="material-symbols-outlined text-slate-400">more_vert</span>
        </div>
      </div>
    </aside>
  );
}
