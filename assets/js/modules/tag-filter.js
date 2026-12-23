const filterGroup = (group, query) => {
  let hasMatch = false;
  group.querySelectorAll('.tag-pill').forEach((pill) => {
    const matches = (pill.getAttribute('data-tag-name') || '').includes(query);
    pill.hidden = !matches;
    hasMatch ||= matches;
  });
  group.hidden = !hasMatch;
  return hasMatch;
};

export const initTagFilter = () => {
  const input = document.querySelector('[data-tag-filter]');
  const groups = [...document.querySelectorAll('[data-tag-group]')];
  const emptyHint = document.querySelector('[data-tag-empty]');
  if (!input || !groups.length) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    const visibleGroups = groups.filter((group) => filterGroup(group, query));
    if (emptyHint) emptyHint.hidden = visibleGroups.length > 0;
  });
};
