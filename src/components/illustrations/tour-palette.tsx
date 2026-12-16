import { Pane } from '@/components/ui/pane';
import { Prompt, TXT, TourFrame } from './tour-frame';

function Row({
  name,
  hint,
  hintClass = 'text-overlay1',
  selected = false,
}: {
  name: string;
  hint?: string;
  hintClass?: string;
  selected?: boolean;
}) {
  return (
    <div
      className={`flex justify-between gap-3 px-3 py-px ${selected ? 'bg-surface0 font-semibold text-green' : 'text-text'}`}
    >
      <span className="truncate">{name}</span>
      <span className={`shrink-0 ${hintClass}`}>{hint}</span>
    </div>
  );
}

/** The `cmd+k` palette: sessions (waiting first), then commands with their shortcuts. */
export function TourPalette() {
  return (
    <TourFrame
      label="The command palette open over a pane: the sessions api:1 Claude Code (waiting), api:2 Codex (working) and website:1 Claude Code (done), then the commands New workspace, Next layout (ctrl+shift+l) and Git (cmd+g)."
      tabs={['api', 'website']}
    >
      <div className={`relative h-full ${TXT}`}>
        <Pane className="h-full overflow-hidden opacity-50">
          <div className={`${TXT} text-subtext0`}>
            <Prompt>claude</Prompt>
            <div>Reading src/routes/search.ts</div>
          </div>
        </Pane>
        <div className="absolute inset-x-[5%] top-[7%] overflow-hidden rounded-lg border border-surface1 bg-mantle py-1 shadow-xl shadow-black/60">
          <div className="flex items-center gap-2 border-b border-surface0 px-3 pb-1">
            <span className="text-mauve">❯</span>
            <span className="animate-blink text-green">▮</span>
          </div>
          <div className="pt-1">
            <Row
              selected
              name="api:1 Claude Code"
              hint="waiting"
              hintClass="text-yellow"
            />
            <Row name="api:2 Codex" hint="working" hintClass="text-blue" />
            <Row
              name="website:1 Claude Code"
              hint="done"
              hintClass="text-green"
            />
          </div>
          <div className="mt-1 border-t border-surface0 pt-1">
            <Row name="New workspace" />
            <Row name="Next layout" hint="ctrl+shift+l" />
            <Row name="Git" hint="cmd+g" />
          </div>
          <div className="mt-1 border-t border-surface0 px-3 pt-1 text-overlay1">
            &gt; commands · ? shortcuts
          </div>
        </div>
      </div>
    </TourFrame>
  );
}
