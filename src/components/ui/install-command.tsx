'use client';

import { useState } from 'react';
import { INSTALL } from '@/lib/site';

/**
 * The install command, front and centre: a tab per method and one button that copies every line,
 * joined with `&&` so it pastes as one command.
 */
export function InstallCommand({ className = '' }: { className?: string }) {
  const [method, setMethod] = useState<(typeof INSTALL)[number]['id']>('brew');
  const [copied, setCopied] = useState(false);
  const current = INSTALL.find((m) => m.id === method) ?? INSTALL[0];

  async function copy() {
    try {
      await navigator.clipboard.writeText(current.lines.join(' && '));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className={`w-full max-w-2xl overflow-hidden rounded-xl border border-surface0 bg-mantle text-left ${className}`}
    >
      <div className="flex items-center justify-between border-b border-surface0 pr-2">
        <div role="tablist" aria-label="Install method" className="flex">
          {INSTALL.map((m) => (
            <button
              key={m.id}
              role="tab"
              type="button"
              aria-selected={m.id === method}
              onClick={() => {
                setMethod(m.id);
                setCopied(false);
              }}
              className={`px-4 py-2.5 font-mono text-xs transition-colors ${
                m.id === method
                  ? 'text-text shadow-[inset_0_-2px_0_var(--color-teal)]'
                  : 'text-overlay1 hover:text-subtext1'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy the ${current.label} install command`}
          className="rounded-md px-2.5 py-1 font-mono text-xs text-subtext0 transition-colors hover:bg-surface0 hover:text-text"
        >
          <span aria-live="polite">{copied ? 'copied ✓' : 'copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-7 sm:text-sm">
        {current.lines.map((line) => (
          <code key={line} className="block whitespace-pre">
            <span className="text-teal select-none">$ </span>
            <span className="text-text">{line}</span>
          </code>
        ))}
      </pre>
      <p className="border-t border-surface0 px-4 py-2.5 text-xs leading-relaxed text-overlay1">
        {current.note}
      </p>
    </div>
  );
}
