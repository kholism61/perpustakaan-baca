/* ===== BANTUAN.JS ===== */

/* ---------- FAQ Accordion ---------- */
function toggleFaq(btn) {
  const item = btn.closest('.ban-faq-item');
  const isOpen = item.dataset.open === 'true';

  // Close all others
  document.querySelectorAll('.ban-faq-item').forEach(el => {
    el.dataset.open = 'false';
    el.classList.remove('open');
  });

  // Toggle current
  if (!isOpen) {
    item.dataset.open = 'true';
    item.classList.add('open');
  }
}

/* ---------- FAB Scroll-to-top ---------- */
const fabTop = document.getElementById('fabTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    fabTop.classList.add('show');
  } else {
    fabTop.classList.remove('show');
  }
});

/* ---------- Dark mode toggle ---------- */
const darkBtn = document.getElementById('darkModeBtn');
if (darkBtn) {
  darkBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = darkBtn.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
      icon.classList.replace('fa-moon', 'fa-sun');
    } else {
      icon.classList.replace('fa-sun', 'fa-moon');
    }
  });
}

/* ---------- Hero search ---------- */
const heroSearchInput = document.getElementById('heroSearch');
if (heroSearchInput) {
  heroSearchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = heroSearchInput.value.trim();
      if (q) {
        // Could redirect to search results; for now highlight topics
        highlightTopics(q);
      }
    }
  });
}

/* ---------- Popular tags click ---------- */
document.querySelectorAll('.ban-tag-chip').forEach(chip => {
  chip.addEventListener('click', e => {
    e.preventDefault();
    if (heroSearchInput) {
      heroSearchInput.value = chip.textContent.trim();
      heroSearchInput.focus();
    }
  });
});

/* ---------- Quick cards hover animation ---------- */
document.querySelectorAll('.ban-quick-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease';
  });
});

/* ---------- Topic items ripple ---------- */
document.querySelectorAll('.ban-topic-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    item.style.background = '#EEF2FF';
    setTimeout(() => { item.style.background = ''; }, 300);
  });
});

/* ---------- Highlight topics on search ---------- */
function highlightTopics(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.ban-topic-item').forEach(item => {
    const text = item.textContent.toLowerCase();
    if (text.includes(q)) {
      item.style.borderColor = '#4F46E5';
      item.style.background = '#F5F7FF';
      setTimeout(() => {
        item.style.borderColor = '';
        item.style.background = '';
      }, 2000);
    }
  });
  // Scroll to topics section
  const topicSection = document.querySelector('.ban-topics-col');
  if (topicSection) {
    topicSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ---------- Navbar search bar ---------- */
const navSearchInput = document.querySelector('.nav-search input');
if (navSearchInput) {
  navSearchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = navSearchInput.value.trim();
      if (q && heroSearchInput) {
        heroSearchInput.value = q;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });
}
