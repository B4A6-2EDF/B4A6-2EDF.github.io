import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Loader from './components/Loader'
import Marquee from './components/Marquee'
import ReelHero from './sections/ReelHero'
import Manifesto from './sections/Manifesto'
import Services from './sections/Services'
import Work from './sections/Work'
import Process from './sections/Process'
import Pricing from './sections/Pricing'
import Testimonials from './sections/Testimonials'
import Faq from './sections/Faq'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import ChatWidget from './components/ChatWidget'

export default function App() {
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()

  const finishLoading = useCallback(() => setLoading(false), [])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', loading)
    return () => document.documentElement.classList.remove('is-loading')
  }, [loading])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    let rafId = 0

    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const element = document.querySelector(hash)
      if (!element) return

      event.preventDefault()
      const scroll = () =>
        lenis.scrollTo(element as HTMLElement, {
          offset: hash === '#top' ? 0 : -76,
          duration: 1.25,
        })

      // Let a closing menu or modal release its scroll lock first.
      if (document.body.style.overflow === 'hidden') {
        window.setTimeout(scroll, 140)
      } else {
        scroll()
      }
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      document.removeEventListener('click', onAnchorClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#work">
        Skip to work
      </a>

      <div className="grain" aria-hidden="true" />
      <motion.div className="scroll-bar" style={{ scaleX: scrollYProgress }} aria-hidden="true" />

      <AnimatePresence>
        {loading && <Loader key="loader" onComplete={finishLoading} />}
      </AnimatePresence>

      <Nav />

      <main>
        <ReelHero />
        <Marquee />
        <Manifesto />
        <Services />
        <Work />
        <Process />
        <Pricing />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <Footer />

      <ChatWidget />
    </div>
  )
}
