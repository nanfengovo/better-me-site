const SALARY = 25000;

export function initCommuteDial() {
  const roots = document.querySelectorAll<HTMLElement>('[data-commute-dial]');
  if (roots.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  roots.forEach((root) => {
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-commute-tier]'));
    const indicator = root.querySelector<HTMLElement>('[data-cd-indicator]');
    const rings = Array.from(root.querySelectorAll<SVGCircleElement>('[data-commute-ring]'));
    const rentEl = root.querySelector<HTMLElement>('[data-commute-rent]');
    const dispEl = root.querySelector<HTMLElement>('[data-commute-disposable]');
    const hourlyEl = root.querySelector<HTMLElement>('[data-commute-hourly]');
    if (!hourlyEl) return;

    let currentRent = 4900;
    let currentDisp = 20100;
    let currentHourly = 101.5;
    let activeMinutes = 30;
    let activeBtn: HTMLButtonElement | undefined;
    let manualLock = false;
    let rafId = 0;

    const currency = root.dataset.currency || '¥';
    const hourlyUnit = root.dataset.hourlyUnit || '/h';

    const moveIndicator = (btn: HTMLButtonElement | undefined, instant = false) => {
      if (!indicator || !btn) return;
      if (instant || prefersReduced) {
        indicator.style.transition = 'none';
        indicator.style.width = `${btn.offsetWidth}px`;
        indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
        if (!prefersReduced) {
          requestAnimationFrame(() => {
            indicator.style.transition = '';
          });
        }
        return;
      }
      indicator.style.width = `${btn.offsetWidth}px`;
      indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
    };

    const renderNumbers = (rent: number, disp: number, hourly: number) => {
      if (rentEl) rentEl.textContent = `${currency}${Math.round(rent).toLocaleString('en-US')}`;
      if (dispEl) dispEl.textContent = `${currency}${Math.round(disp).toLocaleString('en-US')}`;
      hourlyEl.textContent = `${currency}${hourly.toFixed(1)}${hourlyUnit}`;
    };

    const selectTier = (minutes: number, rent: number, roundTripHours: number, instant = false) => {
      if (minutes === activeMinutes && !instant && activeBtn) return;
      activeMinutes = minutes;

      const nextDisp = SALARY - rent;
      const nextHourly = nextDisp / (22 * (8 + roundTripHours));

      buttons.forEach((btn) => {
        const active = Number(btn.dataset.commuteTier) === minutes;
        btn.setAttribute('aria-pressed', String(active));
        btn.classList.toggle('is-active', active);
        if (active) activeBtn = btn;
      });

      moveIndicator(activeBtn, instant);

      rings.forEach((ring) => {
        const ringMin = Number(ring.dataset.commuteRing);
        const active = ringMin <= minutes;
        ring.classList.toggle('is-active', active);
        ring.classList.toggle('is-selected', ringMin === minutes);
      });

      if (instant || prefersReduced) {
        cancelAnimationFrame(rafId);
        currentRent = rent;
        currentDisp = nextDisp;
        currentHourly = nextHourly;
        renderNumbers(currentRent, currentDisp, currentHourly);
        return;
      }

      cancelAnimationFrame(rafId);
      const startRent = currentRent;
      const startDisp = currentDisp;
      const startHourly = currentHourly;
      const startTime = performance.now();
      const duration = 380;

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        currentRent = startRent + (rent - startRent) * eased;
        currentDisp = startDisp + (nextDisp - startDisp) * eased;
        currentHourly = startHourly + (nextHourly - startHourly) * eased;
        renderNumbers(currentRent, currentDisp, currentHourly);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        manualLock = true;
        const minutes = Number(btn.dataset.commuteTier || 30);
        const rent = Number(btn.dataset.rent || 4900);
        const roundTripHours = Number(btn.dataset.hours || 1);
        selectTier(minutes, rent, roundTripHours, false);
      });
    });

    // Vertical scroll sub-scrubbing across Step 03 (yields cleanly to manual clicks)
    window.addEventListener('betterme:commute-scrub', (e) => {
      if (manualLock) return;
      const minutes = (e as CustomEvent<{ minutes?: number }>).detail?.minutes;
      if (typeof minutes !== 'number') return;
      const btn = buttons.find((b) => Number(b.dataset.commuteTier) === minutes);
      if (!btn) return;
      selectTier(
        minutes,
        Number(btn.dataset.rent || 4900),
        Number(btn.dataset.hours || 1),
        false
      );
    });

    window.addEventListener('betterme:step-change', (e) => {
      const idx = (e as CustomEvent<{ idx?: number }>).detail?.idx;
      if (idx === 2 && activeBtn) {
        requestAnimationFrame(() => moveIndicator(activeBtn, true));
      } else if (idx !== 2) {
        manualLock = false;
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (activeBtn) moveIndicator(activeBtn, true);
      },
      { passive: true }
    );

    const def = buttons.find((b) => b.dataset.commuteTier === '30') || buttons[0];
    if (def) {
      selectTier(
        Number(def.dataset.commuteTier || 30),
        Number(def.dataset.rent || 4900),
        Number(def.dataset.hours || 1),
        true
      );
    }
  });
}
