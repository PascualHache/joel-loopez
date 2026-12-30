/**
 * Copies the content the client edits in Sanity Studio (studio-joel-loopez/)
 * into src/data/sanity/ as JSON, before every dev and build. The site then
 * imports it like any other data file: no fetching in the browser.
 *
 * If Sanity cannot be reached, the JSON already committed is kept, so a build
 * never breaks over it; it only fails when there is no copy at all.
 */
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'
import { loadEnv } from 'vite'

const OUT_DIR = new URL('../src/data/sanity/', import.meta.url)
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), 'VITE_SANITY_')
const config = {
  projectId: env.VITE_SANITY_PROJECT_ID,
  dataset: env.VITE_SANITY_DATASET ?? 'production',
}

const client = createClient({ ...config, apiVersion: '2026-10-01', useCdn: false })
const builder = createImageUrlBuilder(config)

/** itch.io covers are 630 × 500; hotspot crops keep that ratio. */
const cover = (image, width) =>
  builder.image(image).width(width).height(Math.round((width * 50) / 63)).fit('crop').auto('format').url()

/** Work covers are video frames, 16:9. */
const poster = (image, width) =>
  builder.image(image).width(width).height((width * 9) / 16).fit('crop').auto('format').url()

/** A bilingual field as `{ en, es }`: Spanish left empty reads in English; nothing at all is undefined. */
const bilingual = (text) => (text?.en ? { en: text.en, es: text.es || text.en } : undefined)

/** `https://vimeo.com/<id>/<hash>`: the hash is Vimeo's privacy key, which public videos may not have. */
const vimeo = (url) => {
  const [, id, hash] = url.match(/vimeo\.com\/(\d+)(?:\/([0-9a-f]+))?/)
  return { id, hash }
}

const sources = {
  works: {
    query: `*[_type == "work" && defined(poster.asset) && defined(url)] | order(orderRank) {
      _id, title, meta, url, length, featured, poster
    }`,
    shape: ({ _id, title, meta, url, length, featured, poster: image }) => ({
      _id,
      title,
      meta: bilingual(meta),
      ...vimeo(url),
      length,
      featured: Boolean(featured),
      poster: { src: poster(image, 1280), srcSet: `${poster(image, 640)} 640w, ${poster(image, 1280)} 1280w` },
    }),
  },
  libraries: {
    query: `*[_type == "library" && defined(href)] | order(orderRank) { _id, name, href }`,
    shape: (library) => library,
  },
  musicPacks: {
    query: `*[_type == "musicPack" && defined(cover.asset)] | order(orderRank) {
      _id, name, desc, tracks, price, href, cover
    }`,
    shape: ({ cover: image, ...pack }) => ({
      ...pack,
      cover: { src: cover(image, 630), srcSet: `${cover(image, 315)} 315w, ${cover(image, 630)} 630w` },
    }),
  },
  soundPacks: {
    query: `*[_type == "soundPack" && defined(desc.en)] | order(orderRank) { _id, name, desc, price, href }`,
    shape: ({ desc, ...pack }) => ({ ...pack, desc: bilingual(desc) }),
  },
}

async function sync(name, { query, shape }) {
  const file = new URL(`${name}.json`, OUT_DIR)
  try {
    if (!config.projectId) throw new Error('VITE_SANITY_PROJECT_ID is not set')
    const docs = await client.fetch(query)
    // An empty list means a type not seeded yet, never a section the client emptied on purpose.
    if (!docs.length) throw new Error('no published documents')
    await writeFile(file, `${JSON.stringify(docs.map(shape), null, 2)}\n`)
    console.log(`sanity: ${name}, ${docs.length} documents`)
  } catch (error) {
    if (!existsSync(file)) throw error
    console.warn(`sanity: ${name} not updated, keeping the committed copy (${error.message})`)
  }
}

await mkdir(OUT_DIR, { recursive: true })
for (const [name, source] of Object.entries(sources)) await sync(name, source)
