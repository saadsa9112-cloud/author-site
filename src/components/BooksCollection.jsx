import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ExternalLink,
  Move3d,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import Book3D from './Book3D';
import { RevealMask, RevealUp } from './Reveal';

const EASE = [0.22, 1, 0.36, 1];

export default function BooksCollection({ books, onInspect, onBuyAmazon }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);

  const safeIndex = selectedIndex < books.length ? selectedIndex : 0;
  const selectedBook = books[safeIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + books.length) % books.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % books.length);
  };

  if (!selectedBook) return null;

  return (
    <section id="books" className="section books-section">
      <div className="container">
        <div className="books-header">
          <div>
            <RevealUp>
              <span className="eyebrow">The Complete Collection</span>
            </RevealUp>
            <RevealMask delay={0.08}>
              <h2 className="section-heading">Select a Book to Preview</h2>
            </RevealMask>
            <RevealUp delay={0.18}>
              <p className="section-subtitle">
                Choose any 3D hardcover edition below for a brief glimpse inside — ready
                to read? Click <strong>Want to Buy</strong> to go directly to Amazon.
              </p>
            </RevealUp>
          </div>

          <RevealUp delay={0.22}>
            <div className="books-hint-pill">
              <Sparkles size={13} />
              <span>{books.length} Editions · Instant Amazon Redirect</span>
            </div>
          </RevealUp>
        </div>

        <div className="books-showcase">
          {/* LEFT: Interactive 3D Hardcover Shelf */}
          <RevealUp delay={0.16} className="shelf-stage">
            <div className="shelf-grid">
              {books.map((book, idx) => {
                const isActive = idx === safeIndex;
                const isHovered = hoveredId === book.id;
                const rotY = isActive ? -14 : isHovered ? -10 : -26;
                const rotX = isActive ? 2 : isHovered ? 4 : 6;

                return (
                  <button
                    key={book.id}
                    type="button"
                    className={`book-slot ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedIndex(idx)}
                    onMouseEnter={() => setHoveredId(book.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    aria-pressed={isActive}
                    aria-label={`Select ${book.title}`}
                  >
                    <Book3D
                      book={book}
                      size="sm"
                      rotateX={rotX}
                      rotateY={rotY}
                      rotateZ={isActive ? -1 : 0}
                    />
                    <div className="book-slot-shadow" />
                    <div className="book-slot-label">
                      <div className="book-slot-title">{book.title}</div>
                      <div className="book-slot-year">
                        {book.year} · {book.genre?.split(' ')[0]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="shelf-pedestal" />
          </RevealUp>

          {/* RIGHT: Concise Selected Book Preview ("only a little bit about") + Amazon CTA */}
          <div style={{ position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBook.id}
                className="spotlight-panel"
                style={{ '--spot-accent': selectedBook.accentColor || '#d4af6a' }}
                initial={{ opacity: 0, y: 20, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.985 }}
                transition={{ duration: 0.42, ease: EASE }}
              >
                <div className="spotlight-top-row">
                  <span className="spotlight-badge">
                    {selectedBook.badge || 'Selected Title'}
                  </span>
                  <span className="spotlight-rating">
                    <Star size={13} fill="currentColor" />
                    {selectedBook.rating} · {selectedBook.reviews}
                  </span>
                </div>

                <h3 className="spotlight-title">{selectedBook.title}</h3>
                {selectedBook.subtitle && (
                  <p className="spotlight-subtitle">{selectedBook.subtitle}</p>
                )}

                <div className="spotlight-meta">
                  <span>
                    <Calendar size={12} /> {selectedBook.year}
                  </span>
                  <span>
                    <BookOpen size={12} /> {selectedBook.pages} Pages
                  </span>
                  <span>{selectedBook.genre}</span>
                </div>

                <div className="spotlight-divider" />

                {/* Concise teaser about the selected book */}
                <p className="spotlight-about">{selectedBook.shortAbout}</p>

                {selectedBook.hookLine && (
                  <blockquote className="spotlight-hook">
                    {selectedBook.hookLine}
                  </blockquote>
                )}

                <div className="spotlight-price-row">
                  <span className="spotlight-price">{selectedBook.price}</span>
                  <span className="spotlight-format">{selectedBook.format}</span>
                </div>

                <div className="spotlight-actions">
                  <button
                    type="button"
                    className="btn-amazon"
                    onClick={() => onBuyAmazon(selectedBook)}
                  >
                    <ShoppingBag size={15} />
                    Want to Buy · Amazon
                    <ExternalLink size={14} />
                  </button>

                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => onInspect(selectedBook)}
                    title="Open 360° interactive 3D book preview"
                  >
                    <Move3d size={15} />
                    3D View
                  </button>
                </div>

                <div className="spotlight-nav-row">
                  <button
                    type="button"
                    className="spotlight-arrow-btn"
                    onClick={handlePrev}
                  >
                    <ArrowLeft size={13} /> Prev
                  </button>
                  <span>
                    {String(safeIndex + 1).padStart(2, '0')} /{' '}
                    {String(books.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    className="spotlight-arrow-btn"
                    onClick={handleNext}
                  >
                    Next <ArrowRight size={13} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
