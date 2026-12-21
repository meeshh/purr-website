import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { InstallCommand } from '@/components/ui/install-command';
import type { Release } from '@/lib/release';
import { REPO_URL, REQUIREMENTS } from '@/lib/site';

const quietLink =
  'py-1.5 text-sm text-subtext1 underline decoration-surface2 underline-offset-4 transition-colors hover:text-text hover:decoration-teal';

export function Hero({ release }: { release: Release }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-16 sm:pt-24"
    >
      <HeroBackdrop />
      <Container className="flex flex-col items-center text-center">
        <a
          href={release.url}
          className="inline-flex items-center gap-2.5 rounded-full border border-surface1 bg-mantle/70 py-1 pr-3.5 pl-1 font-mono text-xs text-subtext0 backdrop-blur transition-colors hover:border-surface2 hover:text-text"
        >
          {release.version ? (
            <span className="rounded-full bg-green/15 px-2 py-0.5 text-green">
              v{release.version}
            </span>
          ) : null}
          <span>{REQUIREMENTS}</span>
        </a>
        <h1
          id="hero-title"
          className="mt-7 max-w-4xl bg-gradient-to-b from-text to-subtext0 bg-clip-text text-5xl font-semibold tracking-tighter text-balance text-transparent sm:text-6xl lg:text-7xl lg:leading-[1.02]"
        >
          The terminal that keeps an eye on your agents.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-subtext0 sm:text-xl">
          A fast, native GPU terminal for macOS and Linux with kitty’s tabs,
          windows and layouts, a lazygit-style git view, and an agent mode for
          Claude Code, Codex and friends. No config file.
        </p>
        <InstallCommand className="mt-10 max-w-xl rounded-lg shadow-2xl shadow-black/40" />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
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

      <Container className="mt-16 sm:mt-24">
        <figure className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 -top-6 bottom-10 -z-10 rounded-[50%] bg-teal/15 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-mantle p-1.5 pt-7 shadow-2xl shadow-black/60 sm:p-2 sm:pt-8">
            <div
              className="absolute top-2.5 left-3.5 flex gap-1.5 sm:top-3"
              aria-hidden="true"
            >
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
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
          <figcaption className="mt-4 text-center font-mono text-xs leading-relaxed text-overlay1">
            Workspaces with their branches, every agent’s state (waiting,
            working, done), Claude Code next to a shell.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

/** A soft teal-to-green glow at the top and a faint dot grid fading out, behind the hero only. */
function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="absolute inset-0 [background-image:radial-gradient(var(--color-surface1)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)] [background-size:24px_24px] opacity-60" />
      <div className="absolute top-[-18rem] left-1/2 h-[36rem] w-[56rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-teal)_22%,transparent),color-mix(in_oklab,var(--color-green)_8%,transparent),transparent)]" />
    </div>
  );
}
