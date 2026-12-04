export function initAppleMotion() {
  const header = document.getElementById('site-header');
  const lightBands = Array.from(
    document.querySelectorAll<HTMLElement>(
      '[data-theme-band="light"], [data-theme-band="bone"], [data-theme-band="white"]'
    )
  );

  // 1. Dynamic Apple frosted header light/dark inversion + scrolled state
  if (header) {
    let raf = 0;
    const syncHeader = () => {
      raf = 0;
      header.classList.toggle('scrolled', window.scrollY > 18);
      if (lightBands.length > 0) {
        const heroBone = document.documentElement.dataset.heroBone === 'true';
        const probeY = 44;
        const onLight =
          heroBone ||
          lightBands.some((band) => {
            const rect = band.getBoundingClientRect();
            return rect.top <= probeY && rect.bottom >= probeY;
          });
        header.classList.toggle('on-light', onLight);

        const midY = window.innerHeight * 0.5;
        const midOnLight =
          heroBone ||
          lightBands.some((band) => {
            const rect = band.getBoundingClientRect();
            return rect.top <= midY && rect.bottom >= midY;
          });
        document.documentElement.dataset.chrome = midOnLight ? 'light' : 'dark';
      }
    };

    const scheduleSync = () => {
      if (!raf) raf = requestAnimationFrame(syncHeader);
    };

    syncHeader();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
  }

  // 2. Fallback observer for .scroll-zoom when native CSS view-timeline is unsupported
  const zoomEls = document.querySelectorAll<HTMLElement>('.scroll-zoom');
  if (zoomEls.length > 0) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasViewTimeline =
      typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: view()');

    if (prefersReduced || !('IntersectionObserver' in window)) {
      zoomEls.forEach((el) => el.classList.add('in'));
    } else if (!hasViewTimeline) {
      const zoomObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      zoomEls.forEach((el) => zoomObserver.observe(el));
    }
  }

  // 3. Apple-style circular Play/Pause control for ambient loop videos
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-video-toggle]');
  toggles.forEach((btn) => {
    const wrap = btn.closest('.video-loop-wrap');
    const video = wrap?.querySelector<HTMLVideoElement>('video');
    if (!video) return;

    const syncButton = () => {
      const paused = video.paused;
      btn.classList.toggle('is-paused', paused);
      btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      btn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
    };

    syncButton();
    video.addEventListener('play', syncButton);
    video.addEventListener('pause', syncButton);

    btn.addEventListener('click', () => {
      if (video.paused) {
        delete video.dataset.userPaused;
        if (video.preload === 'none') video.preload = 'metadata';
        video.play().catch(() => {});
      } else {
        video.dataset.userPaused = 'true';
        video.pause();
      }
      syncButton();
    });
  });
}
