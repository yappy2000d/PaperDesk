import { isScrollLocked } from './scroll-lock.js';

const ALWAYS_VISIBLE_TOP_PX = 16;
const MIN_SCROLL_DELTA_PX = 8;

// Hides the bottom nav on scroll down and shows it on scroll up.
export const initMobileNav = () => {
  const nav = document.querySelector('.mobile-nav');
  if (!nav) return;

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    if (isScrollLocked()) return;

    const { scrollY } = window;
    const isNearTop = scrollY <= ALWAYS_VISIBLE_TOP_PX;
    if (!isNearTop && Math.abs(scrollY - lastScrollY) < MIN_SCROLL_DELTA_PX) return;

    nav.classList.toggle('is-hidden', !isNearTop && scrollY > lastScrollY);
    lastScrollY = scrollY;
  }, { passive: true });
};
