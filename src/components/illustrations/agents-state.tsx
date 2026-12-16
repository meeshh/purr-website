/** Colours for agent states, as purr draws them: done green, waiting yellow, working blue, shell grey. */
export type AgentState = 'shell' | 'working' | 'waiting' | 'done';

const STATE_COLOUR: Record<AgentState, string> = {
  shell: 'text-overlay1',
  working: 'text-blue',
  waiting: 'text-yellow',
  done: 'text-green',
};

export function StateWord({
  state,
  unseen = false,
}: {
  state: AgentState;
  unseen?: boolean;
}) {
  return (
    <span className={STATE_COLOUR[state]}>
      {state}
      {unseen ? ' ●' : ''}
    </span>
  );
}

/** Inline monospace for commands and keys in prose. */
export function Code({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[0.88em] text-text">{children}</code>;
}
