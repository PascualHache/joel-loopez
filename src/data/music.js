/** The /music subview: custom music for brands, games, film and events, and the licensing catalog. */
export const brands = ['Netflix', 'Domino’s', 'Rip Curl', 'Cepsa', 'Nestea', 'CANADA', 'ESLAND']
export const vimeoProfile = 'https://vimeo.com/joelloopez'

export const music = {
  en: {
    label: 'Music',
    title: 'Scored from scratch.',
    body: 'Original scores and music supervision for ads, games, film and events, composed in my studio in Barcelona — or 300+ ready-made tracks and packs to license today.',
    start: 'Start a project',
    license: 'License music',
    brandsLabel: 'Music for',
    and: '&',
    facts: [
      ['The ', 'ESLAND', ' soundtrack won the SAE Alumni Award for Audio in 2022.'],
      ['Trained at Berklee College of Music and SAE Institute.'],
    ],
    watch: 'Watch.',
    more: 'More on Vimeo',
    play: 'Play',
    close: 'Close video',
    open: 'Open on Vimeo',
  },
  es: {
    label: 'Música',
    title: 'Compuesta desde cero.',
    body: 'Bandas sonoras originales y supervisión musical para publicidad, videojuegos, cine y eventos, compuestas en mi estudio de Barcelona, o más de 300 temas y packs para licenciar hoy mismo.',
    start: 'Empieza un proyecto',
    license: 'Licencia música',
    brandsLabel: 'Música para',
    and: 'y',
    facts: [
      ['La banda sonora de ', 'ESLAND', ' ganó el SAE Alumni Award de Audio en 2022.'],
      ['Formación en Berklee College of Music y SAE Institute.'],
    ],
    watch: 'Mira y escucha.',
    more: 'Más en Vimeo',
    play: 'Reproducir',
    close: 'Cerrar el vídeo',
    open: 'Abrir en Vimeo',
  },
}

/**
 * The first one is featured. `hash` is Vimeo's privacy hash, needed by the
 * player. `meta` is a title or `{ en, es }`; Cepsa's project name is pending.
 */
export const works = [
  { title: 'Netflix', meta: 'Grayskull', id: '262947557', hash: '9c8ac14fb1' },
  { title: 'Rip Curl', meta: { en: 'Men’s Anti-Series, Autumn 2017', es: 'Men’s Anti-Series, otoño de 2017' }, id: '253794767', hash: '40c2b8dc47' },
  { title: 'Domino’s', meta: { en: 'Original soundtrack', es: 'Banda sonora original' }, id: '447069300', hash: 'f324758a32' },
  { title: 'Cepsa', id: '403373432', hash: '41f85f7858' },
  { title: 'Nestea', meta: 'Refresca cuerpo y mente', id: '869078352', hash: '07bb27dc30' },
  { title: 'ESLAND', meta: 'Light Balance Show, 2024', id: '929479509', hash: 'af6e4b86fe' },
]
