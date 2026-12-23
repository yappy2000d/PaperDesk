import { lockScroll, unlockScroll } from './scroll-lock.js';

const OPEN_CLASS = 'is-open';
const FULLSCREEN_CLASS = 'is-fullscreen';
const DRAGGING_CLASS = 'is-dragging';

// Must outlast the CSS closing transition, or the backdrop vanishes mid-fade.
const BACKDROP_HIDE_DELAY_MS = 220;
// From this width the sidebar replaces the drawer.
const SIDEBAR_QUERY = '(min-width: 768px)';
const SWIPE_UP_FULLSCREEN_PX = 45;
const SWIPE_DOWN_CLOSE_PX = 60;

const initSwipe = (drawer, closeDrawer) => {
  const dragZone = drawer.querySelector('[data-drawer-drag-zone]');
  let startY = 0;
  let currentY = 0;
  let tracking = false;

  drawer.addEventListener('touchstart', (event) => {
    if (!drawer.classList.contains(OPEN_CLASS) || event.touches.length !== 1) return;

    // Fullscreen content scrolls, so only the top bar may start a drag there.
    if (drawer.classList.contains(FULLSCREEN_CLASS) && !dragZone?.contains(event.target)) {
      tracking = false;
      return;
    }
    startY = event.touches[0].clientY;
    currentY = startY;
    tracking = true;
  }, { passive: true });

  drawer.addEventListener('touchmove', (event) => {
    if (!tracking || event.touches.length !== 1) return;
    currentY = event.touches[0].clientY;
    const deltaY = currentY - startY;
    if (deltaY <= 0) return;

    event.preventDefault();
    drawer.classList.add(DRAGGING_CLASS);
    drawer.style.transform = `translateY(${deltaY}px)`;
  }, { passive: false });

  drawer.addEventListener('touchend', () => {
    if (!tracking) return;
    tracking = false;
    drawer.classList.remove(DRAGGING_CLASS);
    drawer.style.transform = '';

    const deltaY = currentY - startY;
    if (deltaY < -SWIPE_UP_FULLSCREEN_PX) {
      drawer.classList.add(FULLSCREEN_CLASS);
    } else if (deltaY > SWIPE_DOWN_CLOSE_PX) {
      closeDrawer();
    }
  });
};

export const initDrawer = () => {
  const drawer = document.getElementById('nav-drawer');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const openButton = document.querySelector('[data-drawer-open]');
  if (!drawer || !backdrop || !openButton) return;

  const background = document.querySelectorAll('.main-content, .site-footer, .mobile-nav, .theme-toggle');
  const isOpen = () => drawer.classList.contains(OPEN_CLASS);

  const setBackgroundInert = (inert) => {
    background.forEach((el) => {
      el.inert = inert;
    });
  };

  const openDrawer = () => {
    lockScroll();
    setBackgroundInert(true);
    drawer.inert = false;
    drawer.classList.remove(FULLSCREEN_CLASS);
    drawer.style.transform = '';
    backdrop.hidden = false;
    // Wait a frame after unhiding so the opening transition runs.
    requestAnimationFrame(() => {
      backdrop.classList.add(OPEN_CLASS);
      drawer.classList.add(OPEN_CLASS);
    });
    drawer.setAttribute('aria-hidden', 'false');
    openButton.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    // Focus must leave the drawer before it becomes inert and aria-hidden.
    if (drawer.contains(document.activeElement)) document.activeElement.blur();

    unlockScroll();
    setBackgroundInert(false);
    backdrop.classList.remove(OPEN_CLASS);
    drawer.classList.remove(OPEN_CLASS, FULLSCREEN_CLASS, DRAGGING_CLASS);
    drawer.style.transform = '';
    drawer.inert = true;
    drawer.setAttribute('aria-hidden', 'true');
    openButton.setAttribute('aria-expanded', 'false');
    openButton.focus({ preventScroll: true });
    setTimeout(() => {
      // It may have been reopened in the meantime.
      if (!isOpen()) backdrop.hidden = true;
    }, BACKDROP_HIDE_DELAY_MS);
  };

  openButton.addEventListener('click', openDrawer);
  backdrop.addEventListener('click', closeDrawer);
  drawer.querySelector('[data-drawer-close]')?.addEventListener('click', closeDrawer);
  // Runs before the search module's own listener, which needs the scroll lock released.
  drawer.querySelector('[data-search-open]')?.addEventListener('click', closeDrawer);
  drawer.querySelector('.drawer-handle')?.addEventListener('click', () => {
    if (isOpen()) drawer.classList.toggle(FULLSCREEN_CLASS);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) closeDrawer();
  });

  // Otherwise the page would stay locked behind a drawer that is no longer visible.
  window.matchMedia(SIDEBAR_QUERY).addEventListener('change', (event) => {
    if (event.matches && isOpen()) closeDrawer();
  });

  initSwipe(drawer, closeDrawer);
};
