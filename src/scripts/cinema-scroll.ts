import { getLenis } from './smooth-scroll';

export function initCinemaScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. WordBlurText: split editorial headlines into blur-to-sharp staggered chunks
  const blurEls = Array.from(document.querySelectorAll<HTMLElement>('[data-word-blur]'));
  blurEls.forEach((el) => {
    const raw = (el.textContent || '').trim();
    if (!raw || el.dataset.wbSplit === 'true') return;
    el.dataset.wbSplit = 'true';

    // Glue trailing punctuation to the preceding word/clause so commas never orphan on a new line
    const tokens = /[\u4e00-\u9fff]/.test(raw)
      ? raw.match(/[A-Za-z0-9.+%-]+[，。！？、·,.:;]?|[\u4e00-\u9fff]{1,2}[，。！？、·,.:;]?|\s+|[^\s]/g) || [raw]
      : raw.split(/(\s+)/);

    el.textContent = '';
    let idx = 0;
    tokens.forEach((tok) => {
      if (/^\s+$/.test(tok)) {
        el.appendChild(document.createTextNode(tok));
        return;
      }
      const span = document.createElement('span');
      span.className = 'wb-chunk';
      span.style.setProperty('--wb-delay', `${Math.min(idx * 45, 360)}ms`);
      span.textContent = tok;
      el.appendChild(span);
      idx++;
    });

    if (prefersReduced) {
      el.classList.add('wb-in');
    }
  });

  if (!prefersReduced && blurEls.length > 0 && 'IntersectionObserver' in window) {
    const wbObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('wb-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '80px 0px 80px 0px', threshold: 0.01 }
    );
    blurEls.forEach((el) => wbObs.observe(el));
  } else {
    blurEls.forEach((el) => el.classList.add('wb-in'));
  }

  // 2. Andrew.cards #concierge Expanding-Card Entrance + Counter-Scaled GPU Shutter Wipe (#trust)
  const trustRoot = document.querySelector<HTMLElement>('[data-trust-stage]');
  const track = trustRoot?.querySelector<HTMLElement>('[data-trust-track]');
  if (trustRoot && track) {
    const beatCopies = Array.from(trustRoot.querySelectorAll<HTMLElement>('[data-trust-beat-copy]'));
    const barBtns = Array.from(trustRoot.querySelectorAll<HTMLButtonElement>('[data-trust-bar]'));
    const barFills = Array.from(trustRoot.querySelectorAll<HTMLElement>('[data-trust-bar-fill]'));
    const slides = Array.from(trustRoot.querySelectorAll<HTMLElement>('[data-trust-slide]'));
    const count = Math.min(beatCopies.length, slides.length);

    if (count > 0) {
      let activeBeat = 0;
      const ENTRANCE_SPLIT = 0.2;

      const applyTrustState = (rawP: number) => {
        // Phase A (0 -> 0.20): Rounded architectural frame expands smoothly into right 50% full-bleed column
        const enterT = prefersReduced ? 1 : Math.min(1, Math.max(0, rawP / ENTRANCE_SPLIT));
        const enterEase = enterT * enterT * (3 - 2 * enterT);
        const frameScale = 0.86 + 0.14 * enterEase;
        const frameRadius = 16 * (1 - enterEase);
        const frameTx = -4 * (1 - enterEase);
        const frameTy = 4 * (1 - enterEase);

        trustRoot.style.setProperty('--enter-scale', frameScale.toFixed(4));
        trustRoot.style.setProperty('--enter-radius', `${frameRadius.toFixed(2)}px`);
        trustRoot.style.setProperty('--enter-tx', `${frameTx.toFixed(2)}%`);
        trustRoot.style.setProperty('--enter-ty', `${frameTy.toFixed(2)}%`);

        // Phase B (0.20 -> 1.00): 3-Beat Counter-Scaled GPU Shutter Wipe
        const beatP = Math.min(0.9999, Math.max(0, (rawP - ENTRANCE_SPLIT) / (1 - ENTRANCE_SPLIT)));
        const scaled = beatP * count;
        const beatIdx = Math.min(count - 1, Math.floor(scaled));

        if (beatIdx !== activeBeat) {
          activeBeat = beatIdx;
          trustRoot.dataset.activeBeat = String(beatIdx);
          beatCopies.forEach((el, i) => el.classList.toggle('is-active', i === beatIdx));
          barBtns.forEach((btn, i) => {
            const isAct = i === beatIdx;
            btn.classList.toggle('is-active', isAct);
            btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
          });
        }

        // Smooth progress bar fills
        barFills.forEach((fill, i) => {
          const local = i === 0 && rawP < ENTRANCE_SPLIT
            ? 0.15 * enterEase
            : Math.min(1, Math.max(0, scaled - i));
          fill.style.transform = `scaleX(${local.toFixed(4)})`;
        });

        // Counter-scaled GPU vertical shutter wipe (scaleY(s) + inverse scaleY(1/s) + -8% vertical parallax)
        slides.forEach((slide, i) => {
          if (prefersReduced) {
            slide.style.opacity = i === beatIdx ? '1' : '0';
            slide.style.setProperty('--wipe-s', '1');
            slide.style.setProperty('--wipe-inv', '1');
            slide.style.setProperty('--wipe-y', '0%');
            slide.style.setProperty('--img-zoom', '1');
            return;
          }

          if (i === 0) {
            const z = 1.08 - Math.min(1, scaled) * 0.08;
            slide.style.opacity = '1';
            slide.style.setProperty('--wipe-s', '1');
            slide.style.setProperty('--wipe-inv', '1');
            slide.style.setProperty('--wipe-y', '0%');
            slide.style.setProperty('--img-zoom', z.toFixed(4));
            return;
          }

          const rawT = (scaled - (i - 0.34)) / 0.44;
          const t = Math.min(1, Math.max(0, rawT));
          const eased = t * t * (3 - 2 * t);
          if (eased <= 0.002) {
            slide.style.opacity = '0';
            slide.style.setProperty('--wipe-s', '0.002');
            slide.style.setProperty('--wipe-inv', '1');
            slide.style.setProperty('--wipe-y', '8%');
            slide.style.setProperty('--img-zoom', '1.14');
            return;
          }

          const s = Math.max(0.02, eased);
          const inv = 1 / s;
          const parallaxY = (1 - eased) * 8;
          const zoom = 1.14 - eased * 0.12;

          slide.style.opacity = '1';
          slide.style.setProperty('--wipe-s', s.toFixed(4));
          slide.style.setProperty('--wipe-inv', inv.toFixed(4));
          slide.style.setProperty('--wipe-y', `${parallaxY.toFixed(2)}%`);
          slide.style.setProperty('--img-zoom', zoom.toFixed(4));
        });
      };

      let raf = 0;
      const syncScroll = () => {
        raf = 0;
        if (window.innerWidth < 1024) return;
        const rect = track.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          trustRoot.querySelectorAll<HTMLElement>('[data-word-blur]').forEach((el) => el.classList.add('wb-in'));
        }
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));
        applyTrustState(p);
      };

      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(syncScroll);
      };

      barBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const rect = track.getBoundingClientRect();
          const trackTop = rect.top + window.scrollY;
          const scrollable = Math.max(1, rect.height - window.innerHeight);
          const targetBeatProgress = (idx + 0.22) / count;
          const targetP = ENTRANCE_SPLIT + targetBeatProgress * (1 - ENTRANCE_SPLIT);
          const targetY = trackTop + scrollable * targetP;
          const lenis = getLenis();
          if (lenis) {
            lenis.scrollTo(targetY, { force: true });
          } else {
            window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
          }
          if (prefersReduced) applyTrustState(targetP);
        });
      });

      syncScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });

      if ('IntersectionObserver' in window) {
        const preloadObs = new IntersectionObserver(
          (entries, obs) => {
            if (entries.some((e) => e.isIntersecting)) {
              obs.disconnect();
              trustRoot.querySelectorAll<HTMLImageElement>('[data-trust-slide] img').forEach((img) => {
                if (img.loading === 'lazy') img.loading = 'eager';
              });
            }
          },
          { rootMargin: '600px 0px', threshold: 0 }
        );
        preloadObs.observe(trustRoot);
      }
    }
  }

  // 3. Andrew.cards #tournaments Inspired Clip-Path Scroll Morph & 3D Floating Cards (#developers)
  const devStage = document.querySelector<HTMLElement>('[data-sandbox-morph]');
  if (devStage && !prefersReduced) {
    let devRaf = 0;
    const syncDevMorph = () => {
      devRaf = 0;
      const rect = devStage.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress 0 when entering bottom -> 1 when centered
      const t = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.62)));
      const eased = t * t * (3 - 2 * t);
      const insetX = (1 - eased) * 5.5;
      const insetY = (1 - eased) * 2.5;
      const rad = 22 - eased * 10;
      devStage.style.setProperty('--morph-ix', `${insetX.toFixed(2)}%`);
      devStage.style.setProperty('--morph-iy', `${insetY.toFixed(2)}%`);
      devStage.style.setProperty('--morph-r', `${rad.toFixed(1)}px`);
    };

    const onDevScroll = () => {
      if (!devRaf) devRaf = requestAnimationFrame(syncDevMorph);
    };
    syncDevMorph();
    window.addEventListener('scroll', onDevScroll, { passive: true });

    // Subtle pointer parallax on floating sandbox depth badges
    const floaters = Array.from(devStage.querySelectorAll<HTMLElement>('[data-depth-card]'));
    if (floaters.length > 0) {
      let fRaf = 0;
      let mx = 0;
      let my = 0;
      const flushDepth = () => {
        fRaf = 0;
        floaters.forEach((el) => {
          const depth = Number(el.dataset.depthCard || '1');
          const tx = mx * 10 * depth;
          const ty = my * 7 * depth;
          const ry = mx * 5 * depth;
          const rx = -my * 4 * depth;
          el.style.transform = `perspective(1200px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        });
      };
      devStage.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType === 'touch') return;
          const r = devStage.getBoundingClientRect();
          mx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
          my = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
          if (!fRaf) fRaf = requestAnimationFrame(flushDepth);
        },
        { passive: true }
      );
      devStage.addEventListener('pointerleave', () => {
        mx = 0;
        my = 0;
        if (!fRaf) fRaf = requestAnimationFrame(flushDepth);
      });
    }
  }

  // 4. Tactile 3D Pointer-Tilt Specular Effect on All Optical 4-Dot Tilt Cards ([data-tilt-card])
  if (!prefersReduced) {
    const tiltCards = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt-card]'));
    tiltCards.forEach((card) => {
      let tRaf = 0;
      let rx = 0;
      let ry = 0;
      let gx = 50;
      let gy = 25;
      const flush = () => {
        tRaf = 0;
        card.style.setProperty('--card-rx', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--card-ry', `${ry.toFixed(2)}deg`);
        card.style.setProperty('--card-gx', `${gx.toFixed(1)}%`);
        card.style.setProperty('--card-gy', `${gy.toFixed(1)}%`);
      };
      card.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType === 'touch') return;
          const r = card.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(1, r.width);
          const ny = (e.clientY - r.top) / Math.max(1, r.height);
          rx = (0.5 - ny) * 8;
          ry = (nx - 0.5) * 10;
          gx = nx * 100;
          gy = ny * 100;
          if (!tRaf) tRaf = requestAnimationFrame(flush);
        },
        { passive: true }
      );
      card.addEventListener('pointerleave', () => {
        rx = 0;
        ry = 0;
        gx = 50;
        gy = 25;
        if (!tRaf) tRaf = requestAnimationFrame(flush);
      });
    });
  }
}
