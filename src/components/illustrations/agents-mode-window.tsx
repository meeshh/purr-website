import { Pane, TabBar, Window } from '@/components/ui/pane';
import { StateWord, type AgentState } from './agents-state';

const WORKSPACES = [
  {
    n: 1,
    name: 'api',
    branch: 'feat/billing',
    dot: 'text-yellow',
    active: true,
  },
  { n: 2, name: 'website', branch: 'main', dot: '', active: false },
  { n: 3, name: 'docs', branch: 'fix/typos', dot: 'text-green', active: false },
];

const SESSIONS: {
  name: string;
  state: AgentState;
  age?: string;
  unseen?: boolean;
  active?: boolean;
}[] = [
  { name: 'api:1 Claude Code', state: 'waiting', age: '2m', active: true },
  { name: 'api:2 Codex', state: 'working', age: '6m' },
  { name: 'website:1 fish', state: 'shell' },
  { name: 'docs:1 Claude Code', state: 'done', age: '14m', unseen: true },
];

/** Agent mode drawn in code, with demo data that isn't the real screenshot's. */
export function AgentModeWindow() {
  return (
    <Window label="purr in agent mode: three workspaces, four sessions and a hidden shell, and Claude Code asking to run cargo test">
      <div className="grid gap-2 md:grid-cols-[17.5rem_1fr]" aria-hidden="true">
        <div className="grid gap-2">
          <Pane title="[1] Workspaces" className="min-h-40">
            {WORKSPACES.map((w) => (
              <div
                key={w.n}
                className={`flex justify-between ${w.active ? 'font-semibold text-green' : ''}`}
              >
                <span>
                  {w.n} {w.name} ({w.branch})
                </span>
                {w.dot ? <span className={w.dot}>●</span> : null}
              </div>
            ))}
            <div className="text-green">
              <span className="text-overlay0">├ </span>1: api
            </div>
            <div className="text-subtext0">
              <span className="text-overlay0">└ </span>2: api
            </div>
          </Pane>
          <Pane title="[2] Sessions" className="min-h-36">
            {SESSIONS.map((s) => (
              <div
                key={s.name}
                className={`flex justify-between gap-2 ${s.active ? 'font-semibold text-green' : ''}`}
              >
                <span>{s.name}</span>
                <StateWord state={s.state} age={s.age} unseen={s.unseen} />
              </div>
            ))}
            <div className="flex justify-between gap-2 text-overlay0">
              <span>api:3 fish</span>
              <span>hidden</span>
            </div>
          </Pane>
        </div>
        <Pane active className="hidden min-h-80 md:block">
          <div>
            <span className="text-teal">api</span>{' '}
            <span className="text-green">❯</span> claude
          </div>
          <div className="mt-1 text-text">
            &gt; Add rate limits to the billing endpoints
          </div>
          <div className="mt-3 text-subtext0">
            Read <span className="text-overlay1">src/billing/routes.rs</span>
          </div>
          <div className="text-green">
            Edit <span>src/billing/limits.rs</span>
            <span className="text-overlay1"> +64 -0</span>
          </div>
          <div className="text-green">
            Edit <span>src/billing/routes.rs</span>
            <span className="text-overlay1"> +9 -2</span>
          </div>
          <div className="mt-4 max-w-md rounded-md border border-surface2 px-3 py-2">
            <div className="text-peach">Bash command</div>
            <div className="mt-1 pl-2">cargo test --locked</div>
            <div className="pl-2 text-overlay1">
              Run the tests for the new limiter
            </div>
            <div className="mt-2">Do you want to proceed?</div>
            <div className="text-teal">❯ 1. Yes</div>
            <div className="pl-2 text-subtext0">
              2. Yes, and don’t ask again for cargo test
            </div>
            <div className="pl-2 text-subtext0">
              3. No, and tell Claude what to do differently
            </div>
          </div>
        </Pane>
      </div>
      <div className="mt-1.5 md:pl-[18rem]">
        <TabBar tabs={['api', 'api']} active={0} />
      </div>
    </Window>
  );
}
