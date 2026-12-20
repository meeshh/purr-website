'use client';

import { useRef, useState } from 'react';
import { Kbd } from '@/components/ui/kbd';

export type TourItem = { id: string; label: string } & (
  | {
      title: string;
      body: React.ReactNode;
      keys: { keys: string[]; what: string }[];
      illustration: React.ReactNode;
      panel?: undefined;
    }
  | { panel: React.ReactElement }
);

/**
 * Tabbed feature showcase. The tab list is drawn like purr's powerline tab bar. Every panel is
 * rendered on the server and the inactive ones are `hidden`, so the text stays indexable.
 */
export function TourTabs({ items }: { items: TourItem[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = items.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = moves[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="purr features"
        onKeyDown={onKeyDown}
        className="flex overflow-x-auto border-b border-surface0 pr-2 pb-px font-mono text-xs sm:text-sm"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tour-tab-${item.id}`}
            aria-selected={i === active}
            aria-controls={`tour-panel-${item.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`-mr-2 shrink-0 cursor-pointer slant-both py-1 whitespace-nowrap transition-colors ${
              i === active
                ? 'relative z-10 bg-green font-semibold text-crust'
                : 'text-subtext0 hover:bg-surface0/60 hover:text-text focus-visible:bg-surface0 focus-visible:text-text'
            }`}
          >
            {i + 1}: {item.label}
          </button>
        ))}
      </div>

      {items.map((item, i) =>
        item.panel ? (
          <div
            key={item.id}
            role="tabpanel"
            id={`tour-panel-${item.id}`}
            aria-labelledby={`tour-tab-${item.id}`}
            hidden={i !== active}
            tabIndex={0}
          >
            {item.panel}
          </div>
        ) : (
          <div
            key={item.id}
            role="tabpanel"
            id={`tour-panel-${item.id}`}
            aria-labelledby={`tour-tab-${item.id}`}
            hidden={i !== active}
            tabIndex={0}
            className="grid gap-8 pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-14"
          >
            <div className="min-w-0">{item.illustration}</div>
            <div className="min-w-0">
              <h3 className="text-2xl font-semibold tracking-tight text-balance text-text">
                {item.title}
              </h3>
              <div className="mt-3 leading-relaxed text-pretty text-subtext0">
                {item.body}
              </div>
              {item.keys.length > 0 ? (
                <ul className="mt-6 divide-y divide-surface0 border-y border-surface0">
                  {item.keys.map((row) => (
                    <li
                      key={row.what}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                    >
                      <span className="text-subtext0">{row.what}</span>
                      <span className="flex shrink-0 flex-wrap items-baseline justify-end gap-x-1 gap-y-1">
                        {row.keys.map((k, n) => (
                          <span key={k} className="contents">
                            {n > 0 ? (
                              <span className="text-overlay1">/</span>
                            ) : null}
                            <Kbd>{k}</Kbd>
                          </span>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        ),
      )}
    </div>
  );
}
