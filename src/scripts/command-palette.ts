export function initCommandPalette() {
  const dialog = document.getElementById('command-palette-dialog') as HTMLDialogElement | null;
  if (!dialog) return;

  const input = dialog.querySelector<HTMLInputElement>('[data-cmd-input]');
  const list = dialog.querySelector<HTMLElement>('[data-cmd-list]');
  const emptyEl = dialog.querySelector<HTMLElement>('[data-cmd-empty]');
  const items = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-cmd-item]'));
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-cmd-close]');
  if (!input || !list || items.length === 0) return;

  let activeIndex = 0;
  let visibleItems = [...items];

  const renderSelection = () => {
    visibleItems.forEach((el, idx) => {
      const selected = idx === activeIndex;
      el.classList.toggle('is-selected', selected);
      el.setAttribute('aria-selected', String(selected));
      if (selected) {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  };

  const filterItems = (query: string) => {
    const q = query.trim().toLowerCase();
    visibleItems = [];
    items.forEach((el) => {
      const hay = `${el.dataset.label || ''} ${el.dataset.keywords || ''} ${el.dataset.group || ''}`.toLowerCase();
      const match = !q || hay.includes(q);
      el.hidden = !match;
      if (match) visibleItems.push(el);
    });
    if (emptyEl) emptyEl.hidden = visibleItems.length > 0;
    activeIndex = 0;
    renderSelection();
  };

  const openPalette = () => {
    if (!dialog.open) {
      input.value = '';
      filterItems('');
      dialog.showModal();
      requestAnimationFrame(() => input.focus());
    }
  };

  const closePalette = () => {
    if (dialog.open) dialog.close();
  };

  const executeItem = (el: HTMLButtonElement | undefined) => {
    if (!el) return;
    const action = el.dataset.action;
    const target = el.dataset.target || '';
    closePalette();

    if (action === 'scroll' && target) {
      const dest = document.querySelector(target);
      if (dest) {
        dest.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (action === 'download-native') {
      const primary = document.querySelector<HTMLAnchorElement>('[data-hero-primary-cta]');
      if (primary) {
        primary.click();
      } else {
        document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action === 'app') {
      const appUrl = dialog.dataset.appHref;
      if (appUrl) window.location.assign(appUrl);
    } else if (action === 'lang') {
      const langUrl = dialog.dataset.langHref;
      if (langUrl) window.location.assign(langUrl);
    }
  };

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) {
        closePalette();
      } else {
        openPalette();
      }
    }
  });

  document.querySelectorAll<HTMLElement>('[data-open-palette]').forEach((btn) => {
    btn.addEventListener('click', openPalette);
  });

  closeBtn?.addEventListener('click', closePalette);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closePalette();
  });

  input.addEventListener('input', () => filterItems(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (visibleItems.length > 0) {
        activeIndex = (activeIndex + 1) % visibleItems.length;
        renderSelection();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visibleItems.length > 0) {
        activeIndex = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
        renderSelection();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(visibleItems[activeIndex]);
    }
  });

  items.forEach((btn, idx) => {
    btn.addEventListener('click', () => executeItem(btn));
    btn.addEventListener('mouseenter', () => {
      const vIdx = visibleItems.indexOf(btn);
      if (vIdx >= 0) {
        activeIndex = vIdx;
        renderSelection();
      } else {
        activeIndex = idx;
      }
    });
  });

  // Keycap buttons (outside dialog)
  const tooltip = document.querySelector<HTMLElement>('[data-keycap-tooltip]');
  let tooltipTimer: number | undefined;

  document.querySelectorAll<HTMLButtonElement>('[data-keycap]').forEach((cap) => {
    cap.addEventListener('click', () => {
      if (cap.dataset.opensPalette === 'true') {
        openPalette();
        return;
      }
      if (tooltip) {
        tooltip.textContent = `${cap.dataset.combo || ''} · ${cap.dataset.detail || ''}`;
        tooltip.hidden = false;
        window.clearTimeout(tooltipTimer);
        tooltipTimer = window.setTimeout(() => {
          tooltip.hidden = true;
        }, 1800);
      }
    });
  });
}
