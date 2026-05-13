import { motion } from 'framer-motion'
import Heading from './Heading.jsx'
import { galleryImages } from '../utils/images.js'
import { gallery as copy } from '../content.js'

// Film-strip carousel — uniform HEIGHT, natural aspect ratio per image.
// Photos are never cropped: each <img> uses `h-full w-auto`, so the parent
// <li> takes the image's intrinsic width. Multiple photos visible at once,
// horizontal snap scroll on every viewport. Memories laid out like a roll
// of film, oldest → ring at the end (controlled by filename order).
export default function Gallery() {
  if (!galleryImages.length) return null

  return (
    <section id="gallery" className="bg-cloud py-32 sm:py-48">
      <div className="pad">
        <Heading eyebrow={copy.eyebrow} title={copy.title} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 sm:mt-20 relative"
      >
        <ul
          className="no-scrollbar overflow-x-auto snap-x snap-mandatory flex gap-3 sm:gap-4 lg:gap-5 px-6 sm:px-10 lg:px-16"
          style={{
            scrollPaddingLeft: 'env(safe-area-inset-left, 1.5rem)',
            scrollPaddingRight: 'env(safe-area-inset-right, 1.5rem)',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {galleryImages.map((img, i) => (
            <li
              key={img.name + i}
              className="snap-start shrink-0 h-64 sm:h-80 md:h-[22rem] lg:h-[26rem]"
            >
              <figure className="relative h-full bg-mist/40 overflow-hidden">
                <img
                  src={img.src}
                  alt=""
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="block h-full w-auto max-w-none select-none transition-transform duration-[1400ms] ease-soft hover:scale-[1.02]"
                />
              </figure>
            </li>
          ))}
          {/* Trailing spacer so the last image can snap fully into view */}
          <li aria-hidden className="shrink-0 w-2 sm:w-6 lg:w-10" />
        </ul>

        {/* Soft edge fades into the page background */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 lg:w-20 bg-gradient-to-r from-cloud to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 lg:w-20 bg-gradient-to-l from-cloud to-transparent" />
      </motion.div>

      <p className="pad mt-8 eyebrow text-stone text-center">deslizá para recorrer →</p>
    </section>
  )
}
