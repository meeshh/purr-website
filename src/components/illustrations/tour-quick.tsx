import { Pane } from '@/components/ui/pane';
import { Prompt, TXT } from './tour-frame';

/** Faint lines standing in for whatever app is open under the Quick Terminal. */
const BEHIND = [
  'w-2/5',
  'w-3/5',
  'w-1/2',
  'w-4/5',
  'w-1/3',
  'w-3/5',
  'w-2/3',
  'w-1/4',
];

/**
 * A screen with another app open and the Quick Terminal dropped down from under the menu bar:
 * full width, 40% of the height. Same size as the other tour illustrations.
 */
export function TourQuick() {
  return (
    <figure
      role="img"
      aria-label="A Mac screen with a code editor open. Under the menu bar, a purr window has slid down over the top 40% of the screen, full width, with a shell prompt in it."
      className="relative overflow-hidden rounded-lg border border-white/10 bg-mantle/95"
    >
      <div
        className="flex h-[19rem] flex-col sm:aspect-[16/10] sm:h-auto"
        aria-hidden="true"
      >
        <div
          className={`${TXT} flex gap-4 border-b border-surface0 bg-base px-3 py-1 text-subtext0`}
        >
          <span className="font-semibold text-text">Editor</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span className="ml-auto">
            ctrl+<span className="text-text">`</span>
          </span>
        </div>
        <div className="relative min-h-0 flex-1">
          <div className="absolute inset-x-[8%] top-[18%] bottom-[8%] rounded-md border border-surface0 bg-base/60 p-4 opacity-50">
            {BEHIND.map((w, i) => (
              <div
                key={i}
                className={`mb-2.5 h-1.5 rounded-sm bg-surface1 ${w}`}
              />
            ))}
          </div>
          <div className="absolute inset-x-0 top-0 flex h-[40%] min-h-32 flex-col border-b border-surface1 bg-mantle p-1.5 shadow-lg shadow-black/40">
            <Pane active className="min-h-0 flex-1 overflow-hidden">
              <div className={TXT}>
                <Prompt dir="~">git status --short</Prompt>
                <div className="text-yellow">
                  {' '}
                  M <span className="text-text">notes.md</span>
                </div>
                <Prompt dir="~">
                  <span className="animate-blink text-green">▮</span>
                </Prompt>
              </div>
            </Pane>
          </div>
        </div>
      </div>
    </figure>
  );
}
