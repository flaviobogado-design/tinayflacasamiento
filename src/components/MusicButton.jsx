import { motion } from 'framer-motion'
import { music } from '../content.js'

// Floating CTA that opens the collaborative playlist on Spotify.
// Mirrors the "music" button on agendalafecha invitations.
export default function MusicButton() {
  return (
    <motion.a
      href={music.playlistUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={music.cta}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-50 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-navy text-cloud shadow-lg shadow-navy/25 ring-1 ring-cloud/10 flex items-center justify-center hover:bg-smoke transition"
    >
      <span className="sr-only">{music.cta}</span>
      <span aria-hidden className="text-lg sm:text-xl">♪</span>
      <span aria-hidden className="absolute inset-0 rounded-full animate-ping bg-navy/25" style={{ animationDuration: '2.6s' }} />
    </motion.a>
  )
}
