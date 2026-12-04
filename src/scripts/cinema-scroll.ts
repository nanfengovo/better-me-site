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

  // 2. 50/50 Sticky Curtain-Wipe Choreography (#trust, inspired by Andrew.cards #concierge)
  const trustRoot = document.querySelector<HTMLElement>('[data-trust-stage]');
  const track = trustRoot?.querySelector<HTMLElement>('[data-trust-track]');
  if (!trustRoot || !track) return;

  const beatCopies = Array.from(trustRoot.querySelectorAll<HTMLElement>('[data-trust-beat-copy]'));
  const barBtns = Array.from(trustRoot.querySelectorAll<HTMLButtonElement>('[data-trust-bar]'));
  const barFills = Array.from(trustRoot.querySelectorAll<HTMLElement>('[data-trust-bar-fill]'));
  const slides = Array.from(trustRoot.querySelectorAll<HTMLElement>('[data-trust-slide]'));
  const count = Math.min(beatCopies.length, slides.length);
  if (count === 0) return;

  let activeBeat = 0;

  const applyBeatUI = (progress: number) => {
    // progress in [0, 1] across the sticky scroll range -> maps to [0, count]
    const clamped = Math.min(0.9999, Math.max(0, progress));
    const scaled = clamped * count;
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

    // Update the 3 progress bar fills smoothly
    barFills.forEach((fill, i) => {
      const local = Math.min(1, Math.max(0, scaled - i));
      fill.style.transform = `scaleX(${local.toFixed(4)})`;
    });

    // Non-distorting GPU clip-path curtain-wipe on right 50% visual panels
    slides.forEach((slide, i) => {
      if (prefersReduced) {
        slide.style.opacity = i === beatIdx ? '1' : '0';
        slide.style.setProperty('--wipe-p', '1');
        slide.style.setProperty('--img-zoom', '1');
        return;
      }

      if (i === 0) {
        const z = 1.06 - Math.min(1, scaled) * 0.06;
        slide.style.opacity = '1';
        slide.style.setProperty('--wipe-p', '1');
        slide.style.setProperty('--img-zoom', z.toFixed(4));
        return;
      }

      // Slide i wipes in smoothly from bottom edge during transition window
      const rawT = (scaled - (i - 0.35)) / 0.45;
      const t = Math.min(1, Math.max(0, rawT));
      const eased = t * t * (3 - 2 * t);
      const zoom = 1.1 - eased * 0.08;

      slide.style.opacity = eased <= 0.001 ? '0' : '1';
      slide.style.setProperty('--wipe-p', eased.toFixed(4));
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
    applyBeatUI(p);
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(syncScroll);
  };

  // Allow clicking any progress bar to glide smoothly to that beat
  barBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const targetProgress = (idx + 0.18) / count;
      const targetY = trackTop + scrollable * targetProgress;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(targetY, { force: true });
      } else {
        window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
      if (prefersReduced) {
        applyBeatUI(targetProgress);
      }
    });
  });

  syncScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Pre-decode all 3 desktop curtain-wipe slide images when approaching #trust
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
