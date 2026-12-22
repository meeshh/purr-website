import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { InstallCommand } from '@/components/ui/install-command';
import type { Release } from '@/lib/release';
import { REPO_URL, REQUIREMENTS } from '@/lib/site';

const quietLink =
  'text-subtext1 underline decoration-surface2 underline-offset-4 transition-colors hover:text-text hover:decoration-teal';

export function Hero({ release }: { release: Release }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-14 sm:pt-20">
      <Container>
        <p className="font-mono text-xs text-overlay1 sm:text-sm">
          {release.version ? (
            <>
              <a href={release.url} className="text-green hover:text-text">
                v{release.version}
              </a>
              <span aria-hidden="true"> · </span>
            </>
          ) : null}
          {REQUIREMENTS}
        </p>
        {/* Solid colour, not a clipped gradient: a clipped background stops at the line box and cut the g. */}
        <h1
          id="hero-title"
          className="mt-6 max-w-4xl text-5xl font-semibold tracking-tighter text-balance text-text sm:text-6xl lg:text-7xl lg:leading-[1.02]"
        >
          The terminal that keeps an eye on your agents.
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-subtext0">
              A native GPU terminal for macOS and Linux with kitty’s tabs,
              windows and layouts, a lazygit-style git view, and an agent mode
              that tells you which of your Claude Code, Codex or Gemini sessions
              is waiting for you. There is no config file.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={release.zipUrl ?? release.url} className={quietLink}>
                Download the .zip
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className={quietLink}
              >
                Source on GitHub
              </a>
              <span className="font-mono text-xs leading-5 text-overlay1">
                MIT licensed
              </span>
            </p>
          </div>
          <InstallCommand className="self-start" />
        </div>
      </Container>

      <Container className="mt-14 sm:mt-20">
        <figure className="border-y border-surface0 py-6 sm:py-8">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-mantle p-1.5 sm:p-2">
            <Image
              src="/screenshots/agent-mode.png"
              width={2000}
              height={1280}
              priority
              sizes="(min-width: 1152px) 1088px, 100vw"
              alt="purr in agent mode: a Workspaces panel listing website, api (feat/rate-limits) and purr (main); a Sessions panel showing Claude Code as done, waiting and working, a shell and Codex done; Claude Code editing files in the focused pane beside a shell running git log."
              className="block h-auto w-full rounded-md"
            />
          </div>
          <figcaption className="mt-4 font-mono text-xs leading-relaxed text-overlay1">
            <span className="text-subtext0">screenshot:</span> workspaces with
            their branches, each session’s state, Claude Code next to a shell.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
