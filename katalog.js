// ===== KATALOG PAGE JS =====

// Scroll to top button
const fabBtn = document.querySelector('.fab-top');
if (fabBtn) {
  window.addEventListener('scroll', () => {
    fabBtn.classList.toggle('show', window.scrollY > 300);
  });
}

// Category tab switching
document.querySelectorAll('.kcat-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.kcat-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  });
});

// View toggle (grid / list)
const viewGrid = document.getElementById('viewGrid');
const viewList = document.getElementById('viewList');
const viewCompact = document.getElementById('viewCompact');
const grids = document.querySelectorAll('.kbooks-grid');

viewGrid?.addEventListener('click', () => {
  setActiveView(viewGrid);
  grids.forEach(g => {
    g.style.gridTemplateColumns = 'repeat(6, 1fr)';
  });
});

viewList?.addEventListener('click', () => {
  setActiveView(viewList);
  grids.forEach(g => {
    g.style.gridTemplateColumns = '1fr';
  });
  document.querySelectorAll('.kbook-card').forEach(card => {
    card.style.display = 'flex';
    card.style.flexDirection = 'row';
    card.style.height = '90px';
  });
  document.querySelectorAll('.kbook-cover').forEach(c => {
    c.style.width = '70px';
    c.style.minWidth = '70px';
    c.style.height = '90px';
  });
});

viewCompact?.addEventListener('click', () => {
  setActiveView(viewCompact);
  grids.forEach(g => {
    g.style.gridTemplateColumns = 'repeat(4, 1fr)';
  });
  document.querySelectorAll('.kbook-card').forEach(card => {
    card.style.display = '';
    card.style.flexDirection = '';
    card.style.height = '';
  });
  document.querySelectorAll('.kbook-cover').forEach(c => {
    c.style.width = '';
    c.style.minWidth = '';
    c.style.height = '';
  });
});

function setActiveView(btn) {
  [viewGrid, viewList, viewCompact].forEach(b => b?.classList.remove('active'));
  btn?.classList.add('active');
  // reset card styles on grid view
  if (btn === viewGrid) {
    document.querySelectorAll('.kbook-card').forEach(card => {
      card.style.display = '';
      card.style.flexDirection = '';
      card.style.height = '';
    });
    document.querySelectorAll('.kbook-cover').forEach(c => {
      c.style.width = '';
      c.style.minWidth = '';
      c.style.height = '';
    });
  }
}

// Range slider - year filter
const rangeMin = document.getElementById('rangeMin');
const rangeMax = document.getElementById('rangeMax');
const labelMin = document.getElementById('labelMin');
const labelMax = document.getElementById('labelMax');

rangeMin?.addEventListener('input', () => {
  if (parseInt(rangeMin.value) > parseInt(rangeMax.value)) {
    rangeMin.value = rangeMax.value;
  }
  labelMin.textContent = rangeMin.value;
});

rangeMax?.addEventListener('input', () => {
  if (parseInt(rangeMax.value) < parseInt(rangeMin.value)) {
    rangeMax.value = rangeMin.value;
  }
  labelMax.textContent = rangeMax.value;
});

// Filter checkboxes — "Semua" logic
document.querySelectorAll('.filter-section').forEach(section => {
  const allCheck = section.querySelector('.fcheck-all input');
  const others = section.querySelectorAll('.fcheck:not(.fcheck-all) input');

  allCheck?.addEventListener('change', () => {
    others.forEach(cb => {
      cb.checked = false;
    });
  });

  others.forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.checked && allCheck) allCheck.checked = false;
    });
  });
});

// Search on Enter
const searchInput = document.getElementById('katalogSearch');
searchInput?.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const q = searchInput.value.trim();
    if (q) console.log('Mencari:', q);
  }
});

// Pagination
document.querySelectorAll('.kpage-btn:not(.kpage-prev):not(.kpage-next):not(.kpage-dots)').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.kpage-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Animate book cards on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.kbook-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(16px)';
  card.style.transition = `opacity 0.4s ease ${i * 0.04}s, transform 0.4s ease ${i * 0.04}s, box-shadow 0.2s`;
  observer.observe(card);
  card.tabIndex = 0;
  card.setAttribute('role', 'link');
  card.setAttribute('aria-label', `Baca ${card.querySelector('h3')?.textContent || 'buku'}`);
  const openBook = () => {
    const title = card.querySelector('h3')?.textContent || 'Buku';
    window.location.href = `baca-buku.html?demo=${encodeURIComponent(title)}`;
  };
  card.addEventListener('click', e => {
    if (!e.target.closest('.kbook-menu-btn')) openBook();
  });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBook(); }
  });
});

// Update result count when filter changes
function updateResultCount() {
  const count = document.querySelector('.ktoolbar-results strong');
  if (count) count.textContent = '128.540';
}
