/** The /music subview, in the order of its tagline: music made for you, then the three ways to get it ready to use. */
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
 * `hash` is Vimeo's privacy hash, needed by the
 * player. `meta` is a title or `{ en, es }`.
 * `poster` is the video's cover on Vimeo, saved in public/assets/work/, and `length` its running time.
 */
export const works = [
  { title: 'Netflix', poster: 'work/netflix', length: '3:13', meta: 'Grayskull', id: '262947557', hash: '9c8ac14fb1' },
  { title: 'Rip Curl', poster: 'work/rip-curl', length: '0:48', meta: { en: 'Men’s Anti-Series, Autumn 2017', es: 'Men’s Anti-Series, otoño de 2017' }, id: '253794767', hash: '40c2b8dc47' },
  { title: 'Domino’s', poster: 'work/dominos', length: '0:20', meta: { en: 'Original soundtrack', es: 'Banda sonora original' }, id: '447069300', hash: 'f324758a32' },
  { title: 'Cepsa', poster: 'work/cepsa', length: '0:51', meta: 'Todo en casa', id: '403373432', hash: '41f85f7858' },
  { title: 'Nestea', poster: 'work/nestea', length: '0:20', meta: 'Refresca cuerpo y mente', id: '869078352', hash: '07bb27dc30' },
  { title: 'ESLAND', poster: 'work/esland', length: '3:12', meta: 'Light Balance Show, 2024', id: '929479509', hash: 'af6e4b86fe' },
]

/** The three the home shows. */
export const featuredWorks = works.filter((work) => ['Netflix', 'Rip Curl', 'ESLAND'].includes(work.title))
