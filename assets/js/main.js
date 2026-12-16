const toggle = document.querySelector('#toggle-filters');
const filters = document.querySelector('#filters');
const search = document.querySelector('#publication-search');
const year = document.querySelector('#year-filter');
const results = document.querySelector('#status');
const groups = document.querySelectorAll('.year-group');

function filterPapers() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const group of groups) {
    const selected = !year.value || group.dataset.year === year.value;
    let matches = 0;
    for (const paper of group.querySelectorAll('.publication')) {
      paper.hidden = !selected || !paper.textContent.toLowerCase().includes(query);
      if (!paper.hidden) matches++;
    }
    group.hidden = !matches;
    count += matches;
  }
  results.textContent = '';
  if (query || year.value) {
    results.textContent = count
      ? count + (count === 1 ? ' publication' : ' publications')
      : 'No matching publications. Try another term or year.';
  }
}

function clearFilters() {
  search.value = '';
  year.value = '';
  filterPapers();
}

toggle.hidden = false;
toggle.addEventListener('click', () => {
  filters.hidden = !filters.hidden;
  toggle.setAttribute('aria-expanded', String(!filters.hidden));
  if (filters.hidden) clearFilters();
  else search.focus();
});
search.addEventListener('input', filterPapers);
year.addEventListener('change', filterPapers);
document.querySelector('#clear').addEventListener('click', () => {
  clearFilters();
  search.focus();
});

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function markSection() {
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 90) index = i;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    index = sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive: true});
window.addEventListener('resize', markSection);
markSection();
