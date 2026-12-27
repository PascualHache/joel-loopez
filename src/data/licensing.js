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

export const sfxPacks = [
  { slug: 'sex-sounds-bundle', name: 'Sex Sounds Bundle', desc: { en: 'The full SFX library', es: 'La librería completa' }, price: 49 },
  { slug: 'sex-sounds-voices', name: 'Sex Sounds: Voices', desc: { en: 'Voice sound effects', es: 'Efectos de voz' }, price: 39 },
  { slug: 'sex-sounds-actions', name: 'Sex Sounds: Actions', desc: { en: 'Action sound effects', es: 'Efectos de acciones' }, price: 35 },
].map((p) => ({ ...p, href: SHOP + p.slug }))
const cheapestSfx = Math.min(...sfxPacks.map((p) => p.price))

/**
 * `options` are the three ways in, all with the same shape: what it is, one
 * fact, and what opens on a click. Their `id` is the anchor that opens them.
 */
export const licensing = {
  en: {
    title: 'Ready-made music, three ways.',
    options: [
      {
        id: 'licensing',
        glyph: 'catalog',
        title: 'Licensing',
        body: 'Single tracks from my catalog, for ads, video, games and film.',
        fact: '300+ tracks',
        open: 'See how it works',
      },
      {
        id: 'packs',
        glyph: 'origin',
        title: 'Music packs',
        body: 'Themed collections, loop-ready and licensed for commercial use.',
        fact: `${packs.length} packs, from ${euro(cheapest, 'en')}`,
        open: 'See the packs',
      },
      {
        id: 'sounds',
        glyph: 'listen',
        title: 'Sound packs',
        adult: true,
        body: 'Sexual sound effects for adult games and media.',
        fact: `${sfxPacks.length} packs, from ${euro(cheapestSfx, 'en')}`,
        open: 'See the sounds',
      },
    ],
    close: 'Close',
    steps: [
      { title: 'Find your track', body: 'Browse my catalog on the library you already use.' },
      { title: 'License it there', body: 'You buy it on the platform, under its own licence terms.' },
      { title: 'Can’t find it?', body: 'Tell me what you need and I’ll compose it for you.' },
    ],
    seePlatforms: 'See the platforms',
    custom: 'Ask for custom music',
    bundle: {
      title: 'All 12 music packs',
      body: '129 original tracks, every one loop-ready.',
      was: 'bought separately',
      cta: 'Get the bundle',
    },
    buy: 'Buy on itch.io',
    includes: 'What every music pack includes.',
    features: [
      { title: 'Seamless loops', body: 'For game levels and long scenes.' },
      { title: 'Short edits', body: '60, 30 and 15-second versions in most packs.' },
      { title: 'WAV, MP3 and OGG', body: '44.1 kHz, 16-bit stereo, for any engine or editor.' },
      { title: 'Commercial license', body: 'Free or paid projects. Credit is optional.' },
    ],
    platforms: 'Platforms where you’ll find my work.',
    platformsLabel: 'Music libraries',
  },
  es: {
    title: 'Música lista para usar, de tres formas.',
    options: [
      {
        id: 'licensing',
        glyph: 'catalog',
        title: 'Licencias',
        body: 'Temas sueltos de mi catálogo, para anuncios, vídeo, juegos y cine.',
        fact: 'Más de 300 temas',
        open: 'Ver cómo funciona',
      },
      {
        id: 'packs',
        glyph: 'origin',
        title: 'Packs de música',
        body: 'Colecciones temáticas, preparadas para loop y con licencia comercial.',
        fact: `${packs.length} packs, desde ${euro(cheapest, 'es')}`,
        open: 'Ver los packs',
      },
      {
        id: 'sounds',
        glyph: 'listen',
        title: 'Packs de sonidos',
        adult: true,
        body: 'Efectos de sonido sexuales para juegos y contenidos para adultos.',
        fact: `${sfxPacks.length} packs, desde ${euro(cheapestSfx, 'es')}`,
        open: 'Ver los sonidos',
      },
    ],
    close: 'Cerrar',
    steps: [
      { title: 'Encuentra tu tema', body: 'Busca en mi catálogo desde la librería que ya usas.' },
      { title: 'Consigue la licencia', body: 'Lo compras en la plataforma, con sus condiciones de licencia.' },
      { title: '¿No lo encuentras?', body: 'Cuéntame qué necesitas y lo compongo para ti.' },
    ],
    seePlatforms: 'Ver las plataformas',
    custom: 'Pide música a medida',
    bundle: {
      title: 'Los 12 packs de música',
      body: '129 temas originales, todos preparados para loop.',
      was: 'por separado',
      cta: 'Consigue la colección',
    },
    buy: 'Comprar en itch.io',
    includes: 'Qué incluye cada pack de música.',
    features: [
      { title: 'Loops sin cortes', body: 'Para niveles de juego y escenas largas.' },
      { title: 'Versiones cortas', body: 'De 60, 30 y 15 segundos en la mayoría de los packs.' },
      { title: 'WAV, MP3 y OGG', body: 'Estéreo a 44,1 kHz y 16 bits, para cualquier motor o editor.' },
      { title: 'Licencia comercial', body: 'En proyectos gratuitos o de pago. El crédito es opcional.' },
    ],
    platforms: 'Plataformas donde encuentras mi contenido.',
    platformsLabel: 'Librerías de música',
  },
}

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
