import { motion } from 'framer-motion'
import HeartDivider from './HeartDivider.jsx'
import { prewedding } from '../content.js'

export default function Prewedding() {
  return (
    <section id="prewedding" className="bg-mist text-navy pad py-28 sm:py-40">
      <div className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="eyebrow text-center"
        >
          {prewedding.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mt-6 display italic text-4xl sm:text-6xl text-center"
        >
          {prewedding.title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-8"
        >
          <HeartDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.25 }}
          className="mt-12 grid gap-6 sm:grid-cols-3 text-center"
        >
          <Pair label="Cuándo" value={prewedding.date} />
          <Pair label="Horario" value={prewedding.time} />
          <Pair label="Dónde" value={prewedding.place} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.35 }}
          className="mt-14 max-w-xl mx-auto text-center text-navy/70 leading-[1.85] text-[15px] sm:text-base"
        >
          {prewedding.body}
        </motion.p>
      </div>
    </section>
  )
}

function Pair({ label, value }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <p className="mt-3 font-display text-xl sm:text-2xl">{value}</p>
    </div>
  )
}
