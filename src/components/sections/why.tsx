import { Kbd } from '@/components/ui/kbd';
import { Section } from '@/components/ui/section';

const PAIRS = [
  {
    problem:
      'Several agents running, and you keep tabbing around to find the one that’s waiting for you.',
    answer: (
      <>
        purr lists every session’s state in a sidebar, rings and shows a banner
        when one needs you, and <Kbd>cmd+k</Kbd> jumps straight to it.
      </>
    ),
  },
  {
    problem:
      'A terminal setup that lives in a config file you copy between machines.',
    answer: (
      <>
        purr works out of the box: layouts, shortcuts, Catppuccin Mocha, a
        translucent blurred window and FiraCode Nerd Font. There is no config
        file.
      </>
    ),
  },
  {
    problem: 'Git in another window, or another app.',
    answer: (
      <>
        <Kbd>cmd+g</Kbd> opens a lazygit-style git view in the same window,
        drawn like the rest of purr. Stage lines, commit and rebase from the
        keyboard.
      </>
    ),
  },
];

export function Why() {
  return (
    <Section
      id="why"
      index={1}
      label="why purr"
      title="One window for the agents, the shell and git."
      lede="purr started as my own terminal setup turned into an app: my kitty config, lazygit, and herdr for keeping coding agents in workspaces. Now they are one native macOS app."
    >
      <ol className="grid divide-y divide-surface0 border-y border-surface0 md:grid-cols-3 md:divide-x md:divide-y-0">
        {PAIRS.map((p, i) => (
          <li key={i} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
            <p className="text-lg leading-snug font-medium text-text">
              {p.problem}
            </p>
            <p className="mt-4 font-mono text-xs text-teal">answer</p>
            <p className="mt-1 leading-relaxed text-subtext0">{p.answer}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
