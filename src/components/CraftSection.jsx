import { useState } from 'react';
import { RevealMask, RevealUp } from './Reveal';

function CraftCard({ pillar, delay }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 9, active: true });
  };

  return (
    <RevealUp delay={delay} className="craft-card-slot">
      <article
        className="craft-card"
        style={{
          '--card-accent': pillar.accent,
          transform: tilt.active
            ? `perspective(1000px) translate3d(0, -7px, 0) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
            : 'perspective(1000px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)',
        }}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0, active: false })}
      >
        <div className="craft-roman">{pillar.index}</div>
        <h3 className="craft-title">{pillar.title}</h3>
        <p className="craft-desc">{pillar.description}</p>
      </article>
    </RevealUp>
  );
}

export default function CraftSection({ craft }) {
  return (
    <section id="craft" className="section">
      <div className="container">
        <RevealUp>
          <span className="eyebrow">{craft.eyebrow}</span>
        </RevealUp>
        <RevealMask delay={0.08}>
          <h2 className="section-heading">{craft.heading}</h2>
        </RevealMask>
        <RevealUp delay={0.16}>
          <p className="section-subtitle">{craft.subtitle}</p>
        </RevealUp>

        <div className="craft-grid">
          {(craft.pillars || []).map((pillar, idx) => (
            <CraftCard key={pillar.index} pillar={pillar} delay={0.1 + idx * 0.09} />
          ))}
        </div>
      </div>
    </section>
  );
}
