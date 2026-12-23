import { getTexSource } from './math.js';

const COPIED_CLASS = 'is-copied';
const CODE_FEEDBACK_MS = 1500;
const MATH_FEEDBACK_MS = 600;
const TOAST_MS = 1600;

let toastTimer = null;

const showCopiedToast = () => {
  const toast = document.getElementById('toast-notice');
  if (!toast) return;
  toast.textContent = toast.dataset.copiedLatex;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, TOAST_MS);
};

const flashCopied = (el, duration) => {
  el.classList.add(COPIED_CLASS);
  setTimeout(() => el.classList.remove(COPIED_CLASS), duration);
};

const copyCode = async (button) => {
  const block = button.closest('.code-block');
  // With line numbers, Chroma puts the numbers in a first table cell of their own.
  const code = block?.querySelector('.lntd:last-child pre code') || block?.querySelector('pre code');
  if (!code) return;

  // Not innerText: Chroma lays lines out as flex boxes, which would double every line break.
  await navigator.clipboard.writeText(code.textContent);
  flashCopied(button, CODE_FEEDBACK_MS);
};

const copyMath = async (formula) => {
  // Leave the formula alone while the reader is selecting text.
  if (window.getSelection().toString()) return;
  const tex = getTexSource(formula);
  if (!tex) return;

  await navigator.clipboard.writeText(tex);
  flashCopied(formula, MATH_FEEDBACK_MS);
  showCopiedToast();
};

export const initClipboard = () => {
  // Undefined on insecure origins, e.g. a dev server opened over the LAN.
  if (!navigator.clipboard) return;

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-code-copy]');
    if (button) copyCode(button);

    const formula = event.target.closest('.article-prose .katex');
    if (formula) copyMath(formula);
  });
};
