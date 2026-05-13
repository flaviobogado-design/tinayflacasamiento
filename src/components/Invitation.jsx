import { motion } from 'framer-motion'
import HeartDivider from './HeartDivider.jsx'
import { intro, mainEvent, civil, event } from '../content.js'

// Single editorial card that combines: emotional intro paragraph (left) +
// Nuestra boda / Civil details (right). Collapses three previous sections
// (intro + main event + civil) into one editorial block.
export default function Invitation() {
  return (
    <section id="invitation" className="pad py-32 sm:py-48">
      {/* Top header — only the title + heart, eyebrow lives on the right card */}
      <div className="text-center max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="display text-3xl sm:text-5xl lg:text-6xl text-balance"
        >
          {intro.title}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 }}
          className="mt-10"
        >
          <HeartDivider />
        </motion.div>
      </div>

      <div className="mt-16 sm:mt-20 grid md:grid-cols-12 gap-12 md:gap-16 max-w-6xl mx-auto">
        {/* Left — emotional paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="md:col-span-6"
        >
          <p className="text-ink/75 leading-[1.85] text-[15px] sm:text-base max-w-md mx-auto md:mx-0 text-center md:text-left">
            {intro.body}
          </p>
        </motion.div>

        {/* Right — Nuestra boda (primary) + Civil (subtle) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="md:col-span-6 md:pl-12 md:border-l border-ink/15"
        >
          <EventBlock
            eyebrow="Nuestra boda"
            primary
            rows={[
              { icon: 'calendar', value: `${mainEvent.weekday} ${mainEvent.date}` },
              { icon: 'clock', value: '19:00 hs' },
              { icon: 'pin', value: `${mainEvent.place} · ${mainEvent.city}` },
            ]}
            cta={{ label: mainEvent.cta, href: mainEvent.mapsUrl }}
          />

          <div className="my-10 border-t border-ink/10" />

          <EventBlock
            eyebrow="Civil"
            rows={[
              { icon: 'calendar', value: civil.date },
              { icon: 'pin', value: `${civil.place} · ${civil.city}` },
            ]}
            cta={{ label: 'Cómo llegar', href: civil.mapsUrl }}
            small
          />
        </motion.div>
      </div>
    </section>
  )
}

function EventBlock({ eyebrow, rows, cta, primary = false, small = false }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="eyebrow">{eyebrow}</p>
        <HeartDivider width="w-4" />
      </div>

      <ul className={`mt-6 space-y-${small ? '3' : '4'}`}>
        {rows.map((r, i) => (
          <li key={i} className="flex items-start gap-3 text-ink/85">
            <span className="mt-1 shrink-0 text-stone">{ICONS[r.icon]}</span>
            <span
              className={
                primary
                  ? 'font-display text-lg sm:text-xl leading-snug'
                  : 'text-[15px] leading-snug'
              }
            >
              {r.value}
            </span>
          </li>
        ))}
      </ul>

      {cta && (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 eyebrow underline-offset-4 hover:underline"
        >
          {cta.label}
          <span aria-hidden>→</span>
        </a>
      )}
    </div>
  )
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }

const ICONS = {
  calendar: (
    <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="5" width="18" height="16" rx="1.5" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  ),
  clock: (
    <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  pin: (
    <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}>
      <path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
}
