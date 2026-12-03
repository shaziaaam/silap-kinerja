# skp-app — Project Instructions

Aplikasi web pencatatan observasi cuaca & bukti dukung SKP untuk Stasiun Klimatologi Jawa Tengah (BMKG).

**Baca dokumen acuan utama sebelum mengerjakan tugas apa pun di proyek ini:**
- `D:\revisi skp-app\revisi-skp-app.md` (Catatan Revisi versi bersih, acuan tertinggi)
- `D:\revisi skp-app\tugas-revisi-skp-app.md` (Daftar Tugas Revisi)
- Foto layar form nasional BMKGSoft v2 (tab FDIH) di folder yang sama, acuan tata letak PDF per slot
- `docs/prd.md` dan `docs/parameter-pengamatan.md`

## Stack

- Backend: Laravel (PHP 8.3+)
- Frontend: Inertia.js + React — **bukan** Vue, **bukan** Next.js terpisah
- Database: MySQL 8 (produksi) / SQLite (development & testing)
- Generate PDF: Blade view di `resources/views/pdf/` via DomPDF (WebP dikonversi ke JPEG saat render)
- Gambar Laporan: Template GD + FreeType (Desain B, tanpa Chromium)
- Auth: NIP atau email + password, registrasi publik dimatikan, akun dibuat lewat seeder / Kelola Pengguna
- Queue: driver `database`; cron `schedule:run` menjalankan `skp:unggah-foto-tertunda` tiap jam

## Konvensi proyek (jangan menyimpang tanpa alasan)

- **Foto:** Hanya 2 kali sehari pada slot **07.00 WIB** (shift pagi) dan **17.00 WIB** (shift siang). Slot jam lain tanpa field foto.
- **Approval:** Penyelia meng-ACC **hanya per triwulan** per pegawai. Aksi per entri observasi hanya untuk mengembalikan dengan catatan revisi. ACC triwulan diblokir jika pegawai masih memiliki observasi berstatus revisi (`revision`). Setelah ACC data terkunci untuk semua peran; hanya admin yang membuka kunci (alasan wajib, tercatat di `rekap_skp_triwulan`).
- **Hak akses:** ditegakkan di server dengan middleware `role` di `routes/web.php` (`role:penyelia`, `role:admin`, ...). Menyembunyikan menu di Sidebar saja tidak cukup.
- **Validasi fisika & rumus:** satu sumber aturan di `config/skp.php` (`aturan_fisika`, `batas_aws`), dijalankan server oleh `App\Services\ObservationRules` dan dicerminkan form oleh `resources/js/lib/observationRules.js`. Field dihitung app selalu dihitung ulang di server. Ubah keduanya bersamaan.
- **Google Drive (dua jalur):** (1) Service Account + Shared Drive instansi untuk produksi; (2) OAuth akun pribadi (My Drive) untuk percobaan, dipakai bila `GOOGLE_DRIVE_CLIENT_ID`, `GOOGLE_DRIVE_CLIENT_SECRET`, dan `GOOGLE_DRIVE_REFRESH_TOKEN` terisi (didahulukan atas Service Account). Jalur OAuth memakai cakupan `drive.file`: aplikasi hanya melihat file dan folder yang ia buat sendiri, jadi biarkan `GOOGLE_DRIVE_FOLDER_ID` kosong agar folder induk dibuat otomatis. Refresh token dibuat dengan `php get-token.php` (membaca client ID dan secret dari `.env`, menulis token ke `.env`). Selama OAuth consent screen berstatus Testing, refresh token habis tiap 7 hari: ulangi `php get-token.php`. Periksa koneksi dengan `php artisan skp:cek-drive`. Foto yang tertahan saat koneksi putus tetap di server dan diunggah otomatis oleh `skp:unggah-foto-tertunda`. Jangan menulis secret di kode atau chat.
- **Penyimpanan Foto:** `PhotoStorageInterface` (`PHOTO_DISK=local` untuk development, `drive` ke Shared Drive instansi via Service Account). Foto selalu masuk disk privat dulu (`foto_observasi/tahun/bulan/tanggal`), lalu job `UploadObservationPhoto` memindahkannya ke Drive. Jangan menautkan foto langsung; selalu lewat rute `observations.photo`.
- **Tanggal:** hindari `MONTH()`/`QUARTER()` dan `whereBetween` inklusif pada kolom `tanggal` (SQLite menyimpan `Y-m-d 00:00:00`); pakai rentang setengah-terbuka `>= awal` dan `< awal berikutnya`, atau `whereDate`.
- **Form Nasional FDIH:** Kartu 1–7 (AGM1B: 07.30, 13.30, 17.30 WIB). Kartu 8 (jam penuh 07.00–22.00 dan harian 07.00 WIB). Field yang tampil ditentukan `jadwal_baca` tiap parameter (sama di form dan PDF), jadi jadwal bisa diubah di Kelola Alat tanpa mengubah kode. Nilai 9999 dicetak untuk data tidak diukur / nonaktif. PDF per slot meniru tata letak layar FDIH.
- **Laporan:** hanya PDF per slot dan PDF triwulan (SKP). Laporan bulanan dan CSV ditiadakan. Pengamat hanya PDF miliknya; penyelia/admin PDF semua pegawai dan ZIP semua pegawai.
- **Input observasi:** hanya pengamat (`role:pengamat`), satu observasi per slot per tanggal untuk seluruh stasiun, tanggal tidak boleh melewati hari ini.
- **Dihapus:** Modul Fenologi dihapus total, kelembapan tanah dihapus, peringatan baterai AWS dibatalkan.
- **Geotag foto:** gaya kamera geotag umum, tanpa label lokasi statis: peta kecil, nama tempat + alamat (reverse geocoding, `config/skp.php` → `geotag`), Lat, Long, Plus Code (dihitung offline), tanggal-jam GMT +07:00. Tanpa koordinat cadangan; GPS mati ditulis "Lokasi GPS tidak tersedia". Galeri hanya untuk keadaan darurat: lokasi dan waktu saat diunggah, ditandai "Foto dari galeri" (`foto_sumber = galeri`). Kode di `resources/js/Components/WatermarkCamera.jsx`.

## Build & test

- `composer install`
- `npm install`
- `php artisan migrate:fresh --seed` (setelah mengubah parameter: `php artisan db:seed --class=InstrumentSeeder`, aman diulang)
- `npm run build` / `npm run dev`
- `php artisan test`
- `php artisan skp:cek-drive` (cek koneksi Google Drive dan foto yang menunggu unggah)
- PHP minimal 8.3 (Laravel 13 dan PHPUnit 12); di Windows/XAMPP yang masih PHP 8.2 jalankan lewat `serve.bat` (salin `serve.bat.example` menjadi `serve.bat` lalu sesuaikan path PHP 8.3; berkas itu di-ignore git)