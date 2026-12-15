# Irio website (kudimbua.tech)

Landing page, privacy policy and "Try Irio" AI-chef demo for the Irio app.
It is built with Next.js (App Router) as a static export, and it is an installable PWA.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000 (service worker disabled in dev)
npm run build      # static site in ./out
npm start          # serve ./out locally to test the PWA / offline mode
```

Add `?mock` to the URL to preview the AI chef without calling the Edge Function.

## Layout

- `app/`: routes (`page.tsx`, `privacy/`), global CSS (`styles/`), `manifest.ts` (web app manifest)
- `components/`: nav, recipe showcase, particles and Jiko Mode easter egg, scroll effects, `try-irio/` widget
- `lib/`: page content and the ingredient catalogue
- `public/`: images, `irio.apk`, `CNAME`, `sw.js` (service worker)

## PWA

- The manifest comes from `app/manifest.ts` and is served at `/manifest.webmanifest`.
- `public/sw.js` handles caching. Pages are network-first with an offline fallback. Images and hashed build assets are cache-first.
- The APK and the AI chef request are never cached.
- Bump `VERSION` in `sw.js` to clear old caches.

## Deploy

`.github/workflows/deploy.yml` builds and publishes `./out` to GitHub Pages on every push to `main`.
In the repo settings, set **Pages → Source** to **GitHub Actions**.
