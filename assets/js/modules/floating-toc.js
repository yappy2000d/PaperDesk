// Where people look while reading, as a share of the window height from the top. The section at
// this line is the current one.
const READING_LINE = 0.28;
// The last stretch of scrolling, also as a share of the window height, in which that line moves down.
const END_ZONE = 0.4;
const FADE_PX = 36;
const CURRENT_CLASS = 'is-current';

// Marks the section being read in the table of contents beside the article.
export const initFloatingToc = () => {
  const toc = document.querySelector('[data-floating-toc]');
  if (!toc) return;

  const scroller = toc.firstElementChild;
  const list = toc.querySelector('nav');
  const sections = [...toc.querySelectorAll('a[href^="#"]')]
    .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter(({ heading }) => heading);
  let current = null;
  let isScheduled = false;
  // The section a link was followed to, and the scroll position there
  let target = null;
  let targetY = null;

  // The last sections cannot scroll up to the line, so at the end the line comes down to them:
  // slowly at first, or it would run ahead of the reader on short pages.
  const getReadingLine = () => {
    const height = window.innerHeight;
    const scrollable = document.documentElement.scrollHeight - height;
    if (scrollable < 1) return 0;
    const endZone = Math.min(height * END_ZONE, scrollable);
    const remaining = Math.max(0, scrollable - window.scrollY);
    const progress = Math.max(0, 1 - remaining / endZone) ** 3;
    return height * (READING_LINE + (1 - READING_LINE) * progress);
  };

  const findCurrent = () => {
    if (target) {
      targetY ??= window.scrollY;
      if (Math.abs(window.scrollY - targetY) < 2) return target;
      target = null;
    }
    const line = getReadingLine();
    return sections.findLast(({ heading }) => heading.getBoundingClientRect().top <= line);
  };

  // The line beside the list shows the marker; see floating-toc.css.
  const moveMarker = (link) => {
    list.style.setProperty('--marker-top', `${link ? link.offsetTop : 0}px`);
    list.style.setProperty('--marker-height', `${link ? link.offsetHeight : 0}px`);
  };

  // Fades the ends of a long list where there is more to see.
  const updateFade = () => {
    const hiddenBelow = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop;
    scroller.style.setProperty('--fade-top', `${Math.min(scroller.scrollTop, FADE_PX)}px`);
    scroller.style.setProperty('--fade-bottom', `${Math.min(hiddenBelow, FADE_PX)}px`);
  };

  const update = () => {
    isScheduled = false;
    // Hidden on narrower screens
    if (getComputedStyle(toc).display === 'none') return;
    updateFade();

    const next = findCurrent();
    if (next === current) return;

    current?.link.classList.remove(CURRENT_CLASS);
    current?.link.removeAttribute('aria-current');
    current = next;
    moveMarker(current?.link);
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

  // A followed link marks its own section, even if a short one leaves the next at the line.
  const followHash = (hash) => {
    target = sections.find(({ link }) => link.hash === hash) ?? null;
    targetY = null;
    schedule();
  };

  followHash(window.location.hash);
  // Pictures and diagrams may have moved the section while loading.
  window.addEventListener('load', () => followHash(window.location.hash));
  window.addEventListener('hashchange', () => followHash(window.location.hash));
  // The address does not change when the same link is followed again. This covers the list itself,
  // the # of a heading, and links in the text.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) followHash(link.hash);
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  scroller.addEventListener('scroll', updateFade, { passive: true });
};
