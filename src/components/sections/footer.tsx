import { Container } from '@/components/ui/container';
import { Wordmark } from '@/components/ui/logo';
import {
  AUTHOR,
  AUTHOR_URL,
  CONTRIBUTING_URL,
  ISSUES_URL,
  LICENSE_URL,
  RELEASES_URL,
  REPO_URL,
  USAGE_URL,
} from '@/lib/site';

const LINKS = [
  { href: REPO_URL, label: 'GitHub' },
  { href: RELEASES_URL, label: 'Releases' },
  { href: USAGE_URL, label: 'Docs' },
  { href: ISSUES_URL, label: 'Issues' },
  { href: CONTRIBUTING_URL, label: 'Contributing' },
];

const ext = { target: '_blank', rel: 'noreferrer' } as const;
const link =
  'underline decoration-surface2 underline-offset-4 transition-colors hover:text-text hover:decoration-teal';

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={link} {...ext}>
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-surface0 py-12">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Wordmark />
            <p className="mt-3 text-sm text-subtext0">
              <a href={LICENSE_URL} className={link} {...ext}>
                MIT
              </a>{' '}
              © 2026{' '}
              <a href={AUTHOR_URL} className={link} {...ext}>
                {AUTHOR}
              </a>
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-subtext0">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    {...ext}
                    className="transition-colors hover:text-text"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-overlay1">
          purr stands on{' '}
          <Ext href="https://github.com/alacritty/alacritty">
            alacritty_terminal
          </Ext>{' '}
          for terminal emulation, <Ext href="https://wgpu.rs">wgpu</Ext> and{' '}
          <Ext href="https://github.com/rust-windowing/winit">winit</Ext> for
          drawing and windows, and{' '}
          <Ext href="https://catppuccin.com">Catppuccin</Ext> for its colours.
          Its look and feel owe everything to{' '}
          <Ext href="https://sw.kovidgoyal.net/kitty/">kitty</Ext>,{' '}
          <Ext href="https://github.com/jesseduffield/lazygit">lazygit</Ext> and{' '}
          <Ext href="https://github.com/herdrdev/herdr">herdr</Ext>.
        </p>
        <p className="mt-6 font-mono text-xs text-overlay1">
          Made with 🐾 by {AUTHOR}
        </p>
      </Container>
    </footer>
  );
}
