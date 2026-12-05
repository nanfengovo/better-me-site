export function initAtsCompare() {
  const roots = document.querySelectorAll<HTMLElement>('[data-ats-compare]');
  if (roots.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  roots.forEach((root) => {
    const handle = root.querySelector<HTMLElement>('[data-ats-handle]');
    if (!handle) return;

    let current = 50;
    let target = 50;
    let rafId = 0;
    let dragging = false;
    let hovered = false;
    let manualLock = false;

    const render = (val: number) => {
      const clamped = Math.min(96, Math.max(4, val));
      root.style.setProperty('--pos', `${clamped.toFixed(2)}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(clamped)));
    };

    const stepLoop = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.08) {
        current = target;
        render(current);
        rafId = 0;
        return;
      }
      current += diff * 0.2;
      render(current);
      rafId = requestAnimationFrame(stepLoop);
    };

    const animateTo = (next: number, immediate = false) => {
      target = Math.min(96, Math.max(4, next));
      if (prefersReduced || immediate) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        current = target;
        render(current);
        return;
      }
      if (!rafId) rafId = requestAnimationFrame(stepLoop);
    };

    const updateFromClientX = (clientX: number) => {
      const rect = root.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      animateTo(pct);
    };

    root.addEventListener('pointerenter', () => {
      hovered = true;
    });
    root.addEventListener('pointerleave', () => {
      hovered = false;
    });

    handle.addEventListener('pointerdown', (e) => {
      manualLock = true;
      dragging = true;
      handle.setPointerCapture(e.pointerId);
      handle.focus();
      updateFromClientX(e.clientX);
    });

    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    const stopDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (handle.hasPointerCapture(e.pointerId)) {
        handle.releasePointerCapture(e.pointerId);
      }
    };
    handle.addEventListener('pointerup', stopDrag);
    handle.addEventListener('pointercancel', stopDrag);

    root.addEventListener('pointerdown', (e) => {
      if (e.target === handle || handle.contains(e.target as Node)) return;
      manualLock = true;
      updateFromClientX(e.clientX);
    });

    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        manualLock = true;
        animateTo(target + 5);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        manualLock = true;
        animateTo(target - 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        manualLock = true;
        animateTo(4);
      } else if (e.key === 'End') {
        e.preventDefault();
        manualLock = true;
        animateTo(96);
      }
    });

    // Vertical scroll sub-scrubbing (yields immediately to user drag/hover/keyboard)
    window.addEventListener('betterme:ats-scrub', (e) => {
      if (dragging || hovered || manualLock) return;
      const pos = (e as CustomEvent<{ pos?: number }>).detail?.pos;
      if (typeof pos === 'number') {
        animateTo(pos);
      }
    });

    window.addEventListener('betterme:step-change', (e) => {
      const idx = (e as CustomEvent<{ idx?: number }>).detail?.idx;
      if (idx !== 1) {
        manualLock = false;
      }
    });

    render(50);
  });
}
