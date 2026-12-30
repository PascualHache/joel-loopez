# Joel Loopez — Original Music & Audio Services

React + Vite single-page site. Styling is plain CSS with custom properties built on
a seven-colour palette (see [Theming](#theming)) — no CSS framework, no
CSS-in-JS.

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
  components/         shared pieces: logo, glyphs, sound loop, icons
  data/               page copy in English and Spanish, contact details, legal texts
  lib/                languages, motion, dance-floor audio, useMode (day / night)
  styles/
    tokens.css        palette, day / night modes, semantic design tokens
    global.css        reset, base elements, layout primitives
```

## Two languages

English lives at `/…` and Spanish at `/es/…`, with the same paths. Every copy
module in `src/data/` exports `{ en, es }`; components read theirs with
`useCopy(…)` and build links with `localize(path, lang)`
([`src/lib/i18n.js`](src/lib/i18n.js)). Titles and descriptions are in
`src/data/meta.js`. A new page needs its route in `App.jsx`, both rewrites in
`vercel.json` and both URLs in `public/sitemap.xml`.

What comes from Sanity has a field per language, and Spanish left empty shows in
English. The music packs are the exception: they are in English only, their
Spanish descriptions are in `packDescEs` (`src/data/licensing.js`), and a text
missing there shows in English.

## Glyphs and motion

The thread: the logo's loop (`SoundLoop`) opens the home and closes every page,
and in between each idea has its glyph, drawn as you reach it. Motion uses GSAP
([`src/lib/motion.js`](src/lib/motion.js)) and is declared in the markup with
`data-reveal` (`lines`, `group`) and `data-parallax`; `<Glyph draw boil>` draws
a glyph and keeps its line alive. With reduced motion, everything is simply there.

The logo's O's are the same red as the bands, so on them they go white, and get
their red back where there is noche: the home's bar on hover (on the subviews it
stays red), and the phone menu. The
first time someone lands on the home, it opens in noche and the red is born from
one of the O's (`useIntro`); to see it again, delete `introSeen` from
sessionStorage and reload.

The Ecstatic Dance floor (`src/designs/DanceFloor.jsx`) is a canvas in the same
line: a dancer made of strings, one stroke per body part, among ferns that
unroll as they join in. It reads the clock of `src/lib/danceAudio.js` to stay on
the beat, and never writes to it.

## Content edited in Sanity

Some content is edited by the client in Sanity Studio
([`studio-joel-loopez/`](studio-joel-loopez/), `npm run dev` there, on
http://localhost:3333). So far, all on /music:

- **Música hecha para ti** (`work`): the videos, and which three the home shows
- **Licencias** (`library`): the music libraries
- **Music packs** (`musicPack`)
- **Packs de sonidos** (`soundPack`)

Headings, the brands line, the licensing steps and the bundle are still in
`src/data/`.

`npm run dev` and `npm run build` first run
[`scripts/sync-sanity.js`](scripts/sync-sanity.js), which copies that content
into `src/data/sanity/*.json`; the site imports it like any other data file.
Commit those JSON files: if Sanity cannot be reached, the build keeps the
committed copy. It needs `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`
(in `.env.local`, and in Vercel). Publishing in the Studio reaches the live
site in about a minute, through a webhook that redeploys Vercel.

To make another section editable, follow [docs/sanity.md](docs/sanity.md).

## Theming

All colours, spacing, radii and type sizes live as custom properties in
[`src/styles/tokens.css`](src/styles/tokens.css). Components consume semantic
names (`--bg`, `--text-muted`, `--accent-text`, …), never hex values.

### Palette: seven colours in three levels

The "Cuaderno de campo" direction uses seven colours. Each has **one tone**,
the same by day and by night; only where it is applied changes.

| Level | Token | Hex | Use |
| --- | --- | --- | --- |
| Primary | `--rojo-loopez` | `#a10d22` | The logo red: bands, the current service cell, primary buttons |
| Primary | `--papel` | `#e7e2d7` | Day background; text on red and musgo |
| Primary | `--noche` | `#121610` | Day text; night background |
| Secondary | `--musgo` | `#4b5a3a` | Strong surfaces (`--surface-strong`), e.g. the licensing bundle card |
| Secondary | `--ocre` | `#b9893f` | Highlights; accent text by night |
| Tertiary | `--tierra` | `#3d3934` | Muted text and strong borders by day; borders by night |
| Tertiary | `--piedra` | `#b5b0a3` | Borders by day; muted text and strong borders by night |

There is no second red: `--accent-10` is the same red, and hovers change
something else (a fill swaps to `--inverse-bg`, a title underlines).
Surfaces (`--bg-elevated`, `--surface`, `--surface-hover`) are mixes of the
same colours: 4 %, 7 % and 12 % of noche over papel by day, of papel over
noche by night.

### Two modes

`data-mode` on an element sets how the palette is applied inside it:

- **`dia`** (default, on `<html>`): papel background, noche text, tierra for
  muted text, piedra borders, red accent text, red focus ring.
- **`noche`**: noche background, papel text, piedra for muted text, tierra
  borders, ocre accent text, papel focus ring.

The `/ecstatic-dance` page switches the whole document to `noche` with
`useMode('noche')` ([`src/lib/useMode.js`](src/lib/useMode.js)), which returns
it to `dia` on leaving. A section can also carry `data-mode="noche"` on its
own, as the home's *Listen to my work* band and the video viewer do.

### Contrast rules

- Red is never text on noche (2.3:1): only a fill or a thick stroke. Use
  `--accent-text`, which turns ocre by night.
- Ocre is never text on papel.
- Text on red or musgo is always papel (`--on-accent`, `--on-surface-strong`).

### Colour rhythm on long pages

Red (`--brand-red`) opens and closes a page: the header band and the contact
block. In between, every section is cut from the next with the shared classes
in `src/styles/global.css`: `.sec` alone is papel, `.sec[data-band]` is tinted
with `--surface`, and `data-band="musgo"` is the strong one (the home's
testimonials). Alternate them; two plain sections in a row get a rule. A
**noche** band (`data-band="noche" data-mode="noche"`) is where the work to
listen to lives, on the home and on `/music`; there is never a third red band.
Each section opens with a direct title (`.bo__h2`), with no rule or label above
it. Inside a band, keep red to a single touch — the primary button (`.bo__btn`)
or the current service cell — and set kickers in `--accent-text`. Secondary labels (roles,
captions) use `--text-subtle`, not red.

Every subview ends with the same three-service box (`ServicesSection`): the
service you are on is filled in red and marked "You are here".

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
and social links in `site.js`, along with the contact form
(`src/components/ContactForm.jsx`): a link to it picks its topic with
`data-topic`, and `contactFormKey` is the Web3Forms key that emails Joel each
message. Without a key it opens the visitor's mail app instead. Drop real
assets in `public/assets/` and reference them as `/assets/…`. The
photos of the studio and of Ecstatic Dance are cropped, two-width WebP files in
`public/assets/studio/` and `public/assets/ecstatic/`, shown with
`src/components/Photo.jsx`. The covers
of the work videos are uploaded to Sanity and served from its CDN, so nothing
loads from Vimeo until someone presses play.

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
