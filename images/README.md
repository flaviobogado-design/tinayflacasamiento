# /images

Home for all real photos. Files here are auto-loaded by `src/utils/images.js`
using Vite's `import.meta.glob` — no manifest, no code edits when you add or
remove images.

## Supported formats

`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` (case insensitive).

**HEIC is intentionally skipped** — most browsers can't render it. Convert
HEIC → JPG before dropping into the folders (Preview on macOS: Export As…).

## Hero

| Path                  | Used by              |
|-----------------------|----------------------|
| `hero/main.jpg`       | Fullscreen header    |

If the file is missing the hero shows a soft sky-gradient panel — never a
fake couple photo.

Recommended dimensions: **2000 × 2600** (portrait) or **2400 × 1600**
(landscape). Compress to ~300–600 KB for fast mobile load.

## Gallery

Drop any number of files into `gallery/`. Real photos only — the gallery
section hides itself if the folder is empty.

```
images/gallery/
├── 01-...jpg          ← chronological order, oldest first
├── 02-...jpg
├── ...
├── 08-ring.jpg        ← proposal/ring photos last
└── 09-...jpg
```

Files are sorted **numerically-aware** by filename. Prefix with `01-`, `02-`
etc. for precise control. The narrative we want:

1. Older / casual moments
2. Trips and shared memories
3. Progressively more emotional
4. Proposal / ring photo at the end

Recommended dimensions: 1400–1800 px on the long side. Mobile shows a snap
carousel, desktop a CSS-column masonry — both preserve each photo's natural
aspect ratio so faces are never cropped.

Hidden files: anything prefixed with `_` (e.g. `_review.png`) or `.` is
ignored, useful for staging photos you don't want public yet.

## Things to do (Qué hacer en Iguazú)

Optional. Drop landscape scenery photos into `things/` matching the order
of items in `src/content.js → things.items`:

```
images/things/
├── 01-cataratas-argentinas.jpg
├── 02-gran-aventura.jpg
├── 03-cataratas-brasileras.jpg
├── 04-parque-das-aves.jpg
└── 05-tres-fronteras.jpg
```

If a slot is empty, the card falls back to a seeded scenery placeholder
(non-couple) so the layout never breaks. Recommended dimensions: **1200 × 900**
landscape, 4:3.
