# Deploy to Vercel

This project is **TanStack Start** with SSR. The build emits a Vercel-native
output bundle that Vercel auto-detects — no `vercel.json` required.

## One-time setup

1. Push the repo to GitHub / GitLab / Bitbucket.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Other** (Vercel detects the build output automatically).
4. Click **Deploy**.

## Build settings (Vercel auto-detects these — only set if asked)

| Setting              | Value                |
| -------------------- | -------------------- |
| Install command      | `npm install`        |
| Build command        | `npm run build`      |
| Output directory     | `.vercel/output`     |
| Node.js version      | 20.x or 22.x         |

## Environment variables

None required for the current code. If you add any later:

- Client-readable values: prefix with `VITE_` (e.g. `VITE_API_URL`).
- Server-only secrets: no prefix (e.g. `STRIPE_SECRET_KEY`).
  Read them inside a `createServerFn().handler()` body — never at module scope.

Add them under **Project → Settings → Environment Variables** for the
Production / Preview / Development environments you need.

## Local verification

```bash
npm install
npm run build      # emits .vercel/output/
```

A clean build means it's ready to deploy.

## What's preserved

- SSR + hydration
- File-based routing (`src/routes/*`)
- All `head()` SEO metadata
- Dynamic `/sitemap.xml` (server route)
- `/robots.txt` (static, from `public/`)
- Server functions (`createServerFn`)

## Routing on refresh / deep links

Vercel serves every route through the SSR handler in `.vercel/output/functions`,
so refreshing on `/membership`, `/blog`, etc. works without any rewrite rules.
