import Reveal from '../components/Reveal'
import Counter from '../components/Counter'

export default function Manifesto() {
  return (
    <section className="section manifesto" id="studio">
      <div className="container">
        <div className="manifesto-grid">
          <div className="manifesto-copy">
            <Reveal>
              <p className="eyebrow">
                <span className="dot" /> The studio
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="h2">
                The best ad doesn’t look like an ad. It looks like a <em>recommendation.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="body-lg">
                Hookline is a one-person AI UGC studio. I write the hooks, cast the creators, direct the edits
                and obsess over the first three seconds — so every ad earns the next one. No account managers,
                no casting calls. Just creative that ships.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="signature">— Founder, Hookline</p>
            </Reveal>
          </div>

          <div className="stat-grid">
            <div className="stat">
              <span className="stat-num">
                <Counter to={40} suffix="+" />
              </span>
              <span className="stat-label">ads shipped</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                <Counter to={3.4} decimals={1} suffix="×" />
              </span>
              <span className="stat-label">avg. ROAS lift</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                <Counter to={72} suffix="h" />
              </span>
              <span className="stat-label">first cut</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                <Counter to={92} suffix="%" />
              </span>
              <span className="stat-label">client retention</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
