import { motion } from 'framer-motion'
import Heading from './Heading.jsx'
import { things } from '../content.js'
import { getThingImage } from '../utils/images.js'

// Visual editorial cards — each experience gets its own photo + caption.
// Mobile: single column. Tablet: 2. Desktop: 3.
export default function Things() {
  return (
    <section id="things" className="bg-mist pad py-32 sm:py-48">
      <Heading eyebrow={things.eyebrow} title={things.title} intro={things.intro} />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }}
        className="mt-16 sm:mt-20 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
      >
        {things.items.map((it, i) => (
          <Card key={it.num} item={it} index={i} />
        ))}
      </motion.div>
    </section>
  )
}

function Card({ item, index }) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] } },
      }}
      className="group flex flex-col"
    >
      <div className="relative overflow-hidden aspect-[4/3] bg-ink/5">
        <img
          src={getThingImage(index, item.seed)}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.05]"
        />
        <span aria-hidden className="absolute top-3 left-3 eyebrow text-bone bg-ink/35 backdrop-blur-sm px-2 py-1">
          {item.num}
        </span>
      </div>

      <div className="pt-5 sm:pt-6">
        <h3 className="display text-xl sm:text-2xl">
          {item.title}
          <span aria-hidden className="ml-2 text-base align-middle">
            {item.flag}
          </span>
        </h3>
        <p className="mt-3 text-ink/75 leading-relaxed text-[14px] sm:text-[15px]">
          {item.body}
        </p>
      </div>
    </motion.article>
  )
}
