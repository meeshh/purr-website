import { Section } from '@/components/ui/section';
import { AGENTS, LINUX_ISSUE_URL, REPO_URL } from '@/lib/site';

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
        Not yet. Linux support is in progress, tracked in{' '}
        <A href={LINUX_ISSUE_URL}>this issue</A>.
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
        {AGENTS.join(', ')}. Hooks for Claude Code and Codex give exact states (
        <C>purr hooks install claude</C>). The others are spotted by their
        process, and a bell or an OSC 9/777 notification means waiting. Hooks
        for Gemini aren&rsquo;t supported yet.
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

export function Faq() {
  return (
    <Section
      id="faq"
      index={9}
      label="faq"
      title="Before you install."
      lede="Short answers to what people ask first."
    >
      <div className="max-w-3xl border-t border-surface0">
        {ITEMS.map((item) => (
          <details key={item.q} className="group border-b border-surface0 py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium text-text marker:content-none [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden="true"
                className="font-mono text-overlay1 transition-colors group-open:text-teal group-hover:text-teal"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <p className="max-w-2xl pb-5 leading-relaxed text-pretty text-subtext0">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
