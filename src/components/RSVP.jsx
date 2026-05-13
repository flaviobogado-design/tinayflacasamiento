import { motion } from 'framer-motion'
import HeartDivider from './HeartDivider.jsx'
import { rsvp } from '../content.js'

export default function RSVP() {
  return (
    <section
      id="rsvp"
      className="text-navy pad py-32 sm:py-48 text-center bg-gradient-to-b from-mist via-cloud to-paper"
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="eyebrow"
      >
        {rsvp.eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.05 }}
        className="mt-6 display text-4xl sm:text-6xl"
      >
        {rsvp.title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mt-8 flex justify-center"
      >
        <HeartDivider />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.25 }}
        className="mt-10 max-w-xl mx-auto text-navy/70 leading-relaxed"
      >
        {rsvp.text}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="mt-12"
      >
        <a
          href={rsvp.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-4 bg-navy text-cloud px-10 py-5 eyebrow hover:bg-navy/90 transition-colors duration-500"
        >
          {rsvp.cta}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </motion.div>
    </section>
  )
}
