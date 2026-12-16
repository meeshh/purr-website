/**
 * The purr mark: a cat seen from behind, curled up. The same geometry as purr's macos/icon.svg
 * and the watermark the app draws in its top-right corner.
 */
export function Mark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="10 8 66 88" className={className} aria-hidden="true">
      <defs>
        <mask
          id="purr-open"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="100"
          height="110"
        >
          <rect width="100" height="110" fill="#fff" />
          <rect x="0" y="81.96" width="44.95" height="28.04" fill="#000" />
        </mask>
        <mask
          id="purr-behind"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="100"
          height="110"
        >
          <rect width="100" height="110" fill="#fff" />
          <circle cx="44.95" cy="60.44" r="32.87" fill="#000" />
        </mask>
      </defs>
      <g fill="currentColor">
        <circle
          cx="44.95"
          cy="60.44"
          r="27.77"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          mask="url(#purr-open)"
        />
        <polygon points="14,91.5 21,84.5 45.95,84.5 45.95,91.5" />
        <circle
          cx="58.31"
          cy="32.88"
          r="13.57"
          fill="none"
          stroke="currentColor"
          strokeWidth="6.4"
          mask="url(#purr-behind)"
        />
        <polygon points="44.21,24.19 48.98,10.62 55.34,17.83" />
        <polygon points="61.49,17.83 68.91,10.62 72.51,24.19" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-teal ${className}`}>
      <Mark className="h-6 w-auto" />
      <span className="font-mono text-lg font-medium tracking-tight text-text">
        purr
      </span>
    </span>
  );
}
