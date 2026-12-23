import { renderMath } from './math.js';

const LIST_SELECTOR = '[data-infinite-list]';
const SENTINEL_SELECTOR = '[data-infinite-sentinel]';
const NEXT_URL_ATTR = 'data-next-url';
const PRELOAD_MARGIN = '200px 0px';

const fetchDocument = async (url) => {
  const response = await fetch(url);
  return new DOMParser().parseFromString(await response.text(), 'text/html');
};

export const initInfiniteScroll = () => {
  const list = document.querySelector(LIST_SELECTOR);
  const sentinel = document.querySelector(SENTINEL_SELECTOR);
  if (!list || !sentinel) return;

  let loading = false;

  const appendCards = (cards) => {
    cards.forEach((card) => {
      list.appendChild(card);
      renderMath(card);
    });
  };

  const loadNextPage = async () => {
    const nextUrl = sentinel.getAttribute(NEXT_URL_ATTR);
    if (!nextUrl || loading) return;
    loading = true;
    sentinel.classList.add('is-loading');

    try {
      const page = await fetchDocument(nextUrl);
      // Copied first: appending a card removes it from the live children collection.
      appendCards([...(page.querySelector(LIST_SELECTOR)?.children ?? [])]);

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
      observer.disconnect();
    } finally {
      loading = false;
      sentinel.classList.remove('is-loading');
    }
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) loadNextPage();
  }, { rootMargin: PRELOAD_MARGIN });

  observer.observe(sentinel);
};
