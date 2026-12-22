# purr website: design brief

The site sells one thing: purr, a fast native macOS terminal with an agent mode for coding agents. Every claim must
be something purr actually does, checked against `~/Projects/purr/README.md` and `~/Projects/purr/docs/usage.md`.

## Look

- **A terminal, not a SaaS page.** Neutral greys with Catppuccin Mocha's accents (tokens in `src/app/globals.css`).
  The greys are deliberately not Mocha's violet-tinted ones: `crust` `#0c0c0d` page background, `mantle`/`base`
  surfaces, `surface0/1` hairlines, `text`/`subtext0`/`overlay1` text levels. Accents: teal is the brand (the logo),
  green is focus/active (purr's pane frame, the `[n]` panel labels, the `❯` prompt), yellow = waiting, blue =
  working, green = done, red = failed, peach and sky for syntax and diffs. Use them only with those meanings.
  **No mauve and no pink**: they are what makes a page read as purple. User prompt text in illustrations is plain
  `text`, the prompt glyph is green.
- **Type:** Instrument Sans (`font-sans`) for prose and headings, Fira Code (`font-mono`) for anything that is a
  key, command, path, label or UI text. Headings `font-semibold tracking-tight text-balance`.
- **Layout like terminal panes:** everything is left-aligned. Each section opens with the `PanelHeader` pattern in
  `src/components/ui/section.tsx`: a `surface1` hairline, then mono `[n] label` in green (like purr's sidebar
  panels), then the heading and an optional one-sentence lede. Lists of features use `Entries`
  (`src/components/ui/entries.tsx`): a mono name beside its text, hairlines between, like a man page. Not a grid of
  identical cards. Corners are square, or `rounded-lg` at most on drawn windows. No centred
  heading-and-blurb blocks.
- **Hero:** left-aligned: a mono version line, the headline in solid `text` (never gradient or `bg-clip-text`
  text: a clipped background stops at the line box and cuts descenders), then the lede on the left and the install
  box on the right from `lg`. The screenshot sits between two hairlines in a plain bordered frame: no glow, grid,
  badge or heavy shadow.
- **Sections, in order:** Hero · `[1]` Agent mode (states, alerts, workspaces, moving and hiding sessions) · `[2]`
  Terminal (tabs: layouts, palette, search, prompt marks, Quick Terminal, drag and drop, small things) · `[3]` Git view · `[4]` CLI · `[5]` Manual
  (keys, FAQ, roots in one dense section; the FAQ answers are `<details>` so it stays short on mobile) · `[6]` Get
  started. Don't add sections; fold new content into the one that covers it.
- **Signature motif:** the slanted powerline tab (`slant-both` utility, `TabBar`, the Terminal section's
  tab list). Use it in illustrations and tabs. Don't overuse it elsewhere.
- **Illustrations are drawn in code** with `Window`, `Pane`, `TabBar` from `src/components/ui/pane.tsx`, using
  plausible, neutral demo content (projects like `api`, `website`, `purr`; branches like `feat/rate-limits`). Never a
  real person's name, email, path under a real home folder, token or company. They must look like purr's real UI:
  see `public/screenshots/agent-mode.png` (the one real screenshot; it keeps Mocha's own violet base because that is
  the real app) and match it.
- Plenty of space, few borders, hairlines (`border-surface0`) over boxes.
- Motion: none needed. At most a blinking cursor (`animate-blink`) and colour transitions on hover.

## Don't (AI slop)

- No centred hero, gradient or clipped text, pill badges, "problem → solution" triads, grids of identical feature
  cards, or "Made with ♥" lines. These are what make a page look generated.
- No gradient blobs, glows or grid backdrops behind anything, glassmorphism cards, sparkles, emoji as icons, icon-in-a-circle
  feature cards, "Lightning fast ⚡", "Unleash", "Supercharge", "Seamless", "Revolutionize", "Next-level", "Elevate",
  "Effortless", "Game-changer", "Built for the future".
- No invented numbers (stars, users, benchmarks, "10x"), testimonials, customer logos or "Trusted by".
- No lorem ipsum, no placeholder links (`#`). Link to real places (`src/lib/site.ts`).
- No icon library. If a small glyph is needed, use a character from FiraCode / Nerd Font style (`●`, `›`, `❯`, `✓`)
  or a tiny inline SVG.

## Voice

Like purr's README: plain, specific, first-person-singular where it's the author's story, British spelling
(colour, behaviour). Short sentences. Say what it does and which key does it. Headlines 3–8 words, blurbs 1–2
sentences. Keys written like the docs: `cmd+shift+a`, rendered with `<Kbd>`.

## Code

- Next.js 16 App Router (read `node_modules/next/dist/docs/` before using an API you're unsure of), React 19,
  Tailwind CSS 4 (CSS-first config in `globals.css`, no `tailwind.config`). Server components by default;
  `'use client'` only where state is needed (tabs, copy, accordion).
- TypeScript strict, no `any`. Prettier (`bunx prettier --write`), ESLint (`bun run lint`) and `bunx tsc --noEmit`
  must pass.
- Accessible: real headings in order, `aria-*` on tabs, visible focus, contrast AA (body text `subtext0` or brighter
  on `crust`), `prefers-reduced-motion` respected.
- Responsive from 360px to wide; illustrations may scale down or simplify on small screens but never overflow the
  page horizontally.
