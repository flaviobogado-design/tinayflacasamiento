import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import HeartDivider from './HeartDivider.jsx'
import { couple, event, hero } from '../content.js'
import { heroImage } from '../utils/images.js'
import { useCountdown, pad } from '../utils/useCountdown.js'

// Editorial split hero:
//   Mobile  → photo on TOP (55svh), sky panel on BOTTOM with all typography.
//   Desktop → photo on LEFT (3/5), sky panel on RIGHT (2/5) with typography.
// The photo is anchored to its left/top edge so the subjects stay in frame,
// and the sky panel uses a horizontal/vertical gradient that visually
// continues the sky out into white — airy, cinematic, balanced.
export default function Hero() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  const focus = isMobile ? hero.focusMobile : hero.focus
  const t = useCountdown(event.startISO)
  const units = [
    ['Días', t.d],
    ['Horas', t.h],
    ['Minutos', t.m],
    ['Segundos', t.s],
  ]

  return (
    <section
      id="top"
      className="relative h-[100svh] w-full overflow-hidden flex flex-col lg:flex-row"
    >
      {/* ───── PHOTO PANEL ───── */}
      <div className="relative h-[55svh] lg:h-full w-full lg:w-auto lg:flex-[3]">
        {heroImage ? (
          <img
            src={heroImage}
            alt=""
            draggable={false}
            className="slowzoom absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: `${focus.x}% ${focus.y}%` }}
          />
        ) : (
          <div className="absolute inset-0 bg-sky-fade" aria-hidden />
        )}
        {/* Edge bleed into the sky panel for a soft visual handoff */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-mist lg:hidden" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-r from-transparent to-mist hidden lg:block" />
      </div>

      {/* ───── SKY PANEL (typography) ───── */}
      <div className="relative flex-1 lg:flex-[2] bg-sky-fade text-navy flex items-center justify-center px-6 sm:px-10 lg:px-16 py-10 sm:py-14 lg:py-20">
        <div className="text-center w-full max-w-md">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="eyebrow"
          >
            {event.longDate}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 1 }}
            className="mt-2 eyebrow"
          >
            {event.city}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 1 }}
            className="mt-5"
          >
            <HeartDivider width="w-6" />
          </motion.div>

          <h1 className="mt-7 sm:mt-9 display leading-[0.95]">
            <Reveal delay={0.95}>
              <span className="block text-6xl sm:text-7xl lg:text-8xl xl:text-[7.5rem]">
                {couple.a}
              </span>
            </Reveal>
            <Reveal delay={1.1}>
              <span className="block italic font-light text-3xl sm:text-4xl lg:text-5xl my-1 sm:my-2 text-navy/90">
                &amp;
              </span>
            </Reveal>
            <Reveal delay={1.25}>
              <span className="block text-6xl sm:text-7xl lg:text-8xl xl:text-[7.5rem]">
                {couple.b}
              </span>
            </Reveal>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.45, duration: 1 }}
            className="mt-7"
          >
            <HeartDivider width="w-6" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="mt-7 grid grid-cols-4 gap-2 sm:gap-4"
          >
            {units.map(([label, value]) => (
              <div key={label}>
                <span className="font-display font-light text-2xl sm:text-3xl lg:text-4xl tabular-nums leading-none">
                  {pad(value)}
                </span>
                <span className="block eyebrow mt-2 sm:mt-3 text-navy/55 text-[9px] sm:text-[10px]">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Reveal({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ delay, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  )
}
