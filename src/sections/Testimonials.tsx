import Reveal from '../components/Reveal'
import { testimonials } from '../data'

export default function Testimonials() {
  return (
    <section className="section quotes">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="dot" /> Kind words
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2">
                Trusted by people who <em>count revenue.</em>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="quotes-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <figure className="quote">
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="quote-avatar">{t.initials}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
