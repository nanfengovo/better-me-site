export function initHeroUnfold() {
  const stage = document.querySelector<HTMLElement>('.hero-stage');
  if (!stage) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    stage.style.setProperty('--p', '1');
    return;
  }

  // Prefer native CSS scroll-driven animation when supported
  if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: scroll()')) {
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const progress = Math.min(1, Math.max(0, window.scrollY / 300));
    stage.style.setProperty('--p', progress.toFixed(4));
  };

  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}
