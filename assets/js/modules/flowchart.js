const BASE_OPTIONS = {
  'line-width': 1.5,
  'line-length': 40,
  'text-margin': 10,
  'font-size': 14,
  'yes-text': 'Yes',
  'no-text': 'No'
};

const readThemeColors = () => {
  const styles = getComputedStyle(document.documentElement);
  const token = (name) => styles.getPropertyValue(name).trim();
  return {
    'font-color': token('--ink'),
    'line-color': token('--ink-muted'),
    'element-color': token('--border-strong'),
    'fill': token('--surface')
  };
};

const renderFlowchart = (el, options) => {
  const source = el.getAttribute('data-flowchart-code');
  if (!source) return;
  el.replaceChildren();
  try {
    flowchart.parse(source).drawSVG(el, options);
  } catch {
    el.textContent = source;
  }
};

export const initFlowcharts = () => {
  const charts = document.querySelectorAll('[data-flowchart]');
  // The library is absent when its CDN is blocked.
  if (!charts.length || typeof flowchart === 'undefined') return;

  const renderAll = () => {
    const options = { ...BASE_OPTIONS, ...readThemeColors() };
    charts.forEach((el) => renderFlowchart(el, options));
  };

  renderAll();
  window.addEventListener('themechange', renderAll);
};
