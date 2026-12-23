import { renderMath } from './math.js';
import { isScrollLocked, lockScroll, unlockScroll } from './scroll-lock.js';

const SNIPPET_LEAD_CHARS = 30;
const SNIPPET_CHARS = 120;
const FIELD_WEIGHTS = { title: 10, terms: 5, series: 5, description: 3, content: 1 };

// The index only holds inline formulas.
const FORMULA_PATTERN = /(\$[^$]+\$|\\\(.+?\\\))/g;

const loadIndex = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  const entries = await response.json();
  return entries.map((entry) => {
    const fields = { ...entry, terms: entry.terms.join(' ') };
    const searchable = Object.keys(FIELD_WEIGHTS).map((name) => [name, fields[name].toLowerCase()]);
    return { ...entry, searchable: Object.fromEntries(searchable) };
  });
};

const parseWords = (query) => query.toLowerCase().split(/\s+/).filter(Boolean);

// Every word must appear somewhere; where it appears decides the order.
const scoreEntry = ({ searchable }, words) => {
  let total = 0;
  for (const word of words) {
    const score = Object.entries(FIELD_WEIGHTS)
      .reduce((sum, [name, weight]) => sum + (searchable[name].includes(word) ? weight : 0), 0);
    if (!score) return 0;
    total += score;
  }
  return total;
};

const getSnippet = ({ content, description, searchable }, words) => {
  if (description && words.some((word) => searchable.description.includes(word))) return description;
  const positions = words.map((word) => searchable.content.indexOf(word)).filter((at) => at >= 0);
  if (!positions.length) return description || content.slice(0, SNIPPET_CHARS);

  let start = Math.max(0, Math.min(...positions) - SNIPPET_LEAD_CHARS);
  let end = start + SNIPPET_CHARS;
  // Never cut a formula in half.
  for (const { index, 0: formula } of content.matchAll(FORMULA_PATTERN)) {
    const formulaEnd = index + formula.length;
    if (index < start && start < formulaEnd) start = index;
    if (index < end && end < formulaEnd) end = formulaEnd;
  }
  return `${start > 0 ? '…' : ''}${content.slice(start, end)}${end < content.length ? '…' : ''}`;
};

const createElement = (tag, className, ...children) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...children);
  return el;
};

const highlight = (text, words) => {
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const wordPattern = new RegExp(`(${escaped.join('|')})`, 'gi');
  const mark = (match) => createElement('mark', '', match);
  // Splitting by a capture group puts the matches at the odd positions. A formula is marked as a
  // whole, since KaTeX cannot read one with marks inside.
  return text.split(FORMULA_PATTERN).flatMap((part, i) => {
    if (i % 2) return words.some((word) => part.toLowerCase().includes(word)) ? mark(part) : part;
    return part.split(wordPattern).map((piece, j) => (j % 2 ? mark(piece) : piece));
  });
};

const createResult = (entry, words) => {
  const link = createElement('a', 'search-result',
    createElement('span', 'search-result-title', ...highlight(entry.title, words)),
    createElement('span', 'search-result-text', ...highlight(getSnippet(entry, words), words)),
    createElement('span', 'search-result-meta', [entry.date, entry.series, ...entry.terms].filter(Boolean).join(' · ')));
  link.href = entry.url;
  return createElement('li', entry.math ? '' : 'no-math', link);
};

const isTyping = (target) => target.isContentEditable || target.matches('input, textarea, select');

export const initSearch = () => {
  const dialog = document.getElementById('search');
  if (!dialog) return;

  const input = dialog.querySelector('[data-search-input]');
  const status = dialog.querySelector('[data-search-status]');
  const results = dialog.querySelector('[data-search-results]');
  let indexLoad = null;

  const render = async (event) => {
    const query = input.value;
    const words = parseWords(query);
    if (!words.length) {
      results.replaceChildren();
      status.textContent = '';
      return;
    }

    let entries;
    try {
      indexLoad ??= loadIndex(dialog.dataset.index);
      entries = await indexLoad;
    } catch {
      indexLoad = null;
      status.textContent = status.dataset.failed;
      return;
    }
    // The reader may have typed on while the index was loading.
    if (query !== input.value) return;

    const matches = entries
      .map((entry) => ({ entry, score: scoreEntry(entry, words) }))
      .filter(({ score }) => score > 0)
      // The index is newest first and sorting is stable, so ties stay in date order.
      .sort((a, b) => b.score - a.score);
    // A half-typed Zhuyin or Pinyin syllable matches nothing; keep the results until it is a word.
    if (!matches.length && event?.isComposing) return;

    results.replaceChildren(...matches.map(({ entry }) => createResult(entry, words)));
    results.scrollTop = 0;
    renderMath(results);
    status.textContent = matches.length ? '' : status.dataset.empty;
  };

  const open = () => {
    if (isScrollLocked()) return;
    dialog.showModal();
    lockScroll();
    input.select();
    render();
  };

  const moveFocus = (step) => {
    const stops = [input, ...results.querySelectorAll('a')];
    const next = stops[stops.indexOf(document.activeElement) + step];
    next?.focus();
  };

  document.querySelectorAll('[data-search-open]').forEach((button) => {
    button.addEventListener('click', open);
  });
  dialog.querySelector('[data-search-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', unlockScroll);
  dialog.addEventListener('click', (event) => {
    // The panel covers the dialog, so a click on the dialog itself is on the backdrop. Following
    // a result closes it too, or it would still be open after pressing back.
    if (event.target === dialog || event.target.closest('a')) dialog.close();
  });
  input.addEventListener('input', render);
  input.addEventListener('compositionend', render);

  dialog.addEventListener('keydown', (event) => {
    // While an input method is composing (e.g. Chinese), these keys belong to it. Safari ends the
    // composition before the final Enter, which only key code 229 gives away.
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveFocus(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter' && event.target === input) {
      // The index may still be loading.
      render().then(() => dialog.open && results.querySelector('a')?.click());
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return;
    event.preventDefault();
    open();
  });
};
