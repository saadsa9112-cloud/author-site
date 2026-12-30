import { Award } from 'lucide-react';
import { RevealMask, RevealUp } from './Reveal';

export default function QuotesAndPress({ acclaim }) {
  return (
    <section id="acclaim" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 680, marginInline: 'auto' }}>
          <RevealUp>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              {acclaim.eyebrow}
            </span>
          </RevealUp>
          <RevealMask delay={0.08}>
            <h2 className="section-heading">{acclaim.heading}</h2>
          </RevealMask>
        </div>

        <div className="acclaim-grid">
          {(acclaim.quotes || []).map((q, idx) => (
            <RevealUp key={idx} delay={0.08 + idx * 0.1}>
              <article className="quote-card">
                <div>
                  <div className="quote-mark" aria-hidden="true">
                    “
                  </div>
                  <p className="quote-text">{q.text}</p>
                </div>
                <div>
                  <div className="quote-source">{q.source}</div>
                  <div className="quote-role">{q.role}</div>
                </div>
              </article>
            </RevealUp>
          ))}
        </div>

        <RevealUp delay={0.22}>
          <div className="honors-ribbon">
            {(acclaim.honors || []).map((honor) => (
              <div className="honor-item" key={honor}>
                <Award size={15} />
                <span>{honor}</span>
              </div>
            ))}
          </div>
        </RevealUp>
      </div>
    </section>
  );
}
