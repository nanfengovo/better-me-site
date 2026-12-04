import { getLenis } from './smooth-scroll';

export function initVolumetricRays() {
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const toggleBtn = stage?.querySelector<HTMLButtonElement>('[data-hero-theme-toggle]');
  const toggleLabel = stage?.querySelector<HTMLElement>('[data-hero-theme-label]');
  const toggleClone = stage?.querySelector<HTMLElement>('[data-hero-theme-clone]');

  if (stage && toggleBtn) {
    const syncToggleCopy = (theme: 'night' | 'dawn') => {
      const txt =
        theme === 'night'
          ? toggleBtn.dataset.labelNight || ''
          : toggleBtn.dataset.labelDawn || '';
      if (toggleLabel) toggleLabel.textContent = txt;
      if (toggleClone) toggleClone.textContent = txt;
      toggleBtn.setAttribute('aria-pressed', theme === 'dawn' ? 'true' : 'false');
    };

    toggleBtn.addEventListener('click', () => {
      const next: 'night' | 'dawn' = stage.dataset.heroTheme === 'dawn' ? 'night' : 'dawn';
      stage.dataset.heroTheme = next;
      syncToggleCopy(next);
      if (next === 'dawn') {
        const lightImg = stage.querySelector<HTMLImageElement>('[data-hero-light-img] img');
        if (lightImg && lightImg.loading === 'lazy') {
          lightImg.loading = 'eager';
        }
      }
    });
  }

  // Left Warm-Bone Push-Drawer Toggle (Andrew.cards SiteMenuPanel)
  const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = document.getElementById('site-menu-drawer');
  const backdrop = document.getElementById('site-menu-backdrop');
  if (!menuBtn || !drawer || !backdrop) return;

  const setMenuOpen = (open: boolean) => {
    document.documentElement.dataset.menuOpen = open ? 'true' : 'false';
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute(
      'aria-label',
      open ? menuBtn.dataset.labelClose || 'Close menu' : menuBtn.dataset.labelOpen || 'Open menu'
    );
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    backdrop.hidden = !open;
    if (open) {
      getLenis()?.stop();
    } else {
      getLenis()?.start();
    }
  };

  menuBtn.addEventListener('click', () => {
    setMenuOpen(document.documentElement.dataset.menuOpen !== 'true');
  });

  backdrop.addEventListener('click', () => setMenuOpen(false));

  drawer.querySelectorAll<HTMLElement>('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  drawer.querySelector<HTMLButtonElement>('[data-drawer-palette]')?.addEventListener('click', () => {
    setMenuOpen(false);
    document.querySelector<HTMLButtonElement>('[data-open-palette]')?.click();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.documentElement.dataset.menuOpen === 'true') {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });
}
