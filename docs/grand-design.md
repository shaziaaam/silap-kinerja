# Grand Design & System Color Palette — skp-app
**Stasiun Klimatologi Jawa Tengah — BMKG**

Dokumen ini berisi panduan resmi *grand design*, skema warna (*color palette*), prinsip UI/UX, serta konvensi komponen visual untuk aplikasi **skp-app**.

---

## 1. Identitas Visual, Palet Warna, dan Tipografi

Palet didefinisikan di `tailwind.config.js` (`brand` dan `bmkg`) dan dipakai konsisten di landing page, halaman login, dan aplikasi. Nuansanya biru langit khas BMKG, bersih, dengan banyak ruang putih.

| Peran | Kode | Penggunaan |
| :--- | :--- | :--- |
| **Biru tua (`brand.dark` / `bmkg-800`)** | `#102B4E` | Judul, teks utama landing/login, latar footer |
| **Biru aksen (`brand.accent` / `bmkg-500`)** | `#168BC5` | Tautan, ikon, aksen, ujung gradien tombol utama |
| **Biru aksen gelap (`brand.accentDark` / `bmkg-600`)** | `#0F6C9E` | Hover dan keadaan aktif |
| **Biru langit (`brand.sky` / `bmkg-50`)** | `#EAF6FF` | Latar lembut bagian halaman dan kartu |
| **Biru langit lembut (`brand.skySoft` / `bmkg-100`)** | `#D6ECFB` | Latar sekunder dan penanda |
| **Garis (`brand.border`)** | `#D3E6F4` | Border kartu dan pemisah |
| **Teks (`brand.text`) / teks redup (`brand.muted`)** | `#2B3F5C` / `#4B5F7A` | Isi dan keterangan |
| **Slate (Tailwind)** | `slate-50` s.d. `slate-900` | Teks, border, dan latar netral di dashboard dan tabel |

Warna status memakai skala Tailwind: **sky** untuk Shift Pagi, **amber** untuk Shift Siang dan peringatan, **emerald** untuk disetujui/berhasil, **rose** untuk revisi dan kesalahan validasi.

**Tipografi (antarmuka):** `Inter` untuk seluruh teks (dimuat dari Google Fonts di `resources/views/app.blade.php`) dan `IBM Plex Mono` untuk angka/kode.

**Tipografi (PDF):** `Inter` (Regular, Bold, Italic dari `resources/fonts/`) untuk kop, judul, dan isi PDF per jam dan PDF triwulan; teks PDF berwarna hitam. **Gambar laporan shift** memakai Poppins (SemiBold, Medium, Regular) lewat GD + FreeType.

---

## 2. Tata Letak dan Komponen Navigasi

- **Sidebar** (`resources/js/Components/Sidebar.jsx`) menjadi navigasi utama dan menyesuaikan peran: Dashboard, Riwayat Observasi, Input Observasi (pengamat), Antrean Validasi (penyelia/admin), Laporan Triwulan, Profil Saya, Kelola Pengguna, dan Kelola Alat (admin).
- **Jam realtime WIB dan UTC** ditampilkan di sidebar (`SidebarClock`) dan di topbar pada layar kecil (`TopbarClock`).
- Tombol aksi utama berbentuk pill dengan gradien biru; kartu memakai sudut membulat dan bayangan lembut.
- Animasi masuk memakai `framer-motion` pada landing page.

---

## 3. Struktur Tabel Riwayat Observasi Cuaca (Kemudahan Bukti SKP)

Tabel dibuat ringkas dan fokus pada pembuktian SKP & pengawasan operasional:
1. **Tanggal & Jam:** Tanggal dan jam pengamatan (WIB / UTC).
2. **Shift Observasi:**
   - **Shift Pagi:** 07:00 WIB s.d. 15:00 WIB.
   - **Shift Siang:** 15:00 WIB s.d. 22:00 WIB.
3. **Pengamat (Penginput):** Nama Petugas & NIP Pengamat.
4. **Foto Watermark:** Link akses foto bukti dukung ber-watermark lokasi & timestamp.
5. **Status Approval:** Status persetujuan Supervisor (Approved / Menunggu Validasi / Revisi).

---

## 4. Logo Resmi & Komponen Brand

- **Logo:** `/images/brand/logo.png` (halaman gelap, login, ikon situs) dan `/images/brand/logo-hitam.webp` (sidebar dan landing). Kop PDF memakai `bmkg-kop.jpg`, dengan `bmkg.png` dan `logo.png` sebagai cadangan.
- **Nama Aplikasi:** `skp-app` (Sasaran Kinerja Pegawai, Stasiun Klimatologi Jawa Tengah BMKG).

---

*Dokumen ini menjaga konsistensi visual pada proyek skp-app. Bila kode berubah, sesuaikan dokumen ini.*
