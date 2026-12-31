import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, SlidersHorizontal, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Books', href: '#books' },
  { label: 'Author', href: '#author' },
  { label: 'Craft', href: '#craft' },
  { label: 'Chronicle', href: '#chronicle' },
  { label: 'Acclaim', href: '#acclaim' },
  { label: 'Events', href: '#events' },
];

export default function Navbar({ brand, onNavigate, onOpenStudio, mobileOpen: controlledOpen, onMobileOpenChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [internalOpen, setInternalOpen] = useState(false);
  const mobileOpen = controlledOpen ?? internalOpen;
  const setMobileOpen = onMobileOpenChange ?? setInternalOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a
            href="#top"
            className="brand-mark"
            onClick={(e) => handleLink(e, '#top')}
            aria-label={brand.name}
          >
            <div className="brand-crest">
              <span>{brand.monogram || brand.name?.[0] || 'K'}</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">{brand.name}</span>
              <span className="brand-sub">{brand.role}</span>
            </div>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link"
                  onClick={(e) => handleLink(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-studio-btn"
              onClick={onOpenStudio}
              title="Edit author bio, books, and Amazon URLs live"
            >
              <SlidersHorizontal size={13} />
              Define Site
            </button>
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav-overlay"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              className="mobile-nav-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={(e) => handleLink(e, item.href)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.45 }}
              >
                {item.label}
              </motion.a>
            ))}
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setMobileOpen(false);
                onOpenStudio();
              }}
            >
              <SlidersHorizontal size={14} />
              Define Site
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
