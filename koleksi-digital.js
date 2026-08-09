// ===== KOLEKSI DIGITAL JS =====

// Scroll to top
const fabBtn = document.querySelector('.fab-top');
if (fabBtn) {
  window.addEventListener('scroll', () => {
    fabBtn.classList.toggle('show', window.scrollY > 300);
  });
}

// Sidebar active nav item
document.querySelectorAll('.kds-item').forEach(item => {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.kds-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});

// Book items hover effect
document.querySelectorAll('.kd-book-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.querySelector('.kd-book-cover-wrap').style.boxShadow = '0 8px 24px rgba(79,70,229,0.2)';
  });
  item.addEventListener('mouseleave', () => {
    item.querySelector('.kd-book-cover-wrap').style.boxShadow = '';
  });
});

// Unggulan scroll arrow
const ungArrow = document.querySelector('.kd-ung-arrow');
const ungRow = document.querySelector('.kd-unggulan-row');
ungArrow?.addEventListener('click', () => {
  ungRow.scrollBy({ left: 220, behavior: 'smooth' });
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

[...document.querySelectorAll('.kd-book-item'), ...document.querySelectorAll('.kd-ung-card'), ...document.querySelectorAll('.kd-stat')].forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(14px)';
  el.style.transition = `opacity 0.4s ease ${i * 0.04}s, transform 0.4s ease ${i * 0.04}s`;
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

// Stats counter animation
function animateCount(el, target, suffix = '') {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    const val = Math.floor(current).toLocaleString('id-ID');
    el.textContent = val + (suffix ? suffix : '');
  }, 20);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.kd-stat strong').forEach(el => {
        const raw = el.textContent.replace(/[^0-9]/g, '');
        const suffix = el.textContent.includes('+') ? '+' : '';
        animateCount(el, parseInt(raw), suffix);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsRow = document.querySelector('.kd-stats-row');
if (statsRow) statsObserver.observe(statsRow);
