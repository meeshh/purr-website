# purr website: design brief

The site sells one thing: purr, a fast native macOS terminal with an agent mode for coding agents. Every claim must
be something purr actually does, checked against `~/Projects/purr/README.md` and `~/Projects/purr/docs/usage.md`.

## Look

- **purr's own look, not a SaaS template.** Catppuccin Mocha (tokens in `src/app/globals.css`: `crust` page
  background, `mantle`/`base` surfaces, `surface0/1` hairlines, `text`/`subtext0`/`overlay1` text levels). Teal is the
  brand (the logo). Green means focus/active (purr's pane frame). Yellow = waiting, blue = working, green = done,
  red = failed: use those colours only with those meanings.
- **Type:** Instrument Sans (`font-sans`) for prose and headings, Fira Code (`font-mono`) for anything that is a
  key, command, path, label or UI text. Headings `font-semibold tracking-tight text-balance`.
- **Signature motif:** the slanted powerline tab (`slant`, `slant-both` utilities, `TabLabel`, `TabBar`). Use it as
  section labels and in illustrations. Don't overuse it elsewhere.
- **Illustrations are drawn in code** with `Window`, `Pane`, `TabBar` from `src/components/ui/pane.tsx`, using
  plausible, neutral demo content (projects like `api`, `website`, `purr`; branches like `feat/rate-limits`). Never a
  real person's name, email, path under a real home folder, token or company. They must look like purr's real UI:
  see `public/screenshots/agent-mode.png` (the one real screenshot) and match it.
- Plenty of space, few borders, hairlines (`border-surface0`) over boxes. Rounded `lg`/`xl`, no pill-everything.
- Motion: none needed. At most a blinking cursor (`animate-blink`) and colour transitions on hover.

## Don't (AI slop)

- No gradient blobs, glows behind everything, glassmorphism cards, sparkles, emoji as icons, icon-in-a-circle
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
