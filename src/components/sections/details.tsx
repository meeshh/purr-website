import { Section } from '@/components/ui/section';
import { Kbd } from '@/components/ui/kbd';
import { TabBar } from '@/components/ui/pane';

function Tile({
  title,
  className = '',
  children,
  visual,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col rounded-xl border border-surface0 bg-mantle/60 p-5 sm:p-6 ${className}`}
    >
      <h3 className="text-lg font-semibold tracking-tight text-text">
        {title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-pretty text-subtext0">
        {children}
      </p>
      {visual ? <div className="mt-auto pt-5">{visual}</div> : null}
    </div>
  );
}

function Mono({ children }: { children: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-surface0 bg-crust/70 px-3 py-2.5 font-mono text-[13px] leading-6 text-text">
      {children}
    </pre>
  );
}

function Env() {
  return (
    <Mono>
      <span className="text-blue">TERM_PROGRAM</span>
      {'=purr\n'}
      <span className="text-blue">COLORTERM</span>
      {'=truecolor\n'}
      <span className="text-blue">FORCE_HYPERLINK</span>
      {'=1'}
    </Mono>
  );
}

function Notice() {
  return (
    <div className="rounded-lg border border-surface0 bg-crust/70 px-3 py-2.5 font-mono text-[13px] leading-6">
      <span className="text-red">cargo test failed</span>
      <span className="text-subtext0"> · exit 101</span>
      <br />
      <span className="text-overlay1">api · feat/rate-limits</span>
    </div>
  );
}

export function Details() {
  return (
    <Section
      id="details"
      index={6}
      label="details"
      title="The small things, done properly."
      lede="Nothing here is a headline feature. It is the list of things I would have been annoyed to find missing."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
        <Tile
          title="Careful with what programs print"
          className="lg:col-span-2"
          visual={
            <ul className="grid gap-x-6 gap-y-1.5 font-mono text-[13px] text-subtext1 sm:grid-cols-2">
              <li>
                <span className="text-red">✗</span> clipboard reads
              </li>
              <li>
                <span className="text-green">✓</span> OSC 52 write, 4 MiB
              </li>
              <li>
                <span className="text-green">✓</span> bracketed paste is sealed
              </li>
              <li>
                <span className="text-green">✓</span> web and mail links only
              </li>
            </ul>
          }
        >
          Clipboard reads are refused. OSC 52 can only write, only from the pane
          you are typing in, up to 4 MiB. Pastes can&rsquo;t break out of
          bracketed paste, and when a program didn&rsquo;t ask for it, a paste
          with line breaks asks first. Links only open web and mail addresses.
        </Tile>

        <Tile
          title="Fast"
          visual={
            <p className="font-mono text-[13px] text-overlay1">
              wgpu · Metal · CoreText
            </p>
          }
        >
          wgpu on Metal, CoreText glyphs, and alacritty&rsquo;s terminal core.
        </Tile>

        <Tile title="No account, no telemetry">
          The only request purr makes is a daily check for a new release, which
          you can turn off. Updates are signed and checked before they install.
          Settings live in{' '}
          <code className="font-mono text-[13px] text-text">
            ~/Library/Application Support/purr
          </code>
          .
        </Tile>

        <Tile
          title="Looks right on day one"
          className="lg:col-span-2"
          visual={
            <div className="rounded-lg bg-crust/70 p-3">
              <TabBar tabs={['api', 'website']} />
            </div>
          }
        >
          Catppuccin Mocha, FiraCode Nerd Font, a translucent blurred window
          with no title bar and a slanted powerline tab bar. There is no config
          file to copy around.
        </Tile>

        <Tile
          title="Notifications for long commands"
          className="lg:col-span-2"
          visual={<Notice />}
        >
          Anything that runs 10 s or more and ends in a pane you aren&rsquo;t
          looking at plays a sound and shows &ldquo;&lt;command&gt;
          finished&rdquo; or &ldquo;failed&rdquo;, with the exit code, workspace
          and branch. It needs shell integration and works without agent mode.
        </Tile>

        <Tile
          title="Reset Terminal"
          className="lg:col-span-2"
          visual={
            <Mono>
              <span className="text-red">^[[&lt;0;12;5M^[[&lt;0;13;5M</span>
              <span className="text-overlay1">{'   <- a crashed program'}</span>
            </Mono>
          }
        >
          Turns off what a crashed program left on: mouse reporting typing
          garbage, bracketed paste, a hidden cursor, the alternate screen. The
          shell keeps running.{' '}
          <strong className="font-medium text-text">Copy Scrollback</strong>{' '}
          copies everything the pane holds.
        </Tile>

        <Tile title="At home on macOS">
          A full menu bar (purr, Shell, Edit, View, Window, Help), with a
          shortcut shown only where it does exactly the same thing.
        </Tile>

        <Tile
          title="Links"
          visual={
            <p className="font-mono text-[13px] text-subtext1">
              <Kbd>cmd+click</Kbd> <span className="text-overlay1">on</span>{' '}
              <span className="text-blue underline">https://…</span>
            </p>
          }
        >
          Web and mail links open, including OSC 8 ones from{' '}
          <code className="font-mono text-[13px] text-text">
            ls --hyperlink
          </code>
          . A local file opens in its default app. Folders and executables are
          revealed in Finder.
        </Tile>

        <Tile title="Sets the environment" visual={<Env />}>
          Every shell knows it runs in purr and that colour and hyperlinks work.
        </Tile>

        <Tile title="Addons, optional" className="md:col-span-2 lg:col-span-3">
          The installer offers FiraCode Nerd Font, zoxide, lazygit, shell
          integration and agent hooks. Each is optional, and each stays its own
          tool afterwards.
        </Tile>
      </div>
    </Section>
  );
}
