import { GitViewIllustration } from '@/components/illustrations/git-view-illustration';
import { Kbd } from '@/components/ui/kbd';
import { Section } from '@/components/ui/section';

type Row = { keys: string[]; what: React.ReactNode };
type Group = { title: string; rows: Row[]; note?: React.ReactNode };

const GROUPS: Group[] = [
  {
    title: 'Stage and commit',
    rows: [
      { keys: ['space', 'a'], what: 'Stage or unstage a file / everything' },
      {
        keys: ['enter'],
        what: (
          <>
            Stage single lines: <Kbd>space</Kbd> a line, <Kbd>a</Kbd> a hunk
          </>
        ),
      },
      { keys: ['c', 'C'], what: 'Commit in a dialog / in your $EDITOR' },
      { keys: ['A'], what: 'Add what’s staged to the last commit' },
    ],
  },
  {
    title: 'Fetch, pull, push',
    rows: [{ keys: ['f', 'p', 'P'], what: 'Fetch / pull / push' }],
    note: 'A rejected push offers force with lease. In the commits list, f is fix up instead.',
  },
  {
    title: 'Rewrite history',
    rows: [
      { keys: ['r'], what: 'Reword a commit' },
      { keys: ['s', 'f', 'd'], what: 'Squash / fix up / drop' },
      { keys: ['ctrl+j', 'ctrl+k'], what: 'Move a commit down / up' },
    ],
    note: 'Squash, fix up and drop ask first. No editor opens: purr is the rebase’s sequence editor.',
  },
  {
    title: 'Resolve conflicts',
    rows: [
      {
        keys: ['enter'],
        what: 'Open a conflicted file, one conflict at a time',
      },
      { keys: ['o', 't', 'b'], what: 'Keep ours / theirs / both' },
    ],
    note: (
      <>
        When none are left the file is staged, and <Kbd>m</Kbd> continues the
        merge or rebase.
      </>
    ),
  },
  {
    title: 'Branches',
    rows: [
      { keys: ['space'], what: 'Check out' },
      { keys: ['n'], what: 'New branch from here' },
      { keys: ['M', 'r'], what: 'Merge into / rebase onto the current one' },
    ],
  },
  {
    title: 'Everything else',
    rows: [
      { keys: ['?'], what: 'Every key' },
      { keys: ['ctrl+r'], what: 'Refresh now' },
      { keys: ['F'], what: 'Show everything, while reviewing a session' },
      { keys: ['L'], what: 'Open lazygit' },
    ],
    note: 'Lazygit opens in a tab of its own, in purr’s colours. purr never touches your lazygit config.',
  },
];

function KeyGroup({ group }: { group: Group }) {
  return (
    <div>
      <h3 className="font-mono text-sm font-semibold text-text">
        {group.title}
      </h3>
      <ul className="mt-3 divide-y divide-surface0 border-y border-surface0">
        {group.rows.map((row) => (
          <li
            key={row.keys.join()}
            className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
          >
            <span className="text-subtext0">{row.what}</span>
            <span className="flex shrink-0 flex-wrap items-baseline justify-end gap-x-1 gap-y-1">
              {row.keys.map((k, n) => (
                <span key={k} className="contents">
                  {n > 0 ? <span className="text-overlay1">/</span> : null}
                  <Kbd>{k}</Kbd>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
      {group.note ? (
        <p className="mt-3 text-sm leading-relaxed text-pretty text-subtext0">
          {group.note}
        </p>
      ) : null}
    </div>
  );
}

export function GitView() {
  return (
    <Section
      id="git"
      index={3}
      label="git"
      title="Git without leaving the terminal."
      lede={
        <>
          <Kbd>cmd+g</Kbd> opens purr’s own git view in a tab of its own, for
          the repository you’re in. It has lazygit’s sections, drawn like purr’s
          panels, and it refreshes itself every two seconds, so changes from an
          editor or another pane show up on their own.
        </>
      }
    >
      <GitViewIllustration />
      <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((g) => (
          <KeyGroup key={g.title} group={g} />
        ))}
      </div>
      <p className="mt-12 max-w-2xl text-sm leading-relaxed text-pretty text-subtext0">
        Press <Kbd>cmd+g</Kbd> again, or <Kbd>q</Kbd>, to go back to the pane
        you came from. Opened from an agent session&rsquo;s &ldquo;Review
        changes&rdquo;, the view shows only what changed since the agent
        started: the commits after that one, and one diff of everything since.
      </p>
    </Section>
  );
}
