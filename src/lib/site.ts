/**
 * Facts about purr that the site repeats. Keep them in step with purr's README and docs/usage.md:
 * the site must never claim anything purr doesn't do.
 */

export const REPO = 'meeshh/purr';
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases/latest`;
export const USAGE_URL = `${REPO_URL}/blob/main/docs/usage.md`;
export const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const LINUX_URL = `${REPO_URL}#linux`;
export const AUTHOR = 'Meeshh';
export const AUTHOR_URL = 'https://github.com/meeshh';

export const SITE_NAME = 'purr';
export const TAGLINE =
  'A small, fast GPU terminal for macOS and Linux, with kitty’s tabs, windows and layouts and an agent mode for Claude Code, Codex and friends.';

/** Install methods, in the order the hero shows them. `lines` are what the copy button copies. */
export const INSTALL = [
  {
    id: 'brew',
    label: 'Homebrew',
    lines: [
      'brew trust --cask meeshh/tap/purr',
      'brew install --cask meeshh/tap/purr',
    ],
    note: 'Installs purr.app and the purr command. Homebrew 7 asks you to trust a tap’s casks once.',
  },
  {
    id: 'source',
    label: 'From source',
    lines: [
      'git clone https://github.com/meeshh/purr.git',
      'cd purr && ./install.sh',
    ],
    note: 'Needs Rust 1.88+ and the Xcode command line tools. Offers the font, zoxide, lazygit and agent hooks as optional addons.',
  },
] as const;

/** The agents purr recognises by their process (docs/usage.md, Agent mode → States). */
export const AGENTS = [
  'Claude Code',
  'Codex',
  'Gemini',
  'OpenCode',
  'Aider',
  'Amp',
  'Goose',
  'Cursor Agent',
  'Copilot',
  'Qwen',
] as const;

/** Agents with purr hooks for exact states and session ids. */
export const HOOKED_AGENTS = ['Claude Code', 'Codex', 'Gemini CLI'] as const;

export const REQUIREMENTS =
  'macOS 11 or later, Apple silicon and Intel · Linux, x86_64 and aarch64';
