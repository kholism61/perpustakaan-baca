// ===== BOOK READER JS =====

let currentPage = 114, totalPages = 320, zoom = 100;
let fontSize = 16, lineSpacing = 1.85, contentWidth = 680;
let isPlaying = false, isDark = false, isSepia = false;

// Load demo content
function loadDemo(book) {
  document.getElementById('readerLoadArea').style.display = 'none';
  document.getElementById('readerTextArea').style.display = 'block';
  document.querySelector('.reader-bottom-bar').style.display = 'flex';

  if (book === 'deep-work') {
    document.getElementById('readerBookTitle').textContent = 'Deep Work';
    document.getElementById('rlsTitle').textContent = 'Deep Work';
    document.getElementById('rlsAuthor').textContent = 'Rules for Focused Success';
    document.getElementById('rlsAuthor').nextElementSibling.textContent = '👤 Cal Newport';
    document.getElementById('chapterLabel').textContent = 'BAB 1';
    document.getElementById('chapterTitle').textContent = 'Deep Work Itu Berharga';
    document.getElementById('readerBodyText').innerHTML = `
      <p class="reader-italic-intro">Kemampuan untuk fokus tanpa gangguan pada sebuah tugas yang menuntut secara kognitif adalah keterampilan yang menjadi semakin langka pada saat yang sama menjadi semakin berharga dalam ekonomi kita.<br/><em>— Cal Newport</em></p>
      <p>Deep work adalah kemampuan untuk fokus tanpa gangguan pada sebuah tugas yang menuntut secara kognitif. Ini adalah keterampilan yang memungkinkan Anda menguasai hal-hal yang sulit dengan cepat dan menghasilkan pada level elit.</p>
      <p>Dalam dunia yang semakin terdistraksi, kemampuan untuk melakukan deep work menjadi keunggulan kompetitif yang luar biasa. Kebanyakan orang tidak bisa fokus lebih dari 20 menit tanpa memeriksa ponsel mereka. Anda yang bisa fokus 4 jam tanpa gangguan akan menghasilkan pekerjaan yang jauh lebih berkualitas.</p>
      <div class="reader-highlight-box"><div class="rhb-icon"><i class="fas fa-star"></i> Inti Utama</div><p>Deep work bukan tentang bekerja lebih keras, tetapi bekerja lebih cerdas dengan konsentrasi penuh.</p></div>
      <p>Newport membedakan antara deep work dan shallow work. Shallow work adalah tugas-tugas yang bersifat logistik, mudah direplikasi, dan tidak memerlukan konsentrasi tinggi — seperti membalas email, menghadiri rapat yang tidak perlu, atau scrolling media sosial.</p>
    `;
    document.getElementById('infoPages').textContent = '296 halaman';
    document.getElementById('infoPub').textContent = 'Grand Central Publishing';
    document.getElementById('infoSize').textContent = '3.1 MB';
    totalPages = 296; currentPage = 1;
  }
  updateProgress();
}

document.getElementById('loadDemo1')?.addEventListener('click', () => {
  document.getElementById('readerLoadArea').style.display = 'none';
  document.getElementById('readerTextArea').style.display = 'block';
  updateProgress();
});
document.getElementById('loadDemo2')?.addEventListener('click', () => loadDemo('deep-work'));

// Open file
document.getElementById('btnOpenFile')?.addEventListener('click', () => {
  document.getElementById('pdfFileInput').click();
});
document.getElementById('pdfFileInput')?.addEventListener('change', function() {
  const file = this.files[0];
  if (!file) return;
  const ext = file.name.split('.').pop().toLowerCase();
  document.getElementById('readerLoadArea').style.display = 'none';
  document.getElementById('readerTextArea').style.display = 'block';
  document.getElementById('readerBookTitle').textContent = file.name.replace(/\.[^/.]+$/, '');
  document.getElementById('rlsTitle').textContent = file.name.replace(/\.[^/.]+$/, '');
  document.getElementById('infoFormat').textContent = ext.toUpperCase();
  document.getElementById('infoSize').textContent = (file.size / 1024 / 1024).toFixed(1) + ' MB';
  document.getElementById('chapterTitle').textContent = 'File berhasil dimuat';
  document.getElementById('readerBodyText').innerHTML = `<p>File "<strong>${file.name}</strong>" telah berhasil dimuat (${(file.size/1024/1024).toFixed(2)} MB). Dalam versi produksi, konten buku akan ditampilkan di sini menggunakan PDF.js atau epub.js untuk parsing file secara langsung di browser.</p><p>Fitur yang tersedia: highlight teks, catatan, bookmark, daftar isi, mode gelap/sepia, pengaturan font, dan banyak lagi.</p>`;
  updateProgress();
});

// Render PDF asli di dalam ruang baca (file lokal maupun hasil upload).
let activePdfUrl = '';
function showPdf(file, meta = {}) {
  if (!file || (!file.type.includes('pdf') && !/\.pdf$/i.test(file.name || meta.fileName || ''))) {
    alert('Saat ini ruang baca langsung mendukung file PDF. Format lain tetap dapat disimpan dari halaman upload.');
    return;
  }
  if (activePdfUrl) URL.revokeObjectURL(activePdfUrl);
  activePdfUrl = URL.createObjectURL(file);
  document.getElementById('readerLoadArea').style.display = 'none';
  document.getElementById('readerTextArea').style.display = 'none';
  document.getElementById('readerPdfArea').style.display = 'block';
  document.getElementById('readerPage').classList.add('pdf-active');
  document.getElementById('pdfViewer').src = activePdfUrl + '#toolbar=1&navpanes=0&view=FitH';
  const title = meta.title || file.name.replace(/\.[^/.]+$/, '');
  document.getElementById('readerBookTitle').textContent = title;
  document.getElementById('rlsTitle').textContent = title;
  document.getElementById('rlsAuthor').textContent = meta.author || 'Koleksi Pribadi';
  document.getElementById('infoFormat').textContent = 'PDF';
  document.getElementById('infoSize').textContent = (file.size / 1048576).toFixed(2) + ' MB';
}

document.getElementById('pdfFileInput')?.addEventListener('change', function() {
  if (this.files[0]) showPdf(this.files[0]);
});

function openReaderDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('vorynexLibrary', 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains('books')) request.result.createObjectStore('books', { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function loadUploadedBook(id) {
  const db = await openReaderDB();
  const book = await new Promise((resolve, reject) => {
    const request = db.transaction('books').objectStore('books').get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  if (!book) throw new Error('Buku tidak ditemukan');
  showPdf(book.file, book);
}

window.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const demo = params.get('demo');
  if (id) {
    try { await loadUploadedBook(id); }
    catch (error) { console.error(error); alert('Buku tidak ditemukan di penyimpanan browser ini.'); }
  } else if (demo) {
    document.getElementById('readerLoadArea').style.display = 'none';
    document.getElementById('readerTextArea').style.display = 'block';
    document.getElementById('readerBookTitle').textContent = demo;
    document.getElementById('rlsTitle').textContent = demo;
    document.querySelector('.reader-bottom-bar').style.display = 'flex';
    if (/deep work/i.test(demo)) loadDemo('deep-work'); else updateProgress();
  }
});

window.addEventListener('beforeunload', () => { if (activePdfUrl) URL.revokeObjectURL(activePdfUrl); });

// Continue reading
document.getElementById('btnContinue')?.addEventListener('click', () => {
  document.getElementById('readerLoadArea').style.display = 'none';
  document.getElementById('readerTextArea').style.display = 'block';
  updateProgress();
});

// Zoom
let zoomLevel = 100;
document.getElementById('zoomIn')?.addEventListener('click', () => {
  zoomLevel = Math.min(200, zoomLevel + 10);
  document.getElementById('zoomVal').textContent = zoomLevel + '%';
  document.getElementById('readerPage').style.fontSize = zoomLevel / 100 + 'rem';
});
document.getElementById('zoomOut')?.addEventListener('click', () => {
  zoomLevel = Math.max(50, zoomLevel - 10);
  document.getElementById('zoomVal').textContent = zoomLevel + '%';
  document.getElementById('readerPage').style.fontSize = zoomLevel / 100 + 'rem';
});

// Page navigation
function updateProgress() {
  const pct = Math.round((currentPage / totalPages) * 100);
  document.getElementById('pageNum').textContent = `${currentPage} / ${totalPages}`;
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('pageSlider').value = currentPage;
}

document.getElementById('nextPage')?.addEventListener('click', () => {
  if (currentPage < totalPages) { currentPage++; updateProgress(); }
});
document.getElementById('prevPage')?.addEventListener('click', () => {
  if (currentPage > 1) { currentPage--; updateProgress(); }
});

document.getElementById('pageSlider')?.addEventListener('input', function() {
  currentPage = parseInt(this.value);
  updateProgress();
});

document.getElementById('btnFirst')?.addEventListener('click', () => { currentPage = 1; updateProgress(); });
document.getElementById('btnLast')?.addEventListener('click', () => { currentPage = totalPages; updateProgress(); });

// TOC click
document.querySelectorAll('.rrs-toc-item').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.rrs-toc-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    currentPage = parseInt(this.dataset.page);
    updateProgress();
  });
});

// Tabs
document.querySelectorAll('.rrs-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.rrs-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.rrs-content').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
    const tabId = 'tab' + this.dataset.tab.charAt(0).toUpperCase() + this.dataset.tab.slice(1);
    document.getElementById(tabId)?.classList.add('active');
  });
});

// Play/Pause (audiobook simulation)
document.getElementById('btnPlay')?.addEventListener('click', function() {
  isPlaying = !isPlaying;
  this.innerHTML = isPlaying ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
});

// Dark/Light mode
document.getElementById('modeDarkBtn')?.addEventListener('click', () => {
  document.getElementById('readerBody').className = 'reader-dark';
  document.getElementById('modeDarkBtn').classList.add('active');
  document.getElementById('modeLightBtn').classList.remove('active');
});
document.getElementById('modeLightBtn')?.addEventListener('click', () => {
  document.getElementById('readerBody').className = 'reader-light';
  document.getElementById('modeLightBtn').classList.add('active');
  document.getElementById('modeDarkBtn').classList.remove('active');
});

// Font popup
const fontPopup = document.getElementById('fontPopup');
document.getElementById('btnFont')?.addEventListener('click', (e) => {
  e.stopPropagation();
  fontPopup.style.display = fontPopup.style.display === 'none' ? 'block' : 'none';
});
document.addEventListener('click', (e) => {
  if (!fontPopup.contains(e.target) && e.target.id !== 'btnFont') {
    fontPopup.style.display = 'none';
  }
});

document.getElementById('fontIncrease')?.addEventListener('click', () => {
  fontSize = Math.min(24, fontSize + 1);
  document.getElementById('fontSizeLabel').textContent = fontSize + 'px';
  document.getElementById('readerBodyText').style.fontSize = fontSize + 'px';
  document.getElementById('readerChapterTitle') && (document.getElementById('readerChapterTitle').style.fontSize = '');
});
document.getElementById('fontDecrease')?.addEventListener('click', () => {
  fontSize = Math.max(10, fontSize - 1);
  document.getElementById('fontSizeLabel').textContent = fontSize + 'px';
  document.getElementById('readerBodyText').style.fontSize = fontSize + 'px';
});
document.getElementById('fontFamily')?.addEventListener('change', function() {
  document.getElementById('readerBodyText').style.fontFamily = this.value;
});
document.getElementById('lineSpacing')?.addEventListener('input', function() {
  document.getElementById('readerBodyText').style.lineHeight = this.value;
});
document.getElementById('contentWidth')?.addEventListener('input', function() {
  document.getElementById('readerPage').style.maxWidth = this.value + 'px';
});

// Theme buttons
document.querySelectorAll('.rp-theme').forEach(btn => {
  btn.addEventListener('click', function() {
    const theme = this.dataset.theme;
    document.querySelectorAll('.rp-theme').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    document.getElementById('readerBody').className = 'reader-' + theme;
    if (theme === 'light') { document.getElementById('modeLightBtn').classList.add('active'); document.getElementById('modeDarkBtn').classList.remove('active'); }
    if (theme === 'dark') { document.getElementById('modeDarkBtn').classList.add('active'); document.getElementById('modeLightBtn').classList.remove('active'); }
  });
});

// Fullscreen
document.getElementById('btnFullscreen')?.addEventListener('click', () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen();
  else document.exitFullscreen();
});

// Save note
document.getElementById('saveNoteBtn')?.addEventListener('click', () => {
  const input = document.getElementById('quickNoteInput');
  const text = input.value.trim();
  if (!text) return;
  const noteItem = document.createElement('div');
  noteItem.className = 'rrs-note-item';
  noteItem.innerHTML = `<div class="rrs-note-pg">Hal. ${currentPage}</div><p>${text}</p>`;
  document.getElementById('notesList').prepend(noteItem);
  input.value = '';
});

// Bookmark
document.getElementById('addBookmarkBtn')?.addEventListener('click', () => {
  const item = document.createElement('div');
  item.className = 'rrs-bm-item';
  item.innerHTML = `<i class="fas fa-bookmark" style="color:#4F46E5;"></i><div><strong>Halaman ${currentPage}</strong><span>Ditambahkan baru saja</span></div><span class="rrs-bm-del">×</span>`;
  item.querySelector('.rrs-bm-del').addEventListener('click', () => item.remove());
  document.querySelector('.rrs-bm-list').prepend(item);
});

// Delete bookmark
document.querySelectorAll('.rrs-bm-del').forEach(btn => {
  btn.addEventListener('click', function() { this.closest('.rrs-bm-item').remove(); });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { if(currentPage < totalPages){ currentPage++; updateProgress(); } }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { if(currentPage > 1){ currentPage--; updateProgress(); } }
  if (e.key === 'f' || e.key === 'F') document.getElementById('btnFullscreen').click();
  if (e.key === 'd' || e.key === 'D') document.getElementById('modeDarkBtn').click();
  if (e.key === 'l' || e.key === 'L') document.getElementById('modeLightBtn').click();
});
