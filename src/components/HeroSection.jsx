import { motion } from 'framer-motion';
import { ArrowDownRight, BookOpen } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

export default function HeroSection({ brand, stats, booksCount, onNavigate }) {
  const words = (brand.heroHeadline || 'Worlds Written in Ink & Gold').split(' ');
  const splitIndex = Math.max(1, Math.floor(words.length / 2));
  const lineOne = words.slice(0, splitIndex).join(' ');
  const lineTwo = words.slice(splitIndex).join(' ');

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
          >
            <span className="hero-badge-dot" />
            <span>{brand.heroBadge}</span>
          </motion.div>

          <h1 className="hero-title">
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'block' }}
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.22, ease: EASE }}
              >
                {lineOne}
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                className="hero-title-accent"
                style={{ display: 'block' }}
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.05, delay: 0.36, ease: EASE }}
              >
                {lineTwo}
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.86, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
          >
            {brand.heroSubheadline}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
          >
            <button
              type="button"
              className="btn-gold"
              onClick={() => onNavigate('#books')}
            >
              <BookOpen size={15} />
              {brand.primaryCta}
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => onNavigate('#author')}
            >
              {brand.secondaryCta}
              <ArrowDownRight size={15} />
            </button>
          </motion.div>

          <motion.div
            className="hero-meta-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
          >
            <div className="hero-meta-item">
              <span className="hero-meta-val">{String(booksCount).padStart(2, '0')}</span>
              <span className="hero-meta-lbl">Curated Titles</span>
            </div>
            {(stats || []).slice(1, 3).map((s) => (
              <div className="hero-meta-item" key={s.label}>
                <span className="hero-meta-val">{s.value}</span>
                <span className="hero-meta-lbl">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="hero-3d-spacer" aria-hidden="true">
          <motion.div
            className="hero-3d-caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.78 }}
            transition={{ delay: 1.15, duration: 0.9 }}
          >
            Interactive 3D Edition · Move Cursor & Scroll
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        className="hero-scroll-hint"
        onClick={() => onNavigate('#books')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.25, duration: 0.8 }}
        aria-label="Scroll to book collection"
      >
        <span>Scroll</span>
        <span className="hero-scroll-line" />
      </motion.button>
    </section>
  );
}
