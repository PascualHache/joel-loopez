/** The /music subview, in the order of its tagline: music made for you, then the three ways to get it ready to use. */
import worksJson from './sanity/works.json'

export const brands = ['Netflix', 'PokerStars', 'Domino’s', 'Rip Curl', 'Cepsa', 'Nestea', 'CANADA', 'ESLAND']
export const vimeoProfile = 'https://vimeo.com/joelloopez'

export const music = {
  en: {
    title: 'Music.',
    tagline: 'Made for you, or ready to use.',
    body: 'I compose original scores for ads, games, film and events. And if you need music today, there are 300+ tracks and packs ready to license.',
    start: 'Start a project',
    ready: 'Licensing and packs',
    work: 'Music made for you.',
    brandsLabel: 'Custom scores for',
    and: '&',
    facts: [
      'The ESLAND soundtrack won the SAE Alumni Award for Audio in 2022.',
      'Trained at Berklee College of Music and SAE Institute.',
    ],
    more: 'More on Vimeo',
    play: 'Play',
    close: 'Close video',
    open: 'Open on Vimeo',
  },
  es: {
    title: 'Música.',
    tagline: 'Hecha para ti, o lista para usar.',
    body: 'Compongo bandas sonoras originales para publicidad, videojuegos, cine y eventos. Y si necesitas música hoy, tienes más de 300 temas y packs listos para licenciar.',
    start: 'Empieza un proyecto',
    ready: 'Licencias y packs',
    work: 'Música hecha para ti.',
    brandsLabel: 'Compuesta a medida para',
    and: 'y',
    facts: [
      'La banda sonora de ESLAND ganó el SAE Alumni Award de Audio en 2022.',
      'Formación en Berklee College of Music y SAE Institute.',
    ],
    more: 'Más en Vimeo',
    play: 'Reproducir',
    close: 'Cerrar el vídeo',
    open: 'Abrir en Vimeo',
  },
}

/**
 * Edited by the client in Sanity Studio; see scripts/sync-sanity.js. `hash` is
 * Vimeo's privacy key, needed by the player when the video has one, and `meta`
 * an optional line under the title.
 */
export const works = worksJson

/** The home shows three: the ones marked in Sanity, or the first ones if none is. */
const featured = works.filter((work) => work.featured)
export const featuredWorks = (featured.length ? featured : works).slice(0, 3)
