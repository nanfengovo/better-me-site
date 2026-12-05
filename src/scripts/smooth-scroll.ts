import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let tickerBound = false;
let scrollLockCount = 0;

export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  if (lenis) return lenis;

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: false,
    anchors: { offset: -72 },
  });

  lenis.on('scroll', ScrollTrigger.update);

  if (!tickerBound) {
    tickerBound = true;
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  return lenis;
}

export const getLenis = () => lenis;

export function lockPageScroll() {
  scrollLockCount += 1;
  document.documentElement.classList.add('scroll-locked');
  lenis?.stop();
}

export function unlockPageScroll() {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    document.documentElement.classList.remove('scroll-locked');
    lenis?.start();
  }
}

export function scrollToEl(el: Element, immediate = false) {
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -72, force: true, immediate });
  } else {
    el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  }
}
