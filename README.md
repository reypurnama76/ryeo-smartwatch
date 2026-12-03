# Ryeo — smartwatch landing page (concept)

A concept product landing page by [MATRYX](https://itsmatryx.com). Ryeo is a fictional brand.

**Stack:** Astro, Lenis (smooth scroll), vanilla JS for scroll animations, self-hosted Space Grotesk + Inter.

## Sections
Hero (scroll zoom into the crown) · Look closer (lens) · Inside (exploded view) · Straps (wallpaper changes with strap) · Your day (rings) · Wear less (window reveal) · Specs · FAQ · Pre-order watch button

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build   # output in dist/
```

Deployed on Cloudflare Workers (static assets): build command `npm run build`, deploy command `npx wrangler deploy` (settings in `wrangler.jsonc`).
