import { Container } from '@/components/ui/container';
import { InstallCommand } from '@/components/ui/install-command';
import { Kbd } from '@/components/ui/kbd';
import { TabLabel } from '@/components/ui/section';
import type { Release } from '@/lib/release';
import { REQUIREMENTS } from '@/lib/site';

const code = 'font-mono text-[0.9em] text-text';

export function GetStarted({ release }: { release: Release }) {
  const steps = [
    <>
      Press <Kbd>cmd+shift+a</Kbd> to turn on agent mode, or run{' '}
      <code className={code}>purr agent default on</code> to start in it.
    </>,
    <>
      Run <code className={code}>purr hooks install claude</code> (or{' '}
      <code className={code}>codex</code>) for exact states instead of guesses.
    </>,
    <>
      <Kbd>cmd+k</Kbd> opens the palette. Type <Kbd>?</Kbd> in it to list every
      shortcut.
    </>,
  ];

  return (
    <section
      id="get-started"
      aria-labelledby="get-started-title"
      className="py-24 sm:py-32"
    >
      <Container className="flex flex-col items-center text-center">
        <TabLabel>get started</TabLabel>
        <h2
          id="get-started-title"
          className="mt-5 text-3xl font-semibold tracking-tight text-balance text-text sm:text-5xl sm:leading-[1.05]"
        >
          Try it in a minute.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-subtext0">
          One command installs purr.app and the{' '}
          <span className={code}>purr</span> command.
        </p>
        <InstallCommand className="mt-9" />
        <p className="mt-3 font-mono text-xs text-overlay1">
          {release.version ? `v${release.version} · ` : ''}
          {REQUIREMENTS}
        </p>
        <ol className="mt-14 grid w-full max-w-4xl gap-8 text-left sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={i} className="border-t border-surface0 pt-4">
              <span className="font-mono text-sm text-teal">{i + 1}</span>
              <p className="mt-2 leading-relaxed text-subtext0">{step}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
