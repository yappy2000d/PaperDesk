import { lockScroll, unlockScroll } from './scroll-lock.js';

const PANZOOM_OPTIONS = { maxScale: 4, minScale: 0.5, step: 0.3 };
const IMAGE_VIEWPORT_RATIO = 0.92;
const FALLBACK_IMAGE_WIDTH = 800;
const MIN_DIAGRAM_WIDTH = 300;

const setNaturalWidth = (el, width) => {
  el.style.maxWidth = 'none';
  el.style.width = `${width}px`;
  el.style.height = 'auto';
};

const cloneImage = (source) => {
  const image = document.createElement('img');
  image.src = source.currentSrc || source.src;
  image.alt = source.alt;
  setNaturalWidth(image, Math.min(
    window.innerWidth * IMAGE_VIEWPORT_RATIO,
    source.naturalWidth || FALLBACK_IMAGE_WIDTH
  ));
  return image;
};

const cloneDiagram = (source) => {
  const diagram = source.cloneNode(true);
  setNaturalWidth(diagram, Math.max(source.getBoundingClientRect().width, MIN_DIAGRAM_WIDTH));
  return diagram;
};

const createZoomable = (target) => {
  const image = target.closest('.article-prose img');
  if (image) return cloneImage(image);

  const diagram = target.closest('.diagram-block')?.querySelector('svg');
  return diagram ? cloneDiagram(diagram) : null;
};

export const initLightbox = () => {
  const lightbox = document.getElementById('diagram-lightbox');
  const stage = lightbox?.querySelector('[data-lightbox-stage]');
  if (!stage) return;

  const resetButton = lightbox.querySelector('[data-lightbox-zoom="0"]');
  let panzoom = null;
  let historyPushed = false;
  let pressedOnBackdrop = false;

  const showZoom = (scale) => {
    if (resetButton) resetButton.textContent = `${Math.round(scale * 100)}%`;
  };

  const isBackdrop = (target) => target === stage || target.classList.contains('lightbox-toolbar');

  const open = (content) => {
    stage.replaceChildren(content);
    showZoom(1);

    lightbox.hidden = false;
    lightbox.inert = false;
    lightbox.setAttribute('aria-hidden', 'false');
    lockScroll();

    // Lets the back button close the lightbox instead of leaving the page.
    window.history.pushState({ diagramLightbox: true }, '');
    historyPushed = true;

    if (typeof Panzoom !== 'function') return;
    panzoom = Panzoom(content, PANZOOM_OPTIONS);
    content.addEventListener('panzoomzoom', (event) => showZoom(event.detail.scale));
  };

  const close = ({ fromPopState = false } = {}) => {
    if (lightbox.hidden) return;
    // Focus must leave the lightbox before it becomes inert and aria-hidden.
    if (lightbox.contains(document.activeElement)) document.activeElement.blur();

    panzoom?.destroy();
    panzoom = null;
    lightbox.hidden = true;
    lightbox.inert = true;
    lightbox.setAttribute('aria-hidden', 'true');
    unlockScroll();
    stage.replaceChildren();

    // Drop our own history entry, unless the back button already did.
    const shouldGoBack = historyPushed && !fromPopState && window.history.state?.diagramLightbox;
    historyPushed = false;
    if (shouldGoBack) window.history.back();
  };

  document.addEventListener('click', (event) => {
    const content = createZoomable(event.target);
    if (content) open(content);
  });

  stage.addEventListener('wheel', (event) => panzoom?.zoomWithWheel(event), { passive: false });

  // A pan can end over the backdrop, so only a press that also began there closes.
  lightbox.addEventListener('pointerdown', (event) => {
    pressedOnBackdrop = isBackdrop(event.target);
  });

  lightbox.addEventListener('click', (event) => {
    if (panzoom && event.target.closest('[data-lightbox-zoom="0"]')) {
      panzoom.reset();
      showZoom(1);
      return;
    }
    if (pressedOnBackdrop && isBackdrop(event.target)) close();
    pressedOnBackdrop = false;
  });

  lightbox.querySelector('[data-lightbox-close]')?.addEventListener('click', () => close());
  window.addEventListener('popstate', () => close({ fromPopState: true }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
};
