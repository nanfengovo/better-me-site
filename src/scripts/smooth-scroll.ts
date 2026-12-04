import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09,
    smoothWheel: true,
    anchors: { offset: -88 },
  });
  return lenis;
}

export const getLenis = () => lenis;

export function scrollToEl(el: Element) {
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -88, force: true });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
