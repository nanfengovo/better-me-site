import { getLenis } from './smooth-scroll';

export function initOrbitalPanorama() {
  const root = document.querySelector<HTMLElement>('[data-orbital-panorama]');
  if (!root) return;

  const stage = root.querySelector<HTMLElement>('[data-orbital-stage]');
  const cards = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-orbital-card]'));
  const fogVeils = cards.map((c) => c.querySelector<HTMLElement>('[data-fog-veil]'));
  const captionEl = root.querySelector<HTMLElement>('[data-orbital-caption]');
  if (!stage || cards.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = cards.length;
  const stepAngle = (Math.PI * 2) / total;

  let angle = 0;
  let angularVelocity = 0.0016;
  const baseDrift = 0.0016;
  let isHovered = false;
  let isDragging = false;
  let dragStartX = 0;
  let lastDragX = 0;
  let dragMoved = false;
  let lastScrollY = window.scrollY;
  let inView = false;
  let rafId = 0;
  let frontIdx = 0;

  const renderRing = () => {
    const rect = stage.getBoundingClientRect();
    const stageW = rect.width || 1100;
    const stageH = rect.height || 500;
    const radiusX = Math.min(stageW * 0.44, 570);
    const radiusY = Math.min(stageH * 0.275, 146);

    let bestZ = -Infinity;
    let bestIdx = 0;

    for (let i = 0; i < total; i++) {
      const card = cards[i];
      const theta = angle + i * stepAngle;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta); // +1 front closest, -1 rear farthest

      if (cosT > bestZ) {
        bestZ = cosT;
        bestIdx = i;
      }

      const x = sinT * radiusX;
      const y = cosT * radiusY;
      const rotY = -sinT * 56;
      const rotX = cosT * 4.5;
      const scale = 0.6 + 0.44 * ((cosT + 1) * 0.5);

      // Authentic Z-depth distance fog matching Warm Alabaster Paper (#F3F1EC)
      const depthRatio = (1 - cosT) * 0.5; // 0 front -> 1 rear
      const fogAlpha = Math.min(0.86, Math.pow(depthRatio, 1.15) * 0.88);
      const cardOpacity = Math.max(0.46, 1 - Math.pow(depthRatio, 1.55) * 0.52);
      const blurPx = depthRatio > 0.5 ? ((depthRatio - 0.5) / 0.5) * 1.4 : 0;
      const zIndex = Math.round((cosT + 1) * 50);

      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = cardOpacity.toFixed(3);
      card.style.zIndex = String(zIndex);
      card.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
      card.dataset.depthFog = fogAlpha.toFixed(3);

      const fogVeil = fogVeils[i];
      if (fogVeil) {
        fogVeil.style.opacity = fogAlpha.toFixed(3);
      }
    }

    if (bestIdx !== frontIdx) {
      frontIdx = bestIdx;
      if (captionEl) {
        captionEl.textContent = cards[bestIdx].dataset.orbitalLabel || '';
      }
    }

    root.dataset.orbitalAngle = angle.toFixed(4);
    root.dataset.orbitalVelocity = angularVelocity.toFixed(5);
  };

  // Initial projection
  renderRing();

  if (prefersReduced) {
    window.addEventListener('resize', renderRing, { passive: true });
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const stepId = card.dataset.orbitalStep || 'guard';
        window.dispatchEvent(new CustomEvent('betterme:open-feature', { detail: { id: stepId } }));
      });
    });
    return;
  }

  // Real Scroll Angular Momentum coupled to Lenis scroll velocity (and fallback window scroll delta)
  const injectScrollImpulse = (vel: number) => {
    if (!inView || isDragging) return;
    const impulse = Math.max(-0.075, Math.min(0.075, vel * 0.00058));
    angularVelocity = Math.max(-0.085, Math.min(0.085, angularVelocity + impulse));
  };

  const lenis = getLenis();
  if (lenis) {
    lenis.on('scroll', (e: { velocity?: number }) => {
      if (typeof e.velocity === 'number') {
        injectScrollImpulse(e.velocity);
      }
    });
  } else {
    window.addEventListener(
      'scroll',
      () => {
        const curY = window.scrollY;
        const delta = curY - lastScrollY;
        lastScrollY = curY;
        injectScrollImpulse(delta * 0.65);
      },
      { passive: true }
    );
  }

  // Silky horizontal pointer drag with inertial momentum
  stage.addEventListener('pointerenter', () => {
    isHovered = true;
  });
  stage.addEventListener('pointerleave', () => {
    isHovered = false;
  });

  stage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    lastDragX = e.clientX;
    angularVelocity = 0;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastDragX;
    lastDragX = e.clientX;
    if (Math.abs(e.clientX - dragStartX) > 6) dragMoved = true;
    angle += dx * 0.0046;
    angularVelocity = dx * 0.0042;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  cards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (dragMoved) {
        e.preventDefault();
        return;
      }
      const stepId = card.dataset.orbitalStep || 'guard';
      window.dispatchEvent(new CustomEvent('betterme:open-feature', { detail: { id: stepId } }));
    });
  });

  const tick = () => {
    if (!inView) {
      rafId = 0;
      return;
    }

    if (!isDragging) {
      const target = isHovered ? 0 : baseDrift;
      angularVelocity += (target - angularVelocity) * 0.055;
      angle += angularVelocity;
    }

    renderRing();
    rafId = requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      inView = visible;
      if (visible && !rafId) {
        lastScrollY = window.scrollY;
        rafId = requestAnimationFrame(tick);
      } else if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
  );
  obs.observe(root);

  window.addEventListener('resize', renderRing, { passive: true });
}
