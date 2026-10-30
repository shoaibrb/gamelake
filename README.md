# GameLake

Free browser games at [gamelake.com](https://gamelake.com). No downloads. No waiting. Just dive in.

## Stack

- Next.js (App Router) exported as a static site: plain HTML, CSS, JS and game files.
- Hosted on Cloudflare Pages; the domain is registered at Hostinger.
- Six languages from day one: English at `/`, plus `/es`, `/pt`, `/tr`, `/fr`, `/de`. Game URLs use the local search term, e.g. `/es/juegos/buscaminas/`, with hreflang tags and a multilingual sitemap.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Deploy (Cloudflare Pages)

| Setting | Value |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | 22 |

Every push to `main` deploys to production; other branches get preview URLs.

## Project layout

- `src/lib/i18n.ts`: languages, URL helpers and UI text per language.
- `src/lib/games.ts`: the game catalog with localized names and slugs.
- `src/lib/seo.ts`: canonical, hreflang and Open Graph metadata.
- `src/components/`: site shell, home page, game page, cards and placeholder cover art.
- `src/styles/globals.css`: GameLake brand tokens (Lake theme).
