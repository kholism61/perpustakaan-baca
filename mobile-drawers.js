(() => {
  const sidebarLabels = new Map([
    ['filter-sidebar', ['Filter', 'fa-sliders']],
    ['katalog-right-sidebar', ['Rekomendasi', 'fa-sparkles']],
    ['kat-sidebar', ['Filter kategori', 'fa-layer-group']],
    ['kd-sidebar', ['Navigasi koleksi', 'fa-compass']],
    ['kd-right-sidebar', ['Kategori populer', 'fa-chart-bar']],
    ['rs-sidebar', ['Navigasi rak', 'fa-compass']],
    ['rs-right-sidebar', ['Ringkasan rak', 'fa-chart-pie']],
    ['kom-sidebar', ['Navigasi komunitas', 'fa-compass']],
    ['kom-right-sidebar', ['Info komunitas', 'fa-circle-info']],
    ['ail-sidebar', ['Navigasi AI', 'fa-compass']],
    ['ub-sidebar', ['Menu upload', 'fa-bars']],
    ['ub-right-sidebar', ['Bantuan upload', 'fa-circle-info']],
    ['reader-left-sidebar', ['Daftar isi', 'fa-list']],
    ['reader-right-sidebar', ['Catatan buku', 'fa-note-sticky']]
  ]);

  const sidebars = [...document.querySelectorAll('aside')].filter((aside) =>
    [...aside.classList].some((className) => sidebarLabels.has(className)) &&
    !aside.classList.contains('ail-sidebar')
  );
  if (!sidebars.length) return;
  const isMobile = window.matchMedia('(max-width: 760px)').matches;
  const isReader = document.body.id === 'readerBody';

  const launcher = document.createElement('div');
  launcher.className = 'mobile-drawer-launcher';
  launcher.setAttribute('aria-label', 'Panel halaman');
  const backdrop = document.createElement('button');
  backdrop.className = 'mobile-drawer-backdrop';
  backdrop.type = 'button';
  backdrop.setAttribute('aria-label', 'Tutup panel');
  backdrop.hidden = true;
  if (!isReader) document.body.append(launcher);
  document.body.append(backdrop);

  let activeDrawer = null;
  let activeTrigger = null;

  const closeDrawer = () => {
    if (!activeDrawer) return;
    activeDrawer.classList.remove('mobile-drawer-open');
    activeDrawer.setAttribute('aria-hidden', 'true');
    activeTrigger?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('mobile-drawer-visible');
    backdrop.hidden = true;
    activeDrawer = null;
    activeTrigger?.focus();
    activeTrigger = null;
  };

  sidebars.forEach((aside, index) => {
    const className = [...aside.classList].find((name) => sidebarLabels.has(name));
    const [label, icon] = sidebarLabels.get(className);
    const drawerId = aside.id || `mobile-drawer-${index + 1}`;
    aside.id = drawerId;
    aside.classList.add('mobile-drawer');
    if (isMobile) aside.setAttribute('aria-hidden', 'true');

    const trigger = document.createElement('button');
    trigger.className = `mobile-drawer-trigger${isReader ? ' reader-drawer-trigger' : ''}`;
    trigger.type = 'button';
    trigger.setAttribute('aria-controls', drawerId);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `<i class="fas ${icon}" aria-hidden="true"></i><span>${label}</span>`;
    trigger.addEventListener('click', () => {
      if (activeDrawer === aside) {
        closeDrawer();
        return;
      }
      closeDrawer();
      activeDrawer = aside;
      activeTrigger = trigger;
      aside.classList.add('mobile-drawer-open');
      aside.setAttribute('aria-hidden', 'false');
      trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('mobile-drawer-visible');
      backdrop.hidden = false;
    });
    if (isReader) {
      const toolbarGroup = className === 'reader-left-sidebar'
        ? document.querySelector('.rtb-left')
        : document.querySelector('.rtb-right');
      if (toolbarGroup) toolbarGroup.append(trigger);
      else launcher.append(trigger);
    } else {
      launcher.append(trigger);
    }
  });

  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeDrawer();
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('.mobile-drawer a')) closeDrawer();
  });
  window.matchMedia('(max-width: 760px)').addEventListener('change', (event) => {
    closeDrawer();
    sidebars.forEach((aside) => {
      if (event.matches) aside.setAttribute('aria-hidden', 'true');
      else aside.removeAttribute('aria-hidden');
    });
  });
})();
