# graphland.dev

The Graphland website. It is built with [TanStack Start](https://tanstack.com/start) and Vite, and runs on Cloudflare Workers.

## Run it

```bash
bun install
cp .env.example .env   # only needed for payments, invoices and the contact form
bun run dev            # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `bun run build` | Checks the content, builds the site and writes the public pages as HTML into `dist/client` |
| `bun run preview` | Runs that build in the Workers runtime |
| `bun run deploy` | Builds and deploys |
| `bun run typecheck`, `bun run lint` | TypeScript and ESLint |
| `bun run content:check` | Checks `src/data/content` and counts the words |
| `bun run og` | Draws the share images and icons again, after a new post or case study |

## Where things are

- `src/data/content`: every product, service, post and case study. There is no database. `scripts/content.ts` checks the folder and compiles it.
- `src/routes`: one file for each address. The page's loader picks what it needs from the content, on the server.
- `src/routes/api`: orders, invoice payments, the payment webhook, the contact form.
- `src/components`: the design system. See it at `/design-system`.
- `src/server.ts`: old addresses and security headers. Files get the same headers from `public/_headers`.

Files named `*.server.ts` never reach the browser. The build fails if one is imported there.

## Settings

The names are in `.env.example`. In production they are variables and secrets of the Worker, read while it runs and not during the build.
