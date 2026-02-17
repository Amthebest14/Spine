import React from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { NavLink, useNavigate } from 'react-router-dom';

export function Marketplace() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden font-display text-slate-900 dark:text-slate-100">
      <Sidebar
        className="hidden md:flex"
        chatHistory={[]}
        onNewChat={() => navigate('/dashboard')}
        onLoadChat={() => navigate('/dashboard')}
      />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-2">DAO Marketplace</h1>
                    <p className="text-slate-500">Contribute your data to earn rewards and advance science.</p>
                </div>
                <NavLink to="/dashboard" className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                    Back to Dashboard
                </NavLink>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <DaoCard name="SpineDAO" chain="Solana" icon="medical_services" desc="Decentralized spine research and dataset funding." color="text-teal-500" />
                <DaoCard name="AthenaDAO" chain="Ethereum" icon="female" desc="Funding research in women's health and reproductive longevity." color="text-pink-500" />
                <DaoCard name="VitaDAO" chain="Ethereum" icon="science" desc="Collectively funding longevity research to extend human lifespan." color="text-yellow-500" />
                <DaoCard name="GenomesDAO" chain="Polygon" icon="dna" desc="Secure, private, and auditable genomic data monetization." color="text-blue-500" />
            </div>
        </div>
      </main>
    </div>
  );
}

function DaoCard({ name, chain, icon, desc, color }) {
    return (
        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-slate-50 dark:bg-slate-800 rounded-xl ${color} group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined text-3xl">{icon}</span>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-500 uppercase tracking-wide">{chain}</span>
            </div>
            <div>
                <h3 className="font-bold text-xl mb-2">{name}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-6 leading-relaxed">{desc}</p>
            </div>
            <button className="w-full py-3 bg-primary text-slate-900 font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-sm">
                Join DAO
            </button>
        </div>
    )
}
