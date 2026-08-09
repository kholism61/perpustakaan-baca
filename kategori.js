// ===== KATEGORI PAGE JS =====

// Scroll to top
const fabBtn = document.querySelector('.fab-top');
if (fabBtn) {
  window.addEventListener('scroll', () => {
    fabBtn.classList.toggle('show', window.scrollY > 300);
  });
}

// Filter tabs
const tabs = document.querySelectorAll('.kat-tab');
const cards = document.querySelectorAll('.kat-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    cards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 20);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Search filter
const katSearch = document.getElementById('katSearch');
katSearch?.addEventListener('input', () => {
  const q = katSearch.value.toLowerCase().trim();
  cards.forEach(card => {
    const name = card.querySelector('.kat-card-name').textContent.toLowerCase();
    card.style.display = (q === '' || name.includes(q)) ? 'flex' : 'none';
  });
});

// Animate on load
cards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(16px)';
  card.style.transition = `opacity 0.4s ease ${i * 0.03}s, transform 0.4s ease ${i * 0.03}s, border-color .2s, background .2s, box-shadow .2s`;
  setTimeout(() => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, 80 + i * 30);
});

// Dark mode toggle
const darkBtn = document.querySelector('.nav-darkbtn');
let isDark = false;
darkBtn?.addEventListener('click', () => {
  isDark = !isDark;
  document.body.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '';
  document.querySelectorAll('img').forEach(img => {
    img.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '';
  });
  darkBtn.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// Update navbar link from home
document.querySelector('a[href="kategori.html"]')?.classList.add('active');
