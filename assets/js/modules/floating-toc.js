// A heading counts as current once it has scrolled up to this distance from the top.
const CURRENT_OFFSET_PX = 120;
const CURRENT_CLASS = 'is-current';

// Marks the section being read in the table of contents beside the article.
export const initFloatingToc = () => {
  const toc = document.querySelector('[data-floating-toc]');
  if (!toc) return;

  const scroller = toc.firstElementChild;
  const sections = [...toc.querySelectorAll('a[href^="#"]')]
    .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter(({ heading }) => heading);
  let current = null;
  let isScheduled = false;

  const update = () => {
    isScheduled = false;
    // Hidden on narrower screens
    if (!toc.offsetParent) return;

    const isAtEnd = window.scrollY > 0
      && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const next = isAtEnd
      ? sections.at(-1)
      : sections.findLast(({ heading }) => heading.getBoundingClientRect().top <= CURRENT_OFFSET_PX);
    if (next === current) return;

    current?.link.classList.remove(CURRENT_CLASS);
    current?.link.removeAttribute('aria-current');
    current = next;
    if (!current) {
      scroller.scrollTop = 0;
      return;
    }
    current.link.classList.add(CURRENT_CLASS);
    current.link.setAttribute('aria-current', 'true');
    // Not scrollIntoView, which would also move the page.
    scroller.scrollTop = current.link.offsetTop - scroller.clientHeight / 2;
  };

  const schedule = () => {
    if (isScheduled) return;
    isScheduled = true;
    requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
};
