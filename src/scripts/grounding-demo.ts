export function initGroundingDemo() {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-grounding-demo]'));
  if (roots.length === 0) return;

  roots.forEach((root) => mountSingleGroundingDemo(root));
}

function mountSingleGroundingDemo(root: HTMLElement) {

  const grid = root.querySelector<HTMLElement>('[data-gd-grid]');
  const svg = root.querySelector<SVGSVGElement>('[data-gd-svg]');
  const line1El = root.querySelector<HTMLElement>('[data-gd-line1]');
  const fakeEl = root.querySelector<HTMLElement>('[data-gd-fake]');
  const blockedEl = root.querySelector<HTMLElement>('[data-gd-blocked]');
  const line2El = root.querySelector<HTMLElement>('[data-gd-line2]');
  const realEl = root.querySelector<HTMLElement>('[data-gd-real]');
  const verifiedEl = root.querySelector<HTMLElement>('[data-gd-verified]');
  const evChip = root.querySelector<HTMLElement>('[data-gd-ev]');
  const pendingChip = root.querySelector<HTMLElement>('[data-gd-pending]');
  const svgPath = root.querySelector<SVGPathElement>('[data-gd-connector]');
  const replayBtn = root.querySelector<HTMLButtonElement>('[data-gd-replay]');

  if (
    !grid ||
    !svg ||
    !line1El ||
    !fakeEl ||
    !blockedEl ||
    !line2El ||
    !realEl ||
    !verifiedEl ||
    !evChip ||
    !pendingChip ||
    !svgPath
  ) {
    return;
  }

  const prefix1 = root.dataset.line1Prefix || '';
  const fakeNum = root.dataset.line1Fake || '30%';
  const placeholderText = root.dataset.line1Placeholder || '待补证';
  const prefix2 = root.dataset.line2Prefix || '';
  const realNum = root.dataset.line2Real || '60%';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isLinked = false;

  const drawConnector = (animate: boolean) => {
    const g = grid.getBoundingClientRect();
    const a = realEl.getBoundingClientRect();
    const b = evChip.getBoundingClientRect();
    if (g.width <= 0 || g.height <= 0 || a.width <= 0 || b.width <= 0) return;

    const x1 = a.left - g.left - 6;
    const y1 = a.top - g.top + a.height / 2;
    const x2 = b.right - g.left + 6;
    const y2 = b.top - g.top + b.height / 2;
    const mx = (x1 + x2) / 2;

    svg.setAttribute('viewBox', `0 0 ${g.width} ${g.height}`);
    svgPath.setAttribute('d', `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);

    const len = svgPath.getTotalLength();
    if (!animate) {
      svgPath.style.transition = 'none';
      svgPath.style.strokeDasharray = String(len);
      svgPath.style.strokeDashoffset = '0';
      return;
    }

    svgPath.style.transition = 'none';
    svgPath.style.strokeDasharray = String(len);
    svgPath.style.strokeDashoffset = String(len);
    svgPath.getBoundingClientRect();
    svgPath.style.transition = 'stroke-dashoffset 700ms var(--ease-spring)';
    svgPath.style.strokeDashoffset = '0';
  };

  const showFinalStatic = () => {
    line1El.textContent = prefix1;
    fakeEl.textContent = placeholderText;
    fakeEl.className = 'gd-num is-x';
    blockedEl.classList.add('is-visible');
    line2El.textContent = prefix2;
    realEl.textContent = realNum;
    realEl.className = 'gd-num is-ok';
    verifiedEl.classList.add('is-visible');
    evChip.classList.add('is-linked');
    isLinked = true;
    if (replayBtn) replayBtn.hidden = true;
    requestAnimationFrame(() => drawConnector(false));
  };

  window.addEventListener(
    'resize',
    () => {
      if (isLinked) drawConnector(false);
    },
    { passive: true }
  );

  if (prefersReduced) {
    showFinalStatic();
    window.addEventListener('betterme:feature-open', (e) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (id === 'guard') {
        requestAnimationFrame(() => drawConnector(false));
      }
    });
    return;
  }

  let visible = false;
  let timerId: number | undefined;
  let charIdx = 0;
  let phase:
    | 'type1'
    | 'typeFake'
    | 'pauseBeforeScan'
    | 'scan'
    | 'strike'
    | 'replaceX'
    | 'type2'
    | 'typeReal'
    | 'linkEv'
    | 'showReplay'
    | 'autoRestart' = 'type1';

  const resetState = () => {
    isLinked = false;
    line1El.textContent = '';
    fakeEl.textContent = '';
    fakeEl.className = 'gd-num';
    blockedEl.classList.remove('is-visible');
    pendingChip.classList.remove('is-pulse');
    line2El.textContent = '';
    realEl.textContent = '';
    realEl.className = 'gd-num';
    verifiedEl.classList.remove('is-visible');
    evChip.classList.remove('is-linked');
    svgPath.style.transition = 'none';
    svgPath.removeAttribute('d');
    svgPath.style.strokeDasharray = '';
    svgPath.style.strokeDashoffset = '';
    if (replayBtn) replayBtn.hidden = true;
  };

  const schedule = (fn: () => void, ms: number) => {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      if (visible) fn();
    }, ms);
  };

  const tick = () => {
    if (!visible) return;

    if (phase === 'type1') {
      if (charIdx <= prefix1.length) {
        line1El.textContent = prefix1.slice(0, charIdx++);
        schedule(tick, 30);
      } else {
        charIdx = 0;
        phase = 'typeFake';
        schedule(tick, 30);
      }
    } else if (phase === 'typeFake') {
      if (charIdx <= fakeNum.length) {
        fakeEl.textContent = fakeNum.slice(0, charIdx++);
        schedule(tick, 60);
      } else {
        phase = 'pauseBeforeScan';
        schedule(tick, 250);
      }
    } else if (phase === 'pauseBeforeScan') {
      phase = 'scan';
      fakeEl.classList.add('is-scanning');
      schedule(tick, 600);
    } else if (phase === 'scan') {
      phase = 'strike';
      fakeEl.classList.remove('is-scanning');
      fakeEl.classList.add('is-struck');
      schedule(tick, 350);
    } else if (phase === 'strike') {
      phase = 'replaceX';
      fakeEl.textContent = placeholderText;
      fakeEl.className = 'gd-num is-x';
      blockedEl.classList.add('is-visible');
      pendingChip.classList.add('is-pulse');
      charIdx = 0;
      schedule(tick, 700);
    } else if (phase === 'replaceX') {
      phase = 'type2';
      tick();
    } else if (phase === 'type2') {
      if (charIdx <= prefix2.length) {
        line2El.textContent = prefix2.slice(0, charIdx++);
        schedule(tick, 30);
      } else {
        charIdx = 0;
        phase = 'typeReal';
        schedule(tick, 30);
      }
    } else if (phase === 'typeReal') {
      if (charIdx <= realNum.length) {
        realEl.textContent = realNum.slice(0, charIdx++);
        schedule(tick, 60);
      } else {
        phase = 'linkEv';
        realEl.className = 'gd-num is-ok';
        verifiedEl.classList.add('is-visible');
        evChip.classList.add('is-linked');
        isLinked = true;
        drawConnector(true);
        schedule(tick, 2200);
      }
    } else if (phase === 'linkEv') {
      phase = 'showReplay';
      if (replayBtn) replayBtn.hidden = false;
      schedule(() => {
        if (!visible) return;
        resetState();
        charIdx = 0;
        phase = 'type1';
        tick();
      }, 2500);
    }
  };

  replayBtn?.addEventListener('click', () => {
    window.clearTimeout(timerId);
    resetState();
    charIdx = 0;
    phase = 'type1';
    visible = true;
    tick();
  });

  resetState();
  const obs = new IntersectionObserver(
    (entries) => {
      const isIn = entries.some((e) => e.isIntersecting);
      if (isIn && !visible) {
        visible = true;
        if (phase === 'showReplay') {
          schedule(() => {
            if (!visible) return;
            resetState();
            charIdx = 0;
            phase = 'type1';
            tick();
          }, 1200);
        } else {
          tick();
        }
      } else if (!isIn && visible) {
        visible = false;
        window.clearTimeout(timerId);
      }
    },
    { threshold: 0.15 }
  );
  obs.observe(root);

  window.addEventListener('betterme:feature-open', (e) => {
    const id = (e as CustomEvent<{ id?: string }>).detail?.id;
    if (id === 'guard') {
      window.clearTimeout(timerId);
      resetState();
      charIdx = 0;
      phase = 'type1';
      visible = true;
      requestAnimationFrame(() => tick());
    } else if (visible) {
      visible = false;
      window.clearTimeout(timerId);
    }
  });

  window.addEventListener('betterme:feature-close', () => {
    visible = false;
    window.clearTimeout(timerId);
  });
}
