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

### Autentikasi dan API (sedang disiapkan)

Halaman `login.html` memakai Firebase Authentication Email/Password. Isi `firebase-config.js` dengan `apiKey` dan `appId` aplikasi Web dari Firebase Console; konfigurasi web ini bukan service-account secret. Tambahkan domain produksi dan localhost yang dipakai ke Authentication → Settings → Authorized domains.

API TypeScript di `api/books/` memverifikasi Firebase ID token melalui Firebase Admin dan membuat URL sementara untuk unggah/unduh PDF privat di R2. Kredensial server hanya disimpan pada Vercel Project → Settings → Environment Variables: `FIREBASE_SERVICE_ACCOUNT_JSON`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, dan `R2_BUCKET_NAME`. Jangan masukkan kredensial server ke JavaScript browser atau Git. URL unduh yang disiapkan saat ini hanya mengizinkan pemilik file; belum ada katalog publik, moderasi, atau indeks metadata. Untuk unggah dari browser, atur CORS bucket R2 agar mengizinkan origin situs dan metode `PUT`.

Backend belum siap dipakai sebelum konfigurasi Firebase dan R2, dependensi npm, dan variabel Vercel dilengkapi. Presigned URL R2 adalah bearer link sementara; pemegang link dapat menggunakannya sampai kedaluwarsa.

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

### Authentication and API (setup required)

`login.html` uses Firebase Authentication Email/Password. Fill `firebase-config.js` with the Web app `apiKey` and `appId` from Firebase Console; this browser config is not a service-account secret. Add your production and local development domains under Authentication → Settings → Authorized domains.

The TypeScript API under `api/books/` verifies Firebase ID tokens with Firebase Admin and issues temporary URLs for private PDF uploads/downloads in R2. Store server credentials only in Vercel Project → Settings → Environment Variables: `FIREBASE_SERVICE_ACCOUNT_JSON`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, and `R2_BUCKET_NAME`. Never put server credentials in browser JavaScript or Git. Downloads currently allow only the file owner; there is no public catalog, moderation, or metadata index yet. For browser uploads, configure R2 bucket CORS to allow your site origin and `PUT`.

The backend is not ready for use until Firebase and R2 configuration, npm dependencies, and Vercel environment variables are completed. R2 presigned URLs are temporary bearer links; anyone holding one can use it until expiration.

### Contributions and copyright

Pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow in Indonesian and English. Do not submit books, covers, photos, or other third-party material unless you have the right to redistribute it and can provide the applicable license or permission. Educational intent, free access, or an “Open Access” label alone does not establish redistribution rights.

### License

The MIT License applies to this project's source code only. It does not license books, covers, photos, logos, trademarks, or third-party materials. See [LICENSE](LICENSE) and the [Disclaimer](disclaimer.html).
