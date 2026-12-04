export function initGroundingDemo() {
  const root = document.querySelector<HTMLElement>('[data-grounding-demo]');
  if (!root) return;

  const line1El = root.querySelector<HTMLElement>('[data-gd-line1]');
  const fakeEl = root.querySelector<HTMLElement>('[data-gd-fake]');
  const blockedEl = root.querySelector<HTMLElement>('[data-gd-blocked]');
  const line2El = root.querySelector<HTMLElement>('[data-gd-line2]');
  const realEl = root.querySelector<HTMLElement>('[data-gd-real]');
  const verifiedEl = root.querySelector<HTMLElement>('[data-gd-verified]');
  const evChip = root.querySelector<HTMLElement>('[data-gd-ev]');
  const svgPath = root.querySelector<SVGPathElement>('[data-gd-connector]');

  if (!line1El || !fakeEl || !blockedEl || !line2El || !realEl || !verifiedEl || !evChip || !svgPath) return;

  const prefix1 = root.dataset.line1Prefix || '';
  const fakeNum = root.dataset.line1Fake || '35%';
  const prefix2 = root.dataset.line2Prefix || '';
  const realNum = root.dataset.line2Real || '60%';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const showFinalStatic = () => {
    line1El.textContent = prefix1;
    fakeEl.textContent = '[X]%';
    fakeEl.className = 'gd-num-x';
    blockedEl.classList.add('is-visible');
    line2El.textContent = prefix2;
    realEl.textContent = realNum;
    realEl.className = 'gd-num-ok';
    verifiedEl.classList.add('is-visible');
    evChip.classList.add('is-linked');
    svgPath.style.strokeDashoffset = '0';
  };

  if (prefersReduced) {
    showFinalStatic();
    return;
  }

  let visible = false;
  let timerId: number | undefined;
  let stepIndex = 0;

  const resetState = () => {
    line1El.textContent = '';
    fakeEl.textContent = '';
    fakeEl.className = 'gd-num-raw';
    blockedEl.classList.remove('is-visible');
    line2El.textContent = '';
    realEl.textContent = '';
    realEl.className = 'gd-num-raw';
    verifiedEl.classList.remove('is-visible');
    evChip.classList.remove('is-linked');
    svgPath.style.strokeDashoffset = '160';
  };

  const full1 = prefix1;
  const full2 = prefix2;
  let charIdx = 0;
  let phase: 'type1' | 'typeFake' | 'flashFake' | 'replaceX' | 'type2' | 'typeReal' | 'linkEv' | 'pause' = 'type1';

  const schedule = (fn: () => void, ms: number) => {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      if (visible) fn();
    }, ms);
  };

  const tick = () => {
    if (!visible) return;
    if (phase === 'type1') {
      if (charIdx <= full1.length) {
        line1El.textContent = full1.slice(0, charIdx++);
        schedule(tick, 40);
      } else {
        charIdx = 0;
        phase = 'typeFake';
        schedule(tick, 40);
      }
    } else if (phase === 'typeFake') {
      if (charIdx <= fakeNum.length) {
        fakeEl.textContent = fakeNum.slice(0, charIdx++);
        schedule(tick, 55);
      } else {
        phase = 'flashFake';
        fakeEl.className = 'gd-num-flagged';
        schedule(tick, 650);
      }
    } else if (phase === 'flashFake') {
      phase = 'replaceX';
      fakeEl.textContent = '[X]%';
      fakeEl.className = 'gd-num-x';
      blockedEl.classList.add('is-visible');
      charIdx = 0;
      schedule(tick, 850);
    } else if (phase === 'replaceX') {
      phase = 'type2';
      schedule(tick, 220);
    } else if (phase === 'type2') {
      if (charIdx <= full2.length) {
        line2El.textContent = full2.slice(0, charIdx++);
        schedule(tick, 40);
      } else {
        charIdx = 0;
        phase = 'typeReal';
        schedule(tick, 40);
      }
    } else if (phase === 'typeReal') {
      if (charIdx <= realNum.length) {
        realEl.textContent = realNum.slice(0, charIdx++);
        schedule(tick, 55);
      } else {
        phase = 'linkEv';
        realEl.className = 'gd-num-ok';
        verifiedEl.classList.add('is-visible');
        evChip.classList.add('is-linked');
        svgPath.style.strokeDashoffset = '0';
        schedule(tick, 1800);
      }
    } else if (phase === 'linkEv') {
      phase = 'pause';
      schedule(() => {
        stepIndex++;
        resetState();
        charIdx = 0;
        phase = 'type1';
        tick();
      }, 1500);
    }
  };

  // Start from static preview briefly? No, begin typing cleanly when visible, and also ensure [X] is reached within ~3s
  resetState();
  const obs = new IntersectionObserver(
    (entries) => {
      const isIn = entries.some((e) => e.isIntersecting);
      if (isIn && !visible) {
        visible = true;
        if (stepIndex === 0 && phase === 'type1' && charIdx === 0) {
          tick();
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
}
