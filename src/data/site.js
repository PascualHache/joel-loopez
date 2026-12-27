export const contact = {
  phone: '+34 616101794',
  phoneHref: 'tel:+34616101794',
  email: 'joelopezesteves@gmail.com',
}

/**
 * Web3Forms access key: where the contact form's messages are emailed. It is
 * public by design, so it can live here. Pending from Joel (web3forms.com,
 * with the address above). While it is empty the form opens the visitor's mail app.
 */
export const contactFormKey = ''

/** `topics` in the order they are listed; links pick one with `data-topic`. */
export const contactForm = {
  en: {
    label: 'Contact',
    topic: 'What do you need?',
    topics: {
      project: 'Custom music',
      licensing: 'Licensing',
      production: 'Production',
      mentorship: 'Mentorship',
      dj: 'DJ set',
      other: 'Something else',
    },
    name: 'Name',
    email: 'Email',
    message: 'Message',
    hints: {
      project: 'What is it for, and when do you need it?',
      licensing: 'Which track or pack, and where will you use it?',
      production: 'Tell me about your song and where you are with it.',
      mentorship: 'Where are you now, and where would you like to get to?',
      dj: 'Date, place and kind of event.',
      other: 'Tell me.',
    },
    send: 'Send message',
    sending: 'Sending…',
    privacy: 'I only use this to answer you.',
    privacyLink: 'Privacy',
    sentTitle: 'Message sent.',
    sent: 'Thank you for writing. I’ll reply to your email.',
    again: 'Send another message',
    error: 'The message could not be sent. Try again in a moment, or write to me at',
    mail: 'Your mail app should be open with the message ready to send. If it isn’t, write to me at',
  },
  es: {
    label: 'Contacto',
    topic: '¿Qué necesitas?',
    topics: {
      project: 'Música a medida',
      licensing: 'Licencias',
      production: 'Producción',
      mentorship: 'Mentoría',
      dj: 'Sesión de DJ',
      other: 'Otra cosa',
    },
    name: 'Nombre',
    email: 'Correo electrónico',
    message: 'Mensaje',
    hints: {
      project: '¿Para qué es y cuándo la necesitas?',
      licensing: '¿Qué tema o pack, y dónde lo vas a usar?',
      production: 'Háblame de tu canción y de en qué punto está.',
      mentorship: '¿Dónde estás ahora y adónde te gustaría llegar?',
      dj: 'Fecha, lugar y tipo de evento.',
      other: 'Cuéntame.',
    },
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    privacy: 'Solo uso estos datos para responderte.',
    privacyLink: 'Privacidad',
    sentTitle: 'Mensaje enviado.',
    sent: 'Gracias por escribirme. Te responderé por correo.',
    again: 'Enviar otro mensaje',
    error: 'No se ha podido enviar el mensaje. Prueba otra vez en un momento o escríbeme a',
    mail: 'Se habrá abierto tu correo con el mensaje listo para enviar. Si no, escríbeme a',
  },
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
    menu: 'Menu',
    closeMenu: 'Close',
    language: 'Language',
    start: 'Start a project',
    servicesLabel: 'What I do',
    services: 'Explore my other services.',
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
    menu: 'Menú',
    closeMenu: 'Cerrar',
    language: 'Idioma',
    start: 'Empieza un proyecto',
    servicesLabel: 'Qué hago',
    services: 'Explora mis otros servicios.',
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
