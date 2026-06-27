# ☕ DiaryWarkop

> **Platform geo-sosial interaktif untuk menjelajahi & berbagi momen kopi terbaik di Banda Aceh — Kota Kopi Indonesia.**

![DiaryWarkop](https://img.shields.io/badge/DiaryWarkop-Banda%20Aceh%20Kopi%20Hub-d97706?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xNyA4aDFhNCA0IDAgMCAxIDAgOGgtMSIvPjxwYXRoIGQ9Ik0zIDhoMTF2OWEzIDMgMCAwIDEtMyAzSDZhMyAzIDAgMCAxLTMtM1oiLz48bGluZSB4MT0iNiIgeTE9IjIiIHgyPSI2IiB5Mj0iNCIvPjxsaW5lIHgxPSIxMCIgeTE9IjIiIHgyPSIxMCIgeTI9IjQiLz48bGluZSB4MT0iMTQiIHkxPSIyIiB4Mj0iMTQiIHkyPSI0Ii8+PC9zdmc+)
![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet.js-Map%20Engine-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 🌟 Tentang DiaryWarkop

**DiaryWarkop** adalah aplikasi web geo-sosial berbasis rute (React Router) yang memungkinkan pengguna untuk:

- 🗺️ **Menjelajahi** warung kopi legendaris di Banda Aceh melalui peta interaktif dark-mode kustom
- 📖 **Membaca** cerita & ulasan nyata dari pengunjung warkop lainnya
- 📸 **Berbagi** momen kopi — foto, rating Sanger, dan cerita pengalaman
- 📍 **Verifikasi kehadiran** via GPS (Haversine formula, radius 150m)
- 🏆 **Menilai kopi** menggunakan sistem unik **Sanger Meter** (☕ 1–5 Biji Kopi)
- 👑 **Admin Mode** — sistem otorisasi passcode keypad digital untuk pendaftaran warkop baru
- 🌟 **Tampilan Welcome 3D** — landing page interaktif dengan model 3D cangkir kopi dan biji kopi drifting

---

## ✨ Fitur Utama

### 🌟 Tampilan Welcome 3D Interaktif (`#/welcome`)
- Menampilkan model **3D Coffee Cup** yang dibuat sepenuhnya dengan HTML/CSS 3D perspective (`preserve-3d`) dan animasi rotasi melayang 120 FPS.
- Partikel **Drifting Coffee Beans** di latar belakang bergerak dalam paralaks ruang 3D, menciptakan sambutan visual yang mewah bagi pengguna pertama.
- Menampilkan statistik dinamis jumlah warkop terdaftar dan diary cerita komunitas yang ditarik dari database lokal.

### 🗺️ Peta Interaktif & Pencarian (`#/explore`)
- Peta **CartoDB Dark Matter** yang direcolor menjadi tema Midnight-Indigo dengan garis jalan neon gold dan area perairan violet.
- **Custom marker** berbentuk pin kopi yang menyala (glowing gold) berdasarkan rating Sanger warkop.
- Tanpa atribusi Leaflet/OSM eksternal di sudut layar untuk kerapihan visual web.
- Sidebar yang secara dinamis menciut menjadi **Bottom Sheet** (gaya Apple/Google Maps) ketika diakses via perangkat handphone, menjaga responsivitas maksimal.

### 📖 Rute Detail Full-Page Tanpa Peta (`#/warkop/:id`)
- Peta disembunyikan sepenuhnya ketika warkop diklik, memuat detail secara bersih, luas, dan berfokus pada cover warkop, menu, serta feed ulasan.
- Mengatur tinggi cover gambar warkop secara responsif (`180px` di HP, `320px` di laptop) sehingga gambar cover estetik resolusi tinggi tetap tajam dan proporsional.
- Kategori ulasan terbagi atas 4 tab interaktif: **Cerita**, **Menu**, **Galeri**, dan **Info**.

### ☕ Sanger Meter System
- Rating 1–5 berbasis ulasan komunitas untuk menilai orisinalitas sanger (kopi susu khas Aceh).
- **Gauge Bar** bergradasi emas neon (visual premium) di halaman detail warkop.
- Indikator dinamis tingkat kepuasan rasa sanger: *Biasa → Legendaris*.

### 📍 Verified Check-In
- Deteksi koordinat GPS otomatis menggunakan **Haversine Formula**.
- Memberikan badge **"✓ Pengunjung Terverifikasi"** (hijau pulsing) jika user berada dalam radius 150m dari titik warkop.
- Memberikan badge **"Pengunjung Virtual"** jika posting dari luar area lokasi.

### 📸 Upload Foto Cerdas
- Mengintegrasikan **client-side image compression** via `browser-image-compression`.
- Mengompres foto secara otomatis sebelum disimpan (e.g. dari 10MB → < 150KB) untuk efisiensi penyimpanan database.
- Menyajikan info penghematan kompresi secara real-time (e.g. `Hemat 97%`).

### 👑 Panel Otoritas Admin (`#/admin`)
- Otentikasi admin aman menggunakan passcode lokal **`sanger2026`**.
- Keypad digital melingkar (*vault PIN container*) yang responsif dengan efek visual shake dan warna merah menyala jika sandi salah dimasukkan.
- Panel admin dashboard untuk memantau, menghapus warkop yang melanggar ketentuan, atau navigasi ke rute pendaftaran warkop baru (`#/admin/add`).

---

## 🗂️ Struktur Proyek

Aplikasi dirancang dengan pemisahan berkas halaman yang modular:

```
DiaryWarkop/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx         # Header atas (search query, stats, link Admin)
│   │   │   └── Sidebar.jsx        # Bottom sheet / sidebar list warkop & filters
│   │   ├── map/
│   │   │   └── InteractiveMap.jsx # Peta Leaflet kustom indigo & penunjuk koordinat
│   │   ├── ui/
│   │   │   ├── Button.jsx         # Tombol UI reusable
│   │   │   ├── Input.jsx          # Input form reusable
│   │   │   ├── Modal.jsx          # Modal overlay glassmorphism
│   │   │   └── Rating.jsx         # Bintang sanger indicator
│   │   └── warkop/
│   │       ├── AddWarkopForm.jsx  # Form isian warkop baru (admin)
│   │       ├── DiaryFeed.jsx      # Feed ulasan komunitas
│   │       ├── DiaryForm.jsx      # Form input diary, GPS locator, & image compressor
│   │       ├── WarkopCard.jsx     # Card item warkop untuk list explorer
│   │       └── WarkopDetail.jsx   # Panel detail warkop dengan badges & 4 tabs info
│   ├── pages/
│   │   ├── Welcome.jsx            # [Welcome] Rute selamat datang dengan animasi 3D
│   │   ├── MapExplore.jsx         # [Explore] Rute dashboard peta utama & list sidebar
│   │   ├── WarkopDetailView.jsx   # [Detail] Rute detail warkop (Peta disembunyikan)
│   │   ├── AdminDashboard.jsx     # [Admin] Vault Keypad & Kontrol Manajemen
│   │   └── AddWarkopView.jsx      # [Add] Rute pendaftaran warkop baru
│   ├── services/
│   │   └── db.js                  # Service database lokal terenkripsi di localStorage
│   ├── App.jsx                    # Root Router deklarasi rute URL
│   ├── index.css                  # Variabel tema, keyframe 3D, overrides leaflet
│   └── main.jsx                   # Entry point React
├── index.html                     # SEO meta tags & favicon
├── package.json
└── vite.config.js
```

---

## 🏪 Data Warkop Bawaan (Banda Aceh)

| # | Nama Warkop | Lokasi | Sanger Meter |
|---|-------------|--------|--------------|
| 1 | **Warkop Solong** | Ulee Kareng | ☕☕☕☕☕ 4.8 |
| 2 | **Dhapu Kupi** | Simpang Lima (24 Jam) | ☕☕☕☕½ 4.5 |
| 3 | **Warkop Chek Yuke** | Peunayong | ☕☕☕☕☕ 4.9 |
| 4 | **Kupi Khop Dek Jal** | Batoh | ☕☕☕☕ 4.4 |
| 5 | **Warkop Cut Nun** | Lamteh, Ulee Kareng | ☕☕☕☕½ 4.6 |

---

## 🛠️ Tech Stack

| Teknologi | Kegunaan |
|-----------|----------|
| **React 19** | UI Library |
| **Vite 8** | Build tool & dev server |
| **React Router v7** | Client-side routing (`HashRouter`) |
| **Leaflet.js** | Interactive map engine |
| **CartoDB Dark Matter** | Dark mode tile layer |
| **Lucide React** | Premium SVG icon library |
| **browser-image-compression** | Client-side photo optimizer |
| **localStorage** | Persistent local database |
| **Google Fonts** | Space Grotesk + Inter typography |

---

## 🚀 Cara Menjalankan Lokal

### Prasyarat
- **Node.js** v18 atau lebih baru
- **npm** v9 atau lebih baru

### Instalasi

```bash
# 1. Clone repository
git clone https://github.com/Iqbalo0/DiaryWarkop.git

# 2. Masuk ke folder proyek
cd DiaryWarkop

# 3. Install dependencies
npm install

# 4. Jalankan development server
npm run dev
```

Buka browser dan akses: **[http://localhost:5174](http://localhost:5174)**

### Build untuk Produksi

```bash
npm run build
npm run preview
```

---

## 🔐 Admin Mode

Untuk mendaftarkan warkop baru ke dalam sistem:

1. Klik ikon **🔒 Kunci** di sudut kanan atas Navbar.
2. Masukkan kode akses: **`sanger2026`** menggunakan Keypad.
3. Klik **"Buka Akses"** — badge emas **Admin Mode** akan menyala di Navbar.
4. Pergi ke dashboard peta `#/explore`, lalu **klik titik koordinat mana saja pada peta** untuk membuka rute pendaftaran warkop baru.
5. Isi nama, alamat, deskripsi, dan fasilitas → **Simpan**.

---

## 👨‍💻 Developer

Dibuat dengan ☕ dan ❤️ untuk **Banda Aceh — Kota Kopi Indonesia**.

> *"Di setiap cangkir kopi Aceh, tersimpan cerita yang layak untuk diceritakan."*

---

<div align="center">
  <strong>DiaryWarkop</strong> · Banda Aceh Kopi Hub<br/>
  <sub>⭐ Jika proyek ini bermanfaat, berikan bintang di GitHub!</sub>
</div>
