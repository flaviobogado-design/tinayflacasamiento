import { motion } from 'framer-motion'
import HeartDivider from './HeartDivider.jsx'

export default function Heading({
  eyebrow,
  title,
  intro,
  align = 'center',
  light = false,
}) {
  const wrap = align === 'center' ? 'text-center mx-auto' : ''
  const tone = light ? 'text-bone' : 'text-ink'
  const muted = light ? 'text-bone/55' : 'text-stone'

  return (
    <div className={`${wrap} max-w-3xl`}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`eyebrow ${muted}`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-5 sm:mt-6 display text-4xl sm:text-6xl ${tone}`}
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mt-8"
      >
        <HeartDivider light={light} />
      </motion.div>

      {intro && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.25 }}
          className={`mt-10 max-w-xl mx-auto leading-relaxed ${light ? 'text-bone/75' : 'text-ink/70'}`}
        >
          {intro}
        </motion.p>
      )}
    </div>
  )
}
