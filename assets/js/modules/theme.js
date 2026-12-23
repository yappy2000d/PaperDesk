const STORAGE_KEY = 'theme';

const setTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
};

const toggleTheme = () => {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  setTheme(next);
  localStorage.setItem(STORAGE_KEY, next);
};

// Only a manual toggle is stored, so the site keeps following the OS until then,
// unless its owner chose a default theme.
const followSystemTheme = (event) => {
  if (localStorage.getItem(STORAGE_KEY) || document.documentElement.dataset.defaultTheme) return;
  setTheme(event.matches ? 'dark' : 'light');
};

export const initTheme = () => {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', followSystemTheme);

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', toggleTheme);
  });
};
