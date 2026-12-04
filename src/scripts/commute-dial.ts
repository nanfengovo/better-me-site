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
    if (!dispEl || !hourlyEl) return;

    let currentRent = 4900;
    let currentDisp = 20100;
    let currentHourly = 101.5;
    let activeBtn: HTMLButtonElement | undefined;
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
      dispEl.textContent = `${currency}${Math.round(disp).toLocaleString('en-US')}`;
      hourlyEl.textContent = `${currency}${hourly.toFixed(1)}${hourlyUnit}`;
    };

    const selectTier = (minutes: number, rent: number, roundTripHours: number, instant = false) => {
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
      const duration = 400;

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
        const minutes = Number(btn.dataset.commuteTier || 30);
        const rent = Number(btn.dataset.rent || 4900);
        const roundTripHours = Number(btn.dataset.hours || 1);
        selectTier(minutes, rent, roundTripHours, false);
      });
    });

    window.addEventListener(
      'resize',
      () => {
        if (activeBtn) moveIndicator(activeBtn, true);
      },
      { passive: true }
    );

    window.addEventListener('betterme:feature-open', (e) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (id === 'atlas' && activeBtn) {
        requestAnimationFrame(() => moveIndicator(activeBtn, true));
      }
    });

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
