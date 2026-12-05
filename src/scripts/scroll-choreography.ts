import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis, lockPageScroll, unlockPageScroll, scrollToEl } from './smooth-scroll';

gsap.registerPlugin(ScrollTrigger);

export function initScrollChoreography() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile Navigation Drawer (unified scroll lock)
  const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = document.getElementById('site-menu-drawer');
  const backdrop = document.getElementById('site-menu-backdrop');
  if (menuBtn && drawer && backdrop) {
    let menuLocked = false;
    const setMenuOpen = (open: boolean) => {
      document.documentElement.dataset.menuOpen = open ? 'true' : 'false';
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute(
        'aria-label',
        open ? menuBtn.dataset.labelClose || 'Close menu' : menuBtn.dataset.labelOpen || 'Open menu'
      );
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      backdrop.hidden = !open;
      if (open && !menuLocked) {
        menuLocked = true;
        lockPageScroll();
      } else if (!open && menuLocked) {
        menuLocked = false;
        unlockPageScroll();
      }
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

  // 2. Hero Scroll-Scrubbed Perspective Straighten + Immediate-Start Dark->Light Clip-Path Wipe
  const heroSection = document.querySelector<HTMLElement>('[data-hero-scrub]');
  const heroWindow = document.getElementById('heroWindow');
  const heroLightLayer = document.getElementById('heroLightLayer');
  const heroWipeSeam = document.getElementById('heroWipeSeam');

  if (!prefersReduced && heroSection && heroWindow && heroLightLayer) {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom 62%',
        scrub: 0.45,
        onUpdate: (self) => {
          const wipeP = Math.min(1, Math.max(0, (self.progress - 0.02) / 0.96));
          if (heroWipeSeam) {
            const seamVis = wipeP > 0.015 && wipeP < 0.985 ? 1 : 0;
            heroWipeSeam.style.opacity = String(seamVis);
            const parentH = heroLightLayer.offsetHeight || 1;
            heroWipeSeam.style.transform = `translateY(${((1 - wipeP) * parentH).toFixed(1)}px)`;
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
          duration: 0.95,
        },
        0
      )
      .to(
        heroLightLayer,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          duration: 0.96,
        },
        0.02
      );
  }

  // 3. Dual-Layer Lyric-Sweep Editorial Manifesto (#compare)
  const manifestoRoot = document.querySelector<HTMLElement>('[data-manifesto]');
  const litLines = manifestoRoot
    ? Array.from(manifestoRoot.querySelectorAll<HTMLElement>('[data-manifesto-lit]'))
    : [];
  if (!prefersReduced && manifestoRoot && litLines.length > 0) {
    const mTl = gsap.timeline({
      scrollTrigger: {
        trigger: manifestoRoot,
        start: 'top 76%',
        end: 'bottom 55%',
        scrub: 0.42,
      },
    });
    litLines.forEach((line, idx) => {
      mTl.fromTo(
        line,
        { '--sweep': '0%' },
        {
          '--sweep': '125%',
          ease: 'none',
          duration: 1,
        },
        idx * 0.72
      );
    });
  } else {
    litLines.forEach((line) => {
      line.style.setProperty('--sweep', '125%');
    });
  }

  // 4. Thick Card-Sheet Recede Parallax (dark bands scale gently as warm paper rises)
  if (!prefersReduced) {
    document.querySelectorAll<HTMLElement>('[data-sheet-recede]').forEach((band) => {
      const nextSheet = band.nextElementSibling as HTMLElement | null;
      if (!nextSheet) return;
      gsap.to(band, {
        scale: 0.975,
        opacity: 0.86,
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

  // 5. Single-DOM 01-05 Pinned Vertical Scroll-Scrubbing Stage + Automatic Sub-Scrubbing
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

  // Dwell anchor progress positions inside the 8.6-unit pinned timeline
  const stepJumpProgress = [0.02, 0.25, 0.51, 0.77, 0.96];

  if (pinnedSection && pinnedDesktop && pinnedInner) {
    const visualCards = Array.from(pinnedDesktop.querySelectorAll<HTMLElement>('[data-visual-step]'));
    const copyItems = Array.from(pinnedDesktop.querySelectorAll<HTMLElement>('[data-copy-step]'));
    const stepBtns = Array.from(pinnedDesktop.querySelectorAll<HTMLButtonElement>('[data-step-btn]'));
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

      window.dispatchEvent(new CustomEvent('betterme:step-change', { detail: { idx: clamped } }));
      const stepId = stepBtns[clamped]?.dataset.stepId;
      if (stepId === 'guard') {
        window.dispatchEvent(new CustomEvent('betterme:feature-open', { detail: { id: 'guard' } }));
      }
    };

    const goToStep = (idx: number) => {
      if (window.innerWidth < 1024) {
        const targetCard = visualCards[idx]?.closest('.showcase-step') || pinnedSection;
        scrollToEl(targetCard);
        return;
      }
      if (prefersReduced || !pinScrollTrigger) {
        setActiveStep(idx);
        scrollToEl(pinnedSection);
        return;
      }
      const targetProgress = stepJumpProgress[idx] ?? (totalSteps > 1 ? idx / (totalSteps - 1) : 0);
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

    // Wire Command Palette & 3D Orbital Panorama cards straight to matching pinned chapter
    window.addEventListener('betterme:open-feature', (e) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id || '';
      const idx = featureIdToIdx[id] ?? 0;
      goToStep(idx);
    });

    if (!prefersReduced) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const TOTAL_UNITS = 8.6;
        // Curtain wipe intervals: [0.8..1.6], [3.0..3.8], [5.4..6.2], [7.0..7.8]
        const wipeStarts = [0, 0.8, 3.0, 5.4, 7.0];

        const pinTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinnedDesktop,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 4.9)}`,
            pin: pinnedInner,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const u = self.progress * TOTAL_UNITS;
              let idx = 0;
              if (u >= 7.35) idx = 4;
              else if (u >= 5.75) idx = 3;
              else if (u >= 3.35) idx = 2;
              else if (u >= 1.15) idx = 1;
              setActiveStep(idx);

              // Sub-scrubbing inside Step 02 (u in [1.6..3.0]): auto-sweep ATS divider 18% -> 82%
              if (u >= 1.55 && u <= 3.05) {
                const sub = Math.min(1, Math.max(0, (u - 1.6) / 1.4));
                const pos = 18 + sub * 64;
                window.dispatchEvent(new CustomEvent('betterme:ats-scrub', { detail: { pos } }));
              }

              // Sub-scrubbing inside Step 03 (u in [3.8..5.4]): auto-step CommuteDial 15 -> 30 -> 45 -> 60 min
              if (u >= 3.75 && u <= 5.45) {
                const sub = Math.min(1, Math.max(0, (u - 3.8) / 1.6));
                const tiers = [15, 30, 45, 60];
                const tierIdx = Math.min(3, Math.floor(sub * 4));
                window.dispatchEvent(
                  new CustomEvent('betterme:commute-scrub', { detail: { minutes: tiers[tierIdx] } })
                );
              }
            },
          },
        });
        pinScrollTrigger = pinTl.scrollTrigger || null;

        // Reserve full timeline duration
        pinTl.to({}, { duration: TOTAL_UNITS }, 0);

        visualCards.forEach((card, i) => {
          if (i === 0) return;
          const media = card.querySelector<HTMLElement>('[data-visual-media]');
          if (media) gsap.set(media, { scale: 1.07 });
          const startAt = wipeStarts[i];

          pinTl.to(
            card,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.inOut',
              duration: 0.8,
            },
            startAt
          );
          if (media) {
            pinTl.to(
              media,
              {
                scale: 1,
                ease: 'power2.out',
                duration: 0.8,
              },
              startAt
            );
          }
        });

        return () => {
          pinScrollTrigger = null;
          // Clean inline GSAP transforms when dropping below lg breakpoint
          visualCards.forEach((card) => {
            gsap.set(card, { clearProps: 'clipPath' });
            const media = card.querySelector<HTMLElement>('[data-visual-media]');
            if (media) gsap.set(media, { clearProps: 'scale,transform' });
          });
        };
      });
    } else {
      setActiveStep(0);
    }
  }

  // 6. #developers 3-Tab Architecture Spec Switcher + Sandbox Parallax Clip-Path Reveal
  const archRoot = document.querySelector<HTMLElement>('[data-arch-root]');
  if (archRoot) {
    const tabs = Array.from(archRoot.querySelectorAll<HTMLButtonElement>('[data-arch-tab]'));
    const panels = Array.from(archRoot.querySelectorAll<HTMLElement>('[data-arch-panel]'));

    const selectArchTab = (idx: number) => {
      tabs.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel, i) => {
        panel.hidden = i !== idx;
      });
    };

    tabs.forEach((btn, i) => {
      btn.addEventListener('click', () => selectArchTab(i));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (i + 1) % tabs.length;
          selectArchTab(next);
          tabs[next].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (i - 1 + tabs.length) % tabs.length;
          selectArchTab(prev);
          tabs[prev].focus();
        }
      });
    });

    const sandboxReveal = archRoot.querySelector<HTMLElement>('[data-sandbox-reveal]');
    const sandboxParallax = archRoot.querySelector<HTMLElement>('[data-sandbox-parallax]');
    if (!prefersReduced && sandboxReveal && sandboxParallax) {
      gsap.fromTo(
        sandboxReveal,
        { clipPath: 'inset(14% 0% 0% 0% round 22px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 22px)',
          ease: 'none',
          scrollTrigger: {
            trigger: sandboxReveal,
            start: 'top 88%',
            end: 'top 38%',
            scrub: 0.45,
          },
        }
      );
      gsap.fromTo(
        sandboxParallax,
        { y: 28, scale: 1.03 },
        {
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sandboxReveal,
            start: 'top 88%',
            end: 'top 34%',
            scrub: 0.45,
          },
        }
      );
    }
  }

  // 7. Dynamic Floating Chapter Pill (visible only while reading core product chapters)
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
