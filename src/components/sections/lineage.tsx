import { Section } from '@/components/ui/section';

const PARTS = [
  {
    name: 'kitty',
    href: 'https://sw.kovidgoyal.net/kitty/',
    from: 'From my kitty config',
    items: [
      'Layouts',
      'Shortcuts',
      'The slanted powerline tab bar',
      'The translucent blurred window',
      'Catppuccin Mocha',
    ],
  },
  {
    name: 'lazygit',
    href: 'https://github.com/jesseduffield/lazygit',
    from: 'From lazygit',
    items: [
      'Framed, numbered side panels you drive from the keyboard',
      'The git view',
    ],
  },
  {
    name: 'herdr',
    href: 'https://github.com/herdrdev/herdr',
    from: 'From herdr',
    items: [
      'Workspaces and sessions for coding agents',
      'Seeing which agent is working and which needs you',
      'A nudge when one does',
    ],
  },
] as const;

export function Lineage() {
  return (
    <Section
      id="lineage"
      index={7}
      label="lineage"
      title="Three tools I used every day, in one app."
      lede="purr started as my own setup turned into an app. These are the tools it owes its look and feel to."
    >
      <p
        className="font-mono text-xl tracking-tight text-pretty text-subtext0 sm:text-3xl"
        aria-label="kitty plus lazygit plus herdr gives purr"
      >
        <span aria-hidden="true">
          kitty <span className="text-overlay0">+</span> lazygit{' '}
          <span className="text-overlay0">+</span> herdr{' '}
          <span className="text-overlay0">→</span>{' '}
          <span className="text-teal">purr</span>
        </span>
      </p>

      <div className="mt-10 grid divide-y divide-surface0 border-y border-surface0 md:grid-cols-3 md:divide-x md:divide-y-0">
        {PARTS.map((p) => (
          <div key={p.name} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
            <h3 className="font-mono text-3xl font-semibold tracking-tight">
              <a
                href={p.href}
                className="text-text underline decoration-surface1 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
              >
                {p.name}
              </a>
            </h3>
            <p className="mt-2 font-mono text-xs text-overlay1">{p.from}</p>
            <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-subtext0">
              {p.items.map((i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="font-mono text-teal" aria-hidden="true">
                    ›
                  </span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-2xl text-lg leading-relaxed text-pretty text-subtext1">
        purr puts all of that into one native macOS app that works straight
        away, with no config file to copy around.
      </p>
    </Section>
  );
}
