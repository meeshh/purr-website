import {
  Code,
  StateWord,
  type AgentState,
} from '@/components/illustrations/agents-state';
import { Pane } from '@/components/ui/pane';
import { Section } from '@/components/ui/section';

const PANES: {
  id: string;
  ws: string;
  tab: string;
  state: AgentState;
  agent: string;
  title: string;
  dir: string;
}[] = [
  {
    id: '3',
    ws: 'api',
    tab: '1',
    state: 'waiting',
    agent: 'claude',
    title: 'Add rate limits',
    dir: '~/code/api',
  },
  {
    id: '4',
    ws: 'api',
    tab: '2',
    state: 'working',
    agent: 'codex',
    title: 'Fix flaky test',
    dir: '~/code/api',
  },
  {
    id: '7',
    ws: 'website',
    tab: '1',
    state: 'shell',
    agent: '-',
    title: 'fish',
    dir: '~/code/website',
  },
];

const COMMANDS = [
  [
    'purr pane list',
    'One line per pane: id, workspace, tab number, state, agent, title and folder.',
  ],
  [
    'purr pane read <id> [lines]',
    'Prints the pane’s screen, or its last lines of scrollback and screen.',
  ],
  [
    'purr pane send <id> [--enter] [--wait] <text>',
    'Types the text into the pane, then Return with --enter. With --wait it prints the state the agent ends in.',
  ],
  [
    'purr pane wait <id>',
    'Waits until the pane’s agent isn’t working, then prints its state. --timeout <seconds> makes it, and send --wait, give up.',
  ],
] as const;

/** Prose with `--flags` kept whole and set in mono, so a line never breaks inside `--wait`. */
function WithFlags({ text }: { text: string }) {
  return text.split(/(--[a-z]+(?: <seconds>)?)/).map((part, i) =>
    i % 2 ? (
      <code
        key={i}
        className="font-mono text-[0.92em] whitespace-nowrap text-subtext1"
      >
        {part}
      </code>
    ) : (
      part
    ),
  );
}

const Prompt = () => <span className="text-teal select-none">❯ </span>;

function Session() {
  return (
    <Pane active>
      <div className="overflow-x-auto whitespace-pre">
        <div>
          <Prompt />
          purr pane list
        </div>
        {PANES.map((p) => (
          <div key={p.id}>
            {p.id.padEnd(4)}
            {p.ws.padEnd(9)}
            {p.tab.padEnd(3)}
            <StateWord state={p.state} />
            {' '.repeat(9 - p.state.length)}
            {p.agent.padEnd(7)}
            {p.title.padEnd(17)}
            <span className="text-overlay1">{p.dir}</span>
          </div>
        ))}
        <div className="mt-2">
          <Prompt />
          purr pane send 4 --enter --wait{' '}
          <span className="text-green">
            &quot;run the tests again and summarise failures&quot;
          </span>
        </div>
        <div className="text-green">done</div>
        <div className="mt-2">
          <Prompt />
          purr pane read 4 20
        </div>
        <div className="text-subtext0">
          {'  '}Run <span className="text-overlay1">cargo test --locked</span>
        </div>
        <div>{'      '}test result: ok. 42 passed; 0 failed</div>
        <div className="mt-1">
          {'  '}The flaky test passes now. It slept for a fixed time, so I
        </div>
        <div>{'  '}made it wait on the channel instead.</div>
        <div className="mt-2">
          <Prompt />
          <span className="animate-blink bg-green text-green">_</span>
        </div>
      </div>
    </Pane>
  );
}

export function Cli() {
  return (
    <Section
      id="cli"
      index={5}
      label="cli"
      title="Let one agent drive the others."
      lede={
        <>
          Every pane gets <Code>PURR_SOCKET</Code> and <Code>PURR_PANE</Code>,
          so the <Code>purr</Code> command works inside purr. A script, or an
          agent in one pane, can list the others, read them and type into them.
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12 [&>*]:min-w-0">
        <Session />
        <div>
          <dl className="divide-y divide-surface0 border-y border-surface0">
            {COMMANDS.map(([cmd, text]) => (
              <div key={cmd} className="py-4">
                <dt className="font-mono text-sm break-words text-teal">
                  {cmd}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-subtext0">
                  <WithFlags text={text} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-overlay1">
            The socket only accepts programs run by your own user.
          </p>
        </div>
      </div>

      <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-12">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-text">
            Snippets
          </h3>
          <p className="mt-3 leading-relaxed text-subtext0">
            Save the commands and prompts you type again and again, then type
            them into the active pane from the palette. A snippet saved with{' '}
            <Code>--run</Code> also presses Return.
          </p>
        </div>
        <pre className="overflow-x-auto rounded-xl border border-surface0 bg-mantle p-4 font-mono text-[13px] leading-7">
          <code className="block whitespace-pre-wrap">
            <span className="text-teal select-none">$ </span>purr snippet add
            test --run cargo test --locked
          </code>
          <code className="block whitespace-pre-wrap">
            <span className="text-teal select-none">$ </span>purr snippet add
            review{' '}
            <span className="text-green">
              &quot;Review the staged diff and list anything risky&quot;
            </span>
          </code>
        </pre>
      </div>
    </Section>
  );
}
