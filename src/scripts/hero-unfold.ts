import { getHeroPbrCard } from './volumetric-rays';

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// 3-Beat Hero Scroll Choreography (Andrew.cards AndrewCardsSection continuous morph):
// Beat 1 (0.00 -> 0.28): Volumetric Hero + Floating 3D PBR Card + CTAs
// Beat 2 (0.28 -> 0.62): Atmospheric dissolve to warm bone #e9e7e4 + sculptural card turn + center statement
// Beat 3 (0.62 -> 1.00): Card docks smoothly into the unfolding 3D tilted Mac Studio Window
export function initHeroUnfold() {
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const track = stage?.querySelector<HTMLElement>('[data-hero-track]');
  if (!stage || !track) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;

  const update = () => {
    raf = 0;
    const isDesktop = window.innerWidth >= 1024;
    const rect = track.getBoundingClientRect();

    if (!isDesktop) {
      stage.dataset.heroBeat = '1';
      document.documentElement.dataset.heroBone = 'false';
      stage.style.setProperty('--bone-o', '0');
      stage.style.setProperty('--b1-fade', '1');
      stage.style.setProperty('--b1-y', '0px');
      stage.style.setProperty('--b2-o', '0');
      stage.style.setProperty('--b3-o', '1');
      stage.style.setProperty('--card-o', '1');
      stage.style.setProperty('--card-y', '0px');
      stage.style.setProperty('--card-s', '1');
      stage.style.setProperty('--switch-o', '1');
      return;
    }

    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const p = clamp01(-rect.top / scrollable);

    // Beat 1 exit (0.02 -> 0.28)
    const b1Exit = smoothstep(0.02, 0.28, p);
    const b1Fade = 1 - b1Exit;
    const b1Y = -140 * b1Exit;

    // Warm Bone #e9e7e4 Atmospheric Dissolve (0.18 -> 0.50)
    const boneO = smoothstep(0.18, 0.50, p);

    // Invert Header & Horizon Dots cleanly when Hero dissolves into warm bone (#e9e7e4)
    const heroInViewport = rect.bottom > 80 && rect.top <= 44;
    const heroBoneActive = heroInViewport && boneO > 0.52;
    document.documentElement.dataset.heroBone = heroBoneActive ? 'true' : 'false';

    // Beat 2 Statement (enters 0.34 -> 0.50, holds, exits 0.62 -> 0.74)
    const b2In = smoothstep(0.34, 0.50, p);
    const b2Out = smoothstep(0.62, 0.74, p);
    const b2O = b2In * (1 - b2Out);
    const b2Blur = prefersReduced ? 0 : (1 - b2In) * 8 + b2Out * 6;

    // Persistent 3D PBR Card trajectory:
    // At p=0: lower center (+20svh, scale 1)
    // At p=0.45: dead center (0svh, scale 1.12)
    // At p=0.66 -> 0.84: glides upward & scales down into the unfolding MacWindow
    const toCenter = smoothstep(0.06, 0.44, p);
    const toDock = smoothstep(0.64, 0.84, p);
    const cardYsvh = 19.5 * (1 - toCenter) - 4 * toDock;
    const cardScale = 1 + 0.12 * toCenter - 0.56 * toDock;
    const cardOpacity = 1 - smoothstep(0.70, 0.85, p);

    // SWITCH CARD pill stays interactive across Beat 1 and Beat 2, fades before Beat 3 MacWindow
    const switchO = 1 - smoothstep(0.60, 0.72, p);

    // Beat 3: Iconic 3D Tilted Mac Studio Window unfolds cleanly on warm bone (0.68 -> 0.94)
    const b3In = smoothstep(0.68, 0.86, p);
    const unfold = smoothstep(0.70, 0.96, p);
    const dockTilt = prefersReduced ? 0 : (1 - unfold) * 12;
    const dockScale = prefersReduced ? 1 : 0.90 + unfold * 0.10;

    stage.dataset.heroBeat = p < 0.30 ? '1' : p < 0.66 ? '2' : '3';
    stage.style.setProperty('--hero-p', p.toFixed(4));
    stage.style.setProperty('--b1-fade', b1Fade.toFixed(4));
    stage.style.setProperty('--b1-y', `${b1Y.toFixed(1)}px`);
    stage.style.setProperty('--bone-o', boneO.toFixed(4));
    stage.style.setProperty('--b2-o', b2O.toFixed(4));
    stage.style.setProperty('--b2-blur', `${b2Blur.toFixed(2)}px`);
    stage.style.setProperty('--card-y', `${cardYsvh.toFixed(2)}svh`);
    stage.style.setProperty('--card-s', cardScale.toFixed(4));
    stage.style.setProperty('--card-o', cardOpacity.toFixed(4));
    stage.style.setProperty('--switch-o', switchO.toFixed(4));
    stage.style.setProperty('--b3-o', b3In.toFixed(4));
    stage.style.setProperty('--dock-tilt', `${dockTilt.toFixed(2)}deg`);
    stage.style.setProperty('--dock-scale', dockScale.toFixed(4));

    getHeroPbrCard()?.setScrollState(p);
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}
