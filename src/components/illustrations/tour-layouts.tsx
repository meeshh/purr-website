import { Pane } from '@/components/ui/pane';
import { Prompt, TXT, TourFrame } from './tour-frame';

const cell = 'rounded-[2px] bg-surface1';
const lead = 'rounded-[2px] bg-green/60';

function Thumb({
  name,
  current = false,
  children,
}: {
  name: string;
  current?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <div
        className={`h-8 rounded-md border p-1 ${current ? 'border-green' : 'border-surface1'}`}
      >
        {children}
      </div>
      <span
        className={`text-center ${current ? 'text-green' : 'text-subtext0'}`}
      >
        {name}
      </span>
    </div>
  );
}

/** Three panes in the `fat` layout, and the four layouts as small labelled diagrams. */
export function TourLayouts() {
  return (
    <TourFrame
      label="A purr window with three panes in the fat layout: one wide pane on top, two side by side below it. Beneath it, small diagrams of the horizontal, fat, grid and stack layouts."
      tabs={['api', 'docs']}
    >
      <div className={`flex h-full flex-col gap-2 ${TXT}`}>
        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[3fr_2fr] gap-1.5">
          <Pane active className="col-span-2 min-h-0 overflow-hidden">
            <div className={TXT}>
              <Prompt>claude</Prompt>
              <div className="text-mauve">
                &gt; Add rate limiting to /v1/search
              </div>
              <div className="mt-1 text-subtext0">
                Edit <span className="text-green">src/limiter.ts +18 -2</span>
              </div>
              <div className="text-subtext0">Run cargo test</div>
            </div>
          </Pane>
          <Pane className="min-h-0 overflow-hidden">
            <div className={`${TXT} text-subtext0`}>
              <Prompt>npm run dev</Prompt>
              <div>listening on :8080</div>
            </div>
          </Pane>
          <Pane className="min-h-0 overflow-hidden">
            <div className={`${TXT} text-subtext0`}>
              <Prompt>git status -s</Prompt>
              <div>M src/limiter.ts</div>
            </div>
          </Pane>
        </div>
        <div className="grid grid-cols-4 gap-2 text-[10px] sm:text-[11px]">
          <Thumb name="horizontal">
            <div className="flex h-full gap-0.5">
              <div className={`${lead} flex-1`} />
              <div className={`${cell} flex-1`} />
              <div className={`${cell} flex-1`} />
            </div>
          </Thumb>
          <Thumb name="fat" current>
            <div className="grid h-full grid-cols-2 grid-rows-[3fr_2fr] gap-0.5">
              <div className={`${lead} col-span-2`} />
              <div className={cell} />
              <div className={cell} />
            </div>
          </Thumb>
          <Thumb name="grid">
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-0.5">
              <div className={lead} />
              <div className={cell} />
              <div className={cell} />
              <div className={cell} />
            </div>
          </Thumb>
          <Thumb name="stack">
            <div className={`${lead} h-full`} />
          </Thumb>
        </div>
      </div>
    </TourFrame>
  );
}
