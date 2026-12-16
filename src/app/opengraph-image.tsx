import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt =
  'purr: a fast macOS terminal with an agent mode for Claude Code, Codex and friends';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const shot = await readFile(
    join(process.cwd(), 'public/screenshots/agent-mode.png'),
    'base64',
  );

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#11111b',
        color: '#cdd6f4',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <img
        src={`data:image/png;base64,${shot}`}
        width={1000}
        height={640}
        alt=""
        style={{
          position: 'absolute',
          left: 470,
          top: 110,
          borderRadius: 18,
          border: '2px solid rgba(255,255,255,0.08)',
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '84px 0 0 72px',
          width: 470,
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -3,
            color: '#94e2d5',
          }}
        >
          purr
        </div>
        <div
          style={{
            fontSize: 38,
            lineHeight: 1.15,
            marginTop: 18,
            fontWeight: 600,
          }}
        >
          The terminal that keeps an eye on your agents.
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 34,
            fontSize: 20,
            color: '#a6adc8',
          }}
        >
          macOS · GPU · kitty layouts · git view
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 60,
            fontSize: 20,
            padding: '6px 18px 6px 12px',
            background: '#a6e3a1',
            color: '#11111b',
            alignSelf: 'flex-start',
            fontWeight: 600,
          }}
        >
          brew install --cask meeshh/tap/purr
        </div>
      </div>
    </div>,
    size,
  );
}
