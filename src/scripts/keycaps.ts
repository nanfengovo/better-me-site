export function initKeycaps() {
  const caps = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-keycap]'));
  if (caps.length === 0) return;

  const section = document.getElementById('desktop');
  const featureModal = document.getElementById('feature-detail-dialog') as HTMLDialogElement | null;
  const desktopPanel = document.querySelector<HTMLElement>('[data-feature-panel="desktop"]');
  const hud = document.querySelector<HTMLElement>('[data-key-hud]');
  const hudCombo = document.querySelector<HTMLElement>('[data-key-hud-combo]');
  const hudLabel = document.querySelector<HTMLElement>('[data-key-hud-label]');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inView = false;
  let hudTimer: number | undefined;
  let hideTimer: number | undefined;

  if (section && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.1 }
    );
    obs.observe(section);
  } else {
    inView = true;
  }

  const showHud = (combo: string, label: string) => {
    if (!hud || !hudCombo || !hudLabel) return;
    window.clearTimeout(hudTimer);
    window.clearTimeout(hideTimer);
    hudCombo.textContent = combo;
    hudLabel.textContent = label;
    hud.hidden = false;
    if (!prefersReduced) {
      void hud.offsetWidth;
    }
    hud.classList.add('is-open');
    hudTimer = window.setTimeout(() => {
      hud.classList.remove('is-open');
      hideTimer = window.setTimeout(() => {
        hud.hidden = true;
      }, prefersReduced ? 0 : 220);
    }, 1400);
  };

  const press = (combo: string) => {
    const cap = caps.find((c) => c.dataset.combo === combo);
    if (!cap) return;
    cap.classList.add('is-pressed');
    window.setTimeout(() => cap.classList.remove('is-pressed'), 160);
    if (combo !== '⌘K') {
      showHud(combo, cap.dataset.label || cap.dataset.detail || '');
    }
  };

  caps.forEach((cap) => {
    if (cap.dataset.opensPalette === 'true') return;
    cap.addEventListener('click', () => {
      if (cap.dataset.combo) press(cap.dataset.combo);
    });
  });

  document.addEventListener('keydown', (e) => {
    const desktopModalOpen = Boolean(featureModal?.open && desktopPanel && !desktopPanel.hidden);
    if (!inView && !desktopModalOpen) return;
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || (active as HTMLElement).isContentEditable)) {
      return;
    }
    const openDialog = document.querySelector('dialog[open]');
    if (openDialog && openDialog !== featureModal) return;

    const mod = e.metaKey || e.ctrlKey;
    const key = e.key.toLowerCase();

    if (mod && key === 'k') {
      press('⌘K');
    } else if (mod && key === 'j') {
      press('⌘J');
    } else if (mod && e.shiftKey && key === 'z') {
      press('⇧⌘Z');
    } else if (mod && !e.shiftKey && key === 'z') {
      press('⌘Z');
    } else if (e.altKey && /^Digit[1-4]$/.test(e.code)) {
      press('⌥1–4');
    }
  });
}
