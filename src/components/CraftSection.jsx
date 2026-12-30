import { useState } from 'react';
import { RevealMask, RevealUp } from './Reveal';

function CraftCard({ pillar, delay }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 12 });
  };

  return (
    <RevealUp delay={delay} style={{ perspective: '1000px' }}>
      <article
        className="craft-card"
        style={{
          '--card-accent': pillar.accent,
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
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
