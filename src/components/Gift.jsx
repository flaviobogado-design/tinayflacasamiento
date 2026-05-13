import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gift } from '../content.js'

export default function Gift() {
  const [copied, setCopied] = useState('')
  const copy = async (key, value) => {
    if (!value || value === '—') return
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      setTimeout(() => setCopied(''), 1600)
    } catch {}
  }

  const rows = [
    ['Banco', gift.bank.banco],
    ['Alias', gift.bank.alias],
    ['CBU', gift.bank.cbu],
    ['Titular', gift.bank.titular],
  ]

  return (
    <section id="gift" className="pad py-32 sm:py-48">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="eyebrow"
        >
          {gift.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.05 }}
          className="mt-6 display text-5xl sm:text-7xl italic"
        >
          {gift.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 }}
          className="mt-8 max-w-xl mx-auto text-ink/70 leading-relaxed"
        >
          {gift.text}
        </motion.p>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="mt-16 max-w-xl mx-auto"
      >
        {rows.map(([k, v]) => (
          <div
            key={k}
            className="flex items-center justify-between gap-4 border-b border-ink/15 py-5"
          >
            <div className="min-w-0">
              <dt className="eyebrow text-stone">{k}</dt>
              <dd className="mt-1 font-display text-lg sm:text-xl break-all">{v}</dd>
            </div>
            <button
              onClick={() => copy(k, v)}
              className="shrink-0 eyebrow underline-offset-4 hover:underline disabled:opacity-30"
              disabled={!v || v === '—'}
              aria-label={`Copiar ${k}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied === k ? (
                  <motion.span key="ok" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>
                    Copiado
                  </motion.span>
                ) : (
                  <motion.span key="copy" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}>
                    Copiar
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}
