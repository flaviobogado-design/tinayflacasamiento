import { motion } from 'framer-motion'
import HeartDivider from './HeartDivider.jsx'
import { couple, event, footer } from '../content.js'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-paper via-mist to-sky text-navy overflow-hidden">
      <div className="pad py-24 sm:py-32 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <HeartDivider width="w-10" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mt-10 max-w-2xl mx-auto font-display text-2xl sm:text-3xl italic text-navy/90"
        >
          {footer.message}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.15 }}
          className="mt-14 display text-[18vw] sm:text-[10vw] leading-none"
        >
          {couple.a} <span className="italic font-light">&amp;</span> {couple.b}
        </motion.h2>

        <p className="mt-10 eyebrow text-navy/55">{event.date} · {event.city}</p>
      </div>
    </footer>
  )
}
