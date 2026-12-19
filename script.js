// Scroll to top button
const fabBtn = document.querySelector('.fab-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 320) {
    fabBtn.classList.add('show');
  } else {
    fabBtn.classList.remove('show');
  }
});

// All rooms dropdown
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

// Book card hover effects
document.querySelectorAll('.bcard').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 16px 48px rgba(79,70,229,0.18)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});

// Category items interaction
document.querySelectorAll('.cat-item').forEach(item => {
  item.addEventListener('click', function() {
    const catName = this.querySelector('span').textContent.trim();
    console.log('Kategori:', catName);
  });
});

// Format items interaction
document.querySelectorAll('.fmt-item').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.fmt-item').forEach(i => {
      i.style.borderColor = '';
      i.style.background = '';
    });
    this.style.borderColor = '#4F46E5';
    this.style.background = '#EEF2FF';
  });
});

// Search on Enter
const searchInput = document.querySelector('.nav-search input');
if (searchInput) {
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        console.log('Searching:', query);
        // Add actual search logic here
      }
    }
  });
}

// Simple dark mode toggle (basic invert filter)
const darkBtn = document.querySelector('.nav-darkbtn');
let isDark = false;
if (darkBtn) {
  darkBtn.addEventListener('click', () => {
    isDark = !isDark;
    document.body.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '';
    const imgs = document.querySelectorAll('img');
    imgs.forEach(img => {
      img.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '';
    });
    darkBtn.innerHTML = isDark 
      ? '<i class="fas fa-sun"></i>' 
      : '<i class="fas fa-moon"></i>';
  });
}

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.bcard, .fmt-item, .cat-item, .hstat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Console welcome
console.log('%c🎉 Vorynex Library', 'font-size:20px;font-weight:800;color:#4F46E5');
console.log('%cBaca, Belajar, Bertumbuh.', 'font-size:12px;color:#6B7280');
