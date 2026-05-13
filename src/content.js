// =====================================================================
//  Agus & Fla — single source of truth.
//  Edit any value here and the site updates everywhere.
// =====================================================================

export const couple = {
  a: 'Agus',
  b: 'Fla',
  monogram: 'A & F',
}

export const event = {
  date: '7.2.27',
  longDate: '7 de febrero de 2027',
  weekday: 'Domingo',
  startISO: '2027-02-07T19:00:00-03:00',
  endISO:   '2027-02-08T03:00:00-03:00',
  city: 'Iguazú · Misiones',
  venue: 'Grand Iguazú Hotel',
}

// ---------- Hero image framing ----------
// The hero is a split layout: photo panel on the LEFT (top on mobile),
// sky-gradient panel on the RIGHT (bottom on mobile) where the typography
// lives. These percentages anchor the photo inside its panel — keep them
// low on X so the subjects, which sit on the left of the proposal photo,
// stay visible after object-cover crops the right edge.
//   x: 0  = anchor left edge of photo to left edge of panel
//   y: 50 = vertical center
export const hero = {
  focus:        { x: 0,  y: 50 }, // desktop (photo column is tall + narrow)
  focusMobile:  { x: 12, y: 35 }, // mobile  (photo container is wider; slight top bias for faces)
}

// Images are auto-loaded from /images/hero and /images/gallery by
// src/utils/images.js. See that file for details.
export const imageFallback = (seed, w = 1600, h = 2000) =>
  `https://picsum.photos/seed/agusfla-${seed}/${w}/${h}`

// =====================================================================
//  Section copy
// =====================================================================

export const intro = {
  eyebrow: '01 · La invitación',
  title: 'Te invitamos a celebrar nuestra historia de amor',
  body:
    'Estamos muy felices por poder invitarte a ser parte de esta celebración. Para nosotros esto es un hito muy especial que nos vamos a acordar para toda la vida, así que si estás recibiendo esta invitación probablemente sea porque de alguna manera fuiste parte de nuestra historia. Gracias por tu tiempo, por viajar, por estar abierto a compartir y disfrutar con nosotros.',
}

export const countdown = {
  eyebrow: '02 · La fecha',
  title: 'Falta poco',
}

// ---------- Main wedding event (Fiesta) ----------
export const mainEvent = {
  eyebrow: '03 · La boda',
  weekday: 'Domingo',
  date: '7 de febrero de 2027',
  shortDate: '7.2.27',
  place: 'Grand Iguazú Hotel',
  city: 'Puerto Iguazú · Misiones',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Grand+Iguazu+Hotel+Puerto+Iguazú+Misiones',
  cta: 'Cómo llegar',
}

// ---------- Civil (subtle, secondary) ----------
export const civil = {
  eyebrow: 'También · Civil',
  date: '17 de diciembre · 14:00 hs',
  place: 'Beruti 3325',
  city: 'Palermo · Buenos Aires',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Beruti+3325+Palermo+Buenos+Aires',
}

export const gallery = {
  eyebrow: '04 · Nuestra historia',
  title: 'En el camino',
}

// ---------- Prewedding ----------
export const prewedding = {
  eyebrow: '05 · El sábado',
  title: 'Cocktail de bienvenida',
  date: 'Sábado 6 de febrero',
  time: '18:30 — 22:00 hs',
  place: 'Grand Iguazú Hotel',
  body:
    'El día previo a la ceremonia te invitamos a un cocktail en el Grand Iguazú Hotel, de 18:30 a 22 hs, para poder encontrarnos todos y empezar a vibrar esta fecha tan especial.',
}

// ---------- Info útil ----------
export const usefulInfo = {
  eyebrow: '06 · La guía',
  title: 'Info útil',
  intro:
    'Pequeños detalles que vale la pena saber antes de armar la valija y subirse al avión.',
  tips: [
    {
      icon: '🌴',
      title: 'El clima',
      body:
        'Iguazú es caluroso en febrero. Te recomendamos traer ropa cómoda y liviana. ¡Sumar un abanico al outfit no te va a venir mal!',
    },
    {
      icon: '🦟',
      title: 'OFF, el invitado oficial',
      body:
        'La fragancia oficial del fin de semana: el OFF!!! No te olvides de llevar el tuyo. Si vas en avión acordate que los aerosoles solo pueden ir en la valija despachada.',
    },
    {
      icon: '☀️',
      title: 'El sol misionero',
      body:
        'El sol en Misiones en febrero es lo más parecido al Caribe que vas a ver. No te confíes. Esenciales en la valija: protector solar y sombrero. No queremos insolaciones para el domingo 7.',
    },
  ],
}

export const howToArrive = {
  eyebrow: 'Cómo llegar',
  routes: [
    {
      from: 'Desde Buenos Aires',
      legs: [
        { icon: '✈️', detail: '1 h 50 min en avión' },
        { icon: '🚗', detail: '14 a 16 hs en auto' },
      ],
    },
    {
      from: 'Desde Posadas',
      legs: [
        { icon: '🚗', detail: '4 a 5 hs en auto' },
      ],
    },
  ],
  funnyNote:
    'Ojo 👀 los que van en auto: PROHIBIDO aprovechar la ruta para hablar de temas que no puedan solucionarse en el tiempo previsto. Una vez que llegan al hotel se van a ver las caras 24/7.',
  airport:
    'El aeropuerto de Iguazú (IGR) se encuentra aproximadamente a 20–30 minutos del hotel.',
}

export const hotelInfo = {
  eyebrow: 'Dónde nos quedamos',
  title: 'Grand Iguazú Hotel',
  body:
    'Nosotros nos vamos a hospedar en el Grand Iguazú Hotel a partir del 3/2/27. Nuestro sueño es que la mayor cantidad de invitados vaya llegando a medida que pueda y recibirlos con todo nuestro amor, aprovechando los días calurosos para estar en la pileta, tomar mate y charlar a más no poder.',
  bodyEn:
    'The hotel is located in one of the nicest areas of Puerto Iguazú, close to Hito de las Tres Fronteras, restaurants, bars and amazing views.',
  distance: [
    { icon: '🚗', detail: '5 min en auto' },
    { icon: '🚶', detail: '15–20 min caminando' },
  ],
  otherHotelsTitle: 'Otras opciones de hospedaje 🏨',
  otherHotels: [
    { name: 'Saint George Hotel' },
    { name: 'Amérian Portal del Iguazú' },
    { name: 'Airbnb · zona centro o Tres Fronteras' },
  ],
}

export const transport = {
  eyebrow: 'Cómo moverse 🚕',
  options: [
    { label: 'Taxi / Remis' },
    { label: 'Transfer' },
    { label: 'Uber o DiDi', detail: 'según disponibilidad' },
  ],
  note: 'Para aeropuerto, hotel y Cataratas recomendamos taxi o transfer.',
}

// ---------- Qué hacer en Iguazú ----------
export const things = {
  eyebrow: '07 · El destino',
  title: 'Qué hacer en Iguazú',
  intro: 'Si te tomás unos días extra, esto es lo que no nos perderíamos.',
  items: [
    {
      num: '01',
      title: 'Cataratas Argentinas',
      flag: '🇦🇷',
      seed: 'cataratas-ar',
      body: 'Pasarelas superiores e inferiores, y la Garganta del Diablo. Plan obligado.',
    },
    {
      num: '02',
      title: 'Gran Aventura',
      flag: '🚤',
      seed: 'gran-aventura',
      body: 'Lancha hasta los saltos. Te mojás de pies a cabeza y vale absolutamente la pena.',
    },
    {
      num: '03',
      title: 'Cataratas Brasileras',
      flag: '🇧🇷',
      seed: 'cataratas-br',
      body: 'La vista panorámica desde Brasil. Llevá pasaporte y salí temprano.',
    },
    {
      num: '04',
      title: 'Parque das Aves',
      flag: '🦜',
      seed: 'parque-aves',
      body: 'Tucanes, guacamayos y colibríes a centímetros tuyo. Una hora mágica.',
    },
    {
      num: '05',
      title: 'Hito de las Tres Fronteras',
      flag: '🌅',
      seed: 'tres-fronteras',
      body: 'Atardecer sobre Argentina, Brasil y Paraguay. Plan corto y precioso.',
    },
  ],
}

export const dressCode = {
  eyebrow: '08 · Vestimenta',
  title: 'Dresscode',
  text: 'Vestimenta formal, elegante.',
}

export const calendar = {
  eyebrow: '09 · Agenda',
  title: 'Agendá la fecha',
  subtitle: 'Guardalo en tu calendario para que ningún recordatorio te falle.',
  cta: 'Agregar al calendario',
  filename: 'agus-y-fla-7-2-27.ics',
  title_ics: 'Boda Agus & Fla',
  description: 'Nos casamos · Grand Iguazú Hotel, Iguazú, Misiones.',
  location: 'Grand Iguazú Hotel, Puerto Iguazú, Misiones, Argentina',
}

export const gift = {
  eyebrow: '10 · El regalo',
  title: 'Luna de miel',
  text:
    'Si querés acompañarnos con un regalo, podés colaborar con nuestra luna de miel. Mil gracias.',
  bank: {
    banco: '—',
    alias: '—',
    cbu: '—',
    titular: '—',
  },
}

export const rsvp = {
  eyebrow: '11 · Lo último',
  title: 'Confirmá que venís',
  text:
    'Esperamos que seas parte de esta gran celebración. Confirmanos tu asistencia antes del 15 de noviembre.',
  formUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSe9YQMx7pJ7roFnvzgB353ytHGRUEOI_339DoK6--8r9jtZwg/viewform',
  cta: 'Confirmar asistencia',
}

export const music = {
  // Section is hidden, but the floating button still links here.
  playlistUrl:
    'https://open.spotify.com/playlist/10ilvRLbTKDv9sdg0qC0br?si=0494abbfc2c24c8e',
  cta: 'Playlist',
}

export const footer = {
  message: 'Gracias por acompañarnos en este momento tan importante.',
}
