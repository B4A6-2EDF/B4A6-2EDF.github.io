import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Play, X } from 'lucide-react'
import Reveal from '../components/Reveal'
import { work, type WorkItem } from '../data'

function Art({ item, large = false }: { item: WorkItem; large?: boolean }) {
  return (
    <div className={`work-art ${item.art} ${large ? 'is-large' : ''}`}>
      <span className="art-ghost" aria-hidden="true">
        {item.brand.charAt(0)}
      </span>
      <span className="art-tag">Sponsored · {item.duration}</span>
      <span className="art-badge">{item.metric}</span>
      <span className="art-play" aria-hidden="true">
        <Play size={18} fill="currentColor" />
      </span>
      <div className="art-bottom">
        <div className="art-user">
          <span className="art-avatar">{item.initials}</span>
          <span>@{item.handle}</span>
        </div>
        <p className="art-caption">{item.caption}</p>
      </div>
    </div>
  )
}

function WorkModal({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return createPortal(
    <motion.div
      className="modal-backdrop"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 26, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.985 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close case study" autoFocus>
          <X size={18} />
        </button>

        <Art item={item} large />

        <div className="modal-body">
          <p className="eyebrow">
            <span className="dot" /> {item.category} · {item.year}
          </p>
          <h3 id="case-title" className="modal-title">
            {item.brand}
          </h3>
          <p className="modal-blurb">{item.blurb}</p>

          <div className="modal-tags">
            {item.deliverables.map((d) => (
              <span className="tag" key={d}>
                {d}
              </span>
            ))}
          </div>

          <div className="modal-results">
            {item.results.map((r) => (
              <div key={r.label}>
                <span>{r.value}</span>
                <small>{r.label}</small>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn btn-accent" onClick={onClose}>
            Start a project like this <ArrowUpRight size={16} />
          </a>
          <p className="modal-fine">Demo case study — replace with your own campaign data.</p>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}

export default function Work() {
  const [active, setActive] = useState<WorkItem | null>(null)

  return (
    <section className="section work light" id="work">
      <div className="container">
        <div className="section-head work-head">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="dot" /> Selected work
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2">
                Ads built to be <em>watched.</em> And bought.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="section-note">Six samples across skincare, supplements, apps and gear. 2024–2025.</p>
          </Reveal>
        </div>

        <div className="work-grid">
          {work.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.06}>
              <div
                className="work-card"
                role="button"
                tabIndex={0}
                aria-label={`Open ${item.brand} case study`}
                onClick={() => setActive(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActive(item)
                  }
                }}
              >
                <Art item={item} />
                <div className="work-info">
                  <div>
                    <h3>{item.brand}</h3>
                    <p>
                      {item.category} · {item.views}
                    </p>
                  </div>
                  <span className="work-metric">
                    {item.metric}
                    <i aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <WorkModal item={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
