const navMore = document.querySelector('.nav-more');
const navMoreBtn = document.querySelector('.nav-more-btn');
const navMoreMenu = document.querySelector('.nav-more-menu');
if (navMore && navMoreBtn && navMoreMenu) {
  const closeNavMore = () => {
    navMoreMenu.hidden = true;
    navMoreBtn.setAttribute('aria-expanded', 'false');
  };
  navMoreBtn.addEventListener('click', () => {
    const isOpening = navMoreMenu.hidden;
    navMoreMenu.hidden = !isOpening;
    navMoreBtn.setAttribute('aria-expanded', String(isOpening));
  });
  document.addEventListener('click', (event) => {
    if (!navMore.contains(event.target)) closeNavMore();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNavMore();
      navMoreBtn.focus();
    }
  });
}
