# Click Tour

A Next.js App Router adaptation of the Click Tour travel site. The original page bodies are kept as HTML strings in `app/*.json`, rendered by the route components, and sanitized before insertion. Shared legacy styles and interactive behavior are served from `public/assets/`.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Routes: `/` (home), `/flight`, `/trip`, `/visa`, and `/agency`.

## Verify changes

```bash
npm test          # route interaction smoke tests
npm run typecheck # TypeScript validation
npm run build     # production build
npm start         # serve the production build
```

## Project notes

- `app/*/page.tsx` imports the corresponding static HTML string from `app/*.json`.
- `app/legacy-page.tsx` sanitizes that markup, loads `public/assets/js/script.js`, and initializes/cleans up page interactions when navigating between routes. Keep dependencies in `package.json`; the legacy initializer is intentionally safe when a route omits a feature's markup.
- Swiper is installed as an npm dependency and its styles are bundled by Next.js. Do not rely on scripts in the original standalone HTML `<head>`; that head is not rendered by the App Router.
- Add or update coverage in `tests/legacy-interactions.test.cjs` when changing route markup or shared interactions.
- The source HTML files at the repository root and `admin_agency/` are retained as legacy references; the current Next.js routes use the `app/` content and `public/assets/` resources.
