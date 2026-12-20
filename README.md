# Vorynex Library

**Bahasa:** [Indonesia](#indonesia) · [English](#english)

<a id="indonesia"></a>
## Indonesia

Vorynex Library adalah prototipe perpustakaan digital berbasis HTML, CSS, dan JavaScript. Katalog, statistik, akun, aktivitas komunitas, AI, dan pembayaran yang terlihat pada antarmuka adalah contoh tampilan dan belum menjadi layanan publik aktif. Seluruh halaman saat ini tersedia dalam Bahasa Indonesia; README dan panduan kontribusi disediakan dalam Bahasa Indonesia dan English agar kontributor internasional dapat mulai mengenal proyek ini.

[![Discord](https://img.shields.io/badge/Discord-Gabung%20ke%20komunitas-5865F2?logo=discord&logoColor=white)](https://discord.gg/SUzVE299Y)

Bergabunglah dengan komunitas Discord Vorynex Library untuk berbincang, berbagi masukan, dan mengikuti perkembangan proyek.

### Membaca PDF lokal

Halaman Baca Buku dapat membuka PDF dari perangkat, menggambar halaman, dan mengekstrak teks di browser dengan PDF.js. Berkas tetap di browser dan tidak dikirim ke server oleh aplikasi. PDF.js dimuat dari jsDelivr sehingga koneksi internet diperlukan. File hasil scan tanpa lapisan teks mungkin tidak bisa diekstrak; OCR belum tersedia.

### Menjalankan lokal

1. Clone repository ini.
2. Jalankan server statis, misalnya `python -m http.server 5501`, atau gunakan ekstensi Live Server.
3. Buka `http://localhost:5501`.

Tidak ada proses build. Halaman berada di folder utama.

### Autentikasi dan penyimpanan (status prototipe)

#### Login Firebase

`login.html` menyediakan pendaftaran dan login dengan email/kata sandi, login Google, verifikasi email, serta permintaan reset kata sandi. Isi `firebase-config.js` dengan konfigurasi aplikasi Web dari Firebase Console. `apiKey` dan `appId` adalah konfigurasi client yang memang digunakan browser, bukan kredensial service account; batasi penggunaan API key jika memungkinkan dan daftarkan domain situs di **Firebase Console → Authentication → Settings → Authorized domains**.

#### API unggah dan unduh privat

Endpoint TypeScript berada di `api/books/` dan memakai Firebase Admin untuk memverifikasi Firebase ID token, serta Cloudflare R2 melalui API S3. Implementasi endpoint saat ini:

- `POST /api/books/upload-url` memerlukan sesi login dan email terverifikasi. Endpoint hanya menerima PDF dan memeriksa ukuran yang dilaporkan klien, dari 1 byte sampai 50 MB. Berkas diarahkan ke jalur milik UID pengguna. URL unggah sementara berlaku 60 detik.
- `GET /api/books/download-url?key=...` hanya membuat URL untuk berkas pada jalur UID pengguna yang sedang login. URL unduh sementara berlaku 120 detik.

**Batas status saat ini:** endpoint tersebut sudah ada, tetapi halaman unggah dan pembaca belum terhubung ke alur API ini. Halaman pembaca masih dapat membuka PDF lokal di browser. Belum ada penyimpanan metadata buku, daftar file cloud, katalog publik, berbagi buku, moderasi, atau pemeriksaan pasca-unggah. Karena itu, API ini belum menjadi layanan perpustakaan cloud yang siap dipakai publik.

#### Konfigurasi server

Simpan variabel berikut hanya di **Vercel Project → Settings → Environment Variables** atau di berkas environment lokal yang tidak dilacak Git:

- `FIREBASE_SERVICE_ACCOUNT_JSON` — JSON service account Firebase untuk server.
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` — akun, kredensial, dan nama bucket R2.

Jangan masukkan service account, access key, secret, token, atau berkas `.env` ke JavaScript browser maupun repository. Untuk unggah langsung dari browser, konfigurasi CORS bucket R2 agar mengizinkan origin situs dan metode `PUT`; request unggah harus memakai `Content-Type: application/pdf`.

URL bertanda tangan R2 adalah **bearer link**: siapa pun yang memegang URL dapat menggunakannya sampai masa berlakunya habis. Jangan bagikan atau catat URL tersebut di tempat publik. Batas 50 MB saat ini memeriksa ukuran yang dikirim klien ketika meminta URL; verifikasi ukuran objek setelah unggah belum tersedia.

### Kontribusi dan hak cipta

Pull request dipersilakan. Baca [CONTRIBUTING.md](CONTRIBUTING.md) (tersedia dalam Bahasa Indonesia dan English). Jangan mengirim berkas buku, sampul, foto, atau materi pihak ketiga kecuali Anda memiliki hak untuk mendistribusikannya dan dapat menunjukkan lisensi/izin yang sesuai. Tujuan pendidikan, akses gratis, atau label “Open Access” saja tidak membuktikan izin distribusi.

### Lisensi

Kode sumber Vorynex Library dilisensikan di bawah GNU Affero General Public License versi 3 saja (**AGPL-3.0-only**). Anda tetap boleh menggunakan, menyalin, memodifikasi, dan mem-fork kode dengan mengikuti lisensi. Jika versi yang dimodifikasi dijalankan sebagai layanan jaringan, AGPL mewajibkan pengguna layanan mendapat akses ke kode sumber versi tersebut. Lihat [LICENSE](LICENSE).

Perubahan lisensi ini berlaku untuk versi sejak perubahan lisensi. Riwayat versi yang sebelumnya diterbitkan dengan MIT tetap tersedia dengan ketentuan MIT aslinya. AGPL hanya mencakup kode proyek; lisensi ini tidak memberikan hak atas buku, sampul, foto, logo, merek, atau materi pihak ketiga. Baca juga [Disclaimer](disclaimer.html) dan aturan kontribusi.

<a id="english"></a>
## English

Vorynex Library is a digital library **prototype** built with HTML, CSS, and JavaScript. Catalog entries, statistics, accounts, community activity, AI, and payment screens are illustrative UI samples; they are not active public services. The current website interface is Indonesian; the README and contribution guide are bilingual to help international contributors get started.

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/SUzVE299Y)

Join the Vorynex Library Discord community to connect, share feedback, and follow project updates.

### Read local PDFs

The Read Book page can open a PDF from your device, render its pages, and extract text in the browser using PDF.js. The app does not send the file to its server. PDF.js is loaded from jsDelivr, so an internet connection is required. Scanned PDFs without a text layer may not yield extractable text; OCR is not available.

### Run locally

1. Clone this repository.
2. Start a static server, for example `python -m http.server 5501`, or use the Live Server editor extension.
3. Visit `http://localhost:5501`.

There is no build step. HTML pages are in the repository root.

### Authentication and storage (prototype status)

#### Firebase sign-in

`login.html` provides email/password registration and sign-in, Google sign-in, email verification, and password-reset requests. Fill `firebase-config.js` with the Web app configuration from Firebase Console. `apiKey` and `appId` are client configuration used in the browser, not service-account credentials; restrict the API key where possible and add your site domain under **Firebase Console → Authentication → Settings → Authorized domains**.

#### Private upload and download API

The TypeScript endpoints under `api/books/` use Firebase Admin to verify Firebase ID tokens and Cloudflare R2 through its S3 API. Current endpoint behavior:

- `POST /api/books/upload-url` requires a signed-in user with a verified email. It accepts PDFs and checks the client-reported size (1 byte to 50 MB). Files are assigned to a path scoped to the user's UID. The temporary upload URL expires after 60 seconds.
- `GET /api/books/download-url?key=...` issues a URL only for a file under the signed-in user's UID path. The temporary download URL expires after 120 seconds.

**Current limitation:** the endpoints exist, but the upload and reader pages are not yet connected to this API flow. The reader can still open local PDFs in the browser. There is no book metadata storage, cloud file listing, public catalog, book sharing, moderation, or post-upload verification yet. This is not yet a public-ready cloud library service.

#### Server configuration

Store these variables only in **Vercel Project → Settings → Environment Variables** or in a local environment file excluded from Git:

- `FIREBASE_SERVICE_ACCOUNT_JSON` — Firebase service-account JSON for server-side use.
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` — R2 account, credentials, and bucket name.

Never put service accounts, access keys, secrets, tokens, or `.env` files in browser JavaScript or the repository. For direct browser uploads, configure the R2 bucket CORS policy to allow your site origin and the `PUT` method; upload requests must use `Content-Type: application/pdf`.

R2 presigned URLs are **bearer links**: anyone holding a URL can use it until it expires. Do not share or publish these URLs. The current 50 MB limit checks the size reported by the client when requesting an upload URL; object size is not verified after upload.

### Contributions and copyright

Pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow in Indonesian and English. Do not submit books, covers, photos, or other third-party material unless you have the right to redistribute it and can provide the applicable license or permission. Educational intent, free access, or an “Open Access” label alone does not establish redistribution rights.

### License

Vorynex Library source code is licensed under the GNU Affero General Public License version 3 only (**AGPL-3.0-only**). You may use, copy, modify, and fork the code under its terms. If you run a modified version as a network service, AGPL requires users of that service to be offered access to its corresponding source code. See [LICENSE](LICENSE).

This license change applies to versions from the change onward. Earlier revisions published under MIT remain available under their original MIT terms. AGPL covers the project code only; it does not grant rights to books, covers, photos, logos, trademarks, or third-party materials. Also read the [Disclaimer](disclaimer.html) and contribution rules.
