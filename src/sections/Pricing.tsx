import { ArrowUpRight, Check } from 'lucide-react'
import Reveal from '../components/Reveal'
import { pricing } from '../data'

export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="dot" /> Pricing
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2">
                Pick a lane. <em>Start shipping.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="section-note">
              Fixed scope, fixed price, no surprise line items. Need something custom? Tell me what you’re
              launching.
            </p>
          </Reveal>
        </div>

        <div className="pricing-grid">
          {pricing.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.07}>
              <article className={`price-card ${plan.featured ? 'is-featured' : ''}`}>
                {plan.featured && <span className="price-badge">Most popular</span>}
                <div className="price-head">
                  <h3>{plan.name}</h3>
                  <p>{plan.tagline}</p>
                </div>
                <div className="price-amount">
                  {plan.price}
                  <span>{plan.unit}</span>
                </div>
                <ul className="price-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} strokeWidth={2.4} /> {feature}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`btn ${plan.featured ? 'btn-accent' : 'btn-ghost'}`}>
                  {plan.featured ? 'Start a campaign' : `Choose ${plan.name}`}
                  <ArrowUpRight size={16} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="pricing-note">
            Prices in USD. 50% upfront, 50% on delivery. Rush delivery +30%. Usage rights included.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
