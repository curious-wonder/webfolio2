const links = document.querySelectorAll('nav a[data-route]');
const pages = document.querySelectorAll('.page');

function showPage(id, push = true) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  document.title = id[0].toUpperCase() + id.slice(1);
  if (push) history.pushState({page:id}, '', `#${id}`);
}

links.forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    showPage(a.dataset.route);
  });
});

// handle back/forward
window.addEventListener('popstate', () => {
  const hash = location.hash.replace('#','') || 'home';
  showPage(hash, false);
});

// initial load
const initial = location.hash.replace('#','') || 'home';
showPage(initial, false);