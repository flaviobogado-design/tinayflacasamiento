import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { couple, event } from '../content.js'

const links = [
  ['Invitación', 'invitation'],
  ['Galería', 'gallery'],
  ['Prewedding', 'prewedding'],
  ['Info útil', 'useful'],
  ['Qué hacer', 'things'],
  ['Dresscode', 'dress'],
  ['Agenda', 'calendar'],
  ['Regalo', 'gift'],
  ['RSVP', 'rsvp'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ease-soft ${
          scrolled ? 'bg-bone/85 backdrop-blur-md text-ink' : 'text-bone'
        }`}
      >
        <div className="pad flex h-14 items-center justify-between sm:h-16">
          <a href="#top" className="font-display text-lg tracking-tight">
            {couple.monogram}
          </a>
          <span className="hidden md:block eyebrow">{event.date} · {event.city}</span>
          <button
            className="eyebrow"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-ink text-bone"
          >
            <div className="pad flex h-full flex-col justify-between py-24 overflow-auto">
              <ul className="space-y-3 sm:space-y-4">
                {links.map(([label, id], i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.5 }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="font-display text-3xl sm:text-5xl block hover:italic transition"
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="flex justify-between eyebrow text-bone/60 mt-10">
                <span>{couple.monogram}</span>
                <span>{event.date}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
