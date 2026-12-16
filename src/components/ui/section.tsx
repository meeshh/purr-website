import { Container } from './container';

/**
 * A page section with purr's slanted powerline tab as its label (`1: agent mode`), a heading and a
 * short lede. `index` is the tab number, like purr's tab bar.
 */
export function Section({
  id,
  index,
  label,
  title,
  lede,
  children,
  className = '',
}: {
  id: string;
  index: number;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-20 sm:py-28 ${className}`}
    >
      <Container>
        <TabLabel index={index}>{label}</TabLabel>
        <h2
          id={`${id}-title`}
          className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-text sm:text-5xl sm:leading-[1.05]"
        >
          {title}
        </h2>
        {lede ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-subtext0">
            {lede}
          </p>
        ) : null}
        <div className="mt-14">{children}</div>
      </Container>
    </section>
  );
}

/** The active tab of purr's tab bar: green, slanted on the right. */
export function TabLabel({
  index,
  children,
}: {
  index?: number;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-block bg-green py-0.5 slant pl-2.5 font-mono text-xs font-medium text-crust sm:text-sm">
      {index !== undefined ? `${index}: ` : ''}
      {children}
    </span>
  );
}
