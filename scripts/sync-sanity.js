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

const sources = {
  musicPacks: {
    query: `*[_type == "musicPack" && defined(cover.asset)] | order(orderRank) {
      _id, name, desc, tracks, price, href, cover
    }`,
    shape: ({ cover: image, ...pack }) => ({
      ...pack,
      cover: { src: cover(image, 630), srcSet: `${cover(image, 315)} 315w, ${cover(image, 630)} 630w` },
    }),
  },
}

async function sync(name, { query, shape }) {
  const file = new URL(`${name}.json`, OUT_DIR)
  try {
    if (!config.projectId) throw new Error('VITE_SANITY_PROJECT_ID is not set')
    const docs = await client.fetch(query)
    await writeFile(file, `${JSON.stringify(docs.map(shape), null, 2)}\n`)
    console.log(`sanity: ${name}, ${docs.length} documents`)
  } catch (error) {
    if (!existsSync(file)) throw error
    console.warn(`sanity: ${name} not updated, keeping the committed copy (${error.message})`)
  }
}

await mkdir(OUT_DIR, { recursive: true })
for (const [name, source] of Object.entries(sources)) await sync(name, source)
