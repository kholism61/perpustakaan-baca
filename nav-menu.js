const allRoomLinks = [
  ['beranda.html', 'Beranda'],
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
  ['disclaimer.html', 'Disclaimer'],
  ['login.html', 'Masuk / Daftar']
];

// All catalog/community counts shown in this static prototype are illustrative.
if (!document.querySelector('.prototype-notice')) {
  const header = document.querySelector('.navbar, .ub-navbar, .reader-topbar');
  if (header) {
    const notice = document.createElement('aside');
    notice.className = 'prototype-notice';
    notice.setAttribute('role', 'note');
    notice.textContent = 'Pratinjau prototipe: katalog, angka statistik, dan aktivitas komunitas adalah data contoh. Unggahan hanya tersimpan di browser Anda; koleksi publik belum tersedia.';
    if (header.classList.contains('reader-topbar')) {
      document.body.insertBefore(notice, document.getElementById('readerLayout'));
    } else {
      header.insertAdjacentElement('afterend', notice);
    }
  }
}

if (!document.querySelector('.nav-more')) {
  const uploadNav = document.querySelector('.ub-nav-inner');
  if (uploadNav) {
    const more = document.createElement('div');
    more.className = 'nav-more mobile-global-more';
    const currentPage = window.location.pathname.split('/').pop() || 'beranda.html';
    const links = allRoomLinks.map(([href, label]) =>
      `<a href="${href}" class="nav-more-link${currentPage === href ? ' active' : ''}">${label}</a>`
    ).join('');
    more.innerHTML = `<button class="nav-more-btn" type="button" aria-label="Buka semua room" aria-expanded="false"><i class="fas fa-ellipsis-h" aria-hidden="true"></i></button><div class="nav-more-menu" hidden>${links}</div>`;
    uploadNav.insertBefore(more, uploadNav.querySelector('.ub-nav-right'));
  }
}

const navMores = [...document.querySelectorAll('.nav-more')];
navMores.forEach((more) => {
  const menu = more.querySelector('.nav-more-menu');
  if (menu && !menu.querySelector('a[href="login.html"]')) {
    const link = document.createElement('a');
    link.href = 'login.html';
    link.className = 'nav-more-link';
    link.textContent = 'Masuk / Daftar';
    menu.append(link);
  }
});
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


// Desktop fullscreen control.
(() => {
  if (window.matchMedia('(max-width: 900px)').matches) return;
  const host = document.querySelector('.nav-right, .ub-nav-right, .rtb-right');
  if (!host || host.querySelector('.vorynex-window-controls')) return;

  const controls = document.createElement('div');
  controls.className = 'vorynex-window-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Kontrol jendela');
  controls.innerHTML = '<button class="vorynex-window-control maximize" type="button" aria-label="Layar penuh" title="Layar penuh"></button>';
  host.append(controls);

  const fullscreenButton = controls.querySelector('.maximize');

  const syncFullscreenButton = () => {
    const active = Boolean(document.fullscreenElement);
    fullscreenButton.setAttribute('aria-label', active ? 'Keluar layar penuh' : 'Layar penuh');
    fullscreenButton.title = active ? 'Keluar layar penuh' : 'Layar penuh';
  };
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      document.body.classList.toggle('vorynex-maximized');
    }
    syncFullscreenButton();
  });
  document.addEventListener('fullscreenchange', syncFullscreenButton);
})();
