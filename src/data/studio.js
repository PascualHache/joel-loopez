/**
 * The /the-studio subview: production for artists and mentorship, both from
 * La Floresta. Each offer's `id` is the anchor the hero links to.
 *
 * Three photos are still to shoot; a drawn Plate stands in for each:
 *   1. Exterior, wide: morning light through the canopy, the building small inside the forest.
 *   2. The instrument wall: guitars on the rack, keys and synths, mics on stands. Wide, so the room reads as full.
 *   3. By the window: an instrument or mic in the foreground, trees filling the window behind.
 */
export const studio = {
  en: {
    label: 'The Studio, La Floresta',
    title: 'A studio in the forest.',
    body: 'Produce your song or grow your career surrounded by trees, with every instrument within reach. In person in La Floresta, or remotely.',
    space: {
      label: 'The space',
      lead: 'A calm room, deep listening, and time to get it right.',
      body: [
        'My studio sits in La Floresta, surrounded by nature. Professional microphones, acoustic and electronic instruments and a wide arsenal of plugins are ready to adapt to your sound.',
        'Beyond the technical side, what matters most to me is the human connection: a close, respectful space where you can explore, express yourself and grow through the process.',
      ],
    },
    room: {
      title: 'In the room.',
      lead: 'Everything here is yours to play during the session. Pick it up, plug it in, record it.',
      gear: [
        ['Guitars', 'Acoustic and electric'],
        ['Keys and synths', 'Keyboards and synthesizers'],
        ['Microphones', 'For voice and instruments'],
        ['Monitoring', 'Near-field studio monitors'],
        ['Plugins', 'Virtual instruments and effects'],
        ['Records', 'A vinyl library for reference'],
      ],
    },
    offersTitle: 'Work with me.',
    offers: [
      {
        id: 'production',
        glyph: 'production',
        title: 'Production for Artists',
        body: 'Bring your song to life in my studio in La Floresta, or remotely.',
        points: [
          'Production and arrangement of your song',
          'Recording with the studio’s instruments and mics',
          'In person in La Floresta, or remotely',
        ],
        cta: 'Visit the studio',
        note: 'No pressure, no commitment.',
      },
      {
        id: 'mentorship',
        glyph: 'seed',
        title: 'Mentorship',
        body: 'For composers and producers building a professional career.',
        points: [
          'Guidance from a composer who scores for brands, games and film',
          'Licensing know-how from a catalog of 300+ tracks',
        ],
        cta: 'Ask about mentorship',
      },
    ],
  },
  es: {
    label: 'El estudio, La Floresta',
    title: 'Un estudio en el bosque.',
    body: 'Produce tu canción o haz crecer tu carrera entre árboles, con todos los instrumentos a mano. En persona en La Floresta, o a distancia.',
    space: {
      label: 'El espacio',
      lead: 'Una sala tranquila, escucha profunda y tiempo para hacerlo bien.',
      body: [
        'Mi estudio está en La Floresta, en plena naturaleza. Micrófonos profesionales, instrumentos acústicos y electrónicos y un amplio arsenal de plugins, listos para adaptarse a tu sonido.',
        'Más allá de la parte técnica, lo que más me importa es la conexión humana: un espacio cercano y respetuoso donde puedas explorar, expresarte y crecer durante el proceso.',
      ],
    },
    room: {
      title: 'En la sala.',
      lead: 'Todo lo que hay aquí es para que lo toques durante la sesión. Cógelo, enchúfalo, grábalo.',
      gear: [
        ['Guitarras', 'Acústicas y eléctricas'],
        ['Teclas y sintes', 'Teclados y sintetizadores'],
        ['Micrófonos', 'Para voz e instrumentos'],
        ['Escucha', 'Monitores de estudio de campo cercano'],
        ['Plugins', 'Instrumentos virtuales y efectos'],
        ['Discos', 'Una colección de vinilos de referencia'],
      ],
    },
    offersTitle: 'Trabaja conmigo.',
    offers: [
      {
        id: 'production',
        glyph: 'production',
        title: 'Producción para artistas',
        body: 'Da vida a tu canción en mi estudio de La Floresta, o a distancia.',
        points: [
          'Producción y arreglos de tu canción',
          'Grabación con los instrumentos y micros del estudio',
          'En persona en La Floresta, o a distancia',
        ],
        cta: 'Visita el estudio',
        note: 'Sin presión y sin compromiso.',
      },
      {
        id: 'mentorship',
        glyph: 'seed',
        title: 'Mentoría',
        body: 'Para compositores y productores que construyen una carrera profesional.',
        points: [
          'La guía de un compositor que trabaja para marcas, videojuegos y cine',
          'Experiencia en licencias con un catálogo de más de 300 temas',
        ],
        cta: 'Pregunta por la mentoría',
      },
    ],
  },
}
