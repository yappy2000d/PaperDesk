const KATEX_URL = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist';

// Diagrams render their own text.
const DIAGRAM_CLASS = 'diagram-block';

const KATEX_OPTIONS = {
  delimiters: [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '$', right: '$', display: false },
    { left: '\\(', right: '\\)', display: false }
  ],
  ignoredClasses: [DIAGRAM_CLASS],
  throwOnError: false
};

const LEFT_ALIGN_MARKER = /^%\s*left\b/i;

export const getTexSource = (el) => {
  const annotation = el.querySelector('annotation[encoding="application/x-tex"]');
  return annotation ? annotation.textContent.trim() : '';
};

// Text KaTeX would skip anyway, so a "$" in there must not trigger the download.
const NON_MATH_SELECTOR = `script, noscript, style, textarea, pre, code, .${DIAGRAM_CLASS}`;
const MATH_PATTERN = /\$[^$]+\$|\\[([]/;

// Checks single text nodes, as KaTeX does: two prices in different paragraphs are no formula.
const hasMath = (root) => {
  const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const { data, parentElement } = texts.currentNode;
    if (MATH_PATTERN.test(data) && !parentElement.closest(NON_MATH_SELECTOR)) return true;
  }
  return false;
};

const loadElement = (tag, attributes) => new Promise((resolve, reject) => {
  const el = Object.assign(document.createElement(tag), { crossOrigin: 'anonymous', ...attributes });
  el.onload = resolve;
  el.onerror = reject;
  document.head.append(el);
});

let katexLoad = null;

const loadKatex = () => {
  // async: false keeps the download parallel but runs the scripts in order.
  katexLoad ??= Promise.all([
    loadElement('link', { rel: 'stylesheet', href: `${KATEX_URL}/katex.min.css` }),
    loadElement('script', { src: `${KATEX_URL}/katex.min.js`, async: false }),
    loadElement('script', { src: `${KATEX_URL}/contrib/auto-render.min.js`, async: false })
  ]);
  return katexLoad;
};

// Downloads KaTeX only when there is a formula to render.
export const renderMath = async (root) => {
  if (!hasMath(root)) return;
  try {
    await loadKatex();
  } catch {
    // The CDN is blocked: leave the TeX source readable.
    return;
  }

  renderMathInElement(root, KATEX_OPTIONS);
  root.querySelectorAll('.katex-display').forEach((el) => {
    if (LEFT_ALIGN_MARKER.test(getTexSource(el))) el.classList.add('is-left');
  });
};

export const initMath = () => renderMath(document.querySelector('.main-content') || document.body);
