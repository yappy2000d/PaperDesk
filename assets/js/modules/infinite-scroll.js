import { prepareMathStyles, renderMath } from './math.js';

const LIST_SELECTOR = '[data-infinite-list]';
const SENTINEL_SELECTOR = '[data-infinite-sentinel]';
const NEXT_URL_ATTR = 'data-next-url';
const PRELOAD_MARGIN = '200px 0px';

const fetchDocument = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return new DOMParser().parseFromString(await response.text(), 'text/html');
};

export const initInfiniteScroll = () => {
  const list = document.querySelector(LIST_SELECTOR);
  const sentinel = document.querySelector(SENTINEL_SELECTOR);
  if (!list || !sentinel) return;

  const error = sentinel.querySelector('[data-infinite-error]');
  const retryButton = sentinel.querySelector('[data-infinite-retry]');
  let loading = false;
  let retrying = false;

  const appendCards = (cards) => {
    cards.forEach((card) => {
      list.appendChild(card);
      renderMath(card);
    });
  };

  // Hiding the retry button drops keyboard focus, so pass it on once the outcome is known.
  const restoreFocus = (el) => {
    if (retrying && document.activeElement === document.body) el?.focus({ preventScroll: true });
  };

  const loadNextPage = async () => {
    const nextUrl = sentinel.getAttribute(NEXT_URL_ATTR);
    if (!nextUrl || loading) return;
    loading = true;
    sentinel.classList.add('is-loading');

    try {
      const page = await fetchDocument(nextUrl);
      // Copied first: appending a card removes it from the live children collection.
      await prepareMathStyles(page);
      const cards = [...(page.querySelector(LIST_SELECTOR)?.children ?? [])];
      appendCards(cards);
      restoreFocus(cards[0]?.querySelector('a'));

      const upcomingUrl = page.querySelector(SENTINEL_SELECTOR)?.getAttribute(NEXT_URL_ATTR);
      if (upcomingUrl) {
        sentinel.setAttribute(NEXT_URL_ATTR, upcomingUrl);
        // Observers only report changes; restart in case the sentinel is still in view.
        observer.unobserve(sentinel);
        observer.observe(sentinel);
      } else {
        observer.disconnect();
        sentinel.remove();
      }
    } catch {
      // Wait for the reader to retry instead of failing again on every scroll.
      observer.disconnect();
      error.hidden = false;
      restoreFocus(retryButton);
    } finally {
      loading = false;
      retrying = false;
      sentinel.classList.remove('is-loading');
    }
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) loadNextPage();
  }, { rootMargin: PRELOAD_MARGIN });

  observer.observe(sentinel);

  retryButton.addEventListener('click', () => {
    retrying = true;
    error.hidden = true;
    // Observing reports the visible sentinel at once, which loads the page.
    observer.observe(sentinel);
  });
};
