import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  ExternalLink,
  Move3d,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import Book3D from './Book3D';

const PRESETS = [
  { id: 'hero', label: '3/4 View', x: 6, y: -26 },
  { id: 'front', label: 'Cover', x: 0, y: 0 },
  { id: 'spine', label: 'Spine', x: 0, y: 78 },
  { id: 'back', label: 'Back', x: 0, y: 180 },
];

export default function BookInspectModal({ book, onClose, onBuyAmazon }) {
  const [rot, setRot] = useState({ x: 6, y: -26 });
  const [preset, setPreset] = useState('hero');
  const draggingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!book) return;
    setRot({ x: 6, y: -26 });
    setPreset('hero');

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [book, onClose]);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    setIsDragging(true);
    setPreset('');
    startRef.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    setRot({
      x: Math.max(-35, Math.min(35, startRef.current.rx - dy * 0.32)),
      y: startRef.current.ry + dx * 0.55,
    });
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  const applyPreset = (p) => {
    setPreset(p.id);
    setRot({ x: p.x, y: p.y });
  };

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.93, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close 3D book preview"
            >
              <X size={18} />
            </button>

            <div
              className="modal-3d-stage"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              <Book3D
                book={book}
                size="lg"
                rotateX={rot.x}
                rotateY={rot.y}
                interactive={!isDragging}
              />

              <div className="modal-drag-hint">
                <Move3d size={14} />
                <span>Drag to Rotate 360°</span>
              </div>

              <div className="modal-view-pills">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`modal-view-pill ${preset === p.id ? 'active' : ''}`}
                    onClick={() => applyPreset(p)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-info">
              <div className="spotlight-top-row">
                <span className="spotlight-badge">{book.badge || 'Edition'}</span>
                <span className="spotlight-rating">
                  <Star size={13} fill="currentColor" />
                  {book.rating} ({book.reviews})
                </span>
              </div>

              <h3 className="spotlight-title">{book.title}</h3>
              {book.subtitle && <p className="spotlight-subtitle">{book.subtitle}</p>}

              <div className="spotlight-meta">
                <span>
                  <Calendar size={12} /> {book.year}
                </span>
                <span>
                  <BookOpen size={12} /> {book.pages} pages
                </span>
                <span>{book.genre}</span>
              </div>

              <div className="spotlight-divider" />

              <p className="spotlight-about">{book.shortAbout}</p>

              {book.hookLine && (
                <blockquote
                  className="spotlight-hook"
                  style={{ '--spot-accent': book.accentColor }}
                >
                  {book.hookLine}
                </blockquote>
              )}

              <div className="spotlight-price-row">
                <span className="spotlight-price">{book.price}</span>
                <span className="spotlight-format">{book.format}</span>
              </div>

              <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  className="btn-amazon"
                  style={{ width: '100%' }}
                  onClick={() => onBuyAmazon(book)}
                >
                  <ShoppingBag size={15} />
                  Want to Buy — Go to Amazon
                  <ExternalLink size={14} />
                </button>
                <span className="newsletter-note" style={{ textAlign: 'center' }}>
                  Redirects securely to Amazon in a new tab · ISBN {book.isbn}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
