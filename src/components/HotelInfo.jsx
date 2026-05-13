import { motion } from 'framer-motion'
import { hotelInfo } from '../content.js'
import { SubHeader } from './HowToArrive.jsx'

export default function HotelInfo() {
  return (
    <section id="hotel" className="pad py-16 sm:py-24">
      <div className="max-w-5xl mx-auto">
        <SubHeader eyebrow={hotelInfo.eyebrow} title={hotelInfo.title} />

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="md:col-span-7"
          >
            <p className="text-ink/80 leading-relaxed text-[15px] sm:text-base">
              {hotelInfo.body}
            </p>
            <p className="mt-6 font-display italic text-ink/70 leading-relaxed">
              {hotelInfo.bodyEn}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="md:col-span-5 border-t md:border-t-0 md:border-l border-ink/15 md:pl-8 pt-8 md:pt-0"
          >
            <p className="eyebrow text-stone">Distancias al centro</p>
            <ul className="mt-4 space-y-3">
              {hotelInfo.distance.map((d, j) => (
                <li key={j} className="flex items-center gap-4 font-display text-xl">
                  <span aria-hidden className="text-lg w-7 inline-flex justify-center">{d.icon}</span>
                  <span>{d.detail}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Other hotels */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-16 border-t border-ink/15 pt-10"
        >
          <p className="eyebrow text-stone">{hotelInfo.otherHotelsTitle}</p>
          <ul className="mt-6 divide-y divide-ink/10">
            {hotelInfo.otherHotels.map((h) => (
              <li key={h.name} className="py-4 font-display text-xl sm:text-2xl">
                <span aria-hidden className="text-stone mr-3">✦</span>
                {h.name}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
