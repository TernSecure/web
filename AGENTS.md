# Agent rules for the TernSecure website

This is ternsecure.com: the home page and the product docs of the TernSecure Auth SDK. It is a Next.js app, and the docs under `/docs` are MDX files rendered with Fumadocs. The SDK itself is in `TernSecure/auth`.

## Things the code doesn't make obvious

- Merging to `main` deploys to ternsecure.com through Vercel. Every PR gets a preview. Only the maintainer merges.
- A new docs page needs two changes: the MDX file in `content/docs`, and a link in the `navigation` array in `app/docs/layout.tsx`. The sidebar is not built from the files.
- `content/docs/_partial` holds text that other pages pull in with `<include>`. Each partial is also a page with its own URL, and is in search and `llms-full.txt`. Before you change one, check which pages include it.
- Code samples in the docs must work with the published `@tern-secure/nextjs`. Check names and options in `TernSecure/auth`, not from memory.
- `.source` is generated from `content/docs` and `source.config.ts` by `fumadocs-mdx`. Don't edit it. The build script runs `fumadocs-mdx` first because Next.js can otherwise start before the folder exists: keep that order.
- Each docs page asks the GitHub API for its "last updated" date (`app/docs/[[...slug]]/page.tsx`). A build makes about 28 calls without a token, and GitHub allows 60 an hour per IP address. If a call is refused, the build fails: wait for the limit to reset.
- The docs layout is our own copy of the Fumadocs one, adapted: `components/layout`, `components/sidebar.tsx`, `components/ternsecure-sidebar.tsx` and the table of contents in `components/ui/toc*.tsx`. A Fumadocs upgrade does not update it.
- Git ignores every folder named `examples`.
- Third-party skills are not committed, because this repo is public. `skills-lock.json` pins them and `pnpm skills:install` installs them. Read a skill's `SKILL.md` before you add or update it.

## Run and check

- Node 22.20 or later, and the pnpm version in `package.json`. Run `pnpm install`, then `pnpm dev` for http://localhost:3000. No environment variables are needed.
- For UI work, run `pnpm skills:install` once and use the `shadcn` and `web-design-guidelines` skills. Add `vercel-react-best-practices` when the change affects performance.
- There is no CI and no test suite. Run `pnpm build` and `pnpm lint` once before every PR. The build also type-checks.
- `pnpm lint` already reports errors. Fix only the ones you introduced.
- Don't repeat checks that passed or add benchmarks unless asked. For a bug that's hard to reproduce, check as much as you need to.
- In the PR, say what you couldn't check.

## How we work

- The Jira ticket (project TAS) is the spec. One ticket per branch and per PR.
- Branch from an up-to-date `main`: `feature/TAS-<number>-<short-name>`, `fix/` for a bug, or `chore/` for docs, tooling and cleanup. Never commit to `main`.
- Commit messages and PR titles: `[TAS-<number>]: what changed`.
- Use `.github/pull_request_template.md`. List each ticket under Ticket(s) as `[TAS-<number>](https://lifesprintcare.atlassian.net/browse/TAS-<number>)`, and tick every type of change that applies.
- A Next.js, React or Fumadocs upgrade needs its own ticket. If `next dev` or `next build` recommends one, report it instead of doing it.
- Keep a PR to its ticket. If you find another problem, note it in the PR for a new ticket instead of fixing it.
- No Claude or other AI attribution in commits, PRs or comments.

## Limits

- Don't change Vercel settings, `.env` files or secrets unless the ticket is about them.
- Never put tokens, keys, `.env` values or user data in code, commits, logs or PR text.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
