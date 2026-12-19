const allRoomLinks = [
  ['index.html', 'Beranda'],
  ['katalog.html', 'Katalog Buku'],
  ['kategori.html', 'Kategori'],
  ['koleksi-digital.html', 'Koleksi Digital'],
  ['rak-saya.html', 'Rak Saya'],
  ['ai-library.html', 'AI Library'],
  ['komunitas.html', 'Komunitas'],
  ['bantuan.html', 'Bantuan'],
  ['donasi.html', 'Dukung Kami'],
  ['tentang-kami.html', 'Tentang Kami'],
  ['upload-buku.html', 'Upload Buku'],
  ['baca-buku.html', 'Baca Buku'],
  ['cara-menggunakan.html', 'Cara Menggunakan'],
  ['faq.html', 'FAQ'],
  ['hubungi-kami.html', 'Hubungi Kami'],
  ['privacy-policy.html', 'Kebijakan Privasi'],
  ['disclaimer.html', 'Disclaimer']
];

if (!document.querySelector('.nav-more')) {
  const uploadNav = document.querySelector('.ub-nav-inner');
  if (uploadNav) {
    const more = document.createElement('div');
    more.className = 'nav-more mobile-global-more';
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = allRoomLinks.map(([href, label]) =>
      `<a href="${href}" class="nav-more-link${currentPage === href ? ' active' : ''}">${label}</a>`
    ).join('');
    more.innerHTML = `<button class="nav-more-btn" type="button" aria-label="Buka semua room" aria-expanded="false"><i class="fas fa-ellipsis-h" aria-hidden="true"></i></button><div class="nav-more-menu" hidden>${links}</div>`;
    uploadNav.insertBefore(more, uploadNav.querySelector('.ub-nav-right'));
  }
}

const navMores = [...document.querySelectorAll('.nav-more')];
const closeNavMore = (more) => {
  const menu = more.querySelector('.nav-more-menu');
  const button = more.querySelector('.nav-more-btn');
  if (!menu || !button) return;
  menu.hidden = true;
  button.setAttribute('aria-expanded', 'false');
};

navMores.forEach((more) => {
  const button = more.querySelector('.nav-more-btn');
  const menu = more.querySelector('.nav-more-menu');
  if (!button || !menu) return;
  button.addEventListener('click', () => {
    const shouldOpen = menu.hidden;
    navMores.forEach(closeNavMore);
    menu.hidden = !shouldOpen;
    button.setAttribute('aria-expanded', String(shouldOpen));
  });
});

document.addEventListener('click', (event) => {
  navMores.forEach((more) => {
    if (!more.contains(event.target)) closeNavMore(more);
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    navMores.forEach((more) => {
      closeNavMore(more);
      more.querySelector('.nav-more-btn')?.focus();
    });
  }
});
