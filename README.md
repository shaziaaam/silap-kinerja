# skp-app

Aplikasi web pencatatan observasi cuaca dan bukti dukung Sasaran Kinerja Pegawai (SKP)
untuk Stasiun Klimatologi Jawa Tengah (BMKG).

Pengamat mengisi observasi per slot jam (form meniru tab FDIH BMKGSoft v2), foto bukti
berstempel geotag diambil pada slot 07.00 dan 17.00 WIB, penyelia memvalidasi dan meng-ACC
per triwulan, lalu aplikasi menghasilkan PDF laporan per slot dan PDF triwulan (SKP).

## Stack

- Laravel 13 (PHP 8.3 atau lebih baru)
- Inertia.js + React, Tailwind CSS, Vite
- MySQL 8 (produksi) / SQLite (development dan testing)
- DomPDF untuk PDF; GD + FreeType untuk gambar laporan shift
- Penyimpanan foto: disk lokal atau Google Drive

## Memulai (development)

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
# buat database (mis. `skp`) dan sesuaikan DB_* di .env
php artisan migrate:fresh --seed
npm run dev          # terminal 1
php artisan serve    # terminal 2
php artisan queue:work   # terminal 3, memindahkan foto ke Google Drive
```

Akun awal dibuat oleh seeder (password awal `password123`, wajib diganti saat login pertama):
admin `A001`, penyelia `P001`, pengamat `P002` s.d. `P007`.

Di Windows/XAMPP yang PHP-nya masih 8.2, salin `serve.bat.example` menjadi `serve.bat`,
sesuaikan path PHP 8.3, lalu jalankan `serve.bat` (server) atau `serve.bat test` (tes).

## Tes

```bash
php artisan test
```

## Penyimpanan foto dan Google Drive

Atur `PHOTO_DISK` di `.env`: `local` (development) atau `drive`. Foto selalu masuk disk privat
dulu, lalu job antrean memindahkannya ke Drive.

Dua jalur autentikasi (OAuth didahulukan bila ketiganya terisi):

1. **Service Account + Shared Drive instansi** (produksi).
2. **OAuth akun pribadi / My Drive** (percobaan), cakupan `drive.file`. Isi
   `GOOGLE_DRIVE_CLIENT_ID` dan `GOOGLE_DRIVE_CLIENT_SECRET`, lalu jalankan
   `php get-token.php` untuk membuat refresh token. Selama OAuth consent screen berstatus
   Testing, token habis tiap 7 hari: ulangi `php get-token.php`.

Periksa koneksi: `php artisan skp:cek-drive`. Foto yang tertahan diunggah otomatis oleh
`skp:unggah-foto-tertunda` (dijadwalkan tiap jam).

Jangan menulis secret di kode, commit, atau chat. `.env` dan `storage/app/*` sudah di-ignore git.

## Struktur singkat

| Lokasi | Isi |
| :--- | :--- |
| `app/Services/` | Aturan fisika (`ObservationRules`), PDF (`SkpPdfBuilder`, `PdfPhotoService`), gambar laporan, penyimpanan foto dan Google Drive |
| `config/skp.php` | Aturan fisika, batas AWS, geotag, template gambar laporan |
| `resources/js/` | Halaman Inertia (`Pages`), komponen (`Components`), aturan form (`lib/observationRules.js`) |
| `resources/views/pdf/` | Template PDF per slot dan triwulan |
| `docs/` | PRD, daftar parameter, panduan desain, konfigurasi deploy |

## Dokumen

- `AGENTS.md`: konvensi proyek dan keputusan desain (baca sebelum mengubah kode)
- `docs/prd.md`, `docs/parameter-pengamatan.md`, `docs/grand-design.md`
