import { Pane } from '@/components/ui/pane';
import { Prompt, TXT, TourFrame } from './tour-frame';

/** One terminal row with a margin column: a red mark there means the command failed. */
function Row({
  failed = false,
  selected = false,
  children,
}: {
  failed?: boolean;
  selected?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex ${selected ? 'bg-surface1/70' : ''}`}>
      <span
        className={`mr-2 w-0.5 shrink-0 ${failed ? 'bg-red' : ''}`}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1 truncate whitespace-pre">{children}</div>
    </div>
  );
}

/** A shell session with a failed command (red mark) and the last command's output selected. */
export function TourMarks() {
  return (
    <TourFrame label="A shell session with three commands. The failed one, npm test, has a red mark in the left margin; the output of the last command, git log, is selected.">
      <Pane active className="h-full overflow-hidden">
        <div className={`${TXT} -ml-2`}>
          <Row>
            <Prompt>ls</Prompt>
          </Row>
          <Row>
            <span className="text-subtext0">package.json src tests</span>
          </Row>
          <Row failed>
            <Prompt>npm test</Prompt>
          </Row>
          <Row>
            <span className="text-red">FAIL</span> tests/limiter.test.ts
          </Row>
          <Row>
            <span className="text-subtext0">
              {'  '}x refills after the window
            </span>
          </Row>
          <Row>
            <span className="text-subtext0">Tests: 1 failed, 11 passed</span>
          </Row>
          <Row>
            <Prompt>git log --oneline -3</Prompt>
          </Row>
          <Row selected>
            <span className="text-peach">a3f9c21</span> feat: add a rate limiter
          </Row>
          <Row selected>
            <span className="text-peach">7be04d8</span> refactor: extract redis
          </Row>
          <Row selected>
            <span className="text-peach">c19d5aa</span> fix: 404 on unknown ids
          </Row>
          <Row>
            <Prompt>
              <span className="animate-blink text-green">▮</span>
            </Prompt>
          </Row>
        </div>
      </Pane>
    </TourFrame>
  );
}
