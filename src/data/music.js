/** The /music subview, in the order of its tagline: music made for you, then the three ways to get it ready to use. */
export const brands = ['Netflix', 'Domino’s', 'Rip Curl', 'Cepsa', 'Nestea', 'CANADA', 'ESLAND']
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
 * `hash` is Vimeo's privacy hash, needed by the
 * player. `meta` is a title or `{ en, es }`; Cepsa's project name is pending.
 * `logo` is a one-colour SVG cropped to its ink, and `ratio` its width over height.
 */
export const works = [
  { title: 'Netflix', logo: { src: '/assets/brands/netflix.svg', ratio: 3.7 }, meta: 'Grayskull', id: '262947557', hash: '9c8ac14fb1' },
  { title: 'Rip Curl', logo: { src: '/assets/brands/rip-curl.svg', ratio: 2.02 }, meta: { en: 'Men’s Anti-Series, Autumn 2017', es: 'Men’s Anti-Series, otoño de 2017' }, id: '253794767', hash: '40c2b8dc47' },
  { title: 'Domino’s', logo: { src: '/assets/brands/dominos.svg', ratio: 5.34 }, meta: { en: 'Original soundtrack', es: 'Banda sonora original' }, id: '447069300', hash: 'f324758a32' },
  { title: 'Cepsa', logo: { src: '/assets/brands/cepsa.svg', ratio: 3.74 }, id: '403373432', hash: '41f85f7858' },
  { title: 'Nestea', logo: { src: '/assets/brands/nestea.svg', ratio: 1.26 }, meta: 'Refresca cuerpo y mente', id: '869078352', hash: '07bb27dc30' },
  { title: 'ESLAND', logo: { src: '/assets/brands/esland.svg', ratio: 7.95 }, meta: 'Light Balance Show, 2024', id: '929479509', hash: 'af6e4b86fe' },
]

/** The three the home shows. */
export const featuredWorks = works.filter((work) => ['Netflix', 'Rip Curl', 'ESLAND'].includes(work.title))
