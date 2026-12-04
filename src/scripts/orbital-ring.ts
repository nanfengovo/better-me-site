import {
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Fog,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  NoToneMapping,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from 'three';

export interface RingSlot {
  featureId: string;
  textureUrl: string;
}

export interface OrbitalCallbacks {
  onActiveChange: (featureId: string, isHover: boolean) => void;
  onSelectFeature: (featureId: string) => void;
}

export interface OrbitalController {
  spinToFeature: (featureId: string) => void;
  destroy: () => void;
}

interface CardRecord {
  index: number;
  featureId: string;
  angle: number;
  pivot: Group;
  mesh: Mesh;
  material: MeshBasicMaterial;
  currentScale: number;
  currentRadius: number;
  currentOpacity: number;
}

function makeRoundedCardTexture(
  img: HTMLImageElement,
  maxAnisotropy: number
): CanvasTexture {
  const w = 768;
  const h = 480;
  const pad = 4;
  const r = 18;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, r);
    ctx.clip();

    // Cover-fit image cleanly into 1.60:1 card
    const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const boxW = w - pad * 2;
    const boxH = h - pad * 2;
    const boxRatio = boxW / boxH;
    let drawW = boxW;
    let drawH = boxH;
    let drawX = pad;
    let drawY = pad;
    if (imgRatio > boxRatio) {
      drawH = boxH;
      drawW = boxH * imgRatio;
      drawX = pad - (drawW - boxW) / 2;
    } else {
      drawW = boxW;
      drawH = boxW / imgRatio;
      drawY = pad - (drawH - boxH) / 2;
    }
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();

    // Subtle museum print hairline frame so white UI screenshots read sharply on warm #e9e7e4
    ctx.beginPath();
    ctx.roundRect(pad + 0.75, pad + 0.75, w - pad * 2 - 1.5, h - pad * 2 - 1.5, r);
    ctx.strokeStyle = 'rgba(22, 30, 46, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function makePlaceholderTexture(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 80;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.beginPath();
    ctx.roundRect(2, 2, 124, 76, 6);
    ctx.fillStyle = '#dcd9d4';
    ctx.fill();
    ctx.strokeStyle = 'rgba(22, 30, 46, 0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export function mountOrbitalRing(
  root: HTMLElement,
  slots: RingSlot[],
  callbacks: OrbitalCallbacks
): OrbitalController | null {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-orbital-canvas]');
  if (!canvas || slots.length === 0) return null;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    root.dataset.orbitalFallback = 'true';
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NoToneMapping;

  const scene = new Scene();
  // Atmospheric warm-bone depth fog so rear-arc curved tiles melt into #e9e7e4 (Andrew.cards #redeem)
  scene.fog = new Fog('#e9e7e4', 9.0, 15.2);
  const camera = new PerspectiveCamera(34, 16 / 9, 0.1, 100);
  camera.position.set(0, 0.18, 10.6);
  camera.lookAt(0, 0.08, 0);

  const CARD_COUNT = slots.length;
  const STEP_ANGLE = (Math.PI * 2) / CARD_COUNT;
  const RING_RADIUS = 3.55;
  const CARD_ARC_W = 0.96;
  const CARD_H = 0.6;
  const THETA_LEN = 2 * Math.asin(CARD_ARC_W / (2 * RING_RADIUS));

  const sharedGeo = new CylinderGeometry(
    RING_RADIUS,
    RING_RADIUS,
    CARD_H,
    10,
    1,
    true,
    -THETA_LEN / 2,
    THETA_LEN
  );
  sharedGeo.translate(0, 0, -RING_RADIUS);

  const ringTiltGroup = new Group();
  const ringSpinGroup = new Group();
  ringTiltGroup.add(ringSpinGroup);
  scene.add(ringTiltGroup);

  const placeholderTex = makePlaceholderTexture();
  const loadedTextures = new Map<string, CanvasTexture>();
  const pendingUrls = new Map<string, CardRecord[]>();
  const cards: CardRecord[] = [];
  const cardMeshes: Mesh[] = [];

  for (let i = 0; i < CARD_COUNT; i++) {
    const slot = slots[i];
    const angle = i * STEP_ANGLE;
    const pivot = new Group();
    pivot.rotation.y = angle;

    const material = new MeshBasicMaterial({
      map: placeholderTex,
      side: DoubleSide,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      toneMapped: false,
    });

    const mesh = new Mesh(sharedGeo, material);
    mesh.position.set(0, 0, RING_RADIUS);
    mesh.rotation.x = MathUtils.degToRad(-10);
    mesh.userData = { cardIndex: i, featureId: slot.featureId };
    pivot.add(mesh);
    ringSpinGroup.add(pivot);

    const record: CardRecord = {
      index: i,
      featureId: slot.featureId,
      angle,
      pivot,
      mesh,
      material,
      currentScale: 1,
      currentRadius: RING_RADIUS,
      currentOpacity: 1,
    };
    cards.push(record);
    cardMeshes.push(mesh);

    const list = pendingUrls.get(slot.textureUrl) || [];
    list.push(record);
    pendingUrls.set(slot.textureUrl, list);
  }

  // Load each unique WebP image once and share its rounded CanvasTexture across matching slots
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  let destroyed = false;
  pendingUrls.forEach((records, url) => {
    const img = new Image();
    img.decoding = 'async';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (destroyed) return;
      const tex = makeRoundedCardTexture(img, maxAniso);
      loadedTextures.set(url, tex);
      records.forEach((rec) => {
        rec.material.map = tex;
        rec.material.needsUpdate = true;
      });
      renderOnce();
    };
    img.src = url;
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IDLE_SPEED = prefersReduced ? 0 : (Math.PI * 2) / 24;

  let ringAngle = 0;
  let velocity = IDLE_SPEED;
  let spinTargetAngle: number | null = null;
  let hoveredCard: CardRecord | null = null;
  let lastReportedFeature = slots[0].featureId;
  let lastReportedHover = false;

  // Pointer & Drag state
  const raycaster = new Raycaster();
  const pointerNdc = new Vector2(-99, -99);
  let pointerInside = false;
  let pointerDown = false;
  let isDragging = false;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastMoveTime = 0;
  let activePointerId = -1;
  let touchAxis: 'none' | 'horizontal' | 'vertical' = 'none';

  const isFrontFacing = (card: CardRecord) => Math.cos(card.angle + ringAngle) > 0.14;

  const updatePointerNdc = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  };

  const pickFrontCard = (): CardRecord | null => {
    if (!pointerInside) return null;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(cardMeshes, false);
    for (const hit of hits) {
      const idx = hit.object.userData?.cardIndex;
      if (typeof idx === 'number') {
        const card = cards[idx];
        if (card && isFrontFacing(card)) {
          return card;
        }
      }
    }
    return null;
  };

  const updateLayout = () => {
    const rect = root.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(460, Math.round(rect.height));
    const aspect = w / h;
    const isMobile = w < 768;

    camera.aspect = aspect;
    camera.fov = isMobile ? 38 : 34;
    if (isMobile) {
      camera.position.set(0, 0.25, Math.max(11.4, 8.6 / Math.max(0.55, aspect)));
      ringTiltGroup.rotation.x = MathUtils.degToRad(31);
      ringTiltGroup.position.y = 0.24;
    } else {
      const extraZ = Math.max(0, 1.85 - aspect) * 1.9;
      camera.position.set(0, 0.18, 9.9 + extraZ);
      ringTiltGroup.rotation.x = MathUtils.degToRad(26.5);
      ringTiltGroup.position.y = 0.24;
    }
    camera.lookAt(0, 0.08, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderOnce();
  };

  const onPointerMove = (e: PointerEvent) => {
    pointerInside = true;
    updatePointerNdc(e.clientX, e.clientY);

    if (!pointerDown) {
      if (e.pointerType !== 'touch') {
        hoveredCard = pickFrontCard();
        root.dataset.orbitalState = hoveredCard ? 'hover' : 'idle';
      }
      return;
    }

    const totalDx = e.clientX - downX;
    const totalDy = e.clientY - downY;

    if (e.pointerType === 'touch' && touchAxis === 'none') {
      if (Math.hypot(totalDx, totalDy) > 8) {
        touchAxis = Math.abs(totalDx) >= Math.abs(totalDy) * 1.15 ? 'horizontal' : 'vertical';
      }
      if (touchAxis === 'vertical') {
        pointerDown = false;
        isDragging = false;
        return;
      }
    }

    if (!isDragging && Math.abs(totalDx) > 6) {
      isDragging = true;
      spinTargetAngle = null;
      hoveredCard = null;
      root.dataset.orbitalState = 'dragging';
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture error on synthetic events
      }
    }

    if (isDragging) {
      const now = performance.now();
      const dt = Math.max(0.008, (now - lastMoveTime) / 1000);
      const stepDx = e.clientX - lastX;
      lastX = e.clientX;
      lastMoveTime = now;

      const deltaAngle = stepDx * 0.0044;
      ringAngle += deltaAngle;
      const instVel = MathUtils.clamp(deltaAngle / dt, -3.2, 3.2);
      velocity = MathUtils.lerp(velocity, instVel, 0.45);
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerInside = true;
    updatePointerNdc(e.clientX, e.clientY);
    pointerDown = true;
    isDragging = false;
    touchAxis = 'none';
    downX = e.clientX;
    downY = e.clientY;
    lastX = e.clientX;
    lastMoveTime = performance.now();
    activePointerId = e.pointerId;
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!pointerDown && e.pointerId !== activePointerId) return;
    const travel = Math.hypot(e.clientX - downX, e.clientY - downY);
    const wasDragging = isDragging;
    pointerDown = false;
    isDragging = false;
    touchAxis = 'none';

    if (canvas.hasPointerCapture(e.pointerId)) {
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }

    updatePointerNdc(e.clientX, e.clientY);
    const hitCard = pickFrontCard();

    if (!wasDragging && travel < 8 && hitCard) {
      callbacks.onSelectFeature(hitCard.featureId);
    }

    hoveredCard = e.pointerType === 'touch' ? null : hitCard;
    root.dataset.orbitalState = hoveredCard ? 'hover' : 'idle';
  };

  const onPointerLeave = () => {
    pointerInside = false;
    if (!isDragging) {
      hoveredCard = null;
      root.dataset.orbitalState = 'idle';
    }
  };

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerLeave);

  // Subtle scroll-velocity coupling so vertical scroll gently nudges the 3D orbital momentum
  let lastScrollY = window.scrollY;
  const onScrollMomentum = () => {
    const curY = window.scrollY;
    const dy = curY - lastScrollY;
    lastScrollY = curY;
    if (!inViewport || isDragging || hoveredCard || prefersReduced || Math.abs(dy) > 260) return;
    const impulse = MathUtils.clamp(dy * 0.0014, -0.28, 0.28);
    velocity = MathUtils.clamp(velocity + impulse, -1.6, 1.6);
  };
  window.addEventListener('scroll', onScrollMomentum, { passive: true });

  let rafId = 0;
  let lastFrameTime = performance.now();
  let inViewport = true;

  const renderOnce = () => {
    ringSpinGroup.rotation.y = ringAngle;
    renderer.render(scene, camera);
  };

  const animate = (now: number) => {
    if (destroyed || !inViewport) {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(animate);

    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    // Pause GPU work while a modal dialog covers the screen
    if (document.querySelector('dialog[open]')) return;

    if (!isDragging) {
      if (hoveredCard) {
        velocity = MathUtils.damp(velocity, 0, 6.0, dt);
        ringAngle += velocity * dt;
      } else if (spinTargetAngle !== null) {
        const diff = spinTargetAngle - ringAngle;
        if (Math.abs(diff) < 0.006) {
          ringAngle = spinTargetAngle;
          spinTargetAngle = null;
          velocity = IDLE_SPEED;
        } else {
          ringAngle = MathUtils.damp(ringAngle, spinTargetAngle, 6.2, dt);
          velocity = 0;
        }
      } else {
        velocity = MathUtils.damp(velocity, IDLE_SPEED, 3.0, dt);
        ringAngle += velocity * dt;
      }
    }

    // Re-check hover against updated ringAngle on desktop
    if (!isDragging && pointerInside && hoveredCard && !isFrontFacing(hoveredCard)) {
      hoveredCard = pickFrontCard();
      root.dataset.orbitalState = hoveredCard ? 'hover' : 'idle';
    }

    const activeHover = !isDragging ? hoveredCard : null;
    const dampFactor = 1 - Math.exp(-10 * dt);

    for (const card of cards) {
      const isTarget = activeHover === card;
      const frontFactor = Math.cos(card.angle + ringAngle); // +1 front center, -1 rear back
      // Rear cards gently veil into warm plaster haze while front center locks razor-sharp
      const depthAlpha = MathUtils.clamp(0.42 + (frontFactor + 1) * 0.34, 0.42, 1.0);
      const targetScale = isTarget ? 1.09 : 1.0;
      const targetRadius = isTarget ? RING_RADIUS + 0.14 : RING_RADIUS;
      const targetOpacity = activeHover ? (isTarget ? 1.0 : 0.32 * depthAlpha) : depthAlpha;

      card.currentScale += (targetScale - card.currentScale) * dampFactor;
      card.currentRadius += (targetRadius - card.currentRadius) * dampFactor;
      card.currentOpacity += (targetOpacity - card.currentOpacity) * dampFactor;

      card.mesh.scale.setScalar(card.currentScale);
      card.mesh.position.z = card.currentRadius;
      card.material.opacity = card.currentOpacity;
    }

    // Determine active feature for dynamic caption sync
    let activeFeature: string;
    const isHoverNow = Boolean(activeHover);
    if (activeHover) {
      activeFeature = activeHover.featureId;
    } else {
      const frontIdx = ((Math.round(-ringAngle / STEP_ANGLE) % CARD_COUNT) + CARD_COUNT) % CARD_COUNT;
      activeFeature = cards[frontIdx].featureId;
    }

    if (activeFeature !== lastReportedFeature || isHoverNow !== lastReportedHover) {
      lastReportedFeature = activeFeature;
      lastReportedHover = isHoverNow;
      callbacks.onActiveChange(activeFeature, isHoverNow);
    }

    renderOnce();
  };

  const startLoop = () => {
    if (!destroyed && inViewport && !rafId) {
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  };

  const resizeObs = new ResizeObserver(() => updateLayout());
  resizeObs.observe(root);

  const viewObs = new IntersectionObserver(
    (entries) => {
      inViewport = entries.some((e) => e.isIntersecting);
      if (inViewport) {
        startLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { rootMargin: '120px 0px', threshold: 0.01 }
  );
  viewObs.observe(root);

  updateLayout();
  startLoop();

  const spinToFeature = (featureId: string) => {
    const matching = cards.filter((c) => c.featureId === featureId);
    if (matching.length === 0) return;

    // Pick shortest angular path to bring a matching card dead-center in front (+Z)
    let bestTarget = ringAngle;
    let bestAbs = Infinity;
    for (const c of matching) {
      const rawTarget = -c.angle;
      // Wrap relative to current ringAngle into [-PI, PI]
      const diff = Math.atan2(Math.sin(rawTarget - ringAngle), Math.cos(rawTarget - ringAngle));
      if (Math.abs(diff) < bestAbs) {
        bestAbs = Math.abs(diff);
        bestTarget = ringAngle + diff;
      }
    }
    spinTargetAngle = bestTarget;
    hoveredCard = null;
    if (prefersReduced) {
      ringAngle = bestTarget;
      spinTargetAngle = null;
      renderOnce();
      callbacks.onActiveChange(featureId, false);
    } else {
      startLoop();
    }
  };

  const destroy = () => {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    resizeObs.disconnect();
    viewObs.disconnect();
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('scroll', onScrollMomentum);
    sharedGeo.dispose();
    placeholderTex.dispose();
    loadedTextures.forEach((t) => t.dispose());
    cards.forEach((c) => c.material.dispose());
    renderer.dispose();
  };

  return { spinToFeature, destroy };
}
