import { lockPageScroll, unlockPageScroll } from './smooth-scroll';
import { trackEvent } from './analytics';

export type PlatformTarget = 'mac-arm' | 'mac-x64' | 'win-x64' | 'linux-x64';
export type GuideOs = 'mac' | 'win' | 'linux';

interface ReleaseAsset {
  name: string;
  size: number;
  url: string;
}

interface ReleasePayload {
  tag: string;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  assets: ReleaseAsset[];
}

const SESSION_KEY = 'betterme:latest-release:v1';
const RELEASE_API = 'https://api.github.com/repos/nanfengovo/better-me-site/releases/latest';
const RELEASES_FALLBACK_URL = 'https://github.com/nanfengovo/better-me-site/releases/latest';

const ASSET_PATTERNS = {
  'mac-arm': /macos-arm64\.dmg$/i,
  'mac-x64': /macos-x64\.dmg$/i,
  'win-x64': /windows-x64-setup\.exe$/i,
  'linux-x64': /linux-x64\.AppImage$/i,
  'sha-mac-arm': /^SHA256SUMS-darwin-arm64\.txt$/i,
  'sha-mac-x64': /^SHA256SUMS-darwin-x64\.txt$/i,
  'sha-win-x64': /^SHA256SUMS-win32-x64\.txt$/i,
  'sha-linux-x64': /^SHA256SUMS-linux-x64\.txt$/i,
} as const;

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(0)} MB`;
}

function matchAssets(release: ReleasePayload) {
  const map: Record<string, ReleaseAsset | undefined> = {};
  for (const [key, regex] of Object.entries(ASSET_PATTERNS)) {
    map[key] = release.assets.find((a) => regex.test(a.name));
  }
  return map;
}

interface NavigatorUAData {
  platform?: string;
  mobile?: boolean;
  getHighEntropyValues?: (hints: string[]) => Promise<{ platform?: string; architecture?: string }>;
}

async function detectDevice(): Promise<{ target: PlatformTarget; isMobile: boolean }> {
  const nav = navigator as Navigator & { userAgentData?: NavigatorUAData };
  const ua = nav.userAgent || '';
  const uaLower = ua.toLowerCase();

  if (nav.userAgentData?.mobile || /iphone|ipad|ipod|android|mobile/i.test(ua)) {
    return { target: 'mac-arm', isMobile: true };
  }

  let platform = (nav.userAgentData?.platform || nav.platform || '').toLowerCase();
  let arch = '';
  if (nav.userAgentData?.getHighEntropyValues) {
    try {
      const hints = await nav.userAgentData.getHighEntropyValues(['platform', 'architecture']);
      if (hints.platform) platform = hints.platform.toLowerCase();
      if (hints.architecture) arch = hints.architecture.toLowerCase();
    } catch {
      // ignore
    }
  }

  if (platform.includes('win') || uaLower.includes('windows')) {
    return { target: 'win-x64', isMobile: false };
  }
  if (platform.includes('linux') && !platform.includes('android')) {
    return { target: 'linux-x64', isMobile: false };
  }
  if (platform.includes('mac') || uaLower.includes('macintosh') || uaLower.includes('mac os')) {
    if (arch === 'x86' || arch === 'x86_64') {
      return { target: 'mac-x64', isMobile: false };
    }
    return { target: 'mac-arm', isMobile: false };
  }
  return { target: 'mac-arm', isMobile: false };
}

async function loadLatestRelease(initial: ReleasePayload): Promise<ReleasePayload> {
  try {
    const cached = sessionStorage.getItem(SESSION_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as { at: number; data: ReleasePayload };
      if (Date.now() - parsed.at < 15 * 60 * 1000 && parsed.data?.tag) {
        return parsed.data;
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const res = await fetch(RELEASE_API, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (res.ok) {
      const data = (await res.json()) as {
        tag_name?: string;
        name?: string;
        published_at?: string;
        html_url?: string;
        assets?: { name: string; size: number; browser_download_url: string }[];
      };
      if (data.tag_name) {
        const next: ReleasePayload = {
          tag: data.tag_name,
          name: data.name || data.tag_name,
          publishedAt: data.published_at || initial.publishedAt,
          htmlUrl: data.html_url || RELEASES_FALLBACK_URL,
          assets: (data.assets || []).map((a) => ({
            name: a.name,
            size: a.size,
            url: a.browser_download_url,
          })),
        };
        try {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify({ at: Date.now(), data: next }));
        } catch {
          // ignore
        }
        return next;
      }
    }
  } catch {
    // silent fallback
  }
  return initial;
}

function guideOsForTarget(target: PlatformTarget): GuideOs {
  if (target === 'win-x64') return 'win';
  if (target === 'linux-x64') return 'linux';
  return 'mac';
}

export function initDownloadExperience() {
  const root = document.documentElement;
  let release: ReleasePayload = {
    tag: 'v1.4.2',
    name: 'BetterMe v1.4.2',
    publishedAt: '',
    htmlUrl: RELEASES_FALLBACK_URL,
    assets: [],
  };

  try {
    const raw = root.dataset.release;
    if (raw) release = JSON.parse(raw) as ReleasePayload;
  } catch {
    // ignore
  }

  const applyReleaseToDom = (rel: ReleasePayload) => {
    const assets = matchAssets(rel);

    document.querySelectorAll<HTMLElement>('[data-release-tag]').forEach((el) => {
      el.textContent = rel.tag;
    });

    document.querySelectorAll<HTMLAnchorElement>('[data-changelog-link]').forEach((el) => {
      el.href = rel.htmlUrl || RELEASES_FALLBACK_URL;
    });

    (['mac-arm', 'mac-x64', 'win-x64', 'linux-x64'] as PlatformTarget[]).forEach((target) => {
      const asset = assets[target];
      const shaAsset = assets[`sha-${target}`];

      document.querySelectorAll<HTMLAnchorElement>(`[data-download-target="${target}"]`).forEach((btn) => {
        btn.href = asset?.url || rel.htmlUrl || RELEASES_FALLBACK_URL;
        btn.dataset.assetName = asset?.name || '';
      });

      document.querySelectorAll<HTMLElement>(`[data-size-for="${target}"]`).forEach((el) => {
        if (asset?.size) {
          el.textContent = formatBytes(asset.size);
        }
      });

      document.querySelectorAll<HTMLAnchorElement>(`[data-sha-for="${target}"]`).forEach((el) => {
        el.href = shaAsset?.url || rel.htmlUrl || RELEASES_FALLBACK_URL;
      });
    });
  };

  const applyDetectedDevice = (detected: { target: PlatformTarget; isMobile: boolean }) => {
    const heroPrimary = document.querySelector<HTMLAnchorElement>('[data-hero-primary-cta]');
    const heroLabel = document.querySelector<HTMLElement>('[data-hero-primary-label]');
    const heroIntelWrap = document.querySelector<HTMLElement>('[data-hero-intel-wrap]');

    if (heroPrimary && heroLabel) {
      if (detected.isMobile) {
        const mobileText = heroPrimary.dataset.labelMobile || heroLabel.textContent || '';
        heroLabel.textContent = mobileText;
        heroPrimary.href = '#download';
        heroPrimary.dataset.mobileMode = 'true';
        delete heroPrimary.dataset.downloadTarget;
        if (heroIntelWrap) heroIntelWrap.hidden = true;
      } else {
        const labelMap: Record<PlatformTarget, string | undefined> = {
          'mac-arm': heroPrimary.dataset.labelMacArm,
          'mac-x64': heroPrimary.dataset.labelMacIntel,
          'win-x64': heroPrimary.dataset.labelWin,
          'linux-x64': heroPrimary.dataset.labelLinux,
        };
        if (labelMap[detected.target]) {
          heroLabel.textContent = labelMap[detected.target]!;
        }
        heroPrimary.dataset.downloadTarget = detected.target;
        delete heroPrimary.dataset.mobileMode;
        if (heroIntelWrap) {
          heroIntelWrap.hidden = detected.target !== 'mac-arm';
        }
      }
    }

    // Highlight matching card in Download section
    if (!detected.isMobile) {
      document.querySelectorAll<HTMLElement>('[data-download-card]').forEach((card) => {
        const isMatch = card.dataset.downloadCard === detected.target;
        card.classList.toggle('is-recommended', isMatch);
        const badge = card.querySelector<HTMLElement>('[data-recommended-badge]');
        if (badge) badge.hidden = !isMatch;
      });
    }

    applyReleaseToDom(release);
  };

  // Dialog & Install Guide wiring
  const dialog = document.getElementById('install-guide-dialog') as HTMLDialogElement | null;
  const guideFileLabel = document.getElementById('install-guide-filename');
  let guideLocked = false;
  const openInstallGuide = (target: PlatformTarget, assetName?: string) => {
    if (!dialog) return;
    const os = guideOsForTarget(target);
    dialog.querySelectorAll<HTMLElement>('[data-guide-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.guidePanel !== os;
    });
    dialog.querySelectorAll<HTMLElement>('[data-guide-tab]').forEach((tab) => {
      const active = tab.dataset.guideTab === os;
      tab.setAttribute('aria-selected', String(active));
      tab.classList.toggle('bg-action', active);
      tab.classList.toggle('text-on-action', active);
      tab.classList.toggle('bg-surface-soft', !active);
      tab.classList.toggle('text-text-secondary', !active);
    });
    if (guideFileLabel) {
      guideFileLabel.textContent = assetName || `BetterMe (${release.tag})`;
    }
    if (!dialog.open) {
      if (!guideLocked) {
        guideLocked = true;
        lockPageScroll();
      }
      dialog.showModal();
      trackEvent('install_guide_open', { os });
    }
  };

  if (dialog) {
    dialog.addEventListener('close', () => {
      if (guideLocked) {
        guideLocked = false;
        unlockPageScroll();
      }
    });
    dialog.querySelectorAll<HTMLButtonElement>('[data-guide-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const os = (tab.dataset.guideTab || 'mac') as GuideOs;
        const targetMap: Record<GuideOs, PlatformTarget> = {
          mac: 'mac-arm',
          win: 'win-x64',
          linux: 'linux-x64',
        };
        openInstallGuide(targetMap[os], guideFileLabel?.textContent || undefined);
      });
    });

    dialog.querySelectorAll<HTMLButtonElement>('[data-close-guide]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.querySelectorAll<HTMLButtonElement>('[data-copy-cmd]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const cmd = btn.dataset.copyCmd || '';
        const cmdType = btn.dataset.cmdType || 'cmd';
        const defaultLabel = btn.dataset.labelDefault || 'Copy';
        const copiedLabel = btn.dataset.labelCopied || 'Copied';
        trackEvent('copy_xattr_cmd', { cmd_type: cmdType });
        try {
          await navigator.clipboard.writeText(cmd);
          btn.textContent = copiedLabel;
          setTimeout(() => {
            btn.textContent = defaultLabel;
          }, 1800);
        } catch {
          // Select command text manually if clipboard API is unavailable
          const codeEl = btn.parentElement?.querySelector('code');
          if (codeEl && window.getSelection) {
            const range = document.createRange();
            range.selectNodeContents(codeEl);
            const sel = window.getSelection();
            sel?.removeAllRanges();
            sel?.addRange(range);
          }
        }
      });
    });
  }

  document.addEventListener('click', (event) => {
    const targetEl = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[data-download-target], a[data-hero-primary-cta]');
    if (!targetEl) return;

    if (targetEl.dataset.mobileMode === 'true') {
      event.preventDefault();
      trackEvent('mobile_copy_link', { source: 'hero-primary' });
      const copiedToast = document.getElementById('mobile-copy-toast');
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      if (copiedToast) {
        copiedToast.hidden = false;
        setTimeout(() => {
          copiedToast.hidden = true;
        }, 2800);
      }
      return;
    }

    const platform = targetEl.dataset.downloadTarget as PlatformTarget | undefined;
    if (!platform) return;
    trackEvent('download_click', {
      target: platform,
      source: targetEl.dataset.downloadSource || 'card',
    });
    // Allow browser to start download via href, and pop open the install guide
    openInstallGuide(platform, targetEl.dataset.assetName || undefined);
  });

  // Mobile retention card: live mailto URL + quick copy button
  const remindEmailLink = document.querySelector<HTMLAnchorElement>('[data-mobile-remind-email]');
  if (remindEmailLink) {
    const subject = remindEmailLink.dataset.emailSubject || 'BetterMe';
    const prefix = remindEmailLink.dataset.emailBodyPrefix || '';
    remindEmailLink.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${prefix}${window.location.href}`)}`;
    remindEmailLink.addEventListener('click', () => {
      trackEvent('mobile_remind_email', { source: 'hero-retention' });
    });
  }

  const mobileCopyBtn = document.querySelector<HTMLButtonElement>('[data-mobile-copy-btn]');
  if (mobileCopyBtn) {
    mobileCopyBtn.addEventListener('click', () => {
      trackEvent('mobile_copy_link', { source: 'hero-retention' });
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      const defLabel = mobileCopyBtn.dataset.labelDefault || mobileCopyBtn.textContent || '';
      const copiedLabel = mobileCopyBtn.dataset.labelCopied || defLabel;
      mobileCopyBtn.textContent = copiedLabel;
      setTimeout(() => {
        mobileCopyBtn.textContent = defLabel;
      }, 2200);
    });
  }

  applyReleaseToDom(release);
  detectDevice().then(applyDetectedDevice);
  loadLatestRelease(release).then((latest) => {
    release = latest;
    applyReleaseToDom(latest);
  });
}
