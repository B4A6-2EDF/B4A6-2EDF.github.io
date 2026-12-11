import Reveal from '../components/Reveal'
import { processSteps } from '../data'

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="dot" /> How it works
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2">
                A short pipeline. <em>No black boxes.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="section-note">
              You see the angle before production, the cut before delivery, and the numbers after launch.
            </p>
          </Reveal>
        </div>

        <div className="process-grid">
          {processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.07}>
              <div className="process-step">
                <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-desc">{step.desc}</p>
                <span className="process-dur">{step.duration}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
