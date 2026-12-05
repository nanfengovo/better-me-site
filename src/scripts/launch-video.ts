import { lockPageScroll, unlockPageScroll } from './smooth-scroll';
import { trackEvent } from './analytics';

export function initLaunchVideo() {
  const dialog = document.getElementById('launch-video-dialog') as HTMLDialogElement | null;
  if (!dialog) return;

  const video = dialog.querySelector<HTMLVideoElement>('[data-launch-video]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-close-launch-video]');
  if (!video) return;

  let loaded = false;

  const ensureSources = () => {
    if (loaded) return;
    loaded = true;
    if (video.dataset.poster && !video.poster) {
      video.poster = video.dataset.poster;
    }
    const webm = video.dataset.webm;
    const mp4 = video.dataset.mp4;
    if (webm) {
      const s = document.createElement('source');
      s.src = webm;
      s.type = 'video/webm';
      video.appendChild(s);
    }
    if (mp4) {
      const s = document.createElement('source');
      s.src = mp4;
      s.type = 'video/mp4';
      video.appendChild(s);
    }
    video.load();
  };

  let isLocked = false;

  const openModal = (source: string) => {
    ensureSources();
    if (!dialog.open) {
      if (!isLocked) {
        isLocked = true;
        lockPageScroll();
      }
      dialog.showModal();
    }
    trackEvent('video_play', { source });
    video.play().catch(() => {});
  };

  const closeModal = () => {
    video.pause();
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener('close', () => {
    video.pause();
    if (isLocked) {
      isLocked = false;
      unlockPageScroll();
    }
  });

  closeBtn?.addEventListener('click', closeModal);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeModal();
  });

  document.querySelectorAll<HTMLElement>('[data-open-launch-video]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.openLaunchVideo || 'hero');
    });
  });
}
