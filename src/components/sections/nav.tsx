import { Wordmark } from '@/components/ui/logo';
import { Container } from '@/components/ui/container';
import { REPO_URL, USAGE_URL } from '@/lib/site';

const LINKS = [
  { href: '#agents', label: 'Agent mode' },
  { href: '#tour', label: 'Tour' },
  { href: '#git', label: 'Git' },
  { href: '#cli', label: 'CLI' },
  { href: '#shortcuts', label: 'Shortcuts' },
  { href: '#faq', label: 'FAQ' },
] as const;

const linkClass =
  'rounded-md px-2.5 py-1.5 text-sm text-subtext0 transition-colors hover:text-text';

export function Nav({ version }: { version: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-surface0 bg-crust/80 backdrop-blur-md">
      <Container className="flex h-14 items-center justify-between gap-4">
        <a href="#top" aria-label="purr, back to the top" className="shrink-0">
          <Wordmark />
        </a>
        <nav aria-label="Main" className="flex items-center gap-0.5">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`hidden md:block ${linkClass}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={USAGE_URL}
            target="_blank"
            rel="noreferrer"
            className={`hidden sm:block ${linkClass}`}
          >
            Docs
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-2 ${linkClass}`}
          >
            GitHub
            {version ? (
              <span className="font-mono text-xs text-overlay1">
                v{version}
              </span>
            ) : null}
          </a>
        </nav>
      </Container>
    </header>
  );
}
