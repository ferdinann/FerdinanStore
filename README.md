# FerdinanStore

Panduan ini menjelaskan cara menjalankan aplikasi pada mesin lokal, teknologi yang digunakan, versi yang direkomendasikan, dan informasi penting lainnya.

Deskripsi singkat

Proyek ini berisi aplikasi web. Dokumen ini fokus pada langkah-langkah menjalankan dan menyebarkan aplikasi serta informasi yang sering dibutuhkan oleh pengembang.

Teknologi dan versi yang direkomendasikan

- Node.js: 18.x (LTS) atau lebih baru
- npm: 9.x atau lebih baru (atau yarn sebagai alternatif)
- Periksa package.json untuk versi dependensi spesifik yang dipakai proyek ini

Persiapan lingkungan

1. Pastikan Node.js dan npm terpasang:
   - Cek versi: `node -v` dan `npm -v`
2. Kloning repositori:
   - `git clone https://github.com/ferdinann/FerdinanStore.git`
   - `cd FerdinanStore`
3. Salin file environment contoh jika tersedia:
   - Jika ada `.env.example`, jalankan: `cp .env.example .env.local`
   - Jika tidak ada, buat file `.env.local` pada root proyek dan isi variabel lingkungan yang dibutuhkan.

Catatan tentang variabel lingkungan

- Isi variabel lingkungan sesuai kebutuhan aplikasi. Contoh umum yang mungkin diperlukan:
  - PORT (contoh: 3000)
  - DATABASE_URL (jika aplikasi membutuhkan database)
  - API_KEY atau kunci layanan lain yang digunakan oleh proyek
- Jangan memasukkan informasi sensitif ke repositori publik.

Instalasi dan menjalankan secara lokal

1. Pasang dependensi:
   - `npm install`
2. Menjalankan dalam mode pengembangan:
   - `npm run dev`
   - Aplikasi biasanya dapat diakses di `http://localhost:3000` atau pada port yang ditentukan di variabel lingkungan.
3. Menjalankan build produksi:
   - `npm run build`
   - Setelah proses build selesai: `npm start` (atau sesuai skrip di package.json)

Memeriksa skrip yang tersedia

- Lihat bagian "scripts" di package.json untuk daftar perintah yang disediakan (mis. dev, build, start, test, lint).

Pengujian

- Jika proyek memiliki tes, jalankan: `npm test`
- Jika tidak ada skrip testing, ikuti dokumentasi internal atau komentar dalam kode untuk petunjuk menjalankan test.

Menyebarkan (deployment) — tip umum

- Gunakan Node.js versi sama dengan yang dipakai saat build (disarankan Node.js 18.x LTS).
- Set environment variable pada server produksi (mis. NODE_ENV=production, PORT, DATABASE_URL, dsb.).
- Untuk proses manager: gunakan PM2, systemd, atau layanan hosting seperti Vercel/Render/Heroku sesuai kebutuhan.
- Jika front-end statis, pastikan assets dibangun (`npm run build`) dan di-serve oleh web server atau hosting yang sesuai.

Troubleshooting umum

- Jika terjadi error saat instalasi: hapus `node_modules` dan file lock (`package-lock.json` atau `yarn.lock`) lalu jalankan `npm install` lagi.
- Jika port sudah terpakai: ubah nilai PORT di `.env.local` atau hentikan proses yang memakai port tersebut.
- Jika ada kesalahan saat runtime, periksa log konsol untuk pesan error dan cek konfigurasi lingkungan.

Kontribusi

- Terima kasih atas kontribusinya. Untuk kontribusi kecil: buat branch baru, lakukan perubahan, dan buka pull request dengan deskripsi perubahan.
- Sertakan deskripsi singkat dan langkah reproduksi bila perubahan memperbaiki bug.

Informasi lisensi dan kontak

- Periksa file LICENSE di repositori untuk detail lisensi.
- Penanggung jawab / pembuat: ferdinann

Catatan terakhir

- README ini ditulis untuk memudahkan pengembang lain menjalankan proyek ini secara lokal. Periksa file konfigurasi (package.json, .env.example) untuk informasi paling akurat tentang dependensi dan variabel lingkungan.
