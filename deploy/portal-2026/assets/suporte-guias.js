'use strict';
const filterPanel = document.getElementById('dl-os')?.closest('.download-filters');
if (filterPanel) {
  const os = document.getElementById('dl-os');
  const cat = document.getElementById('dl-category');
  const query = document.getElementById('dl-q');
  const entries = [...document.querySelectorAll('.download-entry')];
  const groups = [...document.querySelectorAll('.dl-group')];
  const count = document.getElementById('dl-count');
  const empty = document.getElementById('dl-empty');
  const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const refresh = () => {
    const words = fold(query.value).trim().split(/\s+/).filter(Boolean);
    for (const entry of entries) {
      entry.hidden = Boolean((os.value && !entry.dataset.os.split(',').includes(os.value)) ||
        (cat?.value && entry.dataset.category !== cat.value) ||
        words.some(word => !fold(entry.textContent + ' ' + entry.dataset.category).includes(word)));
    }
    for (const group of groups) group.hidden = !group.querySelector('.download-entry:not([hidden])');
    const n = entries.filter(entry => !entry.hidden).length;
    count.textContent = n === 1 ? '1 resultado' : n + ' resultados';
    empty.hidden = n !== 0;
  };
  filterPanel.hidden = false;
  count.hidden = false;
  filterPanel.addEventListener('input', refresh);
  filterPanel.addEventListener('change', refresh);
  refresh();
}
