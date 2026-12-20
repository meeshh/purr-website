# purr website

The website for [purr](https://github.com/meeshh/purr), a small, fast GPU terminal for macOS with an agent mode for
Claude Code, Codex and friends.

Live at **https://purr-term.vercel.app**. Next.js 16 (App Router), React 19 and Tailwind CSS 4, deployed on Vercel
from `main`.

```sh
bun install
bun run dev        # http://localhost:3000
bun run check      # prettier, eslint, tsc
bun run build
```

## Layout

- `src/app/page.tsx` puts the sections together, in `src/components/sections/`.
- `src/components/ui/` holds the shared pieces: the install command, purr-style panes and tab bars, keys.
- `src/lib/site.ts` holds the facts the site repeats (install commands, agents, links). Keep them in step with purr's
  README and `docs/usage.md`: the site never claims anything purr doesn't do.
- `src/lib/release.ts` reads purr's latest GitHub release (hourly), so a new release shows up without a redeploy.
- `docs/DESIGN.md` is the design brief: palette, type, voice and what to avoid.

## Screenshots

`public/screenshots/` holds real screenshots of purr with staged, neutral content. The other pictures on the site
are drawn in code from purr's palette and layout. Never add a screenshot with real paths, names, tokens or
repositories in it.

## Deploying

Vercel (project `purr` in meeshh's projects) builds every push: `main` goes to production at
https://purr-term.vercel.app, other branches get a preview. Changes go through pull requests; the site's board in
Lisa runs them, and Ship waits for GitHub to report the `Production` deployment of `main` as successful.

If Ship fails with "No Production deployment of `<sha>` appeared within 5 minutes", the Vercel Git integration never
created a deployment for that commit. Nothing in this repo triggers or skips deployments (there is no `vercel.json` or
ignored-build-step), so check the `purr` project in Vercel: that it is still connected to `meeshh/purr-website`, that
Production Branch is `main`, and that no "Ignored Build Step" or paused deployments are set. Redeploying the commit
from the Vercel dashboard unblocks Ship.
