import { Container } from './container';

/**
 * A page section headed like one of purr's sidebar panels: a hairline, then mono `[n] label`, then
 * a left-aligned heading and an optional lede. `index` is the panel number.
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
      className={`py-16 sm:py-24 ${className}`}
    >
      <Container>
        <PanelHeader id={id} index={index} label={label} title={title}>
          {lede}
        </PanelHeader>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

/** The `[n] label` hairline header. The heading carries the id `<id>-title` the section labels itself by. */
export function PanelHeader({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: number;
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="border-t border-surface1 pt-3">
      <p className="font-mono text-xs text-green sm:text-sm">
        [{index}] {label}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-4 max-w-3xl text-2xl font-semibold tracking-tight text-balance text-text sm:text-4xl sm:leading-[1.1]"
      >
        {title}
      </h2>
      {children ? (
        <p className="mt-4 max-w-2xl leading-relaxed text-pretty text-subtext0 sm:text-lg">
          {children}
        </p>
      ) : null}
    </header>
  );
}
