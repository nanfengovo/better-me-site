export function initOpticalTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-optical-tilt]'));
  if (els.length === 0) return;

  els.forEach((el) => {
    const mode = el.dataset.opticalTilt || 'standard';
    const maxDeg = mode === 'gentle' ? 1.85 : 3.4;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - ny) * maxDeg * 2;
      const ry = (nx - 0.5) * maxDeg * 2;

      el.classList.add('is-tilting');
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`);
      el.style.setProperty('--sheen', '1');
    };

    const onLeave = () => {
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--sheen', '0');
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
  });
}
