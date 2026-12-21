import { TabBar } from '@/components/ui/pane';
import { Kbd } from '@/components/ui/kbd';

const code = 'font-mono text-[0.9em] text-text';

function Item({
  className = '',
  visual,
  title,
  children,
}: {
  title: string;
  className?: string;
  visual?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={`bg-crust p-5 ${className}`}>
      <h4 className="font-mono text-sm text-green">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-pretty text-subtext0">
        {children}
      </p>
      {visual ? <div className="mt-3">{visual}</div> : null}
    </div>
  );
}

/** The small things: the list of what would be annoying to find missing. */
export function TourDetails() {
  return (
    <div className="pt-10">
      <h3 className="max-w-2xl text-2xl font-semibold tracking-tight text-balance text-text">
        The small things, done properly.
      </h3>
      <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-subtext0">
        Nothing here is a headline feature. It is the list of things I would
        have been annoyed to find missing.
      </p>
      <div className="mt-8 grid gap-px bg-surface0 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
        <Item title="Careful with what programs print">
          Clipboard reads are refused. OSC 52 can only write, only from the pane
          you are typing in, up to 4 MiB. Pastes can&rsquo;t break out of
          bracketed paste, and when a program didn&rsquo;t ask for it, a paste
          with line breaks asks first. Links only open web and mail addresses.
        </Item>
        <Item title="Secure keyboard entry">
          While a pane asks for a password (<code className={code}>sudo</code>,{' '}
          <code className={code}>ssh</code>, <code className={code}>gpg</code>
          ), purr turns on macOS secure input, so other apps can&rsquo;t read
          your keystrokes, and shows a lock at the bottom right. A menu switch
          keeps it on.
        </Item>
        <Item title="Fast">
          wgpu on Metal, CoreText glyphs, and alacritty&rsquo;s terminal core.
        </Item>
        <Item title="No account, no telemetry">
          The only request purr makes is a daily check for a new release, which
          you can turn off. Updates are signed and checked before they install.
          Settings live in{' '}
          <code className={code}>~/Library/Application Support/purr</code>.
        </Item>
        <Item
          title="Looks right on day one"
          visual={
            <div className="bg-base p-2.5">
              <TabBar tabs={['api', 'website']} />
            </div>
          }
        >
          Catppuccin Mocha, FiraCode Nerd Font, a translucent blurred window
          with no title bar and a slanted powerline tab bar. There is no config
          file to copy around.
        </Item>
        <Item title="Notifications for long commands">
          Anything that runs 10 s or more and ends in a pane you aren&rsquo;t
          looking at plays a sound and shows &ldquo;&lt;command&gt;
          finished&rdquo; or &ldquo;failed&rdquo;, with the exit code, workspace
          and branch. It needs shell integration and works without agent mode.
        </Item>
        <Item title="Reset Terminal">
          Turns off what a crashed program left on: mouse reporting typing
          garbage, bracketed paste, a hidden cursor, the alternate screen. The
          shell keeps running.{' '}
          <strong className="font-medium text-text">Copy Scrollback</strong>{' '}
          copies everything the pane holds.
        </Item>
        <Item title="Broadcast input">
          &ldquo;Broadcast input to tab&rdquo; sends what you type or paste to
          every shell in the tab, each in its own mode. The receiving windows
          get peach borders, and <Kbd>esc</Kbd> twice turns it off.
        </Item>
        <Item title="Inline images">
          The kitty graphics protocol, so{' '}
          <code className={code}>kitten icat</code>,{' '}
          <code className={code}>chafa</code> and{' '}
          <code className={code}>timg</code> show pictures in the pane. Block
          characters fill the whole cell, so printed QR codes scan.
        </Item>
        <Item title="At home on macOS">
          A full menu bar (purr, Shell, Edit, View, Window, Help), with a
          shortcut shown only where it does exactly the same thing.
        </Item>
        <Item title="Links">
          <Kbd>cmd+click</Kbd> opens web and mail links, including OSC 8 ones
          from <code className={code}>ls --hyperlink</code>. A local file opens
          in its default app. Folders and executables are revealed in Finder.
        </Item>
        <Item title="Sets the environment">
          Every shell knows it runs in purr and that colour and hyperlinks work:{' '}
          <code className={code}>TERM_PROGRAM=purr</code>,{' '}
          <code className={code}>COLORTERM=truecolor</code>,{' '}
          <code className={code}>FORCE_HYPERLINK=1</code>.
        </Item>
        <Item title="Addons, optional" className="lg:col-span-3">
          The installer offers FiraCode Nerd Font, zoxide, lazygit, shell
          integration and agent hooks. Each is optional, and each stays its own
          tool afterwards.
        </Item>
      </div>
    </div>
  );
}
