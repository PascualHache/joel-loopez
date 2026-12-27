/** Licensing, part of /music: ready-made music and SFX packs, plus the catalog on other libraries. */
import packs from './sanity/musicPacks.json'

const SHOP = 'https://zoidberg-es.itch.io/'
/** 39.9 reads "39.90 €" in English and "39,90 €" in Spanish; 39 stays "39 €". */
export const euro = (price, lang) => {
  const amount = Number.isInteger(price) ? `${price}` : price.toFixed(2)
  return `${lang === 'es' ? amount.replace('.', ',') : amount} €`
}

/** Edited by the client in Sanity Studio, in English; see scripts/sync-sanity.js. */
export const musicPacks = packs
const cheapest = Math.min(...packs.map((p) => p.price))

/**
 * Spanish for the packs' one-line descriptions, by their English text: when
 * the client rewrites one in Sanity it shows in English until it is added here.
 */
export const packDescEs = {
  'World and meditation moods': 'Ambientes étnicos y de meditación',
  'Happy, light game music': 'Música alegre y ligera para juegos',
  'Sci-fi, industrial electro, future metal': 'Ciencia ficción, electro industrial y metal futurista',
  'Orchestral scores for fantasy worlds': 'Música orquestal para mundos de fantasía',
  'Game Boy-style retro chiptune': 'Chiptune retro al estilo Game Boy',
  'Warm acoustic guitar songs': 'Temas cálidos de guitarra acústica',
  'Lo-fi beats for chill content': 'Ritmos lo-fi para contenido relajado',
  'Ambient for crafting sandbox games': 'Ambient para juegos sandbox de construcción',
  'Village and town levels': 'Niveles de aldeas y pueblos',
  'Wild west for your game': 'El salvaje oeste para tu juego',
  'Atmospheres for any project': 'Atmósferas para cualquier proyecto',
  'Urban moods, upbeat to lo-fi': 'Ambientes urbanos, de lo animado al lo-fi',
}

export const bundle = { price: 99.9, was: 472.5, href: `${SHOP}game-music-collection` }

export const licensing = {
  en: {
    label: 'Licensing',
    title: 'Ready to drop in.',
    body: 'Music packs and sound effects for games, ads and video. Loop-ready, in WAV, MP3 and OGG, and licensed for commercial use.',
    browse: 'Browse the packs',
    elsewhere: '300+ tracks on other platforms',
    bundle: {
      kicker: 'Game Music Collection',
      title: 'All 12 music packs',
      body: '129 original tracks, every one loop-ready.',
      was: 'bought separately',
      cta: 'Get the bundle on itch.io',
    },
    packs: 'Music packs.',
    musicNote: `${packs.length} packs, from ${euro(cheapest, 'en')} on itch.io`,
    buy: 'Buy on itch.io',
    sfx: 'Sound effects.',
    sfxTag: 'SFX library',
    sfxNote: 'A sexual sound-effects library for adult games and media, sold as voices, actions or the full bundle.',
    every: 'In every music pack.',
    features: [
      { title: 'Seamless loops', body: 'Every track loops cleanly, for game levels and long scenes.' },
      { title: 'Short edits', body: '60, 30 and 15-second versions of each track in most packs, cut for ads and social.' },
      { title: 'WAV, MP3 and OGG', body: '44.1 kHz, 16-bit stereo files, ready for any engine or editor.' },
      { title: 'Commercial license', body: 'Use it in free or paid games, videos and other media, and edit it freely. Credit is optional.' },
    ],
    also: 'Also on.',
    platformsNote: '300+ tracks on the libraries you already license from.',
    platformsLabel: 'Music libraries',
  },
  es: {
    label: 'Licencias',
    title: 'Lista para usar.',
    body: 'Packs de música y efectos de sonido para videojuegos, anuncios y vídeo. Preparados para loop, en WAV, MP3 y OGG, y con licencia de uso comercial.',
    browse: 'Ver los packs',
    elsewhere: 'Más de 300 temas en otras plataformas',
    bundle: {
      kicker: 'Game Music Collection',
      title: 'Los 12 packs de música',
      body: '129 temas originales, todos preparados para loop.',
      was: 'por separado',
      cta: 'Consigue la colección en itch.io',
    },
    packs: 'Packs de música.',
    musicNote: `${packs.length} packs, desde ${euro(cheapest, 'es')} en itch.io`,
    buy: 'Comprar en itch.io',
    sfx: 'Efectos de sonido.',
    sfxTag: 'Librería de efectos',
    sfxNote: 'Una librería de efectos de sonido sexuales para juegos y contenidos para adultos. Se vende por voces, por acciones o completa.',
    every: 'En todos los packs.',
    features: [
      { title: 'Loops sin cortes', body: 'Todos los temas se repiten sin saltos, para niveles de juego y escenas largas.' },
      { title: 'Versiones cortas', body: 'Versiones de 60, 30 y 15 segundos de cada tema en la mayoría de los packs, para anuncios y redes.' },
      { title: 'WAV, MP3 y OGG', body: 'Archivos estéreo a 44,1 kHz y 16 bits, listos para cualquier motor o editor.' },
      { title: 'Licencia comercial', body: 'Úsala en juegos, vídeos y otros medios, gratuitos o de pago, y edítala con libertad. El crédito es opcional.' },
    ],
    also: 'También en.',
    platformsNote: 'Más de 300 temas en las librerías con las que ya trabajas.',
    platformsLabel: 'Librerías de música',
  },
}

export const sfxPacks = [
  { slug: 'sex-sounds-bundle', name: 'Sex Sounds Bundle', short: { en: 'Bundle', es: 'Completa' }, desc: { en: 'The full SFX library', es: 'La librería completa' }, price: 49 },
  { slug: 'sex-sounds-voices', name: 'Sex Sounds: Voices', short: { en: 'Voices', es: 'Voces' }, desc: { en: 'Voice sound effects', es: 'Efectos de voz' }, price: 39 },
  { slug: 'sex-sounds-actions', name: 'Sex Sounds: Actions', short: { en: 'Actions', es: 'Acciones' }, desc: { en: 'Action sound effects', es: 'Efectos de acciones' }, price: 35 },
].map((p) => ({ ...p, href: SHOP + p.slug }))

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
