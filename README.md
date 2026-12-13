# Joel Loopez — Original Music & Audio Services

React + Vite single-page site. Styling is plain CSS with custom properties layered
on top of the [Radix color scales](https://www.radix-ui.com/colors) — no CSS
framework, no CSS-in-JS.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the build locally
```

## Structure

```
index.html
src/
  main.jsx            React entry
  App.jsx             routes: home and subviews
  designs/            one page per .jsx + matching .css (home, Music, Studio, …)
  components/         shared pieces: logo, photo placeholders, icons
  data/               page copy, contact details, legal texts
  lib/                dance-floor audio for the Ecstatic Dance page
  styles/
    tokens.css        Radix imports + semantic design tokens
    global.css        reset, base elements, layout primitives
```

## Content edited in Sanity

Some content is edited by the client in Sanity Studio
([`studio-joel-loopez/`](studio-joel-loopez/), `npm run dev` there, on
http://localhost:3333). So far: the music packs on /music.

`npm run dev` and `npm run build` first run
[`scripts/sync-sanity.js`](scripts/sync-sanity.js), which copies that content
into `src/data/sanity/*.json`; the site imports it like any other data file.
Commit those JSON files: if Sanity cannot be reached, the build keeps the
committed copy. It needs `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`
(in `.env.local`, and in Vercel). Publishing in the Studio reaches the live
site in about a minute, through a webhook that redeploys Vercel.

To make another section editable, follow [docs/sanity.md](docs/sanity.md).

## Theming

All colors, spacing, radii and type sizes live as custom properties in
[`src/styles/tokens.css`](src/styles/tokens.css). Radix scales are imported there
(`--red-9`, `--gray-11`, …) and aliased to semantic names (`--accent-9`,
`--text-muted`, …) that components consume. Swap the imported scale — e.g.
`red-dark.css` → `crimson-dark.css` — to re-brand without touching components.

### Colour rhythm on long pages

Red (`--brand-red`) opens and closes a page: the hero and the contact block.
Black carries the content in between. When a page grows past those two red
bands, every extra full-width band uses **linen** (`--linen`, with
`--linen-ink` for headings and `--linen-muted` for body copy), never a third
red band. On linen, keep red to a single touch — the kicker or the primary
button (`.bo__btn`). On black sections, secondary labels (roles, captions) are
grey (`--text-subtle`), not red. The home's *Dance freely* band is the
reference.

## Design system

The brand's design system lives in Claude:
[Joel Loopez Design System](https://claude.ai/artifact/Jap9Ed2RBnodK3bqtxG94r).
It is built from this repo — tokens from `src/styles/tokens.css`, components
from `src/designs/Bold.jsx` and `src/components/`, assets from `public/assets/`
— and records the commit it was last synced from in its `github.md`. After
changing tokens, shared components or brand assets, re-sync it so new designs
made in Claude match the site.

## Content

Copy lives in [`src/data/`](src/data/): the home in `designs.js`, each subview
in its own file (`music.js`, `studio.js`, `dance.js`, `licensing.js`), contact
and social links in `site.js`. Drop real assets in `public/assets/` and
reference them as `/assets/…`. Missing photos render as `Placeholder` slots.

## Deploying to Vercel

[`vercel.json`](vercel.json) is preconfigured (Vite framework preset, `dist`
output). Only the routes in `App.jsx` are rewritten to `index.html`; any other
path returns a real 404 (`dist/404.html`, a copy of the app) so crawlers drop
old URLs. When you add a route, add it to the rewrite in `vercel.json` and to
`public/sitemap.xml`. Import the repo on Vercel, or:

```bash
npx vercel        # preview
npx vercel --prod # production
```
