import React from 'react';
import { Link } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 dark:border-white/5 bg-surface-light/80 dark:bg-surface-dark/80 glass-effect px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-[24px]">local_hospital</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-text-main dark:text-white">Spine Sidekick</h2>
        </Link>
        <div className="flex items-center">
            <WalletMultiButton className="!bg-white !dark:bg-white/5 !text-gray-700 !dark:text-gray-200 !font-medium !rounded-full !px-4 !py-2 !h-auto !text-sm !border !border-gray-200 !dark:border-white/10 hover:!border-primary/50 hover:!bg-gray-50 dark:hover:!bg-white/10 !transition-all" />
        </div>
      </div>
    </header>
  );
}
