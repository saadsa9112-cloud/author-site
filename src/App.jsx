import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import { ExternalLink } from 'lucide-react';
import { defaultSiteConfig, loadSiteConfig, STORAGE_KEY } from './data/siteConfig';
import Scene3D from './components/Scene3D';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BooksCollection from './components/BooksCollection';
import AboutSection from './components/AboutSection';
import CraftSection from './components/CraftSection';
import TimelineSection from './components/TimelineSection';
import QuotesAndPress from './components/QuotesAndPress';
import EventsAndNewsletter from './components/EventsAndNewsletter';
import Footer from './components/Footer';
import BookInspectModal from './components/BookInspectModal';
import StudioEditor from './components/StudioEditor';
import BookLoader from './components/BookLoader';

export default function App() {
  const [config, setConfig] = useState(loadSiteConfig);
  const [inspectBook, setInspectBook] = useState(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [loaderPhase, setLoaderPhase] = useState('loading'); // 'loading' | 'error' | 'revealing' | 'done'
  const lenisRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  }, []);

  // Initialize butter-smooth Lenis scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.22,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll and lock document scroll while modal, studio drawer, mobile menu, or book loader is active
  useEffect(() => {
    const lenis = lenisRef.current;
    const locked =
      Boolean(inspectBook) ||
      studioOpen ||
      mobileNavOpen ||
      loaderPhase === 'loading' ||
      loaderPhase === 'error';

    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }

    const overflowValue = locked ? 'hidden' : '';
    document.documentElement.style.overflow = overflowValue;
    document.body.style.overflow = overflowValue;

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [inspectBook, studioOpen, mobileNavOpen, loaderPhase]);

  // Persist Studio Editor changes locally
  const handleConfigChange = useCallback((nextConfig) => {
    setConfig(nextConfig);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const handleResetConfig = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setConfig(defaultSiteConfig);
    showToast('Restored default site configuration');
  }, [showToast]);

  const handleNavigate = useCallback((href) => {
    if (lenisRef.current) lenisRef.current.start();
    if (href === '#top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.1, force: true });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.15, force: true });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Redirect to Amazon when user clicks "Want to Buy"
  const handleBuyAmazon = useCallback(
    (book) => {
      const url = book.amazonUrl?.trim() || 'https://www.amazon.co.uk/';
      showToast(`Opening "${book.title}" on Amazon…`);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [showToast]
  );

  const handleLoaderComplete = useCallback(() => {
    setLoaderPhase('done');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        {loaderPhase !== 'done' && (
          <BookLoader
            config={config}
            onStateChange={setLoaderPhase}
            onComplete={handleLoaderComplete}
          />
        )}

        <Scene3D paused={loaderPhase === 'loading' || loaderPhase === 'error'} />
        <ScrollProgress />

        <Navbar
          brand={config.brand}
          onNavigate={handleNavigate}
          onOpenStudio={() => setStudioOpen(true)}
          mobileOpen={mobileNavOpen}
          onMobileOpenChange={setMobileNavOpen}
        />

        <div
          className={`app-reveal-wrap ${
            loaderPhase === 'loading' || loaderPhase === 'error' ? 'is-loading' : 'is-ready'
          }`}
        >
        <main>
          <HeroSection
            brand={config.brand}
            stats={config.author.stats}
            booksCount={config.books.length}
            onNavigate={handleNavigate}
          />

          <BooksCollection
            books={config.books}
            onInspect={setInspectBook}
            onBuyAmazon={handleBuyAmazon}
          />

          <AboutSection author={config.author} brand={config.brand} />

          <CraftSection craft={config.craft} />

          <TimelineSection timeline={config.timeline} />

          <QuotesAndPress acclaim={config.acclaim} />

          <EventsAndNewsletter events={config.events} brand={config.brand} />
        </main>

        <Footer
          brand={config.brand}
          socials={config.socials}
          onNavigate={handleNavigate}
          onOpenStudio={() => setStudioOpen(true)}
        />
        </div>

        <BookInspectModal
          book={inspectBook}
          onClose={() => setInspectBook(null)}
          onBuyAmazon={handleBuyAmazon}
        />

        <StudioEditor
          open={studioOpen}
          config={config}
          onChange={handleConfigChange}
          onReset={handleResetConfig}
          onClose={() => setStudioOpen(false)}
          onNotify={showToast}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast-banner"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.3 }}
            >
              <ExternalLink size={13} />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
