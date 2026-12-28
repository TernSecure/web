# TernSecure website

The source of [ternsecure.com](https://ternsecure.com): the home page and the documentation for [TernSecure Auth](https://github.com/TernSecure/auth). It is built with [Next.js](https://nextjs.org) and [Fumadocs](https://fumadocs.dev).

## Run it locally

You need Node 22.20 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. No environment variables are needed.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm build` | Generates the docs source and builds the site |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint |
| `pnpm skills:install` | Installs the coding agent skills pinned in `skills-lock.json` |

## Where things are

| Path | Contents |
|---|---|
| `content/docs` | The docs pages, in MDX |
| `content/docs/_partial` | Text shared by several docs pages |
| `app/docs/layout.tsx` | The docs sidebar links |
| `app/(home)` | The home page |
| `components` | The home page sections, the docs layout and the UI components |

## Add a docs page

1. Create an `.mdx` file in `content/docs`, with a `title` at the top:

   ```mdx
   ---
   title: My page
   ---
   ```

2. Add a link to it in the `navigation` array in `app/docs/layout.tsx`. The sidebar does not pick up new files by itself.

## Contribute

Open a pull request against `main`. Vercel builds a preview for each one, and merging deploys the site. The working rules are in [AGENTS.md](AGENTS.md).
