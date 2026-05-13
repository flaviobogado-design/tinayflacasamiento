import { motion } from 'framer-motion'
import { dressCode } from '../content.js'

export default function DressCode() {
  return (
    <section id="dress" className="pad py-32 sm:py-48 text-center">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="eyebrow"
      >
        {dressCode.eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 display text-5xl sm:text-7xl"
      >
        {dressCode.title}
      </motion.h2>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25 }}
        style={{ transformOrigin: 'center' }}
        className="mt-10 mx-auto h-px w-12 bg-ink/25"
      />

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.35 }}
        className="mt-10 font-display italic text-xl sm:text-2xl text-ink/80"
      >
        {dressCode.text}
      </motion.p>
    </section>
  )
}
