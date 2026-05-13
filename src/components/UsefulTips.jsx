import { motion } from 'framer-motion'
import Heading from './Heading.jsx'
import { usefulInfo } from '../content.js'

export default function UsefulTips() {
  return (
    <section id="useful" className="pad pt-28 sm:pt-40 pb-12 sm:pb-16">
      <Heading
        eyebrow={usefulInfo.eyebrow}
        title={usefulInfo.title}
        intro={usefulInfo.intro}
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="mt-16 sm:mt-20 grid gap-6 md:grid-cols-3 max-w-6xl mx-auto"
      >
        {usefulInfo.tips.map((tip, i) => (
          <Tip key={tip.title} tip={tip} index={i} />
        ))}
      </motion.div>
    </section>
  )
}

function Tip({ tip, index }) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 24 },
        show:   { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
      }}
      className="relative bg-paper border border-navy/10 p-8 sm:p-10 flex flex-col"
    >
      <div className="flex items-center gap-4">
        <span aria-hidden className="text-3xl leading-none">{tip.icon}</span>
        <span className="eyebrow text-stone">Tip · 0{index + 1}</span>
      </div>
      <h3 className="mt-6 display text-2xl sm:text-3xl">{tip.title}</h3>
      <p className="mt-4 text-ink/75 leading-relaxed text-[15px]">{tip.body}</p>
    </motion.article>
  )
}
