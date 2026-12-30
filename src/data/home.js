/**
 * Home content. The page answers one question after another: what Joel does
 * (hero and clients) → what you can ask for (services) → is it good (work) →
 * who vouches for it (testimonials) → who is behind it (about) → what working
 * together is like (values) → get in touch (contact). The thread: the logo's loop opens
 * and closes every page, and each idea in between has its glyph.
 */

/**
 * Named clients carry more weight than platform logos, so they lead.
 * `scale` evens out logos whose mark fills less of the image height.
 */
export const clients = [
  { name: 'Netflix', logo: '/assets/brands/netflix.svg' },
  { name: 'PokerStars', logo: '/assets/brands/pokerstars.svg' },
  { name: "Domino's", logo: '/assets/brands/dominos_logo.png' },
  { name: 'CANADA', logo: '/assets/brands/canada_logo.png' },
  { name: 'ESLAND', logo: '/assets/brands/esland_logo.png', scale: 1.35 },
]

export const studioImage = '/assets/home/img-joelloopez-new-section.jpg'

/** The three subviews, in commercial priority. Each one gathers the services listed in `includes`. */
export const services = {
  en: [
    {
      title: 'Music',
      to: '/music',
      includes: 'Custom music · Licensing',
      glyph: 'custom-music',
      body: 'Original scores for ads, games, film and events — or 300+ ready-made tracks and packs to license today.',
    },
    {
      title: 'The Studio',
      to: '/the-studio',
      includes: 'Production · Mentorship',
      glyph: 'studio',
      body: 'Bring your song to life in my studio in La Floresta, or grow a professional career in music.',
    },
    {
      title: 'Ecstatic Dance',
      to: '/ecstatic-dance',
      includes: 'DJ sets',
      glyph: 'dance',
      body: 'Live DJ journeys for conscious dance gatherings, retreats and festivals.',
    },
  ],
  es: [
    {
      title: 'Música',
      to: '/music',
      includes: 'A medida · Licencias',
      glyph: 'custom-music',
      body: 'Bandas sonoras originales para publicidad, videojuegos, cine y eventos, o más de 300 temas y packs para licenciar hoy mismo.',
    },
    {
      title: 'El estudio',
      to: '/the-studio',
      includes: 'Producción · Mentoría',
      glyph: 'studio',
      body: 'Da vida a tu canción en mi estudio de La Floresta, o haz crecer tu carrera profesional en la música.',
    },
    {
      title: 'Ecstatic Dance',
      to: '/ecstatic-dance',
      includes: 'Sesiones de DJ',
      glyph: 'dance',
      body: 'Viajes musicales en directo para encuentros de danza consciente, retiros y festivales.',
    },
  ],
}

export const home = {
  en: {
    title: ['Music for', 'brands, games', '& film.'],
    lede: 'Original music in any genre, from acoustic to electronic. Made with you, in Barcelona.',
    clientsLabel: 'Music for',
    /** How Joel works, in his own words: close, humanist and conscious; versatile and contemporary. */
    values: {
      title: 'It starts by listening.',
      items: [
        {
          glyph: 'listen',
          title: 'Human and conscious',
          body: 'Calm sessions, deep listening and real care for the people behind every project.',
        },
        {
          glyph: 'together',
          title: 'Close',
          body: 'We work side by side, in the studio or remotely. You are part of the process from the first idea.',
        },
        {
          glyph: 'seed',
          title: 'Versatile and contemporary',
          body: 'Any genre, acoustic or electronic — for brands, games, film, artists and the dance floor.',
        },
      ],
    },
    work: {
      title: 'Listen to my work.',
      tagline: 'The ESLAND soundtrack won the SAE Alumni Award for Audio in 2022.',
      cta: 'More work',
    },
    quotesTitle: 'What clients say.',
    quotes: [
      {
        text: 'Working with Joel means the music is in good hands. He composed the ESLAND soundtrack — professional, sensitive and efficient. He turns any idea into sound.',
        name: 'Paco Chavinet',
        role: 'Creative Director at FanContent',
      },
      {
        text: "Pure talent, quick delivery, and the best vibes. Joel's a dream to work with.",
        name: 'Alex Gargot',
        role: 'Director at CANADA',
      },
      {
        text: 'Joel is really nice to work with. Thanks to his guidance our project came out perfect. Hoping we can work together again soon!',
        name: 'flxrence',
        role: 'Client on SoundBetter',
      },
    ],
    about: {
      title: 'About Joel.',
      tagline: 'Composer, producer, DJ. Barcelona.',
      body: "From my studio in La Floresta, surrounded by nature, I write for brands, games and artists. What matters most to me is the human connection — you're warmly invited to visit, no pressure, no commitment.",
      cta: 'See the studio',
      imageAlt: 'Joel Loopez in his studio',
    },
  },
  es: {
    title: ['Música para', 'marcas, juegos', 'y cine.'],
    lede: 'Música original en cualquier género, de lo acústico a lo electrónico. Hecha contigo, en Barcelona.',
    clientsLabel: 'Música para',
    values: {
      title: 'Todo empieza escuchando.',
      items: [
        {
          glyph: 'listen',
          title: 'Humano y consciente',
          body: 'Sesiones tranquilas, escucha profunda y cuidado de verdad por las personas que hay detrás de cada proyecto.',
        },
        {
          glyph: 'together',
          title: 'Cercano',
          body: 'Trabajamos codo con codo, en el estudio o a distancia. Formas parte del proceso desde la primera idea.',
        },
        {
          glyph: 'seed',
          title: 'Versátil y contemporáneo',
          body: 'Cualquier género, acústico o electrónico: para marcas, videojuegos, cine, artistas y la pista de baile.',
        },
      ],
    },
    work: {
      title: 'Escucha mi trabajo.',
      tagline: 'La banda sonora de ESLAND ganó el SAE Alumni Award de Audio en 2022.',
      cta: 'Más trabajos',
    },
    quotesTitle: 'Lo que dicen mis clientes.',
    quotes: [
      {
        text: 'Trabajar con Joel es saber que la música está en buenas manos. Compuso la banda sonora de ESLAND: profesional, sensible y eficiente. Convierte cualquier idea en sonido.',
        name: 'Paco Chavinet',
        role: 'Dirección creativa en FanContent',
      },
      {
        text: 'Puro talento, entregas rápidas y la mejor energía. Trabajar con Joel es un sueño.',
        name: 'Alex Gargot',
        role: 'Dirección en CANADA',
      },
      {
        text: 'Es un gusto trabajar con Joel. Gracias a sus consejos, nuestro proyecto quedó perfecto. ¡Ojalá volvamos a trabajar juntos pronto!',
        name: 'flxrence',
        role: 'Cliente en SoundBetter',
      },
    ],
    about: {
      title: 'Sobre Joel.',
      tagline: 'Compositor, productor, DJ. Barcelona.',
      body: 'Desde mi estudio en La Floresta, en plena naturaleza, compongo para marcas, videojuegos y artistas. Lo que más me importa es la conexión humana: ven a conocerlo cuando quieras, sin presión y sin compromiso.',
      cta: 'Conoce el estudio',
      imageAlt: 'Joel Loopez en su estudio',
    },
  },
}
