import { motion } from 'framer-motion'
import HeartDivider from './HeartDivider.jsx'
import { calendar, event } from '../content.js'
import { buildICS, downloadICS } from '../utils/ics.js'

export default function CalendarCTA() {
  const onAdd = () => {
    const ics = buildICS({
      title: calendar.title_ics,
      description: calendar.description,
      location: calendar.location,
      startISO: event.startISO,
      endISO: event.endISO,
    })
    downloadICS(calendar.filename, ics)
  }

  return (
    <section id="calendar" className="bg-mist text-navy pad py-28 sm:py-40 text-center">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="eyebrow"
      >
        {calendar.eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.05 }}
        className="mt-6 display text-4xl sm:text-6xl"
      >
        {calendar.title}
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
        className="mt-10 max-w-md mx-auto text-navy/70"
      >
        {calendar.subtitle}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="mt-10"
      >
        <button
          onClick={onAdd}
          className="group inline-flex items-center gap-4 bg-navy text-cloud px-8 py-4 eyebrow hover:bg-navy/90 transition-colors duration-500"
        >
          <span aria-hidden>+</span>
          {calendar.cta}
        </button>
        <p className="mt-6 eyebrow text-stone">{event.longDate} · {event.city}</p>
      </motion.div>
    </section>
  )
}
