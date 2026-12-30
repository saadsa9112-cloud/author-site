import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { RevealMask, RevealUp } from './Reveal';

export default function TimelineSection({ timeline }) {
  const wrapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 78%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section id="chronicle" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 680, marginInline: 'auto' }}>
          <RevealUp>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              {timeline.eyebrow}
            </span>
          </RevealUp>
          <RevealMask delay={0.08}>
            <h2 className="section-heading">{timeline.heading}</h2>
          </RevealMask>
        </div>

        <div className="timeline-wrap" ref={wrapRef}>
          <div className="timeline-rail" aria-hidden="true">
            <motion.div className="timeline-rail-fill" style={{ scaleY: lineScale }} />
          </div>

          {(timeline.entries || []).map((entry, idx) => (
            <RevealUp key={`${entry.year}-${idx}`} delay={idx * 0.08} className="timeline-item">
              <div className="timeline-node" aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-year">{entry.year}</div>
                <div>
                  <h3 className="timeline-title">{entry.title}</h3>
                  <p className="timeline-detail">{entry.detail}</p>
                </div>
              </div>
            </RevealUp>
          ))}
        </div>
      </div>
    </section>
  );
}
