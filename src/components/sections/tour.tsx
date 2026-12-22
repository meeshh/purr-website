import { TourDrop } from '@/components/illustrations/tour-drop';
import { TourLayouts } from '@/components/illustrations/tour-layouts';
import { TourMarks } from '@/components/illustrations/tour-marks';
import { TourPalette } from '@/components/illustrations/tour-palette';
import { TourQuick } from '@/components/illustrations/tour-quick';
import { TourSearch } from '@/components/illustrations/tour-search';
import { Section } from '@/components/ui/section';
import { TourDetails } from './tour-details';
import { TourTabs, type TourItem } from './tour-tabs';

const ITEMS: TourItem[] = [
  {
    id: 'layouts',
    label: 'Layouts',
    title: 'Splits that arrange themselves.',
    body: (
      <p>
        kitty’s layouts: <code className="font-mono text-text">horizontal</code>
        , <code className="font-mono text-text">fat</code> and{' '}
        <code className="font-mono text-text">grid</code> are what the cycle key
        steps through, and <code className="font-mono text-text">stack</code>{' '}
        shows one window at a time. A new window opens in the folder you’re in.
        Zoom is temporary: a zoomed tab is saved with its real layout.
      </p>
    ),
    keys: [
      { keys: ['cmd+enter'], what: 'New window, in the same folder' },
      { keys: ['ctrl+shift+l'], what: 'Next layout' },
      { keys: ['cmd+shift+h', 'cmd+shift+s'], what: 'Horizontal / stack' },
      { keys: ['cmd+shift+enter'], what: 'Zoom the window, again to restore' },
    ],
    illustration: <TourLayouts />,
  },
  {
    id: 'palette',
    label: 'Palette',
    title: 'One palette for panes and commands.',
    body: (
      <p>
        It lists every pane across your windows, the ones waiting for you first,
        then commands with their shortcuts. Saved snippets show up by name, and
        enter runs the selection.
      </p>
    ),
    keys: [
      { keys: ['cmd+k'], what: 'Open the palette' },
      { keys: ['>'], what: 'Commands only' },
      { keys: ['?'], what: 'Every shortcut' },
    ],
    illustration: <TourPalette />,
  },
  {
    id: 'search',
    label: 'Search',
    title: 'Search the scrollback as you type.',
    body: (
      <p>
        Matches are highlighted while you type, and the bar shows where you are
        among them (<code className="font-mono text-text">3/17</code>). It’s
        plain text, case-insensitive unless the query has a capital letter.
        Escape closes it and goes back to the bottom.
      </p>
    ),
    keys: [
      { keys: ['cmd+f'], what: 'Search' },
      { keys: ['shift+enter', 'enter'], what: 'Previous / next match' },
      { keys: ['cmd+r'], what: 'Regular expression' },
      { keys: ['cmd+i'], what: 'Case: smart, matching, ignoring' },
    ],
    illustration: <TourSearch />,
  },
  {
    id: 'marks',
    label: 'Prompt marks',
    title: 'Jump between prompts.',
    body: (
      <p>
        With shell integration purr knows where each prompt and its output are.
        A red mark in the left margin shows a command that failed. fish 4 prints
        the marks itself, and purr loads its integration into every zsh and bash
        pane it starts, without touching your startup files. Over ssh or in
        tmux, the installer’s shell-integration addon adds them.
      </p>
    ),
    keys: [
      {
        keys: ['cmd+shift+up', 'cmd+shift+down'],
        what: 'Previous / next prompt',
      },
      { keys: ['cmd+shift+o'], what: 'Select the last command’s output' },
      { keys: ['cmd+c'], what: 'Copy the selection' },
    ],
    illustration: <TourMarks />,
  },
  {
    id: 'quick',
    label: 'Quick Terminal',
    title: 'A terminal from any app.',
    body: (
      <p>
        On macOS, <code className="font-mono text-text">ctrl+`</code> slides a
        purr window down from under the menu bar, on the screen with the mouse:
        full width, 40% of the height, above other windows. The same key, or
        clicking another app, puts it away, and its shell keeps running. Change
        the key with{' '}
        <code className="font-mono text-text">quick_terminal_key</code> in{' '}
        <code className="font-mono text-text">state.toml</code>.
      </p>
    ),
    keys: [
      { keys: ['ctrl+`'], what: 'Show or hide it, from any app' },
      { keys: ['cmd+enter'], what: 'Split it, like any tab' },
    ],
    illustration: <TourQuick />,
  },
  {
    id: 'drop',
    label: 'Drag & drop',
    title: 'Drop a file, get its path.',
    body: (
      <p>
        Dropping files on a window types their paths, escaped the way
        Terminal.app escapes them. They arrive as a paste, so Claude Code
        attaches a dropped image. A screenshot dragged straight from macOS’s
        floating thumbnail is copied to{' '}
        <code className="font-mono text-text">$TMPDIR/purr-drops</code> first,
        because macOS deletes the original soon after.
      </p>
    ),
    keys: [],
    illustration: <TourDrop />,
  },
  { id: 'details', label: 'Small things', panel: <TourDetails /> },
];

export function Tour() {
  return (
    <Section
      id="tour"
      index={2}
      label="terminal"
      title="The terminal part."
      lede={
        <>
          Layouts, the palette, search, prompt marks, the Quick Terminal, drag
          and drop and the small things, each with the keys that drive it.
        </>
      }
    >
      <TourTabs items={ITEMS} />
    </Section>
  );
}
