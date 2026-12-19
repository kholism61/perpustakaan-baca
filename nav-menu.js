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


// Desktop window-style controls: close (home fallback), minimize to a restore dock, fullscreen.
(() => {
  if (window.matchMedia('(max-width: 900px)').matches) return;
  const host = document.querySelector('.nav-right, .ub-nav-right, .rtb-right');
  if (!host || host.querySelector('.vorynex-window-controls')) return;

  const controls = document.createElement('div');
  controls.className = 'vorynex-window-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Kontrol jendela');
  controls.innerHTML = `
    <button class="vorynex-window-control close" type="button" aria-label="Tutup halaman" title="Tutup halaman"></button>
    <button class="vorynex-window-control minimize" type="button" aria-label="Minimalkan" title="Minimalkan"></button>
    <button class="vorynex-window-control maximize" type="button" aria-label="Layar penuh" title="Layar penuh"></button>`;
  host.append(controls);

  const dock = document.createElement('button');
  dock.className = 'vorynex-restore-dock';
  dock.type = 'button';
  dock.innerHTML = '<img src="logo-mark.svg" alt=""><span>Vorynex Library · Pulihkan</span>';
  document.body.append(dock);

  const [closeButton, minimizeButton, fullscreenButton] = controls.querySelectorAll('button');
  closeButton.addEventListener('click', () => {
    window.close();
    window.setTimeout(() => {
      if (!window.closed) window.location.assign('index.html');
    }, 120);
  });
  minimizeButton.addEventListener('click', () => {
    document.body.classList.add('vorynex-minimized');
    dock.focus();
  });
  dock.addEventListener('click', () => {
    document.body.classList.remove('vorynex-minimized');
  });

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
