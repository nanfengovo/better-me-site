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
    let hinted = false;
    let userInteracted = false;
    let nudgeTimer1: number | undefined;
    let nudgeTimer2: number | undefined;

    const cancelNudge = () => {
      userInteracted = true;
      window.clearTimeout(nudgeTimer1);
      window.clearTimeout(nudgeTimer2);
    };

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
      current += diff * 0.18;
      render(current);
      rafId = requestAnimationFrame(stepLoop);
    };

    const animateTo = (next: number) => {
      target = Math.min(96, Math.max(4, next));
      if (prefersReduced) {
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

    handle.addEventListener('pointerdown', (e) => {
      cancelNudge();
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
      cancelNudge();
      updateFromClientX(e.clientX);
    });

    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        cancelNudge();
        animateTo(target + 5);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        cancelNudge();
        animateTo(target - 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        cancelNudge();
        animateTo(4);
      } else if (e.key === 'End') {
        e.preventDefault();
        cancelNudge();
        animateTo(96);
      }
    });

    render(50);

    if (!prefersReduced) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (!hinted && !userInteracted && entries.some((e) => e.isIntersecting)) {
            hinted = true;
            obs.disconnect();
            nudgeTimer1 = window.setTimeout(() => {
              if (!dragging && !userInteracted && target === 50) animateTo(38);
              nudgeTimer2 = window.setTimeout(() => {
                if (!dragging && !userInteracted && Math.abs(target - 38) < 1) animateTo(50);
              }, 480);
            }, 220);
          }
        },
        { threshold: 0.35 }
      );
      obs.observe(root);
    }
  });
}
