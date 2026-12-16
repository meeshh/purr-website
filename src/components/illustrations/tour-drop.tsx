import { Pane } from '@/components/ui/pane';
import { Prompt, TXT, TourFrame } from './tour-frame';

/** A Claude Code-style prompt with an escaped path pasted in, and a file being dropped on it. */
export function TourDrop() {
  return (
    <TourFrame label="A Claude Code prompt that now contains the escaped path ~/Desktop/Screenshot\ 2026-12-16\ at\ 09.41.png, and a screenshot file being dropped onto the window.">
      <Pane active className="relative h-full overflow-hidden">
        <div className={TXT}>
          <Prompt>claude</Prompt>
          <div className="mt-2 rounded-md border border-surface1 px-2 py-1 break-all whitespace-normal">
            <span className="text-mauve">&gt;</span> What is wrong with this
            layout?{' '}
            <span className="text-text">
              ~/Desktop/Screenshot\ 2026-12-16\ at\ 09.41.png
            </span>
            <span className="animate-blink text-green">▮</span>
          </div>
          <div className="mt-1 px-2 text-overlay1">? for shortcuts</div>
        </div>
        <div className="absolute right-[8%] bottom-[10%] flex rotate-2 flex-col items-center gap-1">
          <span className="text-green" aria-hidden="true">
            ↑
          </span>
          <div className="flex items-center gap-2 rounded-md border border-surface2 bg-surface0 px-2 py-1.5 shadow-lg shadow-black/50">
            <svg
              viewBox="0 0 12 14"
              className="h-3.5 w-3 shrink-0 text-subtext0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <path d="M1 1h6l4 4v8H1z M7 1v4h4" />
            </svg>
            <span className="text-text">
              Screenshot 2026-12-16 at 09.41.png
            </span>
          </div>
        </div>
      </Pane>
    </TourFrame>
  );
}
