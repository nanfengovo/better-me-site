import { getLenis, scrollToEl } from './smooth-scroll';
import { trackEvent } from './analytics';
import type { OrbitalController, RingSlot } from './orbital-ring';

interface FeatureMeta {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  caption: string;
  tag: string;
}

export function initOrbitalShowcase() {
  const root = document.querySelector<HTMLElement>('[data-orbital-showcase]');
  const dialog = document.getElementById('feature-detail-dialog') as HTMLDialogElement | null;
  if (!root) return;

  let slots: RingSlot[] = [];
  let metaList: FeatureMeta[] = [];
  try {
    slots = JSON.parse(root.dataset.ringSlots || '[]');
    metaList = JSON.parse(root.dataset.featureMeta || '[]');
  } catch {
    return;
  }
  if (metaList.length === 0) return;

  const metaById = new Map<string, FeatureMeta>(metaList.map((m) => [m.id, m]));
  const orderedIds = metaList.map((m) => m.id);

  const numEl = root.querySelector<HTMLElement>('[data-orbital-active-num]');
  const labelEl = root.querySelector<HTMLElement>('[data-orbital-active-label]');
  const hintEl = root.querySelector<HTMLElement>('[data-orbital-hint]');
  const titleEl = root.querySelector<HTMLElement>('[data-orbital-title]');
  const captionEl = root.querySelector<HTMLElement>('[data-orbital-caption]');
  const openActiveBtn = root.querySelector<HTMLButtonElement>('[data-orbital-open-active]');
  const indexBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-orbital-index-btn]'));
  const fallbackBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-open-feature]'));

  const dragHint = root.dataset.dragHint || '';
  const clickHint = root.dataset.clickHint || '';

  let activeFeatureId = orderedIds[0];
  let modalFeatureId = orderedIds[0];
  let controller: OrbitalController | null = null;
  let ringLoading = false;

  const updateShowcaseCaption = (featureId: string, isHover: boolean) => {
    const meta = metaById.get(featureId);
    if (!meta) return;
    activeFeatureId = featureId;
    root.dataset.activeFeature = featureId;

    if (numEl) numEl.textContent = meta.num;
    if (labelEl) labelEl.textContent = meta.shortLabel;
    if (hintEl) hintEl.textContent = isHover ? clickHint : dragHint;
    if (titleEl && titleEl.textContent !== meta.title) {
      titleEl.textContent = meta.title;
    }
    if (captionEl && captionEl.textContent !== meta.caption) {
      captionEl.textContent = meta.caption;
    }

    indexBtns.forEach((btn) => {
      const match = btn.dataset.orbitalIndexBtn === featureId;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });
  };

  // Modal controls
  const modalTabs = dialog ? Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-modal-tab]')) : [];
  const modalPanels = dialog ? Array.from(dialog.querySelectorAll<HTMLElement>('[data-feature-panel]')) : [];
  const modalScroll = dialog?.querySelector<HTMLElement>('[data-feature-modal-scroll]') || null;
  const closeBtn = dialog?.querySelector<HTMLButtonElement>('[data-close-feature-modal]') || null;
  const prevBtn = dialog?.querySelector<HTMLButtonElement>('[data-modal-prev]') || null;
  const nextBtn = dialog?.querySelector<HTMLButtonElement>('[data-modal-next]') || null;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pauseAllModalVideos = () => {
    if (!dialog) return;
    dialog.querySelectorAll<HTMLVideoElement>('video[data-modal-video]').forEach((v) => {
      v.pause();
    });
  };

  const activatePanel = (featureId: string) => {
    if (!dialog || !metaById.has(featureId)) return;
    modalFeatureId = featureId;
    pauseAllModalVideos();

    modalPanels.forEach((panel) => {
      const match = panel.dataset.featurePanel === featureId;
      panel.hidden = !match;
      if (match) {
        panel.querySelectorAll<HTMLVideoElement>('video[data-modal-video]').forEach((v) => {
          if (v.dataset.poster && !v.poster) {
            v.poster = v.dataset.poster;
          }
          if (!prefersReduced && v.dataset.userPaused !== 'true') {
            if (v.preload === 'none') v.preload = 'metadata';
            v.play().catch(() => {});
          }
        });
      }
    });

    modalTabs.forEach((tab) => {
      const match = tab.dataset.modalTab === featureId;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-pressed', match ? 'true' : 'false');
      if (match) tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });

    if (modalScroll) modalScroll.scrollTop = 0;

    controller?.spinToFeature(featureId);
    updateShowcaseCaption(featureId, false);
    window.dispatchEvent(new CustomEvent('betterme:feature-open', { detail: { id: featureId } }));
  };

  const openFeatureModal = (featureId: string) => {
    if (!dialog) return;
    const id = metaById.has(featureId) ? featureId : orderedIds[0];
    getLenis()?.stop();
    if (!dialog.open) {
      dialog.showModal();
    }
    activatePanel(id);
    trackEvent('feature_detail_open', { feature: id });
  };

  const closeFeatureModal = () => {
    pauseAllModalVideos();
    getLenis()?.start();
    if (dialog?.open) dialog.close();
    window.dispatchEvent(new CustomEvent('betterme:feature-close'));
  };

  if (dialog) {
    dialog.addEventListener('close', () => {
      pauseAllModalVideos();
      getLenis()?.start();
      window.dispatchEvent(new CustomEvent('betterme:feature-close'));
    });

    closeBtn?.addEventListener('click', closeFeatureModal);
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeFeatureModal();
    });

    modalTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.modalTab) activatePanel(tab.dataset.modalTab);
      });
    });

    const stepFeature = (delta: number) => {
      const idx = orderedIds.indexOf(modalFeatureId);
      const next = orderedIds[(idx + delta + orderedIds.length) % orderedIds.length];
      activatePanel(next);
    };

    prevBtn?.addEventListener('click', () => stepFeature(-1));
    nextBtn?.addEventListener('click', () => stepFeature(1));

    dialog.addEventListener('keydown', (e) => {
      const active = document.activeElement as HTMLElement | null;
      if (active?.getAttribute('role') === 'slider' || active?.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepFeature(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepFeature(1);
      }
    });
  }

  // Wire bottom inspect button, 01–07 index tabs, and WebGL fallback cards
  openActiveBtn?.addEventListener('click', () => openFeatureModal(activeFeatureId));

  indexBtns.forEach((btn) => {
    const id = btn.dataset.orbitalIndexBtn || '';
    btn.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && id) {
        ensureRingMounted();
        controller?.spinToFeature(id);
        updateShowcaseCaption(id, false);
      }
    });
    btn.addEventListener('click', () => {
      if (!id) return;
      ensureRingMounted();
      controller?.spinToFeature(id);
      updateShowcaseCaption(id, false);
      openFeatureModal(id);
    });
  });

  fallbackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.openFeature) openFeatureModal(btn.dataset.openFeature);
    });
  });

  // External trigger (e.g., from ⌘K Command Palette)
  window.addEventListener('betterme:open-feature', (e) => {
    const id = (e as CustomEvent<{ id?: string }>).detail?.id;
    if (!id) return;
    ensureRingMounted();
    scrollToEl(root, true);
    requestAnimationFrame(() => {
      openFeatureModal(id);
    });
  });

  // Lazy-import Three.js 3D curved ring only when #journey approaches viewport (keeps initial JS light!)
  const ensureRingMounted = () => {
    if (controller || ringLoading) return;
    ringLoading = true;
    import('./orbital-ring')
      .then(({ mountOrbitalRing }) => {
        controller = mountOrbitalRing(root, slots, {
          onActiveChange: (featureId, isHover) => {
            updateShowcaseCaption(featureId, isHover);
          },
          onSelectFeature: (featureId) => {
            openFeatureModal(featureId);
          },
        });
        if (controller) {
          root.dataset.orbitalReady = 'true';
        }
      })
      .catch(() => {
        root.dataset.orbitalFallback = 'true';
      });
  };

  if ('IntersectionObserver' in window) {
    const lazyObs = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((e) => e.isIntersecting)) {
          obs.disconnect();
          ensureRingMounted();
        }
      },
      { rootMargin: '650px 0px', threshold: 0 }
    );
    lazyObs.observe(root);
  } else {
    ensureRingMounted();
  }
}
