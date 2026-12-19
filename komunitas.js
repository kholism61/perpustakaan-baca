// komunitas.js
const fabBtn = document.querySelector('.fab-top');
window.addEventListener('scroll', () => fabBtn?.classList.toggle('show', window.scrollY > 300));

// Sidebar nav active
document.querySelectorAll('.koms-item').forEach(item => {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.koms-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});

// Category tabs
document.querySelectorAll('.kom-cat-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.kom-cat-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  });
});


// Animate on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });

[...document.querySelectorAll('.koms-group-item'), ...document.querySelectorAll('.kom-diskusi-item'), ...document.querySelectorAll('.kom-akt-item'), ...document.querySelectorAll('.komrs-event'), ...document.querySelectorAll('.komrs-member-item')].forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(10px)';
  el.style.transition = `opacity .35s ease ${i * .03}s, transform .35s ease ${i * .03}s, background .15s`;
  observer.observe(el);
});
