/** The /music subview: the three ways to get ready-made music, then the custom work. */
export const brands = ['Netflix', 'Domino’s', 'Rip Curl', 'Cepsa', 'Nestea', 'CANADA', 'ESLAND']
export const vimeoProfile = 'https://vimeo.com/joelloopez'

export const music = {
  en: {
    title: 'Music.',
    tagline: 'Made for you, or ready to use.',
    body: 'I compose original scores for ads, games, film and events. And if you need music today, there are 300+ tracks and packs ready to license.',
    start: 'Start a project',
    listen: 'Listen to my work',
    work: 'Custom music.',
    brandsLabel: 'Composed for',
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
    listen: 'Escucha mi trabajo',
    work: 'Música a medida.',
    brandsLabel: 'Compuesta para',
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
 */
export const works = [
  { title: 'Netflix', meta: 'Grayskull', id: '262947557', hash: '9c8ac14fb1' },
  { title: 'Rip Curl', meta: { en: 'Men’s Anti-Series, Autumn 2017', es: 'Men’s Anti-Series, otoño de 2017' }, id: '253794767', hash: '40c2b8dc47' },
  { title: 'Domino’s', meta: { en: 'Original soundtrack', es: 'Banda sonora original' }, id: '447069300', hash: 'f324758a32' },
  { title: 'Cepsa', id: '403373432', hash: '41f85f7858' },
  { title: 'Nestea', meta: 'Refresca cuerpo y mente', id: '869078352', hash: '07bb27dc30' },
  { title: 'ESLAND', meta: 'Light Balance Show, 2024', id: '929479509', hash: 'af6e4b86fe' },
]
