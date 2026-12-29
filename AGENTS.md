# Agent rules for the TernSecure website

The public site of TernSecure: the home page and the product documentation. One Next.js app, with docs written in MDX and rendered by Fumadocs. The products themselves live in other repos: `TernSecure/auth`, `TernSecure/realtime-server`, and `kayp514/vogat` under `packages/` (realtime, chat, voice).

## How the site is laid out

Decided in the [domain map spike](https://lifesprintcare.atlassian.net/wiki/spaces/ICII/pages/21692488):

- `ternsecure.com` is the overview: what TernSecure offers and links to each product.
- `docs.ternsecure.com/{auth,realtime,chat,voice}` is the documentation: one Fumadocs site, one section per product, one search.
- `docs.ternsecure.com/<product>` paths, not a subdomain per product.
- Both hosts are served by this app. `proxy.ts` chooses by host name. Link without a host.
- `/auth`, `/realtime`, `/chat` and `/voice` are two pages each: on `ternsecure.com` the page about the service (`app/(home)/services/[slug]`), and on `docs.ternsecure.com` the first page of its docs. From the site, link to the docs with `/docs/<product>`. Deeper pages, such as `/auth/guides/theme`, are always docs.
- On any other host (localhost, Vercel previews) the site is at `/` and `/<product>`, the docs landing page is at `/docs`, and the first docs page of a product is at `/docs/<product>`. There, a docs link to `/auth` opens the page about the service.

## Things the code doesn't make obvious

- Merging to `main` deploys to production. Only the maintainer merges.
- `docs.ternsecure.com` and `ternsecure.com` are the same deployment. A change to a layout, route or global style can affect both.
- Each product is a folder in `content/`. Every `.mdx` file in it becomes a public page and appears in the sidebar by itself. `content/_partial` holds text shared by several pages, and is not published.
- `meta.json` in a folder sets its title, icon and page order. Keep `"..."` in `pages`: it stands for the pages that are not listed. `sidebarTitle` in a page sets a shorter name for the sidebar.
- `lib/products.ts` is the one list of services (name, address, docs, status, icon). The menu, footer, home page, service pages and docs read it.
- `lib/services/<product>.tsx` is the text and code of a service page. The layout is shared: a new service page needs only a content file, added to `lib/services/index.ts`. Its quick start repeats the installation guide of the docs, so change both.
- Every page has a title, a description and a canonical address in its `metadata`. The image of a shared link comes from `lib/social-image.tsx`. Each host has its own sitemap: `app/(home)/site/sitemap.ts` and `app/sitemap.ts`.
- To add a product, add it to `lib/products.ts` and add its folder with a `meta.json` that has `"root": true`.
- Old `/docs/...` addresses redirect permanently to `/auth/...`. If you move or rename a page, add a redirect.
- The build calls the GitHub API once per docs page for the "last updated" date (`lib/last-edit.ts`). If a request fails, the build passes and that page has no date. Set `GITHUB_TOKEN` to avoid GitHub's low limit for requests without a token. The owner and repo name are hard-coded there.
- The docs layout comes from Fumadocs. Don't copy its components into this repo to change them: use its options and slots.

## Frontend

- UI is shadcn/ui, Tailwind and Fumadocs UI. Do not add another component library.
- Use semantic theme tokens (`bg-background`, `text-muted-foreground`, `bg-primary`), not hex colors or palette classes like `bg-blue-500`. All of them are in `app/globals.css`, for the site and the docs, with one color per service and the colors of code.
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
