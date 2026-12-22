import { Kbd } from '@/components/ui/kbd';
import { Section } from '@/components/ui/section';
import {
  AGENTS,
  HOOKED_AGENTS,
  LINUX_URL,
  REPO_URL,
  USAGE_URL,
} from '@/lib/site';

function C({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[0.9em] text-text">{children}</code>;
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-teal underline underline-offset-4 hover:text-text"
    >
      {children}
    </a>
  );
}

const ITEMS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Is purr free?',
    a: (
      <>
        Yes. It is MIT-licensed and the source is on{' '}
        <A href={REPO_URL}>GitHub</A>.
      </>
    ),
  },
  {
    q: 'Which Macs does it run on?',
    a: 'macOS 11 or later, on Apple silicon and Intel. The release is a universal build.',
  },
  {
    q: 'What about Linux?',
    a: (
      <>
        Yes, on Wayland or X11 with a Vulkan or OpenGL driver, on x86_64 and
        aarch64. Each release has a tarball for both, or build it with{' '}
        <C>./install.sh</C>; see <A href={LINUX_URL}>the README</A>. Homebrew is
        macOS only, and on Linux purr links to a new release instead of updating
        itself. The Quick Terminal and ligatures are macOS only for now.
      </>
    ),
  },
  {
    q: 'macOS says it can’t open the app I downloaded.',
    a: (
      <>
        Releases aren&rsquo;t notarized yet, so macOS refuses a downloaded copy
        the first time. Allow it under System Settings → Privacy &amp; Security,
        or run <C>xattr -dr com.apple.quarantine /Applications/purr.app</C>.
      </>
    ),
  },
  {
    q: 'Do I need to configure anything?',
    a: (
      <>
        No. There is no config file. Settings are in the menu bar, the palette
        and the <C>purr</C> command, and purr keeps its state in{' '}
        <C>~/Library/Application Support/purr/state.toml</C>.
      </>
    ),
  },
  {
    q: 'Which agents does it work with?',
    a: (
      <>
        {AGENTS.join(', ')}. Hooks for {HOOKED_AGENTS.join(', ')} give exact
        states (<C>purr hooks install claude</C>, <C>codex</C> or <C>gemini</C>
        ). The others are spotted by their process, and a bell or an OSC 9/777
        notification means waiting.
      </>
    ),
  },
  {
    q: 'Does it replace lazygit?',
    a: (
      <>
        The git view covers the everyday. <C>L</C> opens lazygit for the rest,
        themed to match, without touching your lazygit config.
      </>
    ),
  },
  {
    q: 'Does it send anything anywhere?',
    a: (
      <>
        No. There is no account and no telemetry. The only request purr makes is
        a check for a new release at launch and once a day; set{' '}
        <C>update_check = false</C> in <C>state.toml</C> to turn it off.
      </>
    ),
  },
  {
    q: 'How do I update or uninstall it?',
    a: (
      <>
        purr updates itself: when a release is out, click <C>Update to …</C>{' '}
        under the sessions panel in agent mode, or pick it in the palette, then
        restart (or it installs when you quit). After an update it offers the
        release notes. <C>brew upgrade --cask purr</C> works too. From source,
        run <C>./install.sh</C> again after a <C>git pull</C>.{' '}
        <C>./install.sh --uninstall</C> removes the app and the command and
        keeps your settings, hooks and addons.
      </>
    ),
  },
];

const GROUPS = [
  {
    title: 'Windows & tabs',
    rows: [
      ['New window', 'cmd+enter'],
      ['New tab', 'cmd+t'],
      ['Next layout', 'ctrl+shift+l'],
      ['Zoom the window', 'cmd+shift+enter'],
      ['Go to window n', 'cmd+1..9'],
      ['Quick Terminal, from any app', 'ctrl+`'],
    ],
  },
  {
    title: 'Agent mode',
    rows: [
      ['Toggle agent mode', 'cmd+shift+a'],
      ['Palette', 'cmd+k'],
      ['Focus workspaces panel', 'cmd+shift+1'],
      ['Focus sessions panel', 'cmd+shift+2'],
      ['Go to workspace n', 'ctrl+cmd+1..9'],
      ['Move session to a workspace', 'cmd+shift+m'],
      ['Hide session', 'cmd+shift+j'],
      ['Show a hidden session', 'cmd+shift+u'],
    ],
  },
  {
    title: 'Scrollback',
    rows: [
      ['Search', 'cmd+f'],
      ['Previous prompt', 'cmd+shift+up'],
      ['Next prompt', 'cmd+shift+down'],
      ['Select last output', 'cmd+shift+o'],
      ['Clear', 'cmd+shift+k'],
    ],
  },
  {
    title: 'Git',
    rows: [
      ['Git view', 'cmd+g'],
      ['lazygit, from the git view', 'L'],
    ],
  },
] as const;

export function Manual() {
  return (
    <Section
      id="manual"
      index={5}
      label="manual"
      title="Keys, answers, roots."
      lede="The keys I use all day, the questions people ask first, and where purr comes from."
    >
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h3 className="font-mono text-sm text-green">Keys</h3>
          <div className="mt-3 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-1">
            {GROUPS.map((g) => (
              <div key={g.title}>
                <h4 className="font-mono text-xs text-overlay1">{g.title}</h4>
                <dl className="mt-1 border-t border-surface0">
                  {g.rows.map(([what, keys]) => (
                    <div
                      key={what}
                      className="flex items-center justify-between gap-4 border-b border-surface0 py-2"
                    >
                      <dt className="text-sm text-subtext1">{what}</dt>
                      <dd className="text-right">
                        <Kbd>{keys}</Kbd>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-subtext0">
            Press <Kbd>?</Kbd> in the palette (<Kbd>cmd+k</Kbd>) for every
            shortcut, or read the{' '}
            <a
              href={USAGE_URL}
              className="text-teal underline underline-offset-4 hover:text-text"
            >
              full list in the docs
            </a>
            .
          </p>
        </div>

        <div>
          <h3 className="font-mono text-sm text-green">Before you install</h3>
          <div className="mt-3 border-t border-surface0">
            {ITEMS.map((item) => (
              <details key={item.q} className="group border-b border-surface0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium text-text marker:content-none [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="font-mono text-overlay1 transition-colors group-open:text-teal group-hover:text-teal"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-pretty text-subtext0">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-12 border-t border-surface0 pt-4 font-mono text-sm leading-relaxed text-subtext0">
        <span className="text-overlay1">roots: </span>
        the layouts, tab bar and colours come from{' '}
        <a
          href="https://sw.kovidgoyal.net/kitty/"
          className="text-text underline decoration-surface2 underline-offset-4 hover:decoration-teal"
        >
          kitty
        </a>
        , the git view and framed panels from{' '}
        <a
          href="https://github.com/jesseduffield/lazygit"
          className="text-text underline decoration-surface2 underline-offset-4 hover:decoration-teal"
        >
          lazygit
        </a>
        , the agent workspaces from{' '}
        <a
          href="https://github.com/herdrdev/herdr"
          className="text-text underline decoration-surface2 underline-offset-4 hover:decoration-teal"
        >
          herdr
        </a>
        .
      </p>
    </Section>
  );
}
