import { useState } from 'react';
import { RevealLine, RevealMask, RevealUp } from './Reveal';

export default function AboutSection({ author, brand }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 9, y: px * 11 });
  };

  return (
    <section id="author" className="section">
      <div className="container about-grid">
        <RevealUp className="portrait-stage">
          <div
            className="portrait-frame"
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <div className="portrait-border-offset" />
            <div className="portrait-img-wrap">
              {author.portrait ? (
                <img src={author.portrait} alt={brand.name} loading="lazy" />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'grid',
                    placeItems: 'center',
                    background:
                      'radial-gradient(circle at 50% 35%, rgba(212,175,106,0.22), #0e0c11 72%)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '5rem',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {brand.monogram || brand.name?.[0] || 'H'}
                </div>
              )}
            </div>
            <div className="portrait-tag">
              <div className="portrait-tag-title">{brand.name}</div>
              <div className="portrait-tag-sub">{brand.location}</div>
            </div>
          </div>
        </RevealUp>

        <div>
          <RevealUp>
            <span className="eyebrow">{author.eyebrow}</span>
          </RevealUp>
          <RevealMask delay={0.08}>
            <h2 className="section-heading">{author.heading}</h2>
          </RevealMask>

          <RevealUp delay={0.18}>
            <blockquote className="author-pullquote">“{author.quote}”</blockquote>
          </RevealUp>

          {(author.bio || []).map((para, i) => (
            <RevealUp key={i} delay={0.24 + i * 0.08}>
              <p className="author-bio-p">{para}</p>
            </RevealUp>
          ))}

          <RevealUp delay={0.38}>
            <div className="author-signature">
              <span className="signature-word">{author.signature}</span>
              <RevealLine className="signature-line" delay={0.42} />
            </div>
          </RevealUp>

          <RevealUp delay={0.44}>
            <div className="author-stats-grid">
              {(author.stats || []).map((stat) => (
                <div key={stat.label}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </RevealUp>
        </div>
      </div>
    </section>
  );
}
