import { mountCausticsCanvas, type AtmosphereCanvasController } from './caustic-canvas';

export function initCompareStage() {
  const stage = document.querySelector<HTMLElement>('[data-compare-stage]');
  if (!stage) return;

  const canvas = stage.querySelector<HTMLCanvasElement>('[data-caustic-canvas]');
  const tierBtns = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-compare-tier]'));
  const tabBtns = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-eco-tab]'));
  const panels = Array.from(stage.querySelectorAll<HTMLElement>('[data-eco-panel]'));
  const previews = Array.from(stage.querySelectorAll<HTMLElement>('[data-eco-preview]'));
  const glassCard = stage.querySelector<HTMLElement>('[data-eco-glass-card]');

  let causticsCtrl: AtmosphereCanvasController | null = null;

  // Lazy-hydrate WebGL2 underwater caustic canvas & pre-decode all 4 tab previews when approaching #compare
  if ('IntersectionObserver' in window) {
    const hydrateObs = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((e) => e.isIntersecting)) {
          obs.disconnect();
          if (canvas) {
            const initialWarm = stage.dataset.atmosphere === 'amber' ? 1 : 0;
            causticsCtrl = mountCausticsCanvas(canvas, initialWarm);
          }
          stage.querySelectorAll<HTMLImageElement>('[data-eco-preview] img').forEach((img) => {
            if (img.loading === 'lazy') img.loading = 'eager';
          });
        }
      },
      { rootMargin: '500px 0px', threshold: 0 }
    );
    hydrateObs.observe(stage);
  }

  // Dual-Atmosphere switcher (Deep Ocean #071a32 <-> Warm Bronze Amber #ad835d)
  const setAtmosphere = (mode: 'ocean' | 'amber') => {
    stage.dataset.atmosphere = mode;
    causticsCtrl?.setWarmth(mode === 'amber' ? 1 : 0);
    tierBtns.forEach((btn) => {
      const isAct = btn.dataset.compareTier === mode;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
  };

  tierBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.compareTier === 'amber' ? 'amber' : 'ocean';
      setAtmosphere(mode);
      // Sync matching default showcase pillar when switching lens
      setActiveTab(mode === 'amber' ? 0 : 1, false);
    });
  });

  // Ecosystem 01-04 SVG Perimeter-Trace Glass Tabs
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = tabBtns.length;
  let activeIdx = 0;
  let timerId = 0;
  let paused = false;
  let inView = false;

  const setActiveTab = (idx: number, syncAtmosphere = true) => {
    if (count === 0) return;
    activeIdx = ((idx % count) + count) % count;

    tabBtns.forEach((btn, i) => {
      const isAct = i === activeIdx;
      btn.classList.remove('is-active');
      if (isAct) {
        // Force reflow so SVG stroke-dashoffset trace restarts crisply
        void btn.offsetWidth;
        btn.classList.add('is-active');
      }
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    panels.forEach((p, i) => p.classList.toggle('is-active', i === activeIdx));
    previews.forEach((p, i) => p.classList.toggle('is-active', i === activeIdx));

    if (syncAtmosphere) {
      // 01 & 03 illuminate warm amber guard lens; 02 & 04 illuminate deep ocean local lens
      const targetAtmo = activeIdx === 0 || activeIdx === 2 ? 'amber' : 'ocean';
      if (stage.dataset.atmosphere !== targetAtmo) {
        setAtmosphere(targetAtmo);
      }
    }
  };

  const scheduleNext = () => {
    if (timerId) window.clearTimeout(timerId);
    if (prefersReduced || paused || !inView || count <= 1) return;
    timerId = window.setTimeout(() => {
      setActiveTab(activeIdx + 1, false);
      scheduleNext();
    }, 5600);
  };

  tabBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      setActiveTab(i, true);
      scheduleNext();
    });
  });

  const ecoRoot = stage.querySelector<HTMLElement>('[data-eco-showcase]');
  ecoRoot?.addEventListener('pointerenter', () => {
    paused = true;
    if (timerId) window.clearTimeout(timerId);
  });
  ecoRoot?.addEventListener('pointerleave', () => {
    paused = false;
    scheduleNext();
  });

  if ('IntersectionObserver' in window) {
    const viewObs = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView) scheduleNext();
        else if (timerId) window.clearTimeout(timerId);
      },
      { threshold: 0.15 }
    );
    viewObs.observe(stage);
  }

  // Pointer-reactive 3D specular tilt on the centerpiece frosted 4-dot glass card
  if (glassCard && !prefersReduced) {
    let tiltRaf = 0;
    let rx = 0;
    let ry = 0;
    let gx = 50;
    let gy = 50;

    const flushTilt = () => {
      tiltRaf = 0;
      glassCard.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
      glassCard.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
      glassCard.style.setProperty('--glare-x', `${gx.toFixed(1)}%`);
      glassCard.style.setProperty('--glare-y', `${gy.toFixed(1)}%`);
    };

    glassCard.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType === 'touch') return;
        const rect = glassCard.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
        rx = (0.5 - ny) * 11;
        ry = (nx - 0.5) * 13;
        gx = nx * 100;
        gy = ny * 100;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(flushTilt);
      },
      { passive: true }
    );

    glassCard.addEventListener('pointerleave', () => {
      rx = 0;
      ry = 0;
      gx = 50;
      gy = 30;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(flushTilt);
    });
  }
}
