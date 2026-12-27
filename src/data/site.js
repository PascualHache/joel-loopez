export const contact = {
  phone: '+34 616101794',
  phoneHref: 'tel:+34616101794',
  email: 'joelopezesteves@gmail.com',
}

export const social = [
  { id: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/artist/3l7zH3g5Z7QnHAiIYKZu6u' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/joel__loopez/' },
  { id: 'soundcloud', label: 'SoundCloud', href: 'https://soundcloud.com/joelloopez' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@joelloopez1550' },
]

/** The frame every page shares: header, service index and contact block. */
export const site = {
  en: {
    home: 'Joel Loopez — home',
    navLabel: 'Primary',
    nav: [
      { label: 'Home', to: '/' },
      { label: 'Music', to: '/music' },
      { label: 'The Studio', to: '/the-studio' },
      { label: 'Ecstatic Dance', to: '/ecstatic-dance' },
    ],
    language: 'Language',
    start: 'Start a project',
    servicesLabel: 'What I do',
    services: 'My other services.',
    here: 'You are here',
    contactTitle: ['Let’s create', 'something', 'together.'],
    contactNote: 'Tell me about your idea. No pressure, no commitment.',
    location: 'Barcelona, Spain',
    privacy: 'Privacy',
    legal: 'Legal',
    updated: 'Last updated:',
    cover: {
      kicker: 'New website',
      title: ['Work in', 'progress'],
      lede: 'Original music, sound design and studio sessions from Barcelona. The new site is on its way — in the meantime, get in touch.',
    },
  },
  es: {
    home: 'Joel Loopez — inicio',
    navLabel: 'Principal',
    nav: [
      { label: 'Inicio', to: '/' },
      { label: 'Música', to: '/music' },
      { label: 'El estudio', to: '/the-studio' },
      { label: 'Ecstatic Dance', to: '/ecstatic-dance' },
    ],
    language: 'Idioma',
    start: 'Empieza un proyecto',
    servicesLabel: 'Qué hago',
    services: 'Mis otros servicios.',
    here: 'Estás aquí',
    contactTitle: ['Creemos', 'algo', 'juntos.'],
    contactNote: 'Cuéntame tu idea. Sin presión y sin compromiso.',
    location: 'Barcelona, España',
    privacy: 'Privacidad',
    legal: 'Aviso legal',
    updated: 'Última actualización:',
    cover: {
      kicker: 'Nueva web',
      title: ['Web en', 'camino'],
      lede: 'Música original, diseño sonoro y sesiones de estudio desde Barcelona. La nueva web está en camino; mientras tanto, escríbeme.',
    },
  },
}
