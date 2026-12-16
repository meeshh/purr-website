/**
 * A pane drawn like purr draws one: rounded frame on Mocha's base, pale green when it has the
 * keyboard, grey otherwise. Used for the code-drawn illustrations; text inside is monospace.
 */
export function Pane({
  title,
  active = false,
  children,
  className = '',
}: {
  title?: string;
  active?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border-2 bg-base font-mono text-[13px] leading-[1.55] text-text ${
        active ? 'border-green' : 'border-surface1'
      } ${className}`}
    >
      {title ? (
        <div
          className={`mx-3 border-b border-surface0 py-1.5 font-semibold ${
            active ? 'text-green' : 'text-subtext0'
          }`}
        >
          {title}
        </div>
      ) : null}
      <div className="p-3">{children}</div>
    </div>
  );
}

/** purr's slanted tab bar along the bottom of a window. `active` is a 0-based index. */
export function TabBar({
  tabs,
  active = 0,
}: {
  tabs: string[];
  active?: number;
}) {
  return (
    <div className="flex font-mono text-[13px]" aria-hidden="true">
      {tabs.map((t, i) => (
        <span
          key={t + i}
          className={`-mr-2 slant-both py-0.5 ${
            i === active ? 'bg-green font-semibold text-crust' : 'text-subtext0'
          }`}
        >
          {i + 1}: {t}
        </span>
      ))}
    </div>
  );
}

/**
 * The outer window: no title bar (purr has none), translucent crust with a hairline, and the
 * three traffic lights macOS still draws.
 */
export function Window({
  children,
  className = '',
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={`relative overflow-hidden rounded-xl border border-white/8 bg-mantle/95 p-2 shadow-2xl shadow-black/60 ${className}`}
    >
      <div className="absolute top-3 left-3 flex gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="pt-5">{children}</div>
    </figure>
  );
}
