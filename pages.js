// ===== SHARED PAGES JS =====

// FAB scroll to top
const fabTop = document.querySelector('.fab-top');
if (fabTop) {
  window.addEventListener('scroll', () => {
    fabTop.classList.toggle('show', window.scrollY > 300);
  });
}

// FAQ accordion (used on faq.html and bantuan.html)
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', function () {
    const item = this.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = answer.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
    if (!isOpen) {
      answer.classList.add('open');
      this.classList.add('open');
    }
  });
});

// FAQ category filter
document.querySelectorAll('.faq-cat').forEach(cat => {
  cat.addEventListener('click', function () {
    document.querySelectorAll('.faq-cat').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.cat;
    document.querySelectorAll('.faq-group').forEach(group => {
      if (filter === 'all' || group.dataset.cat === filter) {
        group.style.display = 'block';
        group.style.opacity = '0';
        group.style.transform = 'translateY(10px)';
        setTimeout(() => {
          group.style.transition = 'opacity .3s ease, transform .3s ease';
          group.style.opacity = '1';
          group.style.transform = 'translateY(0)';
        }, 10);
      } else {
        group.style.display = 'none';
      }
    });
  });
});

// FAQ search
const faqSearch = document.getElementById('faqSearch');
if (faqSearch) {
  faqSearch.addEventListener('input', () => {
    const q = faqSearch.value.toLowerCase().trim();
    document.querySelectorAll('.faq-item').forEach(item => {
      const text = item.querySelector('.faq-q').textContent.toLowerCase();
      item.style.display = (!q || text.includes(q)) ? 'block' : 'none';
    });
    // Show all groups when searching
    if (q) {
      document.querySelectorAll('.faq-group').forEach(g => g.style.display = 'block');
    }
  });
}

// Table of contents active highlight
const tocLinks = document.querySelectorAll('.pg-toc a');
if (tocLinks.length > 0) {
  const sections = document.querySelectorAll('.pg-legal-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        tocLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(s => observer.observe(s));
}

// Dark mode toggle
const darkBtn = document.querySelector('.nav-darkbtn');
let isDark = false;
darkBtn?.addEventListener('click', () => {
  isDark = !isDark;
  document.body.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '';
  document.querySelectorAll('img').forEach(img => img.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '');
  darkBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// Animate elements on scroll
const animObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.pg-card-item, .pg-stat, .pg-use-row, .pg-right-item, .faq-group').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = `opacity .45s ease ${i * .04}s, transform .45s ease ${i * .04}s`;
  animObs.observe(el);
});
