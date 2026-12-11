import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Brand from './Brand'

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    const duration = reduce ? 250 : 1850
    const start = performance.now()
    let raf = 0
    let timeout = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 2.4)
      setCount(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        timeout = window.setTimeout(onComplete, 220)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timeout)
    }
  }, [onComplete, reduce])

  return (
    <motion.div
      className="loader"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Loading Hookline"
    >
      <div className="loader-top">
        <Brand />
        <span className="loader-tag">AI UGC Studio</span>
      </div>

      <div className="loader-center" aria-hidden="true">
        <span className="loader-kicker">Reel 001</span>
        <span className="loader-word">HOOK</span>
      </div>

      <div className="loader-bottom">
        <div className="loader-track" aria-hidden="true">
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <div className="loader-row">
          <span className="loader-label">Loading showreel</span>
          <span className="loader-count">{String(count).padStart(3, '0')}</span>
        </div>
      </div>
    </motion.div>
  )
}
