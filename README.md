# Agus & Fla — 7.2.27

Invitación de boda cinematográfica, editorial, mobile-first.
React + Tailwind + Framer Motion + Lenis. Paleta inspirada en el cielo de la
foto de la propuesta — del azul suave al blanco.

## Empezar

```bash
# necesitás Node 18+
npm install
npm run dev
```

Abrí http://localhost:5173.

## Imágenes

Las fotos viven fuera de `src/`, en la carpeta `images/` en la raíz del
proyecto. Vite las descubre automáticamente — no hace falta tocar código
cuando agregás o sacás archivos.

```
images/
├── hero/
│   └── main.jpg          ← header full-screen
└── gallery/
    ├── 01-...jpg         ← orden alfabético / numérico
    ├── 02-...jpg
    └── ...
```

Extensiones soportadas: `.jpg .jpeg .png .webp .avif` (mayúsculas o minúsculas).
Si la carpeta de galería está vacía, la página muestra placeholders elegantes.
Más detalles en [`images/README.md`](./images/README.md).

## Editar contenido

Todo el copy, fechas, links, banco, hoteles y traslados viven en
**`src/content.js`**. No hace falta tocar componentes.

## Estructura

```
src/
├── App.jsx                  · composición + smooth scroll (Lenis)
├── content.js               · TODO el contenido editable
├── utils/
│   ├── ics.js               · genera el archivo de calendario
│   └── images.js            · auto-carga /images/hero + /images/gallery
└── components/
    ├── Nav.jsx              · menú overlay
    ├── MusicButton.jsx      · botón flotante de música
    ├── Hero.jsx             · cover romántico full-screen
    ├── Intro.jsx            · "Bienvenidos a nuestra boda"
    ├── Countdown.jsx        · cuenta regresiva live
    ├── Events.jsx           · Civil + Fiesta
    ├── Gallery.jsx          · galería editorial
    ├── Gift.jsx             · regalo / luna de miel + copiar al portapapeles
    ├── DressCode.jsx
    ├── RSVP.jsx             · botón a Google Forms
    ├── CalendarCTA.jsx      · descarga .ics
    ├── Music.jsx            · playlist colaborativa de Spotify
    ├── Info.jsx             · Hoteles + Traslados
    ├── Heading.jsx          · header de sección reutilizable
    └── Footer.jsx
```

## Deploy en Vercel

1. `git init && git add . && git commit -m "init"`
2. `vercel` (o conectar el repo desde el dashboard).
3. Framework detectado automáticamente desde `vercel.json` (Vite, build `npm run build`, output `dist`).
4. Cache largo para imágenes ya configurado en `vercel.json`.

## Notas de diseño

- **Tipografía**: Fraunces (serif editorial moderna) + Inter. Sin cursivas.
- **Paleta**: `bone / ivory / stone / ink` definida en `tailwind.config.js`.
- **Motion**: Lenis para smooth scroll, Framer Motion para reveals y parallax.
- **Texturas**: grain SVG sutil (`.grain` en `index.css`).
- **Reduced motion**: si el SO lo pide, Lenis y los reveals se desactivan.
- **Mobile-first**: todo pensado <640px primero, luego expande.

## RSVP

Se delega 100% al Google Form que pasaste. No se guardan datos en el front.
Cambiá el link en `src/content.js → rsvp.formUrl` cuando necesites.
