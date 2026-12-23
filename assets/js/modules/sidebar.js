const STORAGE_KEY = 'sidebar-pin';
const PINNED_CLASS = 'is-sidebar-pinned';
const UNPINNED_CLASS = 'is-sidebar-unpinned';
const HELD_KEY = 'sidebar-held';
const HELD_CLASS = 'is-sidebar-held';
const JUST_UNPINNED_CLASS = 'is-just-unpinned';
const TOUCH_EXPANDED_CLASS = 'is-touch-expanded';

// From this width the sidebar is open by default; below it, collapsed by default.
const WIDE_QUERY = '(min-width: 1280px)';

const EXPANDED_MIN_WIDTH = 200;
const EXPANDED_NAME_WIDTH = 160;
const MIN_NAME_FONT_PX = 11;
const FALLBACK_NAME_FONT_PX = 16;

const initPinButton = (sidebar) => {
  const button = sidebar.querySelector('[data-sidebar-pin]');
  if (!button) return;

  button.addEventListener('click', () => {
    const { classList } = document.documentElement;
    const isWide = window.matchMedia(WIDE_QUERY).matches;
    const willUnpin = isWide ? !classList.contains(UNPINNED_CLASS) : classList.contains(PINNED_CLASS);

    classList.toggle(UNPINNED_CLASS, willUnpin);
    classList.toggle(PINNED_CLASS, !willUnpin);
    localStorage.setItem(STORAGE_KEY, willUnpin ? 'unpinned' : 'pinned');

    sidebar.classList.remove(TOUCH_EXPANDED_CLASS);
    // The pointer is still over the button, so :hover would reopen the sidebar right away.
    sidebar.classList.toggle(JUST_UNPINNED_CLASS, willUnpin && sidebar.matches(':hover'));
  });

  sidebar.addEventListener('mouseleave', () => {
    sidebar.classList.remove(JUST_UNPINNED_CLASS);
  });
};

const initTouchExpand = (sidebar) => {
  const collapse = () => sidebar.classList.remove(TOUCH_EXPANDED_CLASS);
  let lastPointerType = '';

  // Not every browser reports pointerType on click, so remember it from pointerdown.
  sidebar.addEventListener('pointerdown', (event) => {
    lastPointerType = event.pointerType || '';
  });

  sidebar.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    const pointerType = lastPointerType || event.pointerType;
    lastPointerType = '';
    if (pointerType === 'mouse') return;
    sidebar.classList.toggle(TOUCH_EXPANDED_CLASS);
  });

  // Not pointerdown: the backdrop would be gone before the click, which then hits the page below.
  document.addEventListener('click', (event) => {
    if (!sidebar.contains(event.target)) collapse();
  }, true);

  // A swipe never becomes a click. Preventing the default keeps a tap from reaching the page.
  document.querySelector('.sidebar-backdrop')?.addEventListener('touchend', (event) => {
    event.preventDefault();
    collapse();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') collapse();
  });
};

// Keeps the hovered sidebar open across a navigation, instead of letting it snap shut.
const initHoverHold = (sidebar) => {
  document.addEventListener('pointermove', () => {
    document.documentElement.classList.remove(HELD_CLASS);
  }, { once: true });

  sidebar.addEventListener('click', (event) => {
    const opensElsewhere = event.ctrlKey || event.metaKey || event.shiftKey;
    if (event.pointerType !== 'mouse' || opensElsewhere || !event.target.closest('a')) return;
    if (sidebar.classList.contains(JUST_UNPINNED_CLASS)) return;
    // Read by the inline script in head.html.
    sessionStorage.setItem(HELD_KEY, '1');
  });
};

// Shrinks a long site/author name so it fits the expanded sidebar on one line.
const initBrandNameFit = (sidebar) => {
  const name = sidebar.querySelector('.sidebar-brand-name');
  if (!name) return;

  const fit = () => {
    name.style.fontSize = '';
    const textWidth = name.scrollWidth;
    // The collapsed rail hides the name, so size it for the expanded width instead.
    const availableWidth = sidebar.clientWidth >= EXPANDED_MIN_WIDTH ? name.clientWidth : EXPANDED_NAME_WIDTH;
    if (availableWidth <= 0 || textWidth <= availableWidth) return;

    const basePx = parseFloat(getComputedStyle(name).fontSize) || FALLBACK_NAME_FONT_PX;
    const scaledPx = Math.floor((basePx * availableWidth / textWidth) * 10) / 10;
    name.style.fontSize = `${Math.max(MIN_NAME_FONT_PX, scaledPx)}px`;
  };

  fit();
  window.addEventListener('resize', fit);
  document.fonts.ready.then(fit);
};

export const initSidebar = () => {
  const sidebar = document.getElementById('desktop-sidebar');
  if (!sidebar) return;

  initPinButton(sidebar);
  initTouchExpand(sidebar);
  initHoverHold(sidebar);
  initBrandNameFit(sidebar);
};
