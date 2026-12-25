# Notes for agents

- Follow Effect's style: no semicolons, double quotes, no trailing commas, 120 columns, `.ts` in imports. `pnpm format` does it.
- Run `pnpm check` before a commit. Commits follow Conventional Commits.
- `src/analytics/SiteEvent.ts` is the only list of events. Add an event there first. Browser code imports its types only, so Schema stays out of the bundle.
- `src/routeTree.gen.ts` is generated.
- Facts about the game live in `src/site`. Do not repeat them in sections, and do not invent any.
- Media comes from the game. Films live in the R2 bucket, never in git; pictures and sounds live in `public/media`.
- Text is short and plain. No technical costs, no marketing words.
