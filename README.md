# Youssef Ashraf — portfolio site, readable React source

**This is not the original project.** The original source of youssefashraf-portfolio.pages.dev was never found: there is no project folder, no repository and no archive of it anywhere we can reach. What is in here is the published build, taken apart and written back out as a normal Vite + React project.

It renders the same page, pixel for pixel, as the site that is live today.

## Where it came from

The live site is a single-page Vite build:

| file | size | sha256 |
| --- | --- | --- |
| `index.html` | 395 B | `b2239bc10c636f3c…` |
| `assets/index-Bv24Qz.js` | 198,993 B | `59718d8d7e672186…` |
| `assets/index-pTz1Gs1P.css` | 6,680 B | `4d55ef6d9b2c5420…` |

The JS bundle is React 18.3.1, production build, plus the page itself. `npm run build` here produces a stylesheet with the same sha256 as the deployed one (`4d55ef6d9b2c5420…`), and image files with the same Vite hashes (`p024-BlUrlzs9.jpg`, `w_site-BWFB6lII.png` and so on).

Taken from `https://youssefashraf-portfolio.pages.dev/` on 30 December 2026. The deployment serves that shell for every path, has no source maps, no `robots.txt`, no `sitemap.xml` and no manifest, so the bundle is the only artifact of the project that exists.

## How it was extracted

1. The JS bundle was formatted with Prettier (`index-Bv24Qz.js` → 11,170 readable lines).
2. The asset table was read off the bundle's own `new URL("p024-BlUrlzs9.jpg", import.meta.url)` calls, which gave the file name of every image before Vite added its hash.
3. The content arrays (`E0`, `N0`, `_0`, `P0`, `Ql`, `Kl`, `bl`, `Hi`) were lifted out of the bundle by bracket matching and evaluated as plain data, then written to `src/data/` with the same field names and the same order.
4. The components were rewritten as JSX from the bundle's `jsx()` / `jsxs()` calls. Markup, class names, text, keys, `loading` attributes and the section filters are the same as in the build — the sampling helper (`spread`) and the long exclusion lists are copied as they are.
5. `src/styles.css` is the deployed stylesheet, byte for byte (Prettier-formatted only).
6. The 256 images were downloaded from the live site and renamed back to their pre-hash names (`p024-BlUrlzs9.jpg` → `p024.jpg`), so Vite produces the same hashed names again.

## What is in here

```
index.html
vite.config.js          base: './' — the deployed site uses ./assets/... paths
src/
  main.jsx              createRoot, no StrictMode (same as the published build)
  App.jsx               page order: cover, index, 4 design sections, video, live sites, games, contact
  styles.css
  components/           Shell, Cover, PageIndex, Section, Card, Link, VideoSection, LiveSitesSection, GamesSection, Contact
  data/                 identity.js, websites.js, cards.js, challenge.js, sections.js, videos.js, liveSites.js, games.js
  assets/               256 images, as served
```

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # dist/, same output shape as the deployed site
```

## Verification

The local build and the live site were rendered in headless Chrome at 1440×900 and at 390×844 (2× pixel density), scrolled through so every lazy image loaded, then compared:

- page height: 16,506 px desktop and 40,285 px mobile, identical on both;
- DOM: 648 nodes in each, every tag, class and text string identical, zero differences;
- screenshots: **byte-identical** (`md5` matches on both viewports), and a pixel diff reports 0 differing pixels.

## Notes and known gaps

- **Fonts.** No webfonts are used or bundled. The display face is `Georgia, "Times New Roman", serif` and the body face is the system stack (`-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial`). Nothing here carries a font licence, because no font files are shipped.
- **60 pieces render, 271 sit in the pools.** The build samples each pool down to a fixed count (24 website pages, 20 cards) and skips a long list of titles by name. Those lists are reproduced exactly, so the same pieces appear in the same order.
- **`badge` is dead.** Every item carries a `badge` field, and the card component accepts it but never renders it — as in the published build.
- **The content itself is not labelled.** The website and card pools include concept mockups for named real organisations (Irish GAA and hockey clubs, UK and Irish schools and childcare centres, Australian sports clubs) sitting next to his Egyptian client work, with no "concept" or "sample" label anywhere on the page. That is how the live site is; this rebuild does not change it.
- **The Instagram link is out of date.** The contact block points at `instagram.com/soo_goo116`; the account is now `y.ashraf.design`.
- **The site says "Updated 24 December 2026".** Some caches still serve an older build ("101 pieces · Updated 21 December 2026") with different section names.
- **No favicon, robots.txt or sitemap** — the deployment returns the app shell for every path, including those.
