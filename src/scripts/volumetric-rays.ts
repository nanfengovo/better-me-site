import { getLenis } from './smooth-scroll';
import { mountPbrCard, type CardTier, type PbrCardController } from './pbr-card';

let activePbrCard: PbrCardController | null = null;

export function getHeroPbrCard(): PbrCardController | null {
  return activePbrCard;
}

export function initVolumetricRays() {
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const toggleBtn = stage?.querySelector<HTMLButtonElement>('[data-hero-theme-toggle]');
  const toggleLabel = stage?.querySelector<HTMLElement>('[data-hero-theme-label]');
  const toggleClone = stage?.querySelector<HTMLElement>('[data-hero-theme-clone]');
  const cardCanvas = stage?.querySelector<HTMLCanvasElement>('[data-pbr-card-canvas]');
  const cardBox = stage?.querySelector<HTMLElement>('[data-pbr-card-box]');

  let cardCtrl: PbrCardController | null = null;

  if (stage) {
    const lang: 'zh' | 'en' = stage.dataset.heroLang === 'en' ? 'en' : 'zh';

    // Progressive WebGL2 3D PBR Card hydration:
    // - Frame 0 paints instant brushed-metal CSS card (0 LCP/TBT/CLS penalty on mobile & slow CPUs)
    // - Upgrades seamlessly to true WebGL2 3D chamfered-bevel PBR card on desktop paint or first interaction
    const hydrateCard = () => {
      if (cardCtrl || !cardCanvas) return;
      const initialTier: CardTier = stage.dataset.heroTheme === 'dawn' ? 'ivory' : 'obsidian';
      cardCtrl = mountPbrCard(cardCanvas, initialTier, lang);
      activePbrCard = cardCtrl;
    };

    const isDesktopViewport =
      window.innerWidth >= 1024 && !window.matchMedia('(pointer: coarse)').matches;

    if (isDesktopViewport) {
      requestAnimationFrame(() => requestAnimationFrame(hydrateCard));
    } else {
      // On mobile/touch, keep initial load at 0ms TBT and upgrade seamlessly on first touch/scroll/tap
      const onFirstIntent = () => {
        hydrateCard();
        window.removeEventListener('pointerdown', onFirstIntent);
        window.removeEventListener('scroll', onFirstIntent);
        window.removeEventListener('touchstart', onFirstIntent);
      };
      window.addEventListener('pointerdown', onFirstIntent, { passive: true, once: true });
      window.addEventListener('scroll', onFirstIntent, { passive: true, once: true });
      window.addEventListener('touchstart', onFirstIntent, { passive: true, once: true });
    }

    const syncToggleCopy = (theme: 'night' | 'dawn') => {
      if (!toggleBtn) return;
      const txt =
        theme === 'night'
          ? toggleBtn.dataset.labelNight || ''
          : toggleBtn.dataset.labelDawn || '';
      if (toggleLabel) toggleLabel.textContent = txt;
      if (toggleClone) toggleClone.textContent = txt;
      toggleBtn.setAttribute('aria-pressed', theme === 'dawn' ? 'true' : 'false');
    };

    const toggleCardAtmosphere = () => {
      hydrateCard();
      const next: 'night' | 'dawn' = stage.dataset.heroTheme === 'dawn' ? 'night' : 'dawn';
      stage.dataset.heroTheme = next;
      syncToggleCopy(next);
      cardCtrl?.setTier(next === 'dawn' ? 'ivory' : 'obsidian', true);

      if (next === 'dawn') {
        const lightImg = stage.querySelector<HTMLImageElement>('[data-hero-light-img] img');
        if (lightImg && lightImg.loading === 'lazy') {
          lightImg.loading = 'eager';
        }
      }
    };

    toggleBtn?.addEventListener('click', toggleCardAtmosphere);
    cardBox?.addEventListener('click', toggleCardAtmosphere);

    // Smooth pointer-driven 3D specular tilt across Hero stage
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      let ptrRaf = 0;
      let latestNx = 0;
      let latestNy = 0;
      const flushPointer = () => {
        ptrRaf = 0;
        cardCtrl?.setPointer(latestNx, latestNy);
      };

      stage.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType === 'touch') return;
          hydrateCard();
          const rect = stage.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = Math.min(window.innerHeight, rect.height) * 0.52;
          latestNx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width * 0.42)));
          latestNy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.42)));
          if (!ptrRaf) ptrRaf = requestAnimationFrame(flushPointer);
        },
        { passive: true }
      );

      stage.addEventListener('pointerleave', () => {
        latestNx = 0;
        latestNy = 0;
        if (!ptrRaf) ptrRaf = requestAnimationFrame(flushPointer);
      });
    }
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
