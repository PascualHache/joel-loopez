/** Licensing, part of /music: ready-made music and SFX packs, plus the catalog on other libraries. */
import packs from './sanity/musicPacks.json'

const SHOP = 'https://zoidberg-es.itch.io/'
/** Sanity stores prices as numbers: 39.9 reads "39.90 €", 39 stays "39 €". */
const euro = (price) => `${typeof price === 'number' && !Number.isInteger(price) ? price.toFixed(2) : price} €`

/** Edited by the client in Sanity Studio; see scripts/sync-sanity.js. */
export const musicPacks = packs.map((p) => ({ ...p, tag: `${p.tracks} tracks`, price: euro(p.price) }))
const cheapest = Math.min(...packs.map((p) => p.price))

export const licensing = {
  label: 'Licensing',
  title: 'Ready to drop in.',
  body: 'Music packs and sound effects for games, ads and video. Loop-ready, in WAV, MP3 and OGG, and licensed for commercial use.',
  bundle: {
    kicker: 'Game Music Collection',
    title: 'All 12 music packs',
    body: '129 original tracks, every one loop-ready.',
    price: euro('99.90'),
    was: euro('472.50'),
    href: `${SHOP}game-music-collection`,
    cta: 'Get the bundle on itch.io',
  },
  musicNote: `${musicPacks.length} packs, from ${euro(cheapest)} on itch.io`,
  sfxNote: 'A sexual sound-effects library for adult games and media, sold as voices, actions or the full bundle.',
  platformsNote: '300+ tracks on the libraries you already license from.',
}

export const sfxPacks = [
  { slug: 'sex-sounds-bundle', short: 'Bundle', name: 'Sex Sounds Bundle', desc: 'The full SFX library', price: '49' },
  { slug: 'sex-sounds-voices', short: 'Voices', name: 'Sex Sounds: Voices', desc: 'Voice sound effects', price: '39' },
  { slug: 'sex-sounds-actions', short: 'Actions', name: 'Sex Sounds: Actions', desc: 'Action sound effects', price: '35' },
].map((p) => ({ ...p, href: SHOP + p.slug, tag: 'SFX library', price: euro(p.price) }))

export const packFeatures = [
  { title: 'Seamless loops', body: 'Every track loops cleanly, for game levels and long scenes.' },
  { title: 'Short edits', body: '60, 30 and 15-second versions of each track in most packs, cut for ads and social.' },
  { title: 'WAV, MP3 and OGG', body: '44.1 kHz, 16-bit stereo files, ready for any engine or editor.' },
  { title: 'Commercial license', body: 'Use it in free or paid games, videos and other media, and edit it freely. Credit is optional.' },
]

export const libraries = [
  { name: 'AudioJungle', href: 'https://audiojungle.net/user/joel_loopez/portfolio' },
  { name: 'Envato Elements', href: 'https://elements.envato.com/es/user/Joel_Loopez' },
  { name: 'Motion Array', href: 'https://motionarray.com/browse/producer/joel-loopez/' },
  { name: 'Pond5', href: 'https://www.pond5.com/artist/joel_loopez' },
  { name: 'Jamendo', href: 'https://licensing.jamendo.com/es/catalogo?search=%22%40Joel%20Loopez%40%22' },
  { name: 'Fab (Unreal Engine)', href: 'https://www.fab.com/sellers/Joel%20Loopez' },
  { name: 'Unity Asset Store', href: 'https://assetstore.unity.com/publishers/48941' },
  { name: 'TunePocket', href: 'https://www.tunepocket.com/composer/joel-loopez/' },
  { name: 'Filmpac', href: 'https://filmpac.com/music/artists/A00194/joel-loopez/' },
  { name: 'AudioCrowd', href: 'https://en.audiocrowd.net/composers/368-joel-loopez' },
  { name: 'Houzi8', href: 'https://houzi8.com/musician/855712' },
  { name: 'itch.io', href: SHOP },
]
