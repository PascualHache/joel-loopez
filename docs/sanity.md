# Moving content to Sanity

How a section of the site becomes editable by the client in Sanity Studio.
Music packs (`musicPack`) were the first, and they are the worked example: copy
what they do.

## How it works

```
Studio (client publishes)  ──webhook──▶  Vercel Deploy Hook  ──▶  npm run build
                                                                   │
                                     prebuild: scripts/sync-sanity.js
                                     Sanity API ──▶ src/data/sanity/<name>.json
                                                                   │
                                     src/data/<page>.js imports the JSON
```

- The site never fetches from Sanity in the browser. Content is copied to JSON
  at build time and imported like any other data file, so components keep
  reading plain objects.
- The JSON files are committed. If Sanity is unreachable, the sync keeps the
  committed copy and the build still passes.
- A publish reaches production in about a minute, through the webhook.

## Already set up: do not repeat

| Piece | Value |
|---|---|
| Sanity project | `cabiyw63` ("Joel Loopez"), dataset `production`, public |
| Studio code | [`studio-joel-loopez/`](../studio-joel-loopez/) (Sanity v6, TypeScript) |
| Hosted Studio | https://joelloopez.sanity.studio, `appId` already in `sanity.cli.ts` |
| CORS origins | `localhost:3333`, `localhost:5173`, `joel-loopez.vercel.app` |
| Vercel env vars | `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET` (all environments). The names keep the `VITE_` prefix on purpose: the owner chose it, do not rename them |
| Local env | the same two variables in `.env.local` |
| Vercel Deploy Hook | "Sanity publish", branch `main` |
| Sanity webhook | "Vercel deploy": create, update and delete, published documents only, **no filter**, so a new document type needs no webhook change |
| CLI login | `sanity` CLI is logged in on this machine, so `--with-user-token` works |

Check the webhook from the CLI token (it prints no secrets once `url` is dropped):

```bash
TOKEN=$(python3 -c "import json;print(json.load(open('$HOME/.config/sanity/config.json'))['authToken'])")
curl -s -H "Authorization: Bearer $TOKEN" https://api.sanity.io/v2021-10-04/hooks/projects/cabiyw63 \
  | python3 -c "import json,sys;[h.pop('url',0) for h in (d:=json.load(sys.stdin))];print(json.dumps(d,indent=1))"
```

## Adding a new content type

The other sections of /music followed the same steps: `work` (videos, with
images and bilingual text), `library` (plain links) and `soundPack`.

### 1. Schema

- Create `studio-joel-loopez/schemaTypes/<type>.ts`, modelled on
  [`musicPack.ts`](../studio-joel-loopez/schemaTypes/musicPack.ts).
- Field **titles and descriptions in Spanish** (the client edits in Spanish).
  Text that reads differently in each language uses `bilingualField`
  ([`bilingual.ts`](../studio-joel-loopez/schemaTypes/bilingual.ts)) and
  `bilingual()` in the sync, which falls back to English. `musicPack` is older
  and in English only: do not copy that part.
- Field names mirror the keys the page already uses (`name`, `desc`, `href`…),
  so the data module needs no renaming.
- Lists the client orders: add `orderRankField` + `orderRankOrdering`.
- Images: `type: 'image'`, `options: {hotspot: true}`, and give the expected
  size in the description.
- Prices and counts are `number`; the data module formats them.
- Register it in `schemaTypes/index.ts` and add it to the structure in
  `sanity.config.ts` (`orderableDocumentListDeskItem` for ordered lists,
  `S.documentTypeListItem` otherwise; a single page of copy is a singleton).

```bash
cd studio-joel-loopez && npx sanity schema validate && npx sanity build --yes && rm -rf dist
```

### 2. Seed the current content

Copy what is hardcoded today into Sanity with a **one-off script, kept in the
scratchpad, never committed**: once seeded, Sanity is the source of truth.

- Run it with `npx sanity exec <script>.mjs --with-user-token` from
  `studio-joel-loopez/`, using `getCliClient({apiVersion: '2026-10-01'})` from
  `sanity/cli`. The script has to sit inside `studio-joel-loopez/` so its
  imports resolve: put it in a temporary `scripts/` folder and delete it after.
- Snapshot the old data module first (`git show HEAD:src/data/x.js > …/x-original.mjs`).
  **Use `.mjs`**: importing an ESM `.js` from outside a `"type": "module"`
  package makes `sanity exec` hang silently.
- Deterministic ids, `<type>-<slug>`, written with `createOrReplace` in one
  transaction, so the script can run again without duplicating anything.
- Ordered lists: `orderRank` from `LexoRank.middle()` then `.genNext()` per
  item, in the current order (`lexorank` is in the Studio's `node_modules`).
- Images: use the **original files**, not screenshots or resizes. Download them
  (for itch.io, the page's `og:image`), check their size, upload with
  `client.assets.upload('image', buffer, {filename})` and reference
  `{_type: 'image', asset: {_type: 'reference', _ref: asset._id}}`.
- Run with a `timeout` and visible output, not piped through `tail`, so a hang
  shows up.

Check it landed:

```bash
curl -s "https://cabiyw63.api.sanity.io/v2024-01-01/data/query/production?query=count(*%5B_type%3D%3D%22<type>%22%5D)"
```

### 3. Sync it into the site

Add an entry to `sources` in [`scripts/sync-sanity.js`](../scripts/sync-sanity.js):

- `query`: GROQ for published documents, `order(orderRank)` when ordered.
- `shape`: turn each document into what the page needs. Build image URLs here
  (`builder.image(…).width().height().fit('crop').auto('format')`, plus a
  `srcSet`), so the browser never needs the Sanity client.

Then `npm run sync:sanity` writes `src/data/sanity/<name>.json`. A type with no
published documents keeps the committed copy, so code merged before seeding
does not empty a section (and deleting every document does not either).

### 4. Point the data module at the JSON

In `src/data/<page>.js`, replace the hardcoded array with the JSON import and
keep the export's name and shape, so the page components do not change:

```js
import packs from './sanity/musicPacks.json'

/** Edited by the client in Sanity Studio; see scripts/sync-sanity.js. */
export const musicPacks = packs.map((p) => ({ ...p, tag: `${p.tracks} tracks`, price: euro(p.price) }))
```

- Derive anything computed from the list (counts, "from X €") instead of
  leaving it hardcoded.
- Keep the file's typography exactly: prices use a no-break space before `€`
  (U+00A0). Byte-edit with care.
- If an image replaces a placeholder, keep its original ratio in CSS instead of
  cropping it.

### 5. Verify

- `npm run build`, then look at the section in a real browser at desktop and
  phone width. Headless Chrome needs an explicit scroll: hash links do not
  scroll in a headless screenshot.
- Update the "Content edited in Sanity" list in the [README](../README.md).

### 6. Ship

1. **Check the branch before every commit.** The owner merges PRs on GitHub and
   pulls `main` themselves; never assume you are still on the feature branch.
   Commit messages follow `[branch-name] …`.
2. Ask the owner before running `npx sanity deploy` from `studio-joel-loopez/`.
   It publishes the new schema to the hosted Studio and asks no questions,
   because the `appId` is set.
3. The PR merge to `main` deploys the site. After that, publishing in the
   Studio redeploys it through the webhook, with no further setup.

## Not yet done

- The client is not invited yet: the owner is testing the flow alone first.
  When asked: sanity.io/manage → Members → Invite, role **Editor**.
- The bundle copy in `src/data/licensing.js` ("All 12 music packs",
  "129 original tracks") is still hardcoded and does not follow the pack list.
