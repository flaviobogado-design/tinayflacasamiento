import { motion } from 'framer-motion'
import { howToArrive } from '../content.js'

export default function HowToArrive() {
  return (
    <section id="how-to-arrive" className="pad py-16 sm:py-24">
      <div className="max-w-5xl mx-auto">
        <SubHeader eyebrow="Iguazú" title={howToArrive.eyebrow} />

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {howToArrive.routes.map((route, i) => (
            <motion.div
              key={route.from}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-ink/15 pt-6"
            >
              <p className="eyebrow text-stone">{route.from}</p>
              <ul className="mt-4 space-y-2">
                {route.legs.map((leg, j) => (
                  <li key={j} className="flex items-center gap-4 font-display text-xl sm:text-2xl">
                    <span aria-hidden className="text-lg w-7 inline-flex justify-center">{leg.icon}</span>
                    <span>{leg.detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="callout mt-16 max-w-3xl border-l-2 border-ink/30 pl-6 text-ink/80"
        >
          {howToArrive.funnyNote}
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-10 text-ink/70 leading-relaxed max-w-2xl"
        >
          {howToArrive.airport}
        </motion.p>
      </div>
    </section>
  )
}

export function SubHeader({ eyebrow, title, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
    >
      <p className={`chapter-mark ${light ? 'text-bone/55' : 'text-stone'}`}>{eyebrow}</p>
      <h3 className={`mt-3 display text-3xl sm:text-4xl ${light ? 'text-bone' : ''}`}>{title}</h3>
    </motion.div>
  )
}
