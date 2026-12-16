/** A key or chord, written the way purr's docs write them: `cmd+shift+a`. */
export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-block rounded-[5px] border border-surface1 border-b-surface2 bg-base px-1.5 py-px font-mono text-[0.8em] whitespace-nowrap text-text">
      {children}
    </kbd>
  );
}
