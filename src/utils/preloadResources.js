/**
 * Preloads essential website assets (fonts, author portrait, book cover art)
 * with timeout handling and cache-busting retry support so the book-style
 * loader only completes once critical resources are genuinely ready.
 */

const DEFAULT_TIMEOUT_MS = 12000;

function withTimeout(promise, ms, label) {
  let timerId = null;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => {
      reject(new Error(`${label} timed out after ${Math.round(ms / 1000)}s`));
    }, ms);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timerId) clearTimeout(timerId);
  });
}

function loadImage(src, attempt = 0) {
  return new Promise((resolve, reject) => {
    if (!src) {
      resolve(src);
      return;
    }

    const img = new Image();
    img.decoding = 'async';

    const cacheBustUrl =
      attempt > 0 && !src.startsWith('data:')
        ? `${src}${src.includes('?') ? '&' : '?'}retry=${attempt}-${Date.now()}`
        : src;

    const cleanup = () => {
      img.onload = null;
      img.onerror = null;
    };

    img.onload = () => {
      cleanup();
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => resolve(src));
      } else {
        resolve(src);
      }
    };

    img.onerror = () => {
      cleanup();
      reject(new Error(`Failed to load image: ${src}`));
    };

    img.src = cacheBustUrl;
  });
}

export async function preloadEssentialResources({
  config,
  attempt = 0,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  onProgress,
}) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('No internet connection detected. Please reconnect and try again.');
  }

  const imageUrls = Array.from(
    new Set(
      [
        config?.author?.portrait,
        ...(config?.books || []).map((b) => b?.coverImage),
      ].filter(Boolean)
    )
  );

  const totalSteps = imageUrls.length + 1; // +1 for web fonts
  let completed = 0;

  const report = () => {
    completed += 1;
    if (typeof onProgress === 'function') {
      onProgress(Math.min(completed / totalSteps, 1));
    }
  };

  // Load Google Fonts gracefully (do not fail entire site if a font CDN is slow)
  const fontsTask = (async () => {
    try {
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        await withTimeout(document.fonts.ready, Math.min(4500, timeoutMs), 'Fonts');
      }
    } catch {
      // Fallback system serif/sans remain readable if external font host times out
    } finally {
      report();
    }
  })();

  // Preload all critical images and fail loudly if essential art cannot load
  const imageTasks = imageUrls.map((url) =>
    loadImage(url, attempt)
      .then((loaded) => {
        report();
        return { ok: true, url: loaded };
      })
      .catch((err) => {
        report();
        return { ok: false, url, error: err };
      })
  );

  const [, imageResults] = await withTimeout(
    Promise.all([fontsTask, Promise.all(imageTasks)]),
    timeoutMs,
    'Loading resources'
  );

  const failed = imageResults.filter((r) => !r.ok);
  if (failed.length > 0) {
    throw new Error(
      failed.length === 1
        ? `A required visual asset could not be loaded.`
        : `${failed.length} required visual assets could not be loaded.`
    );
  }

  return { ok: true, loadedCount: imageUrls.length };
}
