import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Brand from '../components/Brand'

const sitemap = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

const socials = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'TikTok', href: 'https://tiktok.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>
              AI UGC ads, made to feel human.
              <br />
              Independent studio, working worldwide.
            </p>
            <a className="footer-mail" href="mailto:hello@hookline.studio">
              hello@hookline.studio <ArrowUpRight size={15} />
            </a>
          </div>

          <nav className="footer-col" aria-label="Footer sitemap">
            <span className="footer-label">Sitemap</span>
            {sitemap.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-col">
            <span className="footer-label">Elsewhere</span>
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label} <ArrowUpRight size={13} />
              </a>
            ))}
            <a href="#contact">Book a call</a>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          HOOKLINE
        </div>

        <div className="footer-bottom">
          <span>© 2026 Hookline Studio</span>
          <span>Built with React Three Fiber</span>
          <a href="#top">
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
