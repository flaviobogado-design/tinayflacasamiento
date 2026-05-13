import { motion } from 'framer-motion'
import { transport } from '../content.js'
import { SubHeader } from './HowToArrive.jsx'

export default function Transport() {
  return (
    <section id="transport" className="pad pt-16 sm:pt-24 pb-28 sm:pb-40">
      <div className="max-w-5xl mx-auto">
        <SubHeader eyebrow="Una vez allá" title={transport.eyebrow} />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
          className="mt-10 grid gap-4 md:grid-cols-3"
        >
          {transport.options.map((opt) => (
            <motion.li
              key={opt.label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="border border-ink/15 px-6 py-6 sm:py-8 flex flex-col items-start gap-1"
            >
              <span className="font-display text-xl sm:text-2xl">{opt.label}</span>
              {opt.detail && <span className="eyebrow text-stone">{opt.detail}</span>}
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 }}
          className="mt-10 text-ink/70 leading-relaxed max-w-2xl"
        >
          {transport.note}
        </motion.p>
      </div>
    </section>
  )
}
