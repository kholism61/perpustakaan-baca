// ===== RAK SAYA JS =====

// Scroll to top
const fabBtn = document.querySelector('.fab-top');
if (fabBtn) {
  window.addEventListener('scroll', () => {
    fabBtn.classList.toggle('show', window.scrollY > 300);
  });
}

// Sidebar nav active
document.querySelectorAll('.rss-item').forEach(item => {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.rss-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});

// Progress bar animate on scroll
const progressObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.rs-progress-fill').forEach(fill => {
        const target = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => { fill.style.width = target; }, 100);
      });
      progressObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.rs-reading-card').forEach(card => progressObs.observe(card));

// Storage bar animate
const storageBar = document.querySelector('.rs-storage-fill');
if (storageBar) {
  const target = storageBar.style.width;
  storageBar.style.width = '0%';
  setTimeout(() => { storageBar.style.width = target; }, 400);
}

// Chart bar animate
const chartObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.rs-bar').forEach((bar, i) => {
        const h = bar.style.height;
        bar.style.height = '0px';
        setTimeout(() => { bar.style.height = h; }, 100 + i * 80);
      });
      chartObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const chart = document.querySelector('.rs-chart');
if (chart) chartObs.observe(chart);

// Tambah Buku button
document.querySelector('.rs-tambah-btn')?.addEventListener('click', () => {
  alert('Fitur Tambah Buku akan segera hadir!');
});

// Folder card click
document.querySelectorAll('.rs-folder-card:not(.rs-folder-new)').forEach(card => {
  card.addEventListener('click', function() {
    const name = this.querySelector('.rs-folder-name').textContent;
    console.log('Membuka koleksi:', name);
  });
});

// New collection
document.querySelector('.rs-folder-new')?.addEventListener('click', () => {
  const name = prompt('Nama koleksi baru:');
  if (name) console.log('Koleksi baru:', name);
});

// Wishlist book click
document.querySelectorAll('.rs-wish-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.querySelector('.rs-wish-cover').style.boxShadow = '0 8px 24px rgba(79,70,229,.2)';
  });
  card.addEventListener('mouseleave', () => {
    card.querySelector('.rs-wish-cover').style.boxShadow = '';
  });
});

// Reading card progress tooltip
document.querySelectorAll('.rs-reading-card').forEach(card => {
  const pct = card.querySelector('.rs-progress-pct');
  card.addEventListener('mouseenter', () => {
    if (pct) pct.style.color = '#4F46E5';
  });
  card.addEventListener('mouseleave', () => {
    if (pct) pct.style.color = '';
  });
});

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });

[
  ...document.querySelectorAll('.rs-stat-card'),
  ...document.querySelectorAll('.rs-reading-card'),
  ...document.querySelectorAll('.rs-folder-card'),
  ...document.querySelectorAll('.rs-wish-card'),
].forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(14px)';
  el.style.transition = `opacity 0.4s ease ${i * 0.035}s, transform 0.4s ease ${i * 0.035}s`;
  observer.observe(el);
});

// Dark mode
const darkBtn = document.querySelector('.nav-darkbtn');
let isDark = false;
darkBtn?.addEventListener('click', () => {
  isDark = !isDark;
  document.body.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '';
  document.querySelectorAll('img').forEach(img => img.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '');
  darkBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});
