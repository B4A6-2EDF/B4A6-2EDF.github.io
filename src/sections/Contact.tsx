import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import Reveal from '../components/Reveal'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const brand = String(data.get('brand') || 'New project')
    const subject = `New project brief — ${brand}`
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Brand / product: ${brand}`,
      `Project type: ${data.get('type')}`,
      `Budget: ${data.get('budget')}`,
      '',
      String(data.get('message')),
    ].join('\n')

    window.location.href = `mailto:hello@hookline.studio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="section contact light" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-copy">
            <Reveal>
              <p className="eyebrow">
                <span className="dot" /> Start a project
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2">
                Tell me what you’re <em>selling.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-lg">
                Send a few lines about the product, the offer and where you’re running ads. You’ll get a reply
                within 48 hours with next steps — or a straight no if I’m not the right fit.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <a className="contact-email" href="mailto:hello@hookline.studio">
                hello@hookline.studio
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="contact-meta">
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  Instagram <ArrowUpRight size={14} />
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                  TikTok <ArrowUpRight size={14} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="availability">
                <span className="pulse-dot" /> Booking January 2027 · 2 slots left
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" type="text" placeholder="Alex Rivera" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="alex@brand.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="brand">Brand / product</label>
                <input id="brand" name="brand" type="text" placeholder="What are we selling?" required />
              </div>

              <div className="form-row">
                <div className="field field--select">
                  <label htmlFor="type">Project type</label>
                  <select id="type" name="type" defaultValue="Campaign bundle">
                    <option>One-off ad</option>
                    <option>Campaign bundle</option>
                    <option>Monthly retainer</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div className="field field--select">
                  <label htmlFor="budget">Budget</label>
                  <select id="budget" name="budget" defaultValue="$1.5k – $5k">
                    <option>Under $500</option>
                    <option>$500 – $1.5k</option>
                    <option>$1.5k – $5k</option>
                    <option>$5k+</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="message">The brief</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="The product, the offer, the audience — and anything you've already tested."
                  required
                />
              </div>

              <button type="submit" className="btn btn-dark">
                {sent ? (
                  <>
                    Opening your email app <Check size={16} />
                  </>
                ) : (
                  <>
                    Send the brief <ArrowUpRight size={16} />
                  </>
                )}
              </button>

              <p className="form-note">
                {sent
                  ? 'If nothing opened, email hello@hookline.studio directly.'
                  : 'This opens your email app. Nothing is stored on this site.'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
