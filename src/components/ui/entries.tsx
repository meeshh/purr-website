/**
 * A list of named entries laid out like a man page: a mono name over its text, separated by
 * hairlines, in two columns on wide screens. Used instead of a grid of identical cards.
 */
export function Entries({
  items,
  className = '',
}: {
  items: { title: string; body: React.ReactNode }[];
  className?: string;
}) {
  return (
    <dl
      className={`grid gap-x-12 border-b border-surface0 lg:grid-cols-2 ${className}`}
    >
      {items.map((item) => (
        <div
          key={item.title}
          className="grid gap-1 border-t border-surface0 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 lg:grid-cols-1 lg:gap-1.5"
        >
          <dt className="font-mono text-sm text-text">{item.title}</dt>
          <dd className="text-sm leading-relaxed text-pretty text-subtext0">
            {item.body}
          </dd>
        </div>
      ))}
    </dl>
  );
}
