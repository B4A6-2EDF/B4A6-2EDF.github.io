import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import Reveal from '../components/Reveal'
import { faqs } from '../data'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section faq" id="faq">
      <div className="container faq-grid">
        <div className="faq-aside">
          <Reveal>
            <p className="eyebrow">
              <span className="dot" /> Questions
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">
              The things smart <em>clients ask.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="body-lg">
              Something else on your mind? Send a note — I answer every email myself.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a className="faq-mail" href="mailto:hello@hookline.studio">
              hello@hookline.studio <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>

        <div className="faq-list">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <Plus size={20} className="faq-icon" aria-hidden="true" />
                </button>
                <motion.div
                  id={`faq-panel-${i}`}
                  className="faq-a-wrap"
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="faq-a">{item.a}</p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
