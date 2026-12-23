const GISCUS_ORIGIN = 'https://giscus.app';
const PRELOAD_MARGIN = '400px 0px';

const getTheme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

const load = (container) => {
  const script = document.createElement('script');
  script.src = `${GISCUS_ORIGIN}/client.js`;
  script.async = true;
  script.crossOrigin = 'anonymous';
  // The giscus script reads its settings from its own data attributes.
  Object.assign(script.dataset, container.dataset, {
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    theme: getTheme()
  });
  container.append(script);
};

export const initComments = () => {
  const container = document.querySelector('[data-giscus]');
  if (!container) return;

  // Nothing is requested from giscus until the reader gets near the comments.
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    load(container);
  }, { rootMargin: PRELOAD_MARGIN });
  observer.observe(container);

  const syncTheme = () => {
    const frame = document.querySelector('iframe.giscus-frame');
    frame?.contentWindow.postMessage({ giscus: { setConfig: { theme: getTheme() } } }, GISCUS_ORIGIN);
  };
  window.addEventListener('themechange', syncTheme);

  // Giscus cannot receive a change while it is loading. Its first message says that it has finished.
  const syncWhenReady = (event) => {
    if (event.origin !== GISCUS_ORIGIN) return;
    window.removeEventListener('message', syncWhenReady);
    syncTheme();
  };
  window.addEventListener('message', syncWhenReady);
};
