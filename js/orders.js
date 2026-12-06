// Switch between pages 3, 4 and 5
function showPage(pageName) {
  if (!document.getElementById(pageName)) return;

  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(pageName).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(button => {
    button.classList.toggle('active', button.dataset.page === pageName);
  });

  // Keep the URL hash and the navbar highlight in sync
  history.replaceState(null, '', pageName === 'orders' ? '#orders' : location.pathname);
  if (typeof setActiveNavigation === 'function') setActiveNavigation();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Only buttons (not the <body> tag)
document.querySelectorAll('button[data-page]').forEach(button => {
  button.addEventListener('click', () => showPage(button.dataset.page));
});

// Open Order History when arriving from the navbar (oders.html#orders)
if (location.hash === '#orders') showPage('orders');

// Navbar "Order History" clicked while already on this page
window.addEventListener('hashchange', () => {
  if (location.hash === '#orders') showPage('orders');
});
