import { useEffect } from 'react'
import Lenis from 'lenis'

import Nav from './components/Nav.jsx'
import MusicButton from './components/MusicButton.jsx'

import Hero from './components/Hero.jsx'           // 1 + 3 (hero + integrated countdown)
import Invitation from './components/Invitation.jsx' // 2 + 4 (intro + Boda + Civil)

import Gallery from './components/Gallery.jsx'       // 5
import Prewedding from './components/Prewedding.jsx' // 6

// 7 · Info útil (multi-subsection chapter)
import UsefulTips from './components/UsefulTips.jsx'
import HowToArrive from './components/HowToArrive.jsx'
import HotelInfo from './components/HotelInfo.jsx'
import Transport from './components/Transport.jsx'

import Things from './components/Things.jsx'         // 8
import DressCode from './components/DressCode.jsx'   // 9
import CalendarCTA from './components/CalendarCTA.jsx' // 10
import Gift from './components/Gift.jsx'             // 11
import RSVP from './components/RSVP.jsx'             // 12 — always last

import Footer from './components/Footer.jsx'

export default function App() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    })

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: -40, duration: 1.3 })
    }
    document.addEventListener('click', onClick)

    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative bg-cloud text-navy">
      <div className="grain" aria-hidden />
      <Nav />
      <MusicButton />
      <main>
        <Hero />
        <Invitation />
        <Gallery />
        <Prewedding />

        <UsefulTips />
        <HowToArrive />
        <HotelInfo />
        <Transport />

        <Things />
        <DressCode />
        <CalendarCTA />
        <Gift />
        <RSVP />
      </main>
      <Footer />
    </div>
  )
}
