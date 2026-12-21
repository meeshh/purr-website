import { InstallCommand } from '@/components/ui/install-command';
import { Kbd } from '@/components/ui/kbd';
import { Section } from '@/components/ui/section';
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
      <code className={code}>codex</code>, <code className={code}>gemini</code>)
      for exact states instead of guesses.
    </>,
    <>
      <Kbd>cmd+k</Kbd> opens the palette. Type <Kbd>?</Kbd> in it to list every
      shortcut.
    </>,
  ];

  return (
    <Section
      id="get-started"
      index={6}
      label="get started"
      title="Try it in a minute."
      lede={
        <>
          One command installs purr.app and the{' '}
          <span className={code}>purr</span> command.
        </>
      }
    >
      <InstallCommand className="max-w-2xl" />
      <p className="mt-3 font-mono text-xs text-overlay1">
        {release.version ? `v${release.version} · ` : ''}
        {REQUIREMENTS}
      </p>
      <ol className="mt-12 grid gap-8 sm:grid-cols-3">
        {steps.map((step, i) => (
          <li key={i} className="border-t border-surface0 pt-4">
            <span className="font-mono text-sm text-teal">{i + 1}</span>
            <p className="mt-2 leading-relaxed text-subtext0">{step}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
