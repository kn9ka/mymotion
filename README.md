# mymotion

Personal portfolio for [knyaka.dev](https://knyaka.dev), built with React 19,
React Router 8 framework mode, Vite 8, Tailwind CSS 4, and Framer Motion.

The app runs on Cloudflare Workers with server-side rendering. Cloudflare serves
the built JavaScript, CSS, fonts, and public files as static assets.

## Development

Use a supported Node.js release (22.23+, 24.22+, or 26.12+) and npm:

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
npx cf deploy --prebuilt --dry-run
```

Check `/` for the homepage, `/health` for a plain-text `200` response, and an
unknown path for the custom `404` page. Hashed files under `/assets/` use immutable
one-year caching.

## Deployment

Sign in to the Cloudflare account that owns the site, then deploy:

```bash
npx cf auth login
npm run deploy
```

The deploy script builds the app before uploading the Worker and static assets.
The deployment serves [knyaka.dev](https://knyaka.dev) and
[mymotion.kn9kaa.workers.dev](https://mymotion.kn9kaa.workers.dev). The Worker
name, compatibility date, logging, and domain settings are managed in
`cloudflare.config.ts`.

For CI, use `npm ci`, the verification commands above, and `npx cf deploy --prebuilt`.
Configure `CLOUDFLARE_API_TOKEN` as a CI secret and `CLOUDFLARE_ACCOUNT_ID` as a CI
variable for the intended account. The current app needs no runtime secrets,
database, or storage bindings.

The production domain must be an active zone in the same Cloudflare account.
Once a custom domain is configured, deploying also applies its domain settings;
Cloudflare manages the HTTPS certificate. Keep the previous host available until
the new deployment and domain have been checked.

## Error monitoring

Cloudflare Workers Logs and Issues collect server failures. View them under
**Workers & Pages → mymotion → Observability**. Issues automations, managed in
Cloudflare separately from deployment, email the account owner on a new issue
and when an issue returns after an hour of inactivity. Errors that happen only
in a visitor's browser are not collected.

## Project structure

```text
src/
  app/
    providers/        # theme and analytics
    routes/           # homepage, health endpoint, and 404
    root.tsx          # HTML document and application shell
  pages/              # homepage sections and 404 page
  shared/             # theme helpers and reusable UI
workers/
  app.ts              # Worker fetch handler delegating to React Router
cloudflare.config.ts # typed Worker deployment configuration
```

`.cloudflare/output/v1/` contains the deployable Worker bundle and static assets.
The Cloudflare Vite plugin 2 generates binding and runtime declarations in
`.cloudflare/types/` during development and builds. Regenerate Worker and route
types separately with `npm run cf-typegen`. Generated files in `.cloudflare/`
and `.react-router/` are local build artifacts.

React Router supplies the [default Web Streams server entry](https://reactrouter.com/changelog#v820) for this Workers app;
there is no custom `entry.server.tsx`. App-wide providers and the background live
in `src/app/root.tsx`.

Knip's React Router plugin still assumes the Node adapter when no custom server
entry exists. Its `@react-router/node` dependency report is ignored because this
app uses the framework's Web Streams entry.

## Other commands

- `npm run build:dev` — build in development mode.
- `npm run fmt` — format the project with oxfmt.
- `npm run upgrade-interactive` — interactively review dependency updates.

Local Worker variables belong in a gitignored `.dev.vars` file. Never put secrets
in `VITE_*` variables, which are included in the browser bundle.
