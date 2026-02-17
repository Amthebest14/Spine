import React from 'react';
import { cn } from '../../lib/utils';
import { speakExplanation } from '../../lib/speech';

export function MessageBubble({ role = 'ai', content, timestamp }) {
  const isAI = role === 'ai';

  const handlePlayExplanation = () => {
    // Strip HTML tags to get plain text for speech
    const plainText = content.replace(/<[^>]*>?/gm, '');
    speakExplanation(plainText);
  };

  return (
    <div className={cn("flex gap-4 max-w-3xl", !isAI && "ml-auto flex-row-reverse")}>
      {/* Avatar */}
      {isAI ? (
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
          <span className="material-symbols-outlined text-teal-700 dark:text-teal-300">smart_toy</span>
        </div>
      ) : (
        <img
          alt="User Avatar"
          className="w-10 h-10 rounded-full object-cover mt-1 shrink-0"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXYC0qsjpSiI-PyIRJgWN_TU8iAerHnEP5xc7Ll1X07fzygc3MZ8O1MdpLwzuBdOJ-vU9umVXoSU-v4atheJe5AxnSQwwGjfezlT4hla64NH9_MMUKqDn-SRfvV7xYz8K_522UYNOgErW-GCemLKtXByoJre49FVt3aOqXVsL1XYD2dWjEnYdtrWXzD83N2SKg8hFa4UCOOfuGxX04EU3e80ZyFyqJxGAB1q3jekk6RjtWHl8J8e8bKVZXBFC29M72xlGn_9zFR4vu"
        />
      )}

      <div className={cn("flex flex-col gap-2", !isAI && "items-end")}>
        <div className="flex items-center gap-2">
          {isAI ? (
            <>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Spine Sidekick AI</span>
              <span className="text-xs text-slate-400">{timestamp || 'Just now'}</span>
            </>
          ) : (
            <>
              <span className="text-xs text-slate-400">{timestamp || 'Just now'}</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">You</span>
            </>
          )}
        </div>

        <div className={cn(
          "p-5 rounded-2xl leading-relaxed shadow-sm text-slate-800 dark:text-slate-200",
          isAI ? "bg-primary/10 dark:bg-primary/5 message-bubble-tail-left" : "bg-white dark:bg-slate-700 message-bubble-tail-right border border-slate-200 dark:border-slate-600 dark:text-white"
        )}>
          {/* Render content - safely inject HTML if needed or just text */}
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </div>

        {/* Action Buttons for AI */}
        {isAI && (
          <div className="flex gap-2">
            <button
              onClick={handlePlayExplanation}
              className="self-start flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-900 dark:hover:text-teal-200 transition-colors bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-full shadow-sm hover:shadow-md"
            >
              <span className="material-symbols-outlined text-[18px]">play_circle</span>
              Play Explanation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
