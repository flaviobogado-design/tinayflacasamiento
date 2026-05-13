// =====================================================================
//  Image auto-loader
//  Anything dropped into /images/* is picked up at build time by Vite.
//
//   /images/
//     hero/main.jpg                ← single hero photo (no fallback)
//     gallery/01-...jpg            ← any number of real photos (no fallback)
//     things/01-cataratas.jpg      ← optional; placeholder seeds used if empty
//     */_review-...png             ← prefixed with "_" → hidden from site
//
//  HEIC files are skipped intentionally — most browsers can't render them.
//  Convert HEIC → JPG before dropping into the folders.
// =====================================================================

import { imageFallback } from '../content.js'

const heroMatches = import.meta.glob(
  '/images/hero/main.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' }
)

const galleryMatches = import.meta.glob(
  '/images/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' }
)

const thingsMatches = import.meta.glob(
  '/images/things/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' }
)

// ---------- Helpers ----------
function visible(path) {
  const name = path.split('/').pop()
  return name && !name.startsWith('_') && !name.startsWith('.')
}

function listFrom(matches) {
  return Object.entries(matches)
    .filter(([path]) => visible(path))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, url]) => ({ src: url, name: path.split('/').pop() }))
}

// ---------- Hero ----------
// Only real photos. If the file is missing, Hero.jsx renders a sky gradient
// placeholder — never a fake couple photo.
export const heroImage = Object.values(heroMatches)[0] ?? null

// ---------- Gallery ----------
// Real photos only. Empty folder → Gallery section hides itself.
export const galleryImages = listFrom(galleryMatches)

// ---------- Things to do ----------
// Real photos preferred; falls back to a seeded scenery placeholder so cards
// always render. These are NOT couple photos — they're landscape placeholders.
const realThings = listFrom(thingsMatches)
export function getThingImage(index, seed) {
  return realThings[index]?.src ?? imageFallback(`thing-${seed}`, 1200, 900)
}
