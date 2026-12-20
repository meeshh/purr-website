import { TabBar, Window } from '@/components/ui/pane';

/** Text size for illustration contents: small on phones, 12px from `sm`. */
export const TXT = 'font-mono text-[10px] leading-[1.5] sm:text-xs';

/**
 * A purr window at a fixed 16:10 (a fixed height on phones) with a tab bar along the bottom, so
 * every tour illustration is the same size and switching tabs doesn't move the page.
 */
export function TourFrame({
  label,
  tabs = ['api'],
  active = 0,
  children,
}: {
  label: string;
  tabs?: string[];
  active?: number;
  children: React.ReactNode;
}) {
  return (
    <Window label={label}>
      <div className="flex h-[19rem] flex-col gap-1.5 sm:aspect-[16/10] sm:h-auto">
        <div className="relative min-h-0 flex-1 overflow-hidden">
          {children}
        </div>
        <TabBar tabs={tabs} active={active} />
      </div>
    </Window>
  );
}

/** A shell prompt line, drawn like the one in purr's screenshot. */
export function Prompt({
  dir = 'api',
  children,
}: {
  dir?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="whitespace-pre">
      <span className="text-teal">{dir}</span>{' '}
      <span className="text-green">❯</span> {children}
    </div>
  );
}
