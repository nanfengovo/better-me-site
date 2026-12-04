import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis, scrollToEl } from './smooth-scroll';

gsap.registerPlugin(ScrollTrigger);

export function initScrollChoreography() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile Navigation Drawer
  const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = document.getElementById('site-menu-drawer');
  const backdrop = document.getElementById('site-menu-backdrop');
  if (menuBtn && drawer && backdrop) {
    const setMenuOpen = (open: boolean) => {
      document.documentElement.dataset.menuOpen = open ? 'true' : 'false';
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute(
        'aria-label',
        open ? menuBtn.dataset.labelClose || 'Close menu' : menuBtn.dataset.labelOpen || 'Open menu'
      );
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      backdrop.hidden = !open;
      if (open) getLenis()?.stop();
      else getLenis()?.start();
    };
    menuBtn.addEventListener('click', () =>
      setMenuOpen(document.documentElement.dataset.menuOpen !== 'true')
    );
    backdrop.addEventListener('click', () => setMenuOpen(false));
    drawer.querySelectorAll<HTMLElement>('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.documentElement.dataset.menuOpen === 'true') {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  // 2. Hero Scroll-Scrubbed Perspective Straighten + Dark->Light Clip-Path Wipe
  const heroSection = document.querySelector<HTMLElement>('[data-hero-scrub]');
  const heroWindow = document.getElementById('heroWindow');
  const heroLightLayer = document.getElementById('heroLightLayer');
  const heroWipeSeam = document.getElementById('heroWipeSeam');
  const heroModeLabel = document.querySelector<HTMLElement>('[data-hero-mode-label]');

  if (!prefersReduced && heroSection && heroWindow && heroLightLayer) {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom 68%',
        scrub: 0.55,
        onUpdate: (self) => {
          const wipeP = Math.min(1, Math.max(0, (self.progress - 0.14) / 0.86));
          if (heroWipeSeam) {
            const seamVis = wipeP > 0.02 && wipeP < 0.98 ? 1 : 0;
            heroWipeSeam.style.opacity = String(seamVis);
            // Use container height pixel positioning so the glowing bronze seam rides exact wipe edge
            const parentH = heroLightLayer.offsetHeight || 1;
            heroWipeSeam.style.transform = `translateY(${((1 - wipeP) * parentH).toFixed(1)}px)`;
          }
          if (heroModeLabel) {
            heroModeLabel.textContent =
              wipeP >= 0.5
                ? heroModeLabel.dataset.labelLight || ''
                : heroModeLabel.dataset.labelDark || '';
          }
        },
      },
    });

    heroTl
      .to(
        heroWindow,
        {
          scale: 1,
          rotateX: 0,
          y: 0,
          ease: 'power2.out',
          duration: 1,
        },
        0
      )
      .to(
        heroLightLayer,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          duration: 0.86,
        },
        0.14
      );
  }

  // 3. Dual-Layer Scroll-Lit Editorial Manifesto (#compare)
  const manifestoRoot = document.querySelector<HTMLElement>('[data-manifesto]');
  const litLines = manifestoRoot
    ? Array.from(manifestoRoot.querySelectorAll<HTMLElement>('[data-manifesto-lit]'))
    : [];
  if (!prefersReduced && manifestoRoot && litLines.length > 0) {
    const mTl = gsap.timeline({
      scrollTrigger: {
        trigger: manifestoRoot,
        start: 'top 76%',
        end: 'bottom 58%',
        scrub: 0.45,
      },
    });
    litLines.forEach((line, idx) => {
      mTl.to(
        line,
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          duration: 1,
        },
        idx * 0.72
      );
    });
  } else {
    litLines.forEach((line) => {
      line.style.clipPath = 'inset(0 0% 0 0)';
    });
  }

  // 4. Thick Card-Sheet Recede Parallax (previous dark band scales softly to 0.975 as paper covers it)
  if (!prefersReduced) {
    document.querySelectorAll<HTMLElement>('[data-sheet-recede]').forEach((band) => {
      const nextSheet = band.nextElementSibling as HTMLElement | null;
      if (!nextSheet) return;
      gsap.to(band, {
        scale: 0.975,
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: {
          trigger: nextSheet,
          start: 'top 62%',
          end: 'top 8%',
          scrub: true,
        },
      });
    });
  }

  // 5. Andrew.cards 01-05 Pinned Vertical Scroll-Scrubbing Stage (#pinnedFeatures)
  const pinnedSection = document.querySelector<HTMLElement>('[data-pinned-showcase]');
  const pinnedDesktop = document.getElementById('pinnedFeatures');
  const pinnedInner = pinnedDesktop?.querySelector<HTMLElement>('.pinned-inner');

  let activeStepIdx = 0;
  let pinScrollTrigger: ScrollTrigger | null = null;
  const featureIdToIdx: Record<string, number> = {
    guard: 0,
    inventory: 1,
    write: 1,
    atlas: 2,
    interview: 3,
    today: 3,
    desktop: 4,
  };

  if (pinnedSection && pinnedDesktop && pinnedInner) {
    const visualCards = Array.from(pinnedDesktop.querySelectorAll<HTMLElement>('[data-visual-step]'));
    const copyItems = Array.from(pinnedDesktop.querySelectorAll<HTMLElement>('[data-copy-step]'));
    const stepBtns = Array.from(pinnedDesktop.querySelectorAll<HTMLButtonElement>('[data-step-btn]'));
    const scrollCue = pinnedDesktop.querySelector<HTMLElement>('[data-scroll-cue]');
    const totalSteps = visualCards.length;

    const setActiveStep = (idx: number) => {
      const clamped = Math.max(0, Math.min(totalSteps - 1, idx));
      if (clamped === activeStepIdx && pinnedSection.dataset.activeStep === String(clamped)) {
        return;
      }
      activeStepIdx = clamped;
      pinnedSection.dataset.activeStep = String(clamped);

      copyItems.forEach((el, i) => el.classList.toggle('is-active', i === clamped));
      visualCards.forEach((el, i) => el.classList.toggle('is-active', i === clamped));
      stepBtns.forEach((btn, i) => {
        const isAct = i === clamped;
        btn.classList.toggle('is-active', isAct);
        btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
      if (scrollCue) {
        scrollCue.style.opacity = clamped === totalSteps - 1 ? '0' : '1';
      }
      const stepId = stepBtns[clamped]?.dataset.stepId;
      if (stepId === 'guard') {
        window.dispatchEvent(new CustomEvent('betterme:feature-open', { detail: { id: 'guard' } }));
      }
    };

    const goToStep = (idx: number) => {
      if (window.innerWidth < 1024) {
        scrollToEl(pinnedSection);
        return;
      }
      if (prefersReduced || !pinScrollTrigger) {
        setActiveStep(idx);
        scrollToEl(pinnedSection);
        return;
      }
      const targetProgress = totalSteps > 1 ? idx / (totalSteps - 1) : 0;
      const targetY =
        pinScrollTrigger.start + (pinScrollTrigger.end - pinScrollTrigger.start) * targetProgress;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(targetY, { force: true });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    };

    stepBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => goToStep(i));
    });

    // Wire Command Palette feature shortcuts straight to the pinned chapter
    window.addEventListener('betterme:open-feature', (e) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id || '';
      const idx = featureIdToIdx[id] ?? 0;
      goToStep(idx);
    });

    if (!prefersReduced) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const pinTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinnedDesktop,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * (totalSteps - 0.65))}`,
            pin: pinnedInner,
            scrub: 0.7,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(totalSteps - 1, Math.round(self.progress * (totalSteps - 1)));
              setActiveStep(idx);
            },
          },
        });
        pinScrollTrigger = pinTl.scrollTrigger || null;

        visualCards.forEach((card, i) => {
          if (i === 0) return;
          const media = card.querySelector<HTMLElement>('[data-visual-media]');
          if (media) gsap.set(media, { scale: 1.07 });

          pinTl.to(
            card,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.inOut',
              duration: 1,
            },
            i - 1
          );
          if (media) {
            pinTl.to(
              media,
              {
                scale: 1,
                ease: 'power2.out',
                duration: 1,
              },
              i - 1
            );
          }
        });

        return () => {
          pinScrollTrigger = null;
        };
      });
    } else {
      setActiveStep(0);
    }
  }

  // 6. Dynamic Floating Chapter Pill (visible only while reading core product chapters)
  const pill = document.querySelector<HTMLElement>('[data-chapter-pill]');
  const pillLinks = pill
    ? Array.from(pill.querySelectorAll<HTMLAnchorElement>('[data-pill-target]'))
    : [];
  const chapterEls = ['compare', 'journey', 'developers', 'faq', 'download']
    .map((id) => ({ id, el: document.getElementById(id) }))
    .filter((item): item is { id: string; el: HTMLElement } => Boolean(item.el));

  if (pill && chapterEls.length > 0) {
    let pillRaf = 0;
    const syncPill = () => {
      pillRaf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const firstTop = chapterEls[0].el.getBoundingClientRect().top + y;
      const footer = document.querySelector('footer');
      const footerTop = footer ? footer.getBoundingClientRect().top + y : Infinity;
      const show = y > firstTop - vh * 0.45 && y + vh < footerTop + 80;
      pill.classList.toggle('is-visible', show);

      let activeId = chapterEls[0].id;
      const probe = vh * 0.42;
      for (const ch of chapterEls) {
        const rect = ch.el.getBoundingClientRect();
        if (rect.top <= probe) activeId = ch.id;
      }
      pillLinks.forEach((a) => {
        a.classList.toggle('is-active', a.dataset.pillTarget === activeId);
      });
    };

    const schedulePill = () => {
      if (!pillRaf) pillRaf = requestAnimationFrame(syncPill);
    };
    syncPill();
    window.addEventListener('scroll', schedulePill, { passive: true });
    window.addEventListener('resize', schedulePill, { passive: true });
  }
}
