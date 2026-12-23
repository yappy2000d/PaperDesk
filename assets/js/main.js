import { initTheme } from './modules/theme.js';
import { initSidebar } from './modules/sidebar.js';
import { initComments } from './modules/comments.js';
import { initDrawer } from './modules/drawer.js';
import { initInfiniteScroll } from './modules/infinite-scroll.js';
import { initMobileNav } from './modules/mobile-nav.js';
import { initClipboard } from './modules/clipboard.js';
import { initLightbox } from './modules/lightbox.js';
import { initFloatingToc } from './modules/floating-toc.js';
import { initSearch } from './modules/search.js';
import { initTagFilter } from './modules/tag-filter.js';
import { initFlowcharts } from './modules/flowchart.js';
import { initMath } from './modules/math.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSidebar();
  initDrawer();
  initInfiniteScroll();
  initMobileNav();
  initClipboard();
  initLightbox();
  initTagFilter();
  initFloatingToc();
  initSearch();
  initComments();

  // Third-party renderers go last so a failure there cannot disable the controls above.
  initFlowcharts();
  initMath();
});
