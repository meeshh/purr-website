import { Entries } from '@/components/ui/entries';
import { Kbd } from '@/components/ui/kbd';

const code = 'font-mono text-[0.9em] text-text';

const ITEMS: { title: string; body: React.ReactNode }[] = [
  {
    title: 'Fast',
    body: (
      <>
        wgpu on Metal, CoreText glyphs and alacritty&rsquo;s terminal core. A
        pane is drawn again only when its output changes, so a build streaming
        in one pane leaves the others alone.
      </>
    ),
  },
  {
    title: 'Ligatures',
    body: (
      <>
        On macOS, FiraCode&rsquo;s <code className={code}>-&gt;</code>,{' '}
        <code className={code}>=&gt;</code>, <code className={code}>!=</code>{' '}
        and <code className={code}>::</code> are drawn as ligatures. The cell
        under the cursor and the edges of a selection split them, so you can see
        what you&rsquo;re editing.{' '}
        <code className={code}>ligatures = false</code> turns them off.
      </>
    ),
  },
  {
    title: 'Accents and emoji',
    body: (
      <>
        A cell&rsquo;s whole grapheme cluster is drawn: combining accents sit on
        their letter, and on macOS skin tones and keycaps join the emoji before
        them.
      </>
    ),
  },
  {
    title: 'Careful with output',
    body: (
      <>
        Clipboard reads are refused. OSC 52 can only write, only from the pane
        you are typing in, up to 4 MiB. Pastes can&rsquo;t break out of
        bracketed paste, and a paste with line breaks asks first when the
        program didn&rsquo;t ask for it. Links only open web and mail addresses.
      </>
    ),
  },
  {
    title: 'Secure keyboard entry',
    body: (
      <>
        While a pane asks for a password (<code className={code}>sudo</code>,{' '}
        <code className={code}>ssh</code>, <code className={code}>gpg</code>),
        purr turns on macOS secure input, so other apps can&rsquo;t read your
        keystrokes, and shows a lock at the bottom right.
      </>
    ),
  },
  {
    title: 'No telemetry',
    body: (
      <>
        No account. The only request purr makes is a daily check for a new
        release, which you can turn off. Updates are signed and checked before
        they install.
      </>
    ),
  },
  {
    title: 'Looks right as is',
    body: (
      <>
        Catppuccin Mocha, FiraCode Nerd Font, a translucent blurred window with
        no title bar and a slanted powerline tab bar. There is no config file to
        copy around.
      </>
    ),
  },
  {
    title: 'Long commands',
    body: (
      <>
        Anything that runs 10 s or more and ends in a pane you aren&rsquo;t
        looking at plays a sound and shows &ldquo;&lt;command&gt;
        finished&rdquo; or &ldquo;failed&rdquo;, with the exit code, workspace
        and branch. Works without agent mode.
      </>
    ),
  },
  {
    title: 'Reset Terminal',
    body: (
      <>
        Turns off what a crashed program left on: mouse reporting typing
        garbage, bracketed paste, a hidden cursor, the alternate screen. The
        shell keeps running.{' '}
        <strong className="font-medium text-text">Copy Scrollback</strong>{' '}
        copies everything the pane holds.
      </>
    ),
  },
  {
    title: 'Broadcast input',
    body: (
      <>
        &ldquo;Broadcast input to tab&rdquo; sends what you type or paste to
        every shell in the tab. The receiving windows get peach borders, and{' '}
        <Kbd>esc</Kbd> twice turns it off.
      </>
    ),
  },
  {
    title: 'Inline images',
    body: (
      <>
        The kitty graphics protocol, so{' '}
        <code className={code}>kitten icat</code>,{' '}
        <code className={code}>chafa</code> and{' '}
        <code className={code}>timg</code> show pictures in the pane. Block
        characters fill the whole cell, so printed QR codes scan.
      </>
    ),
  },
  {
    title: 'Links',
    body: (
      <>
        <Kbd>cmd+click</Kbd> opens web and mail links, OSC 8 ones from{' '}
        <code className={code}>ls --hyperlink</code> too. A local file opens in
        its default app; folders and executables are revealed in Finder.
      </>
    ),
  },
  {
    title: 'Environment',
    body: (
      <>
        <code className={code}>TERM_PROGRAM=purr</code>,{' '}
        <code className={code}>COLORTERM=truecolor</code> and{' '}
        <code className={code}>FORCE_HYPERLINK=1</code>, so programs know colour
        and hyperlinks work.
      </>
    ),
  },
  {
    title: 'Menu bar',
    body: (
      <>
        A full macOS menu bar (purr, Shell, Edit, View, Window, Help), with a
        shortcut shown only where it does exactly the same thing.
      </>
    ),
  },
  {
    title: 'Addons',
    body: (
      <>
        The installer offers FiraCode Nerd Font, zoxide, lazygit, agent hooks,
        and shell integration for shells purr doesn&rsquo;t start (ssh, tmux).
        Each is optional and stays its own tool.
      </>
    ),
  },
];

/** The small things: the list of what would be annoying to find missing. */
export function TourDetails() {
  return (
    <div className="pt-10">
      <h3 className="max-w-2xl text-2xl font-semibold tracking-tight text-balance text-text">
        Small things
      </h3>
      <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-subtext0">
        Nothing here is a headline feature. It is the list of things I would
        have been annoyed to find missing.
      </p>
      <Entries items={ITEMS} className="mt-8" />
    </div>
  );
}
