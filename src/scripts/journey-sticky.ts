export function initJourneySticky() {
  const container = document.querySelector<HTMLElement>('[data-journey-root]');
  if (!container) return;

  const navButtons = Array.from(container.querySelectorAll<HTMLButtonElement>('[data-step-nav]'));
  const panels = Array.from(container.querySelectorAll<HTMLElement>('[data-step]'));
  const railFill = container.querySelector<HTMLElement>('[data-journey-rail-fill]');
  if (navButtons.length === 0 || panels.length === 0) return;

  let activeStep = panels[0].dataset.step || '1';

  const setActive = (stepId: string) => {
    activeStep = stepId;
    const idx = Math.max(0, panels.findIndex((p) => p.dataset.step === stepId));
    const pct = panels.length > 1 ? ((idx + 1) / panels.length) * 100 : 100;
    if (railFill) {
      railFill.style.height = `${pct}%`;
    }
    navButtons.forEach((btn) => {
      const match = btn.dataset.stepNav === stepId;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-current', match ? 'step' : 'false');
    });
    panels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.step === stepId);
    });
  };

  setActive(activeStep);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = (entry.target as HTMLElement).dataset.step;
          if (id) setActive(id);
        }
      }
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  panels.forEach((p) => observer.observe(p));

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.stepNav;
      const targetPanel = panels.find((p) => p.dataset.step === targetId);
      if (targetPanel) {
        targetPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}
