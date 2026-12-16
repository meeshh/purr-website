import { Pane, TabBar, Window } from '@/components/ui/pane';

const TXT = 'font-mono text-[10px] leading-[1.5] sm:text-[11px] lg:text-[13px]';

function L({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`truncate whitespace-pre ${className}`}>{children}</div>
  );
}

type Kind = 'ctx' | 'add' | 'del' | 'hunk';
const KIND: Record<Kind, string> = {
  ctx: 'text-subtext1',
  add: 'bg-green/10 text-green',
  del: 'bg-red/10 text-red',
  hunk: 'text-sky',
};

const DIFF: [Kind, string][] = [
  ['hunk', '@@ -1,12 +1,19 @@ import { redis } from "./redis"'],
  ['ctx', ' import { redis } from "./redis";'],
  ['ctx', ' '],
  ['del', '-export const LIMIT = 100;'],
  ['add', '+export const LIMIT = 60;'],
  ['add', '+export const WINDOW_MS = 60_000;'],
  ['ctx', ' '],
  ['del', '-export async function allow(key: string) {'],
  ['del', '-  const n = await redis.incr(key);'],
  ['del', '-  return n <= LIMIT;'],
  ['add', '+export async function allow(key: string) {'],
  ['add', '+  const k = `rl:${key}`;'],
  ['add', '+  const n = await redis.incr(k);'],
  ['add', '+  if (n === 1) await redis.pexpire(k, WINDOW_MS);'],
  ['add', '+  return n <= LIMIT;'],
  ['ctx', ' }'],
  ['ctx', ' '],
  ['hunk', '@@ -24,6 +31,9 @@ export async function allow'],
  ['ctx', ' export function reset(key: string) {'],
  ['ctx', '   return redis.del(`rl:${key}`);'],
  ['add', '+}'],
  ['add', '+'],
  ['add', '+export function remaining(n: number) {'],
  ['add', '+  return Math.max(0, LIMIT - n);'],
  ['ctx', ' }'],
];

/** purr's git view: lazygit's sections on the left, the selected file's diff in [0]. */
export function GitViewIllustration() {
  return (
    <Window label="purr's git view for the api repository on feat/rate-limits. Down the left: Status, Files as a tree with unstaged files in red and staged in green, local branches, commits and stashes. On the right, the coloured diff of the selected file.">
      <div className="flex flex-col gap-1.5">
        <div
          className={`grid gap-1.5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${TXT}`}
        >
          <div className="flex min-w-0 flex-col gap-1.5">
            <Pane title="[1] Status" className="hidden min-w-0 sm:block">
              <L>
                <span className="text-green">feat/rate-limits</span>{' '}
                <span className="text-subtext0">↑2 ↓0</span>
              </L>
            </Pane>
            <Pane title="[2] Files" active className="min-w-0">
              <L className="text-red">▾ src/</L>
              <L className="text-red">{'  '}▾ routes/</L>
              <L className="text-green">{'      '}search.ts</L>
              <L className="-mx-3 bg-surface1/70 px-3 font-semibold text-red">
                {'      '}limiter.ts
              </L>
              <L className="text-red">{'    '}config.ts</L>
              <L className="text-green">▾ tests/</L>
              <L className="text-green">{'    '}limiter.test.ts</L>
            </Pane>
            <Pane
              title="[3] Local branches - Remotes"
              className="hidden min-w-0 sm:block"
            >
              <L className="text-green">* feat/rate-limits</L>
              <L>{'  '}main</L>
              <L>{'  '}fix/pagination</L>
            </Pane>
            <Pane title="[4] Commits" className="min-w-0">
              <L>
                <span className="text-peach">a3f9c21</span> feat(search): add a
                per-key rate limiter
              </L>
              <L>
                <span className="text-peach">7be04d8</span> refactor: extract
                the redis client
              </L>
              <L>
                <span className="text-peach">c19d5aa</span> fix(api): 404 for
                unknown ids
              </L>
              <L>
                <span className="text-peach">e02b6f7</span> chore: bump
                dependencies
              </L>
            </Pane>
            <Pane title="[5] Stash" className="hidden min-w-0 sm:block">
              <L>stash@{'{0}'}: wip on feat/pagination</L>
            </Pane>
          </div>
          <Pane title="[0] Diff" className="min-w-0 overflow-hidden">
            <L className="mb-1 font-semibold text-text">
              src/routes/limiter.ts
            </L>
            {DIFF.map(([kind, text], i) => (
              <L key={i} className={`-mx-3 px-3 ${KIND[kind]}`}>
                {text}
              </L>
            ))}
          </Pane>
        </div>
        <TabBar tabs={['api', 'git']} active={1} />
      </div>
    </Window>
  );
}
