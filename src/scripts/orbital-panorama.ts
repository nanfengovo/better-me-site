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

  // Slightly livelier yet still graceful & meditative orbital drift (user-requested speed bump)
  const BASE_DRIFT = 0.00105;
  const CAM_LERP = 0.07;
  const HOVER_LERP = 0.1;

  let angle = 0;
  let angularVelocity = BASE_DRIFT;
  let camRotX = 0;
  let camRotY = 0;
  let targetCamRotX = 0;
  let targetCamRotY = 0;
  let scrollDepthProgress = 0.5;
  let smoothScrollDepth = 0.5;

  let hoveredIdx = -1;
  let tappedIdx = -1;
  let isStageHovered = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastDragX = 0;
  let dragMoved = false;
  let dragAxisLocked: 'none' | 'x' | 'y' = 'none';
  let lastScrollY = window.scrollY;
  let inView = false;
  let rafId = 0;
  let activeCaptionIdx = 0;

  // Per-card spring-lerped hover/tap levitation progress [0..1]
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
    const isNarrow = stageW < 640;

    // Scroll-coupled camera push-in (translateZ) and subtle perspective pitch unfold
    smoothScrollDepth += (scrollDepthProgress - smoothScrollDepth) * 0.085;
    const depthCentered = smoothScrollDepth - 0.5;
    const pushScale = isNarrow
      ? 0.96 + Math.cos(depthCentered * Math.PI) * 0.045
      : 0.94 + Math.cos(depthCentered * Math.PI) * 0.085;
    const scrollPitch = -depthCentered * (isNarrow ? 3.5 : 6.5);

    // Damped mouse camera tilt (lerp 0.07 -> restrained ±4° with half-second silk return)
    camRotX += (targetCamRotX - camRotX) * CAM_LERP;
    camRotY += (targetCamRotY - camRotY) * CAM_LERP;

    if (cameraEl) {
      cameraEl.style.transform = `scale(${pushScale.toFixed(4)}) rotateX(${(camRotX + scrollPitch).toFixed(2)}deg) rotateY(${camRotY.toFixed(2)}deg)`;
    }

    // Responsive 3D amphitheater radii: spacious horizontal fan on mobile so 12 cards stay legible
    const radiusX = isNarrow ? Math.max(stageW * 0.52, 188) : Math.min(stageW * 0.44, 575);
    const radiusY = isNarrow ? Math.min(stageH * 0.25, 68) : Math.min(stageH * 0.275, 152);
    const focusIdx = hoveredIdx >= 0 ? hoveredIdx : tappedIdx;

    let bestZ = -Infinity;
    let bestIdx = 0;
    let anyFocused = false;
    for (let i = 0; i < total; i++) {
      const targetLift = i === focusIdx ? 1 : 0;
      hoverLift[i] += (targetLift - hoverLift[i]) * HOVER_LERP;
      if (hoverLift[i] > 0.02) anyFocused = true;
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

      // Weightless organic floating breath wave
      const breathY = prefersReduced ? 0 : Math.sin(nowMs * 0.0014 + i * 0.92) * (isNarrow ? 3 : 4.5);

      // Tactile hover/tap levitation: focused card floats up, scales up, straightens softly toward viewer
      const x = sinT * radiusX;
      const y = cosT * radiusY + breathY - lift * (isNarrow ? 16 : 22);
      const zLiftPx = lift * (isNarrow ? 65 : 95);
      const rotY = -sinT * (isNarrow ? 48 : 54) * (1 - lift * 0.62);
      const rotX = cosT * (isNarrow ? 3.2 : 4.2) * (1 - lift * 0.75);

      const baseScale = isNarrow
        ? 0.56 + 0.48 * ((cosT + 1) * 0.5)
        : 0.61 + 0.43 * ((cosT + 1) * 0.5);
      const siblingYield = anyFocused && i !== focusIdx ? 0.96 : 1;
      const scale = baseScale * siblingYield + lift * (isNarrow ? 0.14 : 0.17);

      // Authentic Z-depth atmospheric fog (#F3F1EC), clearing smoothly to 0 when levitating
      const depthRatio = (1 - cosT) * 0.5;
      const rawFog = Math.min(0.86, Math.pow(depthRatio, 1.12) * 0.88);
      const fogAlpha = rawFog * (1 - lift * 0.96);

      const baseOpacity = Math.max(isNarrow ? 0.36 : 0.48, 1 - Math.pow(depthRatio, 1.45) * (isNarrow ? 0.62 : 0.5));
      const siblingOpacityFactor = anyFocused && i !== focusIdx ? 0.85 : 1;
      const cardOpacity = Math.min(1, baseOpacity * siblingOpacityFactor + lift * (1 - baseOpacity));

      const rawBlur = depthRatio > 0.5 ? ((depthRatio - 0.5) / 0.5) * 1.35 : 0;
      const blurPx = rawBlur * (1 - lift);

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

    syncCaption(focusIdx >= 0 ? focusIdx : bestIdx);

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

  // Responsive scroll-driven angular momentum & push-in depth coupled directly to user's wheel/scroll
  const injectScrollImpulse = (vel: number) => {
    scrollDepthProgress = computeScrollProgress();
    if (!inView || isDragging || hoveredIdx >= 0) return;
    if (Math.abs(vel) > 1.5 && tappedIdx >= 0) tappedIdx = -1;
    const impulse = Math.max(-0.055, Math.min(0.055, vel * 0.00044));
    angularVelocity = Math.max(-0.062, Math.min(0.062, angularVelocity + impulse));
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
        injectScrollImpulse(delta * 0.6);
      },
      { passive: true }
    );
  }

  // Restrained damped mouse camera tilt (±4° with lerp: 0.07) on fine-pointer desktop
  stage.addEventListener('pointerenter', () => {
    if (finePointer) isStageHovered = true;
  });

  stage.addEventListener(
    'pointermove',
    (e) => {
      if (!finePointer) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetCamRotY = nx * 8;
      targetCamRotX = -ny * 7;
    },
    { passive: true }
  );

  stage.addEventListener('pointerleave', () => {
    isStageHovered = false;
    hoveredIdx = -1;
    targetCamRotX = 0;
    targetCamRotY = 0;
  });

  // Per-card hover levitation (desktop) & tap-to-levitate then tap-to-jump (touch mobile)
  cards.forEach((card, i) => {
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' || finePointer) {
        hoveredIdx = i;
      }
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
      if (!finePointer && tappedIdx !== i) {
        e.preventDefault();
        tappedIdx = i;
        return;
      }
      tappedIdx = -1;
      const stepId = card.dataset.orbitalStep || 'guard';
      window.dispatchEvent(new CustomEvent('betterme:open-feature', { detail: { id: stepId } }));
    });
  });

  // Axis-aware horizontal drag/swipe (never steals vertical page scroll on mobile touch!)
  stage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    dragAxisLocked = 'none';
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    lastDragX = e.clientX;
  });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!isDragging) return;
      const totalDx = Math.abs(e.clientX - dragStartX);
      const totalDy = Math.abs(e.clientY - dragStartY);

      if (dragAxisLocked === 'none' && (totalDx > 7 || totalDy > 7)) {
        dragAxisLocked = totalDx >= totalDy ? 'x' : 'y';
      }
      if (dragAxisLocked === 'y') {
        // User is scrolling vertically on mobile — release drag immediately
        isDragging = false;
        return;
      }
      if (dragAxisLocked === 'x') {
        dragMoved = true;
        tappedIdx = -1;
        const dx = e.clientX - lastDragX;
        lastDragX = e.clientX;
        angle += dx * 0.0044;
        angularVelocity = dx * 0.0038;
      }
    },
    { passive: true }
  );

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    dragAxisLocked = 'none';
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  const tick = (nowMs: number) => {
    if (!inView) {
      rafId = 0;
      return;
    }

    if (!isDragging) {
      const focusIdx = hoveredIdx >= 0 ? hoveredIdx : tappedIdx;
      const targetDrift = focusIdx >= 0 ? 0 : isStageHovered ? BASE_DRIFT * 0.35 : BASE_DRIFT;
      angularVelocity += (targetDrift - angularVelocity) * 0.055;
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
