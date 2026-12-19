// ===== BOOK READER JS =====

let currentPage = 114, totalPages = 320, zoom = 100;
let fontSize = 16, lineSpacing = 1.85, contentWidth = 680;
let isPlaying = false;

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

// Read and render PDF pages inside this app. The file is parsed in-browser only.
document.getElementById('btnOpenFile')?.addEventListener('click', () => {
  document.getElementById('pdfFileInput').click();
});

document.getElementById('pdfFileInput')?.addEventListener('change', function() {
  const file = this.files?.[0];
  if (file) showPdf(file).catch(showPdfError);
});

let activePdfDocument = null;
let pdfRenderVersion = 0;
let activePdfRenderTask = null;
let zoomLevel = 100;
let pdfjsPromise = null;

function loadPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs')
      .then(lib => {
        lib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
        return lib;
      })
      .catch(error => { pdfjsPromise = null; throw error; });
  }
  return pdfjsPromise;
}

async function showPdf(file, meta = {}) {
  if (!file || (!(file.type || '').includes('pdf') && !/\.pdf$/i.test(file.name || meta.fileName || ''))) {
    alert('Pembaca dalam aplikasi saat ini mendukung PDF.');
    return;
  }

  const status = document.getElementById('pdfStatus');
  status.textContent = 'Membuka PDF di perangkat…';
  document.getElementById('readerLoadArea').style.display = 'none';
  document.getElementById('readerTextArea').style.display = 'none';
  document.getElementById('readerPdfArea').style.display = 'block';
  document.getElementById('readerPage').classList.add('pdf-active');
  document.querySelector('.reader-bottom-bar').style.display = 'flex';

  try {
    const pdfjsLib = await loadPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    const pdfDocument = await pdfjsLib.getDocument({ data, isEvalSupported: false }).promise;
    activePdfDocument?.destroy();
    activePdfDocument = pdfDocument;
    totalPages = pdfDocument.numPages;
    currentPage = 1;
    document.getElementById('pageSlider').max = totalPages;

    const title = meta.title || file.name.replace(/\.[^/.]+$/, '');
    document.getElementById('readerBookTitle').textContent = title;
    document.getElementById('rlsTitle').textContent = title;
    document.getElementById('rlsAuthor').textContent = meta.author || 'File lokal';
    document.getElementById('infoFormat').textContent = 'PDF';
    document.getElementById('infoSize').textContent = (file.size / 1048576).toFixed(2) + ' MB';
    updateProgress();
  } catch (error) {
    showPdfError(error);
  }
}

async function renderPdfPage() {
  if (!activePdfDocument) return;
  const version = ++pdfRenderVersion;
  if (activePdfRenderTask) {
    try { activePdfRenderTask.cancel(); } catch {}
  }

  let page;
  try { page = await activePdfDocument.getPage(currentPage); }
  catch (error) { if (version === pdfRenderVersion) throw error; return; }
  if (version !== pdfRenderVersion) return;
  const canvas = document.getElementById('pdfCanvas');
  const area = document.getElementById('readerPdfArea');
  const baseViewport = page.getViewport({ scale: 1 });
  const availableWidth = Math.max(260, area.clientWidth - 48);
  const scale = Math.min(1.45, availableWidth / baseViewport.width) * (zoomLevel / 100);
  const viewport = page.getViewport({ scale });
  const outputScale = Math.min(window.devicePixelRatio || 1, 2);
  const context = canvas.getContext('2d', { alpha: false });
  canvas.width = Math.floor(viewport.width * outputScale);
  canvas.height = Math.floor(viewport.height * outputScale);
  canvas.style.width = `${viewport.width}px`;
  canvas.style.height = `${viewport.height}px`;

  activePdfRenderTask = page.render({
    canvasContext: context,
    viewport,
    transform: outputScale === 1 ? null : [outputScale, 0, 0, outputScale, 0, 0]
  });
  await activePdfRenderTask.promise;
  if (version !== pdfRenderVersion) return;

  const textContent = await page.getTextContent();
  const extracted = textContent.items
    .filter(item => typeof item.str === 'string')
    .map(item => item.str + (item.hasEOL ? '\n' : ' '))
    .join('').replace(/[ \t]+\n/g, '\n').trim();
  document.getElementById('pdfExtractedText').textContent = extracted || 'Halaman ini tidak memiliki teks yang dapat diekstrak (misalnya hasil scan gambar).';
  document.getElementById('pdfStatus').textContent = `Halaman ${currentPage} dari ${totalPages}`;
}

function showPdfError(error) {
  console.error('Gagal membaca PDF:', error);
  const status = document.getElementById('pdfStatus');
  if (status) status.textContent = 'PDF tidak dapat dibuka. Periksa berkas dan koneksi internet untuk memuat pembaca PDF.';
}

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
  await showPdf(book.file, book);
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
    if (/deep work/i.test(demo)) loadDemo('deep-work');
    else {
      document.getElementById('readerBookTitle').textContent = demo;
      document.getElementById('rlsTitle').textContent = demo;
      updateProgress();
    }
  }
});



// Continue reading
document.getElementById('btnContinue')?.addEventListener('click', () => {
  document.getElementById('readerLoadArea').style.display = 'none';
  document.getElementById('readerTextArea').style.display = 'block';
  updateProgress();
});

// Zoom
document.getElementById('zoomIn')?.addEventListener('click', () => {
  zoomLevel = Math.min(200, zoomLevel + 10);
  document.getElementById('zoomVal').textContent = zoomLevel + '%';
  document.getElementById('readerPage').style.fontSize = zoomLevel / 100 + 'rem';
  if (activePdfDocument) renderPdfPage().catch(() => {});
});
document.getElementById('zoomOut')?.addEventListener('click', () => {
  zoomLevel = Math.max(50, zoomLevel - 10);
  document.getElementById('zoomVal').textContent = zoomLevel + '%';
  document.getElementById('readerPage').style.fontSize = zoomLevel / 100 + 'rem';
  if (activePdfDocument) renderPdfPage().catch(() => {});
});

// Page navigation
function updateProgress() {
  const pct = Math.round((currentPage / totalPages) * 100);
  document.getElementById('pageNum').textContent = `${currentPage} / ${totalPages}`;
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('pageSlider').value = currentPage;
  if (activePdfDocument) renderPdfPage().catch(() => {});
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
});
