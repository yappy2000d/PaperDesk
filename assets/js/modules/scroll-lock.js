// Shared by the drawer and the lightbox; the class name is part of the CSS contract.
const LOCK_CLASS = 'is-drawer-open';

const setLocked = (locked) => {
  document.documentElement.classList.toggle(LOCK_CLASS, locked);
  document.body.classList.toggle(LOCK_CLASS, locked);
};

export const lockScroll = () => setLocked(true);
export const unlockScroll = () => setLocked(false);
export const isScrollLocked = () => document.body.classList.contains(LOCK_CLASS);
