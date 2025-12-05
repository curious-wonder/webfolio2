const links = document.querySelectorAll('[data-route]');
const pages = document.querySelectorAll('.page');

function showPage(id, push = true) {
  // Hide all pages
  pages.forEach(p => p.classList.remove('active'));
  
  // Show target page
  const targetPage = document.getElementById(id);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Update title
  document.title = id.charAt(0).toUpperCase() + id.slice(1) + ' - Portfolio';
  
  // Update URL
  if (push) history.pushState({page: id}, '', `#${id}`);
}

// Click handlers for all routing links
links.forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const route = el.getAttribute('data-route');
    if (route) showPage(route);
  });
});

// Handle browser back/forward
window.addEventListener('popstate', () => {
  const hash = location.hash.replace('#', '') || 'home';
  showPage(hash, false);
});

// Load initial page
const initialPage = location.hash.replace('#', '') || 'home';
showPage(initialPage, false);