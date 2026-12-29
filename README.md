# TernSecure website

The source of [ternsecure.com](https://ternsecure.com): the home page and the product documentation, at [docs.ternsecure.com](https://docs.ternsecure.com). It is built with [Next.js](https://nextjs.org) and [Fumadocs](https://fumadocs.dev).

## Run it locally

You need Node 24.15 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. No environment variables are needed.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the site |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint |
| `pnpm check:links` | Finds broken internal links in the last build |

## Where things are

| Path | Contents |
|---|---|
| `content/<product>` | The docs pages of each product, in MDX |
| `content/_partial` | Text shared by several docs pages. Not published |
| `lib/products.ts` | The list of services: name, docs, status and icon |
| `proxy.ts` | Which host shows what, and the redirects |
| `app/(docs)` | The docs pages |
| `app/docs` | The docs landing page |
| `app/(home)` | The home page and the page of each service |
| `components` | The menu, the footer, the home page sections and the UI components |

## Hosts

`docs.ternsecure.com` shows the docs and `ternsecure.com` shows the home page and a page per service. On localhost, the home page is at `/`, the services are at `/auth`, `/realtime`, `/chat` and `/voice`, the docs landing page is at `/docs`, and the docs of a product start at `/docs/auth`.

## Add a docs page

Create an `.mdx` file in the folder of the product, such as `content/auth/guides`, with a `title` at the top:

```mdx
---
title: My page
---
```

The sidebar picks it up by itself. To choose its position, add it to `pages` in the `meta.json` of that folder.

## Contribute

Open a pull request against `main`. Merging to `main` deploys to production. The working rules are in [AGENTS.md](AGENTS.md).
