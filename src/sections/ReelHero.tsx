import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Scene from '../three/Scene'

export default function ReelHero() {
  const wrap = useRef<HTMLDivElement>(null)
  const inView = useInView(wrap, { margin: '15% 0px 15% 0px' })
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] })

  const opacity1 = useTransform(scrollYProgress, [0, 0.27, 0.33], [1, 1, 0])
  const opacity2 = useTransform(scrollYProgress, [0.31, 0.37, 0.6, 0.66], [0, 1, 1, 0])
  const opacity3 = useTransform(scrollYProgress, [0.66, 0.72, 1], [0, 1, 1])

  const y1 = useTransform(scrollYProgress, [0, 0.33], [0, -70])
  const y2 = useTransform(scrollYProgress, [0.31, 0.66], [70, -50])
  const y3 = useTransform(scrollYProgress, [0.66, 0.82], [60, 0])

  const visibility1 = useTransform(scrollYProgress, (v: number) => (v < 0.33 ? 'visible' : 'hidden'))
  const visibility2 = useTransform(scrollYProgress, (v: number) => (v >= 0.33 && v < 0.67 ? 'visible' : 'hidden'))
  const visibility3 = useTransform(scrollYProgress, (v: number) => (v >= 0.67 ? 'visible' : 'hidden'))

  const cueOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])
  const hudOpacity = useTransform(scrollYProgress, [0.9, 0.98], [0.45, 0])

  return (
    <section className="reel" ref={wrap} aria-label="Hookline showreel">
      <div className="reel-sticky">
        <div className="reel-bg" aria-hidden="true" />
        <div className="reel-glow" aria-hidden="true" />

        <div className="reel-canvas">
          <Scene progress={scrollYProgress} active={inView} />
        </div>

        <div className="reel-overlay">
          <motion.article
            className="chapter chapter--left"
            style={{ opacity: opacity1, y: y1, visibility: visibility1 }}
          >
            <div className="chapter-inner">
              <div className="chapter-copy">
                <p className="eyebrow">
                  <span className="dot" /> AI UGC studio · for DTC brands
                </p>
                <h1 className="display">
                  Ads that feel <em>human.</em>
                  <br />
                  Made at <span className="accent">machine speed.</span>
                </h1>
                <p className="lede">
                  I build AI-powered UGC ads with real-feeling creators, tested hooks and edits that hold
                  attention past the first three seconds.
                </p>
                <div className="hero-actions">
                  <a href="#work" className="btn btn-accent">
                    See the work <ArrowUpRight size={16} strokeWidth={2.2} />
                  </a>
                  <a href="#contact" className="btn btn-ghost hide-sm">
                    Start a project
                  </a>
                </div>
                <div className="hero-meta">
                  <span>Independent studio</span>
                  <span>48h reply</span>
                  <span>Working worldwide</span>
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            className="chapter chapter--right"
            style={{ opacity: opacity2, y: y2, visibility: visibility2 }}
          >
            <div className="chapter-inner">
              <div className="chapter-copy">
                <p className="eyebrow">
                  <span className="dot" /> The method
                </p>
                <h2 className="display display--md">
                  Hooks first.
                  <br />
                  Pretty <em>second.</em>
                </h2>
                <p className="lede">
                  Every project starts with angles, not assets. I write and test multiple hooks per concept so
                  your ad account learns faster — and your budget stops funding the wrong creative.
                </p>
                <ul className="mini-stats">
                  <li>
                    <strong>3.4×</strong>
                    <span>median ROAS</span>
                  </li>
                  <li>
                    <strong>−42%</strong>
                    <span>cost per acquisition</span>
                  </li>
                  <li>
                    <strong>6+</strong>
                    <span>hooks per concept</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.article>

          <motion.article
            className="chapter chapter--left"
            style={{ opacity: opacity3, y: y3, visibility: visibility3 }}
          >
            <div className="chapter-inner">
              <div className="chapter-copy">
                <p className="eyebrow">
                  <span className="dot" /> The offer
                </p>
                <h2 className="display display--md">
                  From brief to <em>live</em>
                  <br />
                  in 72 hours.
                </h2>
                <p className="lede">
                  Send the product and the offer. You get AI creator UGC, native edits, captions and
                  platform-ready cuts — no studio, no casting, no four-week timeline.
                </p>
                <div className="hero-actions">
                  <a href="#contact" className="btn btn-accent">
                    Start a project <ArrowUpRight size={16} strokeWidth={2.2} />
                  </a>
                  <a href="#pricing" className="btn btn-ghost hide-sm">
                    See pricing
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        <div className="reel-hud">
          <motion.div className="scroll-cue" style={{ opacity: cueOpacity }}>
            <span className="cue-line" />
            <span>Scroll to play</span>
          </motion.div>
          <motion.div className="hud-right" style={{ opacity: hudOpacity }}>
            <span>AI UGC</span>
            <span className="hud-dot" />
            <span>Showreel 2026</span>
          </motion.div>
        </div>

        <div className="reel-progress" aria-hidden="true">
          <motion.span style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  )
}
