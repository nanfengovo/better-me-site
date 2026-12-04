export function initAppleMotion() {
  const header = document.getElementById('site-header');
  const lightBands = Array.from(
    document.querySelectorAll<HTMLElement>(
      '[data-theme-band="paper"], [data-theme-band="light"], [data-theme-band="bone"], .band-paper'
    )
  );

  // Sync top header scrolled state & dark/light ink inversion over Warm Alabaster Paper sheets
  if (header) {
    let raf = 0;
    const syncHeader = () => {
      raf = 0;
      header.classList.toggle('scrolled', window.scrollY > 18);
      if (lightBands.length > 0) {
        const probeY = 44;
        const onLight = lightBands.some((band) => {
          const rect = band.getBoundingClientRect();
          return rect.top <= probeY && rect.bottom >= probeY;
        });
        header.classList.toggle('on-light', onLight);
      }
    };

    const scheduleSync = () => {
      if (!raf) raf = requestAnimationFrame(syncHeader);
    };

    syncHeader();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
  }
}
