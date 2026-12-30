import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookX, RotateCcw } from 'lucide-react';
import { preloadEssentialResources } from '../utils/preloadResources';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const LEAF_COUNT = 6;

const DUST_MOTES = [
  { left: '14%', top: '76%', dur: '8.4s', delay: '0s', drift: '14px' },
  { left: '26%', top: '34%', dur: '7.2s', delay: '0.7s', drift: '-12px' },
  { left: '42%', top: '26%', dur: '9.0s', delay: '0.4s', drift: '-14px' },
  { left: '62%', top: '72%', dur: '6.8s', delay: '1.5s', drift: '14px' },
  { left: '74%', top: '32%', dur: '8.6s', delay: '0.9s', drift: '-16px' },
  { left: '84%', top: '66%', dur: '7.8s', delay: '1.2s', drift: '10px' },
];

// Ultra-smooth natural easing curves (continuous C1 derivatives — zero jerks)
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Zero-re-render, GPU-accelerated 60 FPS 3D hardcover book loader.
 * Every single frame of the intro, cover opening, sequential page flips,
 * dynamic gilded stack thickness, rigid-body closing, and smooth reveal
 * runs inside one continuous requestAnimationFrame loop mutating DOM refs directly.
 */
export default function BookLoader({ config, onComplete, onStateChange }) {
  const [status, setStatus] = useState('playing'); // 'playing' | 'error' | 'done'
  const [errorMsg, setErrorMsg] = useState('');
  const [attempt, setAttempt] = useState(0);

  // Direct DOM refs — zero React re-renders during 60 FPS playback!
  const overlayRef = useRef(null);
  const stageRef = useRef(null);
  const haloRef = useRef(null);
  const shadowRef = useRef(null);
  const bookRef = useRef(null);
  const slabRef = useRef(null);
  const coverRef = useRef(null);
  const gutterRef = useRef(null);
  const leafRefs = useRef([]);
  const sheenFrontRefs = useRef([]);
  const sheenBackRefs = useRef([]);
  const edgeRightRef = useRef(null);
  const bottomRightRef = useRef(null);
  const topRightRef = useRef(null);
  const edgeLeftRef = useRef(null);
  const bottomLeftRef = useRef(null);
  const topLeftRef = useRef(null);
  const statusTextRef = useRef(null);
  const counterTextRef = useRef(null);
  const threadFillRef = useRef(null);

  const configRef = useRef(config);
  const onCompleteRef = useRef(onComplete);
  const onStateChangeRef = useRef(onStateChange);

  useEffect(() => {
    configRef.current = config;
    onCompleteRef.current = onComplete;
    onStateChangeRef.current = onStateChange;
  }, [config, onComplete, onStateChange]);

  // Build 6 physical seamless two-sided parchment leaves themed from the author's real books
  const leaves = useMemo(() => {
    const books = config?.books || [];
    const brandName = config?.brand?.name || 'KYLE WEST';
    return Array.from({ length: LEAF_COUNT }, (_, i) => {
      const book = books[i % Math.max(books.length, 1)];
      return {
        id: `leaf-${i}`,
        roman: ROMAN[i],
        headerLeft: brandName,
        headerRight: `FOL. ${String(i + 1).padStart(2, '0')}`,
        title:
          i === 0
            ? config?.brand?.heroHeadline || 'Collected Works'
            : i === LEAF_COUNT - 1
            ? 'The Final Page'
            : book?.title || `Chapter ${ROMAN[i]}`,
        quote:
          i === 0
            ? `“${config?.author?.quote?.slice(0, 88) || 'Every story begins in quiet ink.'}${
                (config?.author?.quote?.length || 0) > 88 ? '…' : ''
              }”`
            : i === LEAF_COUNT - 1
            ? 'Every chapter now rests cleanly inside the left cover.'
            : book?.hookLine || book?.subtitle || 'Bound in memory and antique gold.',
        pageNum: i * 2 + 1,
        backTitle: book?.genre?.split(' ')[0] || 'Archive',
        backYear: book?.year || 'MMXXVI',
        backPageNum: i * 2 + 2,
      };
    });
  }, [config]);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    setStatus('playing');
    setErrorMsg('');
    onStateChangeRef.current?.('loading');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const loadState = { ready: false, progress: 0.06, failed: false };
    const halfT = () => (window.innerWidth <= 560 ? 6 : 8);

    // Preload fonts + portrait + all book covers before the book finishes closing
    preloadEssentialResources({
      config: configRef.current,
      attempt,
      timeoutMs: 12000,
      onProgress: (p) => {
        loadState.progress = Math.max(0.06, p);
      },
    })
      .then(() => {
        if (cancelled) return;
        loadState.ready = true;
        loadState.progress = 1;
      })
      .catch((err) => {
        if (cancelled) return;
        loadState.failed = true;
        cancelAnimationFrame(rafId);
        setErrorMsg(
          err?.message ||
            'We could not open this edition right now due to a network or loading issue.'
        );
        setStatus('error');
        onStateChangeRef.current?.('error');
      });

    // Helper: write caption text only when it actually changes (zero unnecessary DOM writes)
    let lastStatus = '';
    let lastCounter = '';
    const setStatusText = (txt) => {
      if (txt !== lastStatus && statusTextRef.current) {
        lastStatus = txt;
        statusTextRef.current.textContent = txt;
      }
    };
    const setCounterText = (txt) => {
      if (txt !== lastCounter && counterTextRef.current) {
        lastCounter = txt;
        counterTextRef.current.textContent = txt;
      }
    };

    // Timeline durations (seconds) — rhythmic, sequential (one page completes BEFORE next starts!)
    const D_INTRO = prefersReduced ? 0.12 : 0.62;
    const D_OPEN = prefersReduced ? 0.2 : 0.88;
    const D_LEAF_TURN = prefersReduced ? 0.08 : 0.64; // fluid single-page sweep
    const D_LEAF_GAP = prefersReduced ? 0.0 : 0.05;   // subtle finger-lift breath
    const D_LEAF_STRIDE = D_LEAF_TURN + D_LEAF_GAP;
    const D_FLIPS_TOTAL = LEAF_COUNT * D_LEAF_STRIDE;
    const D_STACK_PAUSE = prefersReduced ? 0.1 : 0.62;
    const D_CLOSE = prefersReduced ? 0.2 : 0.92;
    const D_SETTLED = prefersReduced ? 0.12 : 0.42;
    const D_EXIT = prefersReduced ? 0.22 : 0.66;

    const T_OPEN_START = D_INTRO;
    const T_FLIP_START = T_OPEN_START + D_OPEN;
    const T_STACK_START = T_FLIP_START + D_FLIPS_TOTAL;
    const T_READY_CHECK = T_STACK_START + D_STACK_PAUSE;

    let closeStartTime = null; // Set strictly once BOTH sequence AND preload are ready
    let revealingSignaled = false;
    let startTimestamp = null;

    // Pre-set Z offsets inside [-5.5 .. +5.5] relative to slab spine midpoint
    const zRightOf = (i) => (LEAF_COUNT - 1 - i) * 2.2 - 5.5;
    const zLeftOf = (i) => i * 2.2 - 5.5;

    const tick = (now) => {
      if (cancelled || loadState.failed) return;
      if (startTimestamp === null) startTimestamp = now;
      const elapsed = (now - startTimestamp) / 1000;
      const ht = halfT();

      // 1) Stage fade-in
      const enterP = easeOutCubic(clamp01(elapsed / 0.55));
      if (stageRef.current) {
        stageRef.current.style.opacity = enterP.toFixed(3);
        stageRef.current.style.transform = `translate3d(0, ${((1 - enterP) * 16).toFixed(2)}px, 0) scale(${lerp(0.95, 1, enterP).toFixed(4)})`;
      }

      // 2) Cover opening progress (0 = closed, 1 = fully open on left)
      const openP = easeInOutCubic(clamp01((elapsed - T_OPEN_START) / D_OPEN));

      // 3) Individual leaf progress [0..1], strictly sequential (page i finishes before i+1 starts!)
      let totalFlippedContinuous = 0;
      let activeChapter = 0;
      for (let i = 0; i < LEAF_COUNT; i += 1) {
        const leafStart = T_FLIP_START + i * D_LEAF_STRIDE;
        const rawP = clamp01((elapsed - leafStart) / D_LEAF_TURN);
        const easedP = easeInOutSine(rawP);
        totalFlippedContinuous += easedP;
        if (rawP > 0) activeChapter = i + 1;

        const leafEl = leafRefs.current[i];
        if (leafEl) {
          const arc = Math.sin(easedP * Math.PI);
          const z = lerp(zRightOf(i), zLeftOf(i), easedP) + arc * 15;
          const rotY = -180 * easedP;
          const bow = -arc * 1.4;
          leafEl.style.transform = `translate3d(0, 0, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) skewY(${bow.toFixed(2)}deg)`;

          // Monotonic z-index (top of right stack -> top of left stack, zero flicker!)
          const zIdx = rawP === 0 ? 45 + (LEAF_COUNT - i) : rawP >= 1 ? 25 + i : 80 + i;
          if (leafEl.style.zIndex !== String(zIdx)) leafEl.style.zIndex = String(zIdx);
        }

        // Synchronized smooth continuous highlight/shadow wave across the turning sheet
        const sheenOpacity = Math.sin(easedP * Math.PI) * 0.92;
        const sheenX = lerp(95, -95, easedP);
        const sf = sheenFrontRefs.current[i];
        const sb = sheenBackRefs.current[i];
        if (sf) {
          sf.style.opacity = sheenOpacity.toFixed(3);
          sf.style.transform = `translate3d(${sheenX.toFixed(1)}%, 0, 0)`;
        }
        if (sb) {
          sb.style.opacity = sheenOpacity.toFixed(3);
          sb.style.transform = `translate3d(${sheenX.toFixed(1)}%, 0, 0)`;
        }
      }

      // 4) Dynamic GPU-scaled gilded stack thickness edges (left grows, right shrinks smoothly every frame!)
      const leftRatio = clamp01(totalFlippedContinuous / LEAF_COUNT);
      const rightRatio = 1 - leftRatio;
      const rScale = rightRatio.toFixed(4);
      const lScale = leftRatio.toFixed(4);

      if (edgeRightRef.current)
        edgeRightRef.current.style.transform = `translate3d(0,0,0) rotateY(90deg) scaleX(${rScale})`;
      if (bottomRightRef.current)
        bottomRightRef.current.style.transform = `translate3d(0,0,0) rotateX(-90deg) scaleY(${rScale})`;
      if (topRightRef.current)
        topRightRef.current.style.transform = `translate3d(0,0,0) rotateX(90deg) scaleY(${rScale})`;

      if (edgeLeftRef.current)
        edgeLeftRef.current.style.transform = `translate3d(0,0,${-ht}px) rotateY(-90deg) scaleX(${lScale})`;
      if (bottomLeftRef.current)
        bottomLeftRef.current.style.transform = `translate3d(0,0,${-ht}px) rotateX(-90deg) scaleY(${lScale})`;
      if (topLeftRef.current)
        topLeftRef.current.style.transform = `translate3d(0,0,${-ht}px) rotateX(90deg) scaleY(${lScale})`;

      // 5) Check when sequence reaches end of stack pause AND essential resources are loaded
      if (closeStartTime === null && elapsed >= T_READY_CHECK && loadState.ready) {
        closeStartTime = elapsed;
      }

      const closeP =
        closeStartTime === null
          ? 0
          : easeInOutCubic(clamp01((elapsed - closeStartTime) / D_CLOSE));

      const exitStart =
        closeStartTime === null ? Infinity : closeStartTime + D_CLOSE + D_SETTLED;
      const exitP =
        elapsed < exitStart ? 0 : easeInOutCubic(clamp01((elapsed - exitStart) / D_EXIT));

      // Trigger main website fade/scale entrance seamlessly as the book dissolves
      if (exitP > 0 && !revealingSignaled) {
        revealingSignaled = true;
        onStateChangeRef.current?.('revealing');
      }

      // 6) Book body global orientation: centered closed -> centered open spread -> centered closed!
      const spreadFactor = openP * (1 - closeP);
      const bookTx = lerp(0, 50, spreadFactor);
      const bookRx = lerp(13, 20, spreadFactor) - exitP * 6;
      const bookRy = lerp(-20, 0, spreadFactor) + exitP * 18;
      const bookRz = lerp(-1, 0, spreadFactor);
      const bookScale = 1 + exitP * 0.06;

      if (bookRef.current) {
        bookRef.current.style.transform = `translate3d(${bookTx.toFixed(2)}%, 0, 0) rotateX(${bookRx.toFixed(2)}deg) rotateY(${bookRy.toFixed(2)}deg) rotateZ(${bookRz.toFixed(2)}deg) scale(${bookScale.toFixed(4)})`;
      }

      // 7) Front cover hinge inside slab (opens from Z=+ht,0° -> Z=-ht,-180° flush on left)
      if (coverRef.current) {
        const covZ = lerp(ht, -ht, openP);
        const covRot = -180 * openP;
        coverRef.current.style.transform = `translate3d(0, 0, ${covZ.toFixed(2)}px) rotateY(${covRot.toFixed(2)}deg)`;
        const cZIdx = openP < 0.15 ? 95 : 1;
        if (coverRef.current.style.zIndex !== String(cZIdx)) {
          coverRef.current.style.zIndex = String(cZIdx);
        }
      }

      // 8) RIGID-BODY CLOSING SLAB (.bl-slab): rotates front cover + ALL 6 stacked pages TOGETHER!
      if (slabRef.current) {
        const slabRot = 180 * closeP;
        slabRef.current.style.transform = `translate3d(0, 0, ${ht}px) rotateY(${slabRot.toFixed(2)}deg)`;
      }

      // 9) Soft gutter shadow, radial halo & ground table shadow synchronized continuously
      if (gutterRef.current) {
        gutterRef.current.style.opacity = spreadFactor.toFixed(3);
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `scale(${lerp(1, 1.24, spreadFactor).toFixed(3)})`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate3d(-50%, 0, 0) scaleX(${lerp(1, 1.9, spreadFactor).toFixed(3)})`;
      }

      // 10) Smooth hairline gold progress thread & subtle literary caption
      const combined =
        closeStartTime !== null
          ? 1
          : Math.min(1, loadState.progress * 0.4 + leftRatio * 0.6);
      if (threadFillRef.current) {
        threadFillRef.current.style.transform = `scaleX(${Math.max(0.04, combined).toFixed(4)})`;
      }

      if (elapsed < T_OPEN_START) {
        setStatusText('Preparing the collector’s edition…');
        setCounterText('');
      } else if (elapsed < T_FLIP_START) {
        setStatusText('Opening the cover…');
        setCounterText('');
      } else if (elapsed < T_STACK_START) {
        const idx = Math.max(1, Math.min(LEAF_COUNT, activeChapter));
        setStatusText(`Turning chapter ${ROMAN[idx - 1]} of ${ROMAN[LEAF_COUNT - 1]}`);
        const settledLeft = Math.round(totalFlippedContinuous);
        setCounterText(`Left stack ${settledLeft} · Right stack ${LEAF_COUNT - settledLeft}`);
      } else if (closeStartTime === null) {
        setStatusText(
          loadState.ready
            ? 'All chapters turned — ready to close'
            : 'Setting final plates & typography…'
        );
        setCounterText(`Left stack ${LEAF_COUNT} · Right stack 0`);
      } else if (closeP < 1) {
        setStatusText('Closing the hardcover edition…');
        setCounterText('');
      } else if (exitP < 1) {
        setStatusText('Welcome inside');
        setCounterText('');
      }

      // 11) Overlay dissolve out cleanly
      if (overlayRef.current && exitP > 0) {
        overlayRef.current.style.opacity = (1 - exitP).toFixed(3);
        overlayRef.current.style.transform = `scale(${lerp(1, 1.04, exitP).toFixed(4)})`;
      }

      // Done! Unmount cleanly and never replay during normal navigation
      if (exitP >= 1) {
        setStatus('done');
        onCompleteRef.current?.();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [attempt]);

  const handleRetry = useCallback(() => {
    setAttempt((n) => n + 1);
  }, []);

  if (status === 'done') return null;

  return (
    <div
      ref={overlayRef}
      className="book-loader-overlay"
      role="status"
      aria-live="polite"
      aria-label={status === 'error' ? 'Failed to load website' : 'Opening collector’s edition'}
    >
      <div className="bl-dust" aria-hidden="true">
        {DUST_MOTES.map((m, i) => (
          <span
            key={i}
            className="bl-mote"
            style={{
              left: m.left,
              top: m.top,
              '--dur': m.dur,
              '--delay': m.delay,
              '--drift': m.drift,
            }}
          />
        ))}
      </div>

      <div ref={haloRef} className="bl-halo" aria-hidden="true" />

      {status === 'error' ? (
        <div className="bl-error-card" role="alert">
          <div className="bl-error-icon">
            <BookX size={24} />
          </div>
          <h2 className="bl-error-title">The Archive Could Not Open</h2>
          <p className="bl-error-msg">
            A network interruption or slow connection prevented essential editions from
            loading. Please check your connection and try opening the book again.
          </p>
          <p className="bl-error-detail">{errorMsg}</p>
          <div className="bl-error-actions">
            <button type="button" className="btn-gold" onClick={handleRetry}>
              <RotateCcw size={15} />
              Retry Opening
            </button>
          </div>
        </div>
      ) : (
        <>
          <div ref={stageRef} className="bl-stage">
            <div ref={shadowRef} className="bl-shadow" aria-hidden="true" />

            <div ref={bookRef} className="bl-book">
              <div className="bl-ribbon" aria-hidden="true" />
              <div className="bl-back-board" />

              {/* Stationary right stack gilded edges */}
              <div ref={edgeRightRef} className="bl-stack-edge-right" aria-hidden="true" />
              <div ref={bottomRightRef} className="bl-stack-bottom-right" aria-hidden="true" />
              <div ref={topRightRef} className="bl-stack-top-right" aria-hidden="true" />

              {/* Leather spine */}
              <div className="bl-spine">
                <span className="bl-spine-band" />
                <span className="bl-spine-label">{config?.brand?.name || 'KYLE WEST'}</span>
                <span className="bl-spine-band" />
              </div>

              {/* Stationary final right page */}
              <div className="bl-base-page">
                <div className="bl-sheet-face bl-sheet-front">
                  <div className="bl-page-header">
                    <span>{config?.brand?.name || 'KYLE WEST'}</span>
                    <span>FINIS</span>
                  </div>
                  <div className="bl-page-body">
                    <div className="bl-page-roman">✦</div>
                    <div className="bl-page-title">The End of the Prologue</div>
                    <div className="bl-page-ornament" />
                    <p className="bl-page-quote">
                      Every chapter now rests on the left. Closing the cover…
                    </p>
                  </div>
                  <div className="bl-page-footer">EX LIBRIS</div>
                </div>
              </div>

              {/* Gutter shadow */}
              <div ref={gutterRef} className="bl-gutter-shadow" aria-hidden="true" />

              {/* RIGID-BODY LEFT SLAB: rotates cover + ALL 6 turned pages together on close! */}
              <div ref={slabRef} className="bl-slab">
                <div ref={edgeLeftRef} className="bl-stack-edge-left" aria-hidden="true" />
                <div ref={bottomLeftRef} className="bl-stack-bottom-left" aria-hidden="true" />
                <div ref={topLeftRef} className="bl-stack-top-left" aria-hidden="true" />

                {leaves.map((leaf, i) => (
                  <div
                    key={leaf.id}
                    ref={(el) => {
                      leafRefs.current[i] = el;
                    }}
                    className="bl-leaf"
                    style={{
                      transform: `translate3d(0, 0, ${((LEAF_COUNT - 1 - i) * 2.2 - 5.5).toFixed(2)}px) rotateY(0deg)`,
                      zIndex: 45 + (LEAF_COUNT - i),
                    }}
                  >
                    <div className="bl-sheet-face bl-sheet-front">
                      <div className="bl-page-header">
                        <span>{leaf.headerLeft}</span>
                        <span>{leaf.headerRight}</span>
                      </div>
                      <div className="bl-page-body">
                        <div className="bl-page-roman">CHAPTER {leaf.roman}</div>
                        <div className="bl-page-title">{leaf.title}</div>
                        <div className="bl-page-ornament" />
                        <p className="bl-page-quote">{leaf.quote}</p>
                        <div className="bl-page-lines" aria-hidden="true">
                          <span className="bl-page-line" style={{ width: '100%' }} />
                          <span className="bl-page-line" style={{ width: '86%', marginInline: 'auto' }} />
                          <span className="bl-page-line" style={{ width: '72%', marginInline: 'auto' }} />
                        </div>
                      </div>
                      <div className="bl-page-footer">{leaf.pageNum}</div>
                      <div
                        ref={(el) => {
                          sheenFrontRefs.current[i] = el;
                        }}
                        className="bl-sheet-sheen"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="bl-sheet-face bl-sheet-back">
                      <div className="bl-page-header">
                        <span>{leaf.backYear}</span>
                        <span>{leaf.backTitle}</span>
                      </div>
                      <div className="bl-page-body">
                        <div className="bl-page-roman" style={{ opacity: 0.78 }}>
                          {leaf.headerRight}
                        </div>
                        <div
                          className="bl-page-title"
                          style={{ fontSize: 'clamp(0.76rem, 1.15vw, 1.02rem)' }}
                        >
                          {leaf.title}
                        </div>
                        <div className="bl-page-ornament" />
                        <div className="bl-page-lines" aria-hidden="true" style={{ marginTop: 10 }}>
                          <span className="bl-page-line" style={{ width: '92%' }} />
                          <span className="bl-page-line" style={{ width: '100%' }} />
                          <span className="bl-page-line" style={{ width: '84%' }} />
                          <span className="bl-page-line" style={{ width: '96%' }} />
                          <span className="bl-page-line" style={{ width: '68%' }} />
                        </div>
                        <p
                          className="bl-page-quote"
                          style={{ fontSize: '0.66rem', opacity: 0.78, marginTop: 10 }}
                        >
                          Collector’s Edition
                        </p>
                      </div>
                      <div className="bl-page-footer">{leaf.backPageNum}</div>
                      <div
                        ref={(el) => {
                          sheenBackRefs.current[i] = el;
                        }}
                        className="bl-sheet-sheen"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                ))}

                {/* Front leather cover */}
                <div ref={coverRef} className="bl-cover" style={{ zIndex: 95 }}>
                  <div className="bl-cover-face bl-cover-front">
                    <div className="bl-cover-frame">
                      <span className="bl-cover-eyebrow">
                        {config?.brand?.imprint || 'LITERARY ARCHIVE'}
                      </span>
                      <svg
                        viewBox="0 0 120 120"
                        className="bl-cover-emblem"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" opacity="0.55" />
                        <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" opacity="0.7" />
                        <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="1" opacity="0.65" />
                        <line x1="60" y1="6" x2="60" y2="114" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
                        <line x1="6" y1="60" x2="114" y2="60" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
                        <path
                          d="M60 32 L66 54 L88 60 L66 66 L60 88 L54 66 L32 60 L54 54 Z"
                          fill="currentColor"
                          opacity="0.92"
                        />
                      </svg>
                      <div>
                        <div className="bl-cover-title">
                          {config?.brand?.name || 'KYLE WEST'}
                        </div>
                        <div className="bl-cover-sub">
                          {config?.brand?.role?.split('·')[0]?.trim() || 'Collected Works'}
                        </div>
                      </div>
                      <span className="bl-cover-edition">MMXXVI · ARCHIVE</span>
                    </div>
                  </div>

                  <div className="bl-cover-face bl-cover-inside">
                    <div className="bl-exlibris">
                      <div className="bl-exlibris-top">EX LIBRIS</div>
                      <div className="bl-exlibris-name">
                        {config?.brand?.name || 'KYLE WEST'}
                      </div>
                      <div className="bl-exlibris-rule" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bl-caption">
            <span className="bl-brand-line">{config?.brand?.name || 'KYLE WEST'}</span>
            <span ref={statusTextRef} className="bl-status-text">
              Preparing the collector’s edition…
            </span>
            <span ref={counterTextRef} className="bl-stack-counter" />
            <div className="bl-thread" aria-hidden="true">
              <div ref={threadFillRef} className="bl-thread-fill" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
