'use strict';
const articles = [...document.querySelectorAll('.publication')];
const buttons = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('#paper-search');
const count = document.querySelector('.result-count');
let area = 'all';
function filterPapers() {
  const query = search.value.trim().toLocaleLowerCase();
  let visible = 0;
  articles.forEach(article => {
    const matches = (area === 'all' || article.dataset.area === area) && article.textContent.toLocaleLowerCase().includes(query);
    article.hidden = !matches;
    if (matches) visible++;
  });
  count.textContent = visible + (visible === 1 ? ' publication' : ' publications');
  document.querySelector('.empty-state').hidden = visible !== 0;
  buttons.forEach(button => {
    const active = button.dataset.filter === area;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
buttons.forEach(button => button.addEventListener('click', () => { area = button.dataset.filter; filterPapers(); }));
search.addEventListener('input', filterPapers);
document.querySelector('.publication-tools').hidden = false;
count.hidden = false;
function revealHash() {
  const hash = location.hash.slice(1);
  const target = articles.find(article => article.id === hash);
  if (target && target.hidden) {
    area = 'all'; search.value = ''; filterPapers();
    target.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange', revealHash);
document.querySelectorAll('.news-list a').forEach(link => link.addEventListener('click', () => {
  area = 'all'; search.value = ''; filterPapers();
}));
const navLinks = [...document.querySelectorAll('.nav-links a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        if(link.hash === '#' + entry.target.id) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin:'-70px 0px -65% 0px'});
  document.querySelectorAll('main section').forEach(section => observer.observe(section));
}
revealHash();
