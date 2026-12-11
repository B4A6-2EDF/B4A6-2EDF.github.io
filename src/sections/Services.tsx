import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { services } from '../data'

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="dot" /> Capabilities
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2">
                Everything between <em>idea</em> and <em>ad account.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="section-note">
              One studio, one point of contact. Strategy, production and iteration under one roof — without the
              agency retainer.
            </p>
          </Reveal>
        </div>

        <div className="services-list">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.04}>
              <div className="service-row">
                <span className="service-index">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="service-title">{service.title}</h3>
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="service-desc">{service.desc}</p>
                <ArrowUpRight className="service-arrow" size={20} aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
