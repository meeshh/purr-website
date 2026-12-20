import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { InstallCommand } from '@/components/ui/install-command';
import type { Release } from '@/lib/release';
import { REPO_URL, REQUIREMENTS } from '@/lib/site';

const quietLink =
  'py-1.5 text-sm text-subtext1 underline decoration-surface2 underline-offset-4 transition-colors hover:text-text hover:decoration-teal';

export function Hero({ release }: { release: Release }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-14 sm:pt-20">
      <Container>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-overlay1">
          {release.version ? (
            <span className="text-green">v{release.version}</span>
          ) : null}
          <span>{REQUIREMENTS}</span>
        </p>
        <h1
          id="hero-title"
          className="mt-6 max-w-4xl text-5xl font-semibold tracking-tighter text-balance text-text sm:text-6xl lg:text-7xl lg:leading-[1.02]"
        >
          The terminal that keeps an eye on your agents.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-subtext0 sm:text-xl">
          A fast, native GPU terminal for macOS with kitty’s tabs, windows and
          layouts, a lazygit-style git view, and an agent mode for Claude Code,
          Codex and friends. No config file.
        </p>
        <InstallCommand className="mt-9" />
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
          <a href={release.zipUrl ?? release.url} className={quietLink}>
            Download the .zip
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className={quietLink}
          >
            View on GitHub
          </a>
          <span className="font-mono text-xs text-overlay1">
            Free and open source · MIT
          </span>
        </div>
      </Container>

      <figure className="mt-14 sm:mt-20">
        <Image
          src="/screenshots/agent-mode.png"
          width={2000}
          height={1280}
          priority
          sizes="100vw"
          alt="purr in agent mode: a Workspaces panel listing website, api (feat/rate-limits) and purr (main); a Sessions panel showing Claude Code as done, waiting and working, a shell and Codex done; Claude Code editing files in the focused pane beside a shell running git log."
          className="mx-auto block h-auto w-full max-w-[2000px] border-y border-surface1"
        />
        <Container>
          <figcaption className="mt-3 font-mono text-xs leading-relaxed text-overlay1">
            Workspaces with their branches, every agent’s state (waiting,
            working, done), Claude Code next to a shell.
          </figcaption>
        </Container>
      </figure>
    </section>
  );
}
