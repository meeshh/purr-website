import { Pane } from '@/components/ui/pane';
import { TXT, TourFrame } from './tour-frame';

const hit = 'bg-peach/25 text-peach';
const current = 'bg-peach font-semibold text-crust';

function Line({
  time,
  level,
  children,
}: {
  time: string;
  level: 'info' | 'warn' | 'error';
  children: React.ReactNode;
}) {
  const colour = {
    info: 'text-overlay1',
    warn: 'text-peach',
    error: 'text-red',
  };
  return (
    <div className="truncate whitespace-pre text-subtext1">
      <span className="text-overlay1">{time}</span>{' '}
      <span className={colour[level]}>{level.padEnd(5)}</span> {children}
    </div>
  );
}

/** Scrollback search: matches highlighted, one current, and the bar with its flags and 3/17. */
export function TourSearch() {
  return (
    <TourFrame label="A pane of server log output with the matches for the regular expression timeout|timed out highlighted, the current one stronger, and the search bar showing the query, the regex flag and 3/17.">
      <Pane active className="relative h-full overflow-hidden">
        <div className={TXT}>
          <Line time="09:14:02" level="info">
            listening on :8080
          </Line>
          <Line time="09:14:07" level="warn">
            upstream <span className={hit}>timeout</span>, retry 1
          </Line>
          <Line time="09:14:09" level="info">
            GET /v1/search 200 41ms
          </Line>
          <Line time="09:14:15" level="warn">
            upstream <span className={hit}>timeout</span>, retry 2
          </Line>
          <Line time="09:14:21" level="error">
            request <span className={current}>timed out</span> after 30s
          </Line>
          <Line time="09:14:21" level="info">
            GET /v1/items 504 30012ms
          </Line>
          <Line time="09:14:30" level="info">
            GET /v1/search 200 38ms
          </Line>
          <Line time="09:14:44" level="warn">
            db <span className={hit}>timeout</span>, using replica
          </Line>
        </div>
        <div
          className={`absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-md border border-surface1 bg-mantle px-2 py-1 ${TXT}`}
        >
          <span className="text-overlay1">/</span>
          <span className="min-w-0 flex-1 truncate text-text">
            timeout|timed out
            <span className="animate-blink text-green">▮</span>
          </span>
          <span className="rounded-sm bg-surface0 px-1 text-teal">regex</span>
          <span className="text-subtext0">3/17</span>
        </div>
      </Pane>
    </TourFrame>
  );
}
