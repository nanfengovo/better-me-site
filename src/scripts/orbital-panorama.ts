import { getLenis } from './smooth-scroll';

export function initOrbitalPanorama() {
  const root = document.querySelector<HTMLElement>('[data-orbital-panorama]');
  if (!root) return;

  const stage = root.querySelector<HTMLElement>('[data-orbital-stage]');
  const cameraEl = root.querySelector<HTMLElement>('[data-orbital-camera]');
  const cards = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-orbital-card]'));
  const fogVeils = cards.map((c) => c.querySelector<HTMLElement>('[data-fog-veil]'));
  const captionEl = root.querySelector<HTMLElement>('[data-orbital-caption]');
  const subCaptionEl = root.querySelector<HTMLElement>('[data-orbital-subcaption]');
  if (!stage || cards.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const total = cards.length;
  const stepAngle = (Math.PI * 2) / total;

  // Serene, meditative drift (~3x slower than showroom carousel; motion grows organically from scroll & hover)
  const BASE_DRIFT = 0.00052;
  const CAM_LERP = 0.07;
  const HOVER_LERP = 0.095;

  let angle = 0;
  let angularVelocity = BASE_DRIFT;
  let camRotX = 0;
  let camRotY = 0;
  let targetCamRotX = 0;
  let targetCamRotY = 0;
  let scrollDepthProgress = 0.5;
  let smoothScrollDepth = 0.5;

  let hoveredIdx = -1;
  let isStageHovered = false;
  let isDragging = false;
  let dragStartX = 0;
  let lastDragX = 0;
  let dragMoved = false;
  let lastScrollY = window.scrollY;
  let inView = false;
  let rafId = 0;
  let activeCaptionIdx = 0;

  // Per-card spring-lerped hover levitation progress [0..1]
  const hoverLift = new Float32Array(total);

  const syncCaption = (idx: number) => {
    if (idx === activeCaptionIdx) return;
    activeCaptionIdx = idx;
    const card = cards[idx];
    if (!card) return;
    if (captionEl) captionEl.textContent = card.dataset.orbitalLabel || '';
    if (subCaptionEl) subCaptionEl.textContent = card.dataset.orbitalSub || '';
  };

  const computeScrollProgress = () => {
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const totalTravel = vh + rect.height;
    if (totalTravel <= 0) return 0.5;
    return Math.min(1, Math.max(0, (vh - rect.top) / totalTravel));
  };

  const renderRing = (nowMs: number) => {
    const rect = stage.getBoundingClientRect();
    const stageW = rect.width || 1100;
    const stageH = rect.height || 580;

    // Scroll-coupled camera push-in (translateZ) and subtle perspective pitch unfold
    smoothScrollDepth += (scrollDepthProgress - smoothScrollDepth) * 0.08;
    const depthCentered = smoothScrollDepth - 0.5; // -0.5 entering -> 0 centered -> +0.5 leaving
    const pushScale = 0.94 + Math.cos(depthCentered * Math.PI) * 0.085; // swells gracefully as user scrolls center
    const scrollPitch = -depthCentered * 6.5;

    // Damped mouse camera tilt (lerp 0.07 -> restrained ±4° with half-second silk return)
    camRotX += (targetCamRotX - camRotX) * CAM_LERP;
    camRotY += (targetCamRotY - camRotY) * CAM_LERP;

    if (cameraEl) {
      cameraEl.style.transform = `scale(${pushScale.toFixed(4)}) rotateX(${(camRotX + scrollPitch).toFixed(2)}deg) rotateY(${camRotY.toFixed(2)}deg)`;
    }

    const radiusX = Math.min(stageW * 0.44, 575);
    const radiusY = Math.min(stageH * 0.275, 152);

    let bestZ = -Infinity;
    let bestIdx = 0;
    let anyHovered = false;
    for (let i = 0; i < total; i++) {
      const targetLift = i === hoveredIdx ? 1 : 0;
      hoverLift[i] += (targetLift - hoverLift[i]) * HOVER_LERP;
      if (hoverLift[i] > 0.02) anyHovered = true;
    }

    for (let i = 0; i < total; i++) {
      const card = cards[i];
      const lift = hoverLift[i];
      const theta = angle + i * stepAngle;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta); // +1 front closest, -1 rear farthest

      if (cosT > bestZ) {
        bestZ = cosT;
        bestIdx = i;
      }

      // Weightless organic floating breath wave (very slow & calm)
      const breathY = prefersReduced ? 0 : Math.sin(nowMs * 0.0011 + i * 0.92) * 4.5;

      // Tactile hover levitation: hovered card floats up (-22px), scales up (+0.17), straightens softly toward viewer
      const x = sinT * radiusX;
      const y = cosT * radiusY + breathY - lift * 22;
      const zLiftPx = lift * 95;
      const rotY = -sinT * 54 * (1 - lift * 0.62);
      const rotX = cosT * 4.2 * (1 - lift * 0.75);

      const baseScale = 0.61 + 0.43 * ((cosT + 1) * 0.5);
      const siblingYield = anyHovered && i !== hoveredIdx ? 0.965 : 1;
      const scale = baseScale * siblingYield + lift * 0.17;

      // Authentic Z-depth atmospheric fog (#F3F1EC), clearing smoothly to 0 when levitating
      const depthRatio = (1 - cosT) * 0.5; // 0 front -> 1 rear
      const rawFog = Math.min(0.85, Math.pow(depthRatio, 1.15) * 0.87);
      const fogAlpha = rawFog * (1 - lift * 0.96);

      const baseOpacity = Math.max(0.48, 1 - Math.pow(depthRatio, 1.55) * 0.5);
      const siblingOpacityFactor = anyHovered && i !== hoveredIdx ? 0.86 : 1;
      const cardOpacity = Math.min(1, baseOpacity * siblingOpacityFactor + lift * (1 - baseOpacity));

      const rawBlur = depthRatio > 0.5 ? ((depthRatio - 0.5) / 0.5) * 1.35 : 0;
      const blurPx = rawBlur * (1 - lift);

      // Levitated card rises gracefully above neighboring cards
      const baseZIndex = Math.round((cosT + 1) * 50);
      const zIndex = lift > 0.15 ? 120 + Math.round(lift * 20) : baseZIndex;

      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${zLiftPx.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = cardOpacity.toFixed(3);
      card.style.zIndex = String(zIndex);
      card.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
      card.dataset.depthFog = fogAlpha.toFixed(3);
      card.dataset.hoverLift = lift.toFixed(3);
      card.classList.toggle('is-levitating', lift > 0.25);

      const fogVeil = fogVeils[i];
      if (fogVeil) {
        fogVeil.style.opacity = fogAlpha.toFixed(3);
      }
    }

    syncCaption(hoveredIdx >= 0 ? hoveredIdx : bestIdx);

    root.dataset.orbitalAngle = angle.toFixed(4);
    root.dataset.orbitalVelocity = angularVelocity.toFixed(5);
    root.dataset.orbitalCamRot = `${camRotX.toFixed(2)},${camRotY.toFixed(2)}`;
  };

  // Initial static render
  scrollDepthProgress = computeScrollProgress();
  smoothScrollDepth = scrollDepthProgress;
  renderRing(0);

  if (prefersReduced) {
    window.addEventListener('resize', () => renderRing(0), { passive: true });
    cards.forEach((card, i) => {
      card.addEventListener('mouseenter', () => {
        hoveredIdx = i;
        hoverLift[i] = 1;
        renderRing(0);
      });
      card.addEventListener('mouseleave', () => {
        hoveredIdx = -1;
        hoverLift[i] = 0;
        renderRing(0);
      });
      card.addEventListener('click', () => {
        const stepId = card.dataset.orbitalStep || 'guard';
        window.dispatchEvent(new CustomEvent('betterme:open-feature', { detail: { id: stepId } }));
      });
    });
    return;
  }

  // Gentle scroll-driven angular momentum & push-in depth coupled directly to user's wheel
  const injectScrollImpulse = (vel: number) => {
    scrollDepthProgress = computeScrollProgress();
    if (!inView || isDragging || hoveredIdx >= 0) return;
    const impulse = Math.max(-0.042, Math.min(0.042, vel * 0.00034));
    angularVelocity = Math.max(-0.048, Math.min(0.048, angularVelocity + impulse));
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
        injectScrollImpulse(delta * 0.55);
      },
      { passive: true }
    );
  }

  // Restrained damped mouse camera tilt (±4° with lerp: 0.07)
  stage.addEventListener('pointerenter', () => {
    isStageHovered = true;
  });

  stage.addEventListener(
    'pointermove',
    (e) => {
      if (!finePointer) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetCamRotY = nx * 8; // ±4°
      targetCamRotX = -ny * 7; // ±3.5°
    },
    { passive: true }
  );

  stage.addEventListener('pointerleave', () => {
    isStageHovered = false;
    hoveredIdx = -1;
    targetCamRotX = 0;
    targetCamRotY = 0;
  });

  // Per-card hover levitation & calm focus pause
  cards.forEach((card, i) => {
    card.addEventListener('pointerenter', () => {
      hoveredIdx = i;
    });
    card.addEventListener('pointerleave', () => {
      if (hoveredIdx === i) hoveredIdx = -1;
    });
    card.addEventListener('focus', () => {
      hoveredIdx = i;
    });
    card.addEventListener('blur', () => {
      if (hoveredIdx === i) hoveredIdx = -1;
    });
    card.addEventListener('click', (e) => {
      if (dragMoved) {
        e.preventDefault();
        return;
      }
      const stepId = card.dataset.orbitalStep || 'guard';
      window.dispatchEvent(new CustomEvent('betterme:open-feature', { detail: { id: stepId } }));
    });
  });

  // Silky horizontal pointer drag with soft inertial decay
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
    angle += dx * 0.0036;
    angularVelocity = dx * 0.0032;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  const tick = (nowMs: number) => {
    if (!inView) {
      rafId = 0;
      return;
    }

    if (!isDragging) {
      // Hovering a specific card pauses rotation gently to 0; hovering arena slows drift down to a whisper
      const targetDrift = hoveredIdx >= 0 ? 0 : isStageHovered ? BASE_DRIFT * 0.35 : BASE_DRIFT;
      angularVelocity += (targetDrift - angularVelocity) * 0.05;
      angle += angularVelocity;
    }

    renderRing(nowMs);
    rafId = requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      inView = visible;
      if (visible && !rafId) {
        lastScrollY = window.scrollY;
        scrollDepthProgress = computeScrollProgress();
        rafId = requestAnimationFrame(tick);
      } else if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { rootMargin: '160px 0px 160px 0px', threshold: 0.01 }
  );
  obs.observe(root);

  window.addEventListener(
    'resize',
    () => {
      scrollDepthProgress = computeScrollProgress();
      renderRing(performance.now());
    },
    { passive: true }
  );
}
