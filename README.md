# mymotion

Personal portfolio for [knyaka.dev](https://knyaka.dev), built with React 19,
React Router 7 framework mode, Vite 8, Tailwind CSS 4, and Framer Motion.

The app runs on Cloudflare Workers with server-side rendering. Cloudflare serves
the built JavaScript, CSS, fonts, and public files as static assets.

## Development

Use Node.js 22.19 or newer and npm:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. The Cloudflare Vite plugin runs server code in the
Workers runtime during development.

## Build and verify

```bash
npm run types
npm run lint
npm run lint:style
npm run knip
npm run build
npm run preview
```

`preview` serves the latest production build locally. Run `build` again after
changing application code or Worker configuration. To validate the deployment
bundle without publishing it:

```bash
npx wrangler deploy --dry-run
```

Check `/` for the homepage, `/health` for a plain-text `200` response, and an
unknown path for the custom `404` page. Hashed files under `/assets/` use immutable
one-year caching.

## Deployment

Sign in to the Cloudflare account that owns the site, then deploy:

```bash
npx wrangler login
npm run deploy
```

The deploy script builds the app before uploading the Worker and static assets.
The deployment serves [knyaka.dev](https://knyaka.dev) and
[mymotion.kn9kaa.workers.dev](https://mymotion.kn9kaa.workers.dev). The Worker
name, compatibility date, logging, and domain settings are managed in
`wrangler.jsonc`.

For CI, use `npm ci`, the verification commands above, and `npx wrangler deploy`.
Configure `CLOUDFLARE_API_TOKEN` as a CI secret and `CLOUDFLARE_ACCOUNT_ID` as a CI
variable for the intended account. The current app needs no runtime secrets,
database, or storage bindings.

The production domain must be an active zone in the same Cloudflare account.
Once a custom domain is configured, deploying also applies its domain settings;
Cloudflare manages the HTTPS certificate. Keep the previous host available until
the new deployment and domain have been checked.

## Project structure

```text
src/
  app/
    entry.server.tsx   # streaming SSR using Web Streams
    providers/        # theme and analytics
    routes/           # homepage, health endpoint, and 404
    root.tsx          # HTML document and application shell
  pages/              # homepage sections and 404 page
  shared/             # theme helpers and reusable UI
workers/
  app.ts              # Worker fetch handler delegating to React Router
wrangler.jsonc        # Worker deployment configuration
```

`build/client` contains static assets; `build/server` contains the Worker bundle
and generated deployment configuration. Generated files in `build/`,
`.react-router/`, `.wrangler/`, and `worker-configuration.d.ts` are local build
artifacts. Regenerate Worker and route types with `npm run cf-typegen`.

The Cloudflare Vite plugin stays on its maintained 1.x line for compatibility
with React Router 7's build layout. Moving to plugin 2.x and the `cf` CLI requires
a separate framework integration update.

## Other commands

- `npm run build:dev` — build in development mode.
- `npm run fmt` — format the project with oxfmt.
- `npm run upgrade-interactive` — interactively review dependency updates.

Local Worker variables belong in a gitignored `.dev.vars` file. Never put secrets
in `VITE_*` variables, which are included in the browser bundle.
