# Vorynex Library

**Bahasa:** [Indonesia](#indonesia) · [English](#english)

<a id="indonesia"></a>
## Indonesia

Vorynex Library adalah prototipe perpustakaan digital berbasis HTML, CSS, dan JavaScript. Katalog, statistik, akun, aktivitas komunitas, AI, dan pembayaran yang terlihat pada antarmuka adalah contoh tampilan dan belum menjadi layanan publik aktif. Seluruh halaman saat ini tersedia dalam Bahasa Indonesia; README dan panduan kontribusi disediakan dalam Bahasa Indonesia dan English agar kontributor internasional dapat mulai mengenal proyek ini.

### Membaca PDF lokal

Halaman Baca Buku dapat membuka PDF dari perangkat, menggambar halaman, dan mengekstrak teks di browser dengan PDF.js. Berkas tetap di browser dan tidak dikirim ke server oleh aplikasi. PDF.js dimuat dari jsDelivr sehingga koneksi internet diperlukan. File hasil scan tanpa lapisan teks mungkin tidak bisa diekstrak; OCR belum tersedia.

### Menjalankan lokal

1. Clone repository ini.
2. Jalankan server statis, misalnya `python -m http.server 5501`, atau gunakan ekstensi Live Server.
3. Buka `http://localhost:5501`.

Tidak ada proses build. Halaman berada di folder utama.

### Kontribusi dan hak cipta

Pull request dipersilakan. Baca [CONTRIBUTING.md](CONTRIBUTING.md) (tersedia dalam Bahasa Indonesia dan English). Jangan mengirim berkas buku, sampul, foto, atau materi pihak ketiga kecuali Anda memiliki hak untuk mendistribusikannya dan dapat menunjukkan lisensi/izin yang sesuai. Tujuan pendidikan, akses gratis, atau label “Open Access” saja tidak membuktikan izin distribusi.

### Lisensi

Lisensi MIT hanya berlaku untuk kode sumber proyek ini. Lisensi itu tidak melisensikan buku, sampul, foto, logo, merek, atau materi pihak ketiga. Lihat [LICENSE](LICENSE) dan [Disclaimer](disclaimer.html).

<a id="english"></a>
## English

Vorynex Library is a digital library **prototype** built with HTML, CSS, and JavaScript. Catalog entries, statistics, accounts, community activity, AI, and payment screens are illustrative UI samples; they are not active public services. The current website interface is Indonesian; the README and contribution guide are bilingual to help international contributors get started.

### Read local PDFs

The Read Book page can open a PDF from your device, render its pages, and extract text in the browser using PDF.js. The app does not send the file to its server. PDF.js is loaded from jsDelivr, so an internet connection is required. Scanned PDFs without a text layer may not yield extractable text; OCR is not available.

### Run locally

1. Clone this repository.
2. Start a static server, for example `python -m http.server 5501`, or use the Live Server editor extension.
3. Visit `http://localhost:5501`.

There is no build step. HTML pages are in the repository root.

### Contributions and copyright

Pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow in Indonesian and English. Do not submit books, covers, photos, or other third-party material unless you have the right to redistribute it and can provide the applicable license or permission. Educational intent, free access, or an “Open Access” label alone does not establish redistribution rights.

### License

The MIT License applies to this project's source code only. It does not license books, covers, photos, logos, trademarks, or third-party materials. See [LICENSE](LICENSE) and the [Disclaimer](disclaimer.html).
