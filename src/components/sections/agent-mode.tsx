import { AgentModeWindow } from '@/components/illustrations/agents-mode-window';
import {
  Code,
  StateWord,
  type AgentState,
} from '@/components/illustrations/agents-state';
import { Kbd } from '@/components/ui/kbd';
import { Section } from '@/components/ui/section';
import { AGENTS, HOOKED_AGENTS } from '@/lib/site';

const STATES: { state: AgentState; unseen?: boolean; text: string }[] = [
  { state: 'shell', text: 'A plain shell, no agent running.' },
  { state: 'working', text: 'An agent is busy on something.' },
  {
    state: 'waiting',
    text: 'The agent wants input. A bell or an OSC 9/777 notification means this too.',
  },
  {
    state: 'done',
    unseen: true,
    text: 'Finished, and you haven’t looked at the pane yet.',
  },
];

const BLURBS: { title: string; body: React.ReactNode }[] = [
  {
    title: 'Alerts',
    body: (
      <>
        When a pane starts waiting or finishes out of sight, purr plays a sound
        (Glass or Pop) and shows a banner titled with the agent and workspace.
        Click it to jump to the pane. <Code>purr sound off</Code> and{' '}
        <Code>purr banner off</Code> mute them.
      </>
    ),
  },
  {
    title: 'Long commands too',
    body: (
      <>
        With shell integration, any command that runs 10 s or more and ends in a
        pane you aren’t looking at plays Pop, or Basso if it failed. It works
        without agent mode.
      </>
    ),
  },
  {
    title: 'Exact states with hooks',
    body: (
      <>
        <Code>purr hooks install claude</Code> or <Code>codex</Code> gives exact
        states and session ids for {HOOKED_AGENTS.join(' and ')}. Without hooks,
        working turns into done after 3 s of quiet output.
      </>
    ),
  },
  {
    title: 'Sessions come back',
    body: (
      <>
        On quit, purr saves your workspaces. On the next launch it reopens the
        windows in the saved folders and types{' '}
        <Code>claude --resume &lt;id&gt;</Code> (or the Codex or Gemini
        equivalent) without running it.
      </>
    ),
  },
  {
    title: 'One palette for every pane',
    body: (
      <>
        <Kbd>cmd+k</Kbd> searches every pane across windows, waiting ones first,
        fuzzy on workspace, branch, agent, title and folder. Start with{' '}
        <Code>&gt;</Code> for commands only, or <Code>?</Code> for every
        shortcut.
      </>
    ),
  },
  {
    title: 'Workspaces',
    body: (
      <>
        Each window holds named workspaces with their own tabs and windows. The
        sidebar shows the git branch of each, and a yellow ● when a pane is
        waiting. Each workspace has a colour, carried by its sidebar rows, the
        active tab and the frame of the pane you type into.
      </>
    ),
  },
];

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

export function AgentMode() {
  return (
    <Section
      id="agents"
      index={1}
      label="agent mode"
      title="Know which agent needs you."
      lede={
        <>
          One window for the agents, the shell and git. Agent mode adds a
          sidebar of workspaces and sessions, tracks whether each agent is
          working, waiting or done, and alerts you when one needs you.{' '}
          <Kbd>cmd+shift+a</Kbd> toggles it.
        </>
      }
    >
      <AgentModeWindow />

      <ol className="mt-12 grid divide-y divide-surface0 border-y border-surface0 md:grid-cols-3 md:divide-x md:divide-y-0">
        {PAIRS.map((p, i) => (
          <li key={i} className="py-6 md:px-6 md:first:pl-0 md:last:pr-0">
            <p className="font-medium text-text">{p.problem}</p>
            <p className="mt-3 text-sm leading-relaxed text-subtext0">
              <span className="font-mono text-teal">❯ </span>
              {p.answer}
            </p>
          </li>
        ))}
      </ol>

      <h3 className="mt-12 font-mono text-sm text-subtext0">States</h3>
      <dl className="mt-4 grid divide-y divide-surface0 border-y border-surface0 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {STATES.map((s) => (
          <div key={s.state} className="py-5 sm:px-5 lg:first:pl-0">
            <dt className="font-mono text-sm font-semibold">
              <StateWord state={s.state} unseen={s.unseen} />
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-subtext0">
              {s.text}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-px bg-surface0 md:grid-cols-2 lg:grid-cols-3">
        {BLURBS.map((b) => (
          <div key={b.title} className="bg-crust p-6">
            <h3 className="font-semibold tracking-tight text-text">
              {b.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-subtext0">
              {b.body}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-3xl font-mono text-sm leading-relaxed text-subtext0">
        <span className="text-overlay1">recognised by process: </span>
        {AGENTS.join(' · ')}
      </p>
    </Section>
  );
}
