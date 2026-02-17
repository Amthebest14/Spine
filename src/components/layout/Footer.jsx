import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-white/5 bg-background-light dark:bg-background-dark py-12 text-sm text-gray-500">
      <div className="mx-auto max-w-7xl px-6 flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">local_hospital</span>
          <span className="font-semibold text-text-main dark:text-white">Spine Sidekick</span>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a href="https://spinedao.gitbook.io/spinedao" className="transition-colors hover:text-primary">About SpineDAO</a>
          <a href="https://www.spinedao.com/privacy-policy" className="transition-colors hover:text-primary">Privacy Policy</a>
          <a href="#" className="transition-colors hover:text-primary">Terms of Service</a>
        </div>
        <p className="text-xs text-center md:text-right">
          © 2024 Spine Sidekick.<br className="md:hidden" /> Powered by Web3 Technology.
        </p>
      </div>
    </footer>
  );
}
