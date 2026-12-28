# Agent rules for the TernSecure website

The public site of TernSecure: the home page and the product documentation. One Next.js app, with docs written in MDX and rendered by Fumadocs. The products themselves live in other repos: `TernSecure/auth`, `TernSecure/realtime-server`, and `kayp514/vogat` under `packages/` (realtime, chat, voice).

## Where the site is going

Decided in the [domain map spike](https://lifesprintcare.atlassian.net/wiki/spaces/ICII/pages/21692488). Not built yet:

- `ternsecure.com` is the overview: what TernSecure offers and links to each product.
- `docs.ternsecure.com/{auth,realtime,chat,voice}` is the documentation: one Fumadocs site, one section per product, one search.
- Both hosts are served by this app. Today both show the same pages, with the docs under `/docs`.
- `docs.ternsecure.com/<product>` paths, not a subdomain per product.

## Things the code doesn't make obvious

- Merging to `main` deploys to production. Only the maintainer merges.
- `docs.ternsecure.com` and `ternsecure.com` are the same deployment. A change to a layout, route or global style can affect both.
- Every `.mdx` file under `content/docs` becomes a public page, including those in `_partial`.
- The docs sidebar does not come from the files. It is the `navigation` list in `app/docs/layout.tsx`: a new page does not appear there until you add it.
- The build calls the GitHub API once per docs page for the "last updated" date (`lib/last-edit.ts`). If a request fails, the build passes and that page has no date. Set `GITHUB_TOKEN` to avoid GitHub's low limit for requests without a token. The owner and repo name are hard-coded there.
- `components/layout/`, `components/sidebar.tsx`, `components/root-toggle*.tsx` and `components/ui/toc*.tsx` are customized copies of Fumadocs components. Upgrading Fumadocs does not update them, and can break them.
- `.source/` is generated from `source.config.ts`. Don't edit it. `pnpm build` runs `fumadocs-mdx` first to create it: without that, a clean build with Next.js 16.5 sometimes fails.

## Frontend

- UI is shadcn/ui, Tailwind and Fumadocs UI. Do not add another component library.
- Use semantic theme tokens (`bg-background`, `text-muted-foreground`, `bg-primary`), not hex colors or palette classes like `bg-blue-500`. The home page adds its own variables in `app/globals.home.css`.
- Add components with the shadcn CLI: `pnpm dlx shadcn@latest add <component>`.
- Prefer Server Components. Add `"use client"` only for state, effects or browser APIs.
- Every page must work in light and dark mode, on a phone, and with the keyboard.

## Documentation

- Check every import, option and component against the product's repo before you publish it. For auth, that is the `main` branch of `TernSecure/auth`.
- The auth package is `@tern-secure/nextjs`. `@tern-secure-node/nextjs`, still in some pages, is wrong.
- Do not describe a feature as available before its package is on npm. Mark it as coming soon.
- Link to pages that exist: `pnpm check:links` fails on a broken internal link or heading.

## Agent skills

Custom skills we write go in `.claude/skills/` at the repo root and are committed.

## Run and check

- Node 24.15 or later, and the pnpm version in `package.json`. Run `pnpm install`, then `pnpm dev`. No environment variables are needed.
- Before every PR, run `pnpm build`, `pnpm check:links` (it reads the build output) and `pnpm lint`. There are no tests.
- CI runs the same three on every PR to `main` (`.github/workflows/ci.yml`).
- In the PR, say what you couldn't check. Add screenshots for a visual change, in light and dark mode.

## How we work

- The Jira ticket (project TAS) is the spec. One ticket per branch and per PR.
- Branch from an up-to-date `main`: `feature/TAS-<number>-<short-name>`, `fix/` for a bug, or `chore/` for docs, tooling and cleanup. Never commit to `main`.
- Commit messages and PR titles: `[TAS-<number>]: what changed`.
- Use `.github/pull_request_template.md`. List each ticket under Ticket(s) as `[TAS-<number>](https://lifesprintcare.atlassian.net/browse/TAS-<number>)`, and tick every type of change that applies.
- Keep a PR to its ticket. If you find another problem, note it in the PR for a new ticket instead of fixing it.
- No Claude or other AI attribution in commits, PRs or comments.

## Limits

- The repo and the site are public. Never put tokens, keys, `.env` values, customer names or internal links other than Jira and Confluence in code, content, commits or PR text.
- Don't change `.github/workflows/`, `.env` files or deployment settings unless the ticket is about them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
