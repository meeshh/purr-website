@AGENTS.md

# purr website

The marketing site for purr (`~/Projects/purr`). Read `docs/DESIGN.md` before changing anything visible.

- Checks: `bun run check` (prettier, eslint, tsc) and `bun run build`. CI runs the same.
- Every claim about purr must be true per `~/Projects/purr/README.md` and `~/Projects/purr/docs/usage.md`. When purr
  gains or changes a feature, update `src/lib/site.ts` and the section that covers it.
- No AI-slop copy or visuals (see the "Don't" list in `docs/DESIGN.md`), no invented numbers or testimonials.
- Screenshots must not show private data: no real home paths, names, emails, tokens or private repositories.
- Commits and PR titles are Conventional Commits. Changes go through pull requests; Vercel deploys `main`.
