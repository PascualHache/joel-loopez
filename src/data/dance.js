/**
 * The Ecstatic Dance subview: the visitor accepts the floor's agreements, then
 * the floor opens and each body part they wake adds a layer to the music.
 * `photos` are the alt texts of public/assets/ecstatic/.
 */

/** `id` is what the sound engine listens to; the button sits beside its part of the figure (% of the figure box). */
export const zones = [
  { id: 'cabeza', color: 'var(--papel)', x: 82, y: 9 },
  { id: 'brazos', color: 'var(--ocre)', x: 12, y: 27 },
  { id: 'pecho', color: 'var(--rojo-loopez)', x: 84, y: 40 },
  { id: 'caderas', color: 'color-mix(in srgb, var(--rojo-loopez) 45%, var(--ocre))', x: 14, y: 50 },
  { id: 'pies', color: 'color-mix(in srgb, var(--musgo) 70%, var(--papel))', x: 86, y: 80 },
]

/** Beats per minute; the labels are in each language's `tempos`. */
export const tempos = [84, 104, 122]

/** Joel lists each date here, with its sign-up form. */
export const eventsHref = 'https://linktr.ee/JoelLoopez'

export const newsletterHref = 'https://preview.mailerlite.io/forms/1834242/208188087829792426/share'

export const dance = {
  en: {
    photos: {
      dance: 'People dancing barefoot in a hall hung with coloured fabric, with disco-ball lights across the floor',
      energy: 'Joel Loopez dancing behind the decks, arms raised, in a warmly lit room with woven hangings and plants',
      dj: 'Joel Loopez at a DJ controller and laptop, headphones around the neck, in front of a woven wall hanging',
    },
    title: 'Ecstatic Dance.',
    taglineClosed: 'Before you step onto the floor.',
    taglineOpen: 'The floor is open.',
    leadClosed:
      'Ecstatic Dance is a free-movement gathering of about three hours, centred on what the body feels. What lets everyone let go is a handful of shared agreements. Tap them one by one to accept them and open the floor.',
    leadOpen:
      'There are no steps to learn here: the music comes in through the body. Touch a part and listen. The more energy you bring, the more people join you.',
    bringLabel: 'Bring',
    bring: ['Comfy clothes', 'Water', 'A change'],
    events: 'Upcoming events',
    hearNext: 'Hear about the next one',
    next: 'Ecstatic Dance with DJ Joel Loopez · next date to be announced',
    decks: {
      title: 'Behind the decks.',
      lead: 'Live DJ journeys for conscious dance gatherings, retreats and festivals.',
      body: 'Tell me the date, the place and the kind of event you have in mind.',
      cta: 'Book a DJ set',
    },
    newsletter: {
      title: 'Want to hear about the next Ecstatic Dance?',
      body: 'Subscribe to the newsletter and I’ll let you know the date and place of the next one.',
      cta: 'Subscribe to the newsletter',
    },
    agreementsTitle: 'The agreements.',
    agreements: [
      { title: 'No talking on the floor', desc: 'Words stay outside the dance space. If you need to talk, step out for a moment.' },
      { title: 'No choreography', desc: 'There are no right steps and nothing to learn. Your body decides how to move.' },
      { title: 'No judgement', desc: 'Not of others, not of yourself. Nobody here is watching to assess you.' },
      { title: 'Barefoot and comfortable', desc: 'Comfortable clothes, water at hand and something to change into: you will sweat.' },
      { title: 'No phones or photos', desc: 'So everyone can let go without feeling watched.' },
      { title: 'No alcohol or drugs', desc: 'The music is the journey. Come with a clear head.' },
      { title: 'Contact is optional', desc: 'Respect everyone’s space. A clear gesture, like bringing your hands together at your chest, is enough to say “not now”.' },
      { title: 'Your rhythm, your journey', desc: 'You can stop, rest, lie down or leave whenever you need to. That is dancing too.' },
    ],
    count: (n, total) => `${n} of ${total} agreements`,
    accepted: (total) => `${total} agreements accepted`,
    opening: 'The floor is opening…',
    openHint: 'Accept them all and the floor opens.',
    cardOn: 'Accepted',
    cardOff: 'Tap to accept',
    hide: 'Hide agreements',
    show: 'See agreements',
    floor: 'The floor.',
    headphones: 'Best with headphones.',
    floorLabel: 'The floor',
    zones: { cabeza: 'Head', brazos: 'Arms', pecho: 'Chest', caderas: 'Hips', pies: 'Feet' },
    tempo: 'Tempo',
    tempos: ['Slow', 'Medium', 'Intense'],
    silence: 'Full silence',
    /** Indexed by how much of the floor is dancing, from nobody to everyone. */
    moods: ['Waiting', 'Waking up', 'Letting go', 'Flying', 'A single pulse'],
    hints: {
      none: 'Touch a part of the body. The floor follows you.',
      some: (n) => `${n} of 5 body parts dancing. Add another or raise the tempo and see who joins in.`,
      body: 'The whole body is dancing. Go up to Intense to take the floor to its peak.',
      all: 'The whole body and the whole floor. This is what a single pulse sounds like.',
    },
  },
  es: {
    photos: {
      dance: 'Gente bailando descalza en una sala con telas de colores, con luces de bola de espejos por el suelo',
      energy: 'Joel Loopez bailando tras la mesa de mezclas, con los brazos en alto, en una sala de luz cálida con tapices y plantas',
      dj: 'Joel Loopez con una controladora de DJ y un portátil, auriculares al cuello, delante de un tapiz',
    },
    title: 'Ecstatic Dance.',
    taglineClosed: 'Antes de entrar a la pista.',
    taglineOpen: 'La pista está abierta.',
    leadClosed:
      'El Ecstatic Dance es un encuentro de baile libre de unas tres horas, centrado en lo que siente el cuerpo. Lo que permite soltarse son unos pocos acuerdos que todo el mundo comparte. Tócalos uno a uno para aceptarlos y abrir la pista.',
    leadOpen:
      'Aquí no hay pasos que aprender: la música entra por el cuerpo. Toca una parte y escucha. Cuanta más energía pongas, más gente se une a bailar contigo.',
    bringLabel: 'Qué traer',
    bring: ['Ropa cómoda', 'Agua', 'Ropa de recambio'],
    events: 'Próximos eventos',
    hearNext: 'Entérate de la próxima',
    next: 'Ecstatic Dance con DJ Joel Loopez · próxima fecha por anunciar',
    decks: {
      title: 'En la cabina.',
      lead: 'Viajes musicales en directo para encuentros de danza consciente, retiros y festivales.',
      body: 'Cuéntame la fecha, el lugar y el tipo de evento que tienes en mente.',
      cta: 'Reserva una sesión de DJ',
    },
    newsletter: {
      title: '¿Quieres enterarte del próximo Ecstatic Dance?',
      body: 'Suscríbete a la newsletter y te aviso de la fecha y el lugar de la próxima sesión.',
      cta: 'Suscríbete a la newsletter',
    },
    agreementsTitle: 'Los acuerdos.',
    agreements: [
      { title: 'Sin hablar en la pista', desc: 'Las palabras se quedan fuera del espacio de baile. Si necesitas hablar, sal un momento.' },
      { title: 'Sin coreografías', desc: 'No hay pasos correctos ni nada que aprender. Tu cuerpo decide cómo moverse.' },
      { title: 'Sin juicios', desc: 'Ni hacia los demás ni hacia ti. Aquí nadie mira para evaluar.' },
      { title: 'Descalzo y cómodo', desc: 'Ropa cómoda, agua a mano y una muda de recambio: se suda.' },
      { title: 'Sin móvil ni fotos', desc: 'Para que todo el mundo pueda soltarse sin sentirse observado.' },
      { title: 'Sin alcohol ni sustancias', desc: 'El viaje lo hace la música. Ven con la cabeza clara.' },
      { title: 'El contacto es opcional', desc: 'Respeta el espacio de cada cual. Un gesto claro, como juntar las manos en el pecho, basta para decir «ahora no».' },
      { title: 'Tu ritmo, tu viaje', desc: 'Puedes parar, descansar, tumbarte o salir cuando lo necesites. También es bailar.' },
    ],
    count: (n, total) => `${n} de ${total} acuerdos`,
    accepted: (total) => `${total} acuerdos aceptados`,
    opening: 'La pista se abre…',
    openHint: 'Cuando los aceptes todos, la pista se abre.',
    cardOn: 'Aceptado',
    cardOff: 'Toca para aceptar',
    hide: 'Ocultar acuerdos',
    show: 'Ver acuerdos',
    floor: 'La pista.',
    headphones: 'Mejor con auriculares.',
    floorLabel: 'La pista',
    zones: { cabeza: 'Cabeza', brazos: 'Brazos', pecho: 'Pecho', caderas: 'Caderas', pies: 'Pies' },
    tempo: 'Tempo',
    tempos: ['Lento', 'Medio', 'Intenso'],
    silence: 'Silencio total',
    moods: ['Esperando', 'Se despierta', 'Se suelta', 'Vuela', 'Un solo pulso'],
    hints: {
      none: 'Toca una parte del cuerpo. La pista te sigue.',
      some: (n) => `${n} de 5 partes del cuerpo bailando. Suma otra o sube el tempo y mira quién se une.`,
      body: 'Todo el cuerpo bailando. Sube a Intenso para llevar la pista a la cima.',
      all: 'Todo el cuerpo y toda la pista. Así suena un solo pulso.',
    },
  },
}
