import { lockScroll, unlockScroll } from './scroll-lock.js';

const PANZOOM_OPTIONS = { maxScale: 4, minScale: 0.5, step: 0.3 };
const VIEWPORT_WIDTH_RATIO = 0.92;
// Leaves room for the toolbar
const VIEWPORT_HEIGHT_RATIO = 0.84;
const FALLBACK_IMAGE_WIDTH = 800;
const MIN_DIAGRAM_WIDTH = 300;

// Tall content is narrowed, so that all of it is visible at first.
const setInitialWidth = (el, width, aspectRatio) => {
  const fittingWidth = aspectRatio ? window.innerHeight * VIEWPORT_HEIGHT_RATIO * aspectRatio : Infinity;
  el.style.maxWidth = 'none';
  el.style.width = `${Math.min(width, fittingWidth)}px`;
  el.style.height = 'auto';
};

const cloneImage = (source) => {
  const image = document.createElement('img');
  image.src = source.currentSrc || source.src;
  image.alt = source.alt;
  setInitialWidth(
    image,
    Math.min(window.innerWidth * VIEWPORT_WIDTH_RATIO, source.naturalWidth || FALLBACK_IMAGE_WIDTH),
    source.naturalWidth / source.naturalHeight
  );
  return image;
};

const cloneDiagram = (source) => {
  const diagram = source.cloneNode(true);
  const { width, height } = source.getBoundingClientRect();
  setInitialWidth(diagram, Math.max(width, MIN_DIAGRAM_WIDTH), width / height);
  return diagram;
};

const ZOOMABLE_SELECTOR = '.article-prose img, .diagram-block';

const makeFocusable = (label) => {
  document.querySelectorAll(ZOOMABLE_SELECTOR).forEach((el) => {
    // An image inside a link opens the link instead.
    if (el.closest('a')) return;
    el.tabIndex = 0;
    if (el.matches('img')) {
      el.setAttribute('role', 'button');
      if (!el.alt) el.setAttribute('aria-label', label);
    } else {
      el.setAttribute('role', 'group');
      el.setAttribute('aria-label', label);
    }
  });
};

// Makes everything on the page except el inert; returns a function that undoes it.
const isolate = (el) => {
  const isolated = [];
  for (let node = el; node !== document.body; node = node.parentElement) {
    [...node.parentElement.children].forEach((sibling) => {
      if (sibling === node || sibling.inert) return;
      sibling.inert = true;
      isolated.push(sibling);
    });
  }
  return () => isolated.forEach((sibling) => {
    sibling.inert = false;
  });
};

const createZoomable = (target) => {
  if (target.closest('a')) return null;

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
  const closeButton = lightbox.querySelector('[data-lightbox-close]');
  let panzoom = null;
  let opener = null;
  let releasePage = null;
  let historyPushed = false;
  let pressedOnBackdrop = false;

  const showZoom = (scale) => {
    if (resetButton) resetButton.textContent = `${Math.round(scale * 100)}%`;
  };

  const isBackdrop = (target) => target === stage || target.classList.contains('lightbox-toolbar');

  const open = (content) => {
    // Panzoom takes its element to start at the corner of the stage. A frame filling the stage does,
    // while the centered content would drift away from the pointer when zooming.
    const frame = document.createElement('div');
    frame.className = 'lightbox-frame';
    frame.append(content);
    stage.replaceChildren(frame);
    showZoom(1);

    lightbox.hidden = false;
    lightbox.inert = false;
    lightbox.setAttribute('aria-hidden', 'false');
    lockScroll();
    opener = document.activeElement;
    releasePage = isolate(lightbox);
    closeButton?.focus({ preventScroll: true });

    // Lets the back button close the lightbox instead of leaving the page.
    window.history.pushState({ diagramLightbox: true }, '');
    historyPushed = true;

    if (typeof Panzoom !== 'function') return;
    panzoom = Panzoom(frame, PANZOOM_OPTIONS);
    frame.addEventListener('panzoomzoom', (event) => showZoom(event.detail.scale));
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
    releasePage();
    opener?.focus({ preventScroll: true });
    stage.replaceChildren();

    // Drop our own history entry, unless the back button already did.
    const shouldGoBack = historyPushed && !fromPopState && window.history.state?.diagramLightbox;
    historyPushed = false;
    if (shouldGoBack) window.history.back();
  };

  makeFocusable(lightbox.dataset.openLabel);

  document.addEventListener('click', (event) => {
    const content = createZoomable(event.target);
    if (content) open(content);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (!event.target.matches(ZOOMABLE_SELECTOR)) return;
    // Keeps Space from scrolling and Enter from also pressing the newly focused button.
    event.preventDefault();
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

  // Opening moves focus to the close button, which a key still held down would press.
  lightbox.addEventListener('keydown', (event) => {
    if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
  });

  closeButton?.addEventListener('click', () => close());
  window.addEventListener('popstate', () => close({ fromPopState: true }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
};
