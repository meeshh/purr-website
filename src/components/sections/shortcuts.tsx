import { Section } from '@/components/ui/section';
import { Kbd } from '@/components/ui/kbd';
import { USAGE_URL } from '@/lib/site';

const GROUPS = [
  {
    title: 'Windows & tabs',
    rows: [
      ['New window', 'cmd+enter'],
      ['New tab', 'cmd+t'],
      ['Next layout', 'ctrl+shift+l'],
      ['Zoom the window', 'cmd+shift+enter'],
      ['Go to window n', 'cmd+1..9'],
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

export function Shortcuts() {
  return (
    <Section
      id="shortcuts"
      index={8}
      label="shortcuts"
      title="Learn ten keys, then press ?"
      lede="The ones I use all day. The palette lists the rest."
    >
      <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="font-mono text-sm font-medium text-teal">
              {g.title}
            </h3>
            <dl className="mt-3 border-t border-surface0">
              {g.rows.map(([what, keys]) => (
                <div
                  key={what}
                  className="flex items-center justify-between gap-4 border-b border-surface0 py-3"
                >
                  <dt className="text-[15px] text-subtext1">{what}</dt>
                  <dd className="text-right">
                    <Kbd>{keys}</Kbd>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="mt-10 text-subtext0">
        Press <Kbd>?</Kbd> in the palette (<Kbd>cmd+k</Kbd>) for every shortcut,
        or read the{' '}
        <a
          href={USAGE_URL}
          className="text-teal underline underline-offset-4 hover:text-text"
        >
          full list in the docs
        </a>
        .
      </p>
    </Section>
  );
}
