export type TrackProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (name: string, data?: TrackProps) => void };
    plausible?: (name: string, options?: { props?: TrackProps }) => void;
  }
}

function getDeviceBucket(): 'mobile' | 'desktop' {
  const ua = navigator.userAgent || '';
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua) || window.innerWidth < 768) {
    return 'mobile';
  }
  return 'desktop';
}

export function trackEvent(name: string, props: TrackProps = {}) {
  const payload: TrackProps = {
    device: getDeviceBucket(),
    lang: document.documentElement.lang || 'zh-CN',
    ...props,
  };

  try {
    window.umami?.track(name, payload);
  } catch {
    // ignore analytics errors
  }

  try {
    window.plausible?.(name, { props: payload });
  } catch {
    // ignore analytics errors
  }

  window.dispatchEvent(new CustomEvent('betterme:track', { detail: { name, props: payload } }));
}

export function initAnalyticsListeners() {
  document.addEventListener('click', (e) => {
    const tryEl = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-try-online-source]');
    if (tryEl) {
      trackEvent('try_online_click', { source: tryEl.dataset.tryOnlineSource || 'unknown' });
    }
  });

  const devDetails = document.querySelector<HTMLDetailsElement>('[data-developers-details]');
  if (devDetails) {
    let tracked = false;
    devDetails.addEventListener('toggle', () => {
      if (devDetails.open && !tracked) {
        tracked = true;
        trackEvent('developers_expand');
      }
    });
  }
}
