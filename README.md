# Personal Digital CV — Salsabila Athania Dewi

Website **Personal Digital CV** interaktif dan responsif yang dibangun untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** menggunakan metode **Vibe Coding (AI-Assisted Development)** dengan **Google Antigravity**.

> *"Don't just create a CV. Build your digital identity!"*

---

## Deskripsi Proyek

Website ini menampilkan profil profesional **Salsabila Athania Dewi**, mahasiswa D4 Teknik Telekomunikasi Politeknik Negeri Semarang (IPK 3.59/4.00) dengan fokus pada inovasi jaringan, implementasi IoT, desain jaringan fiber optik FTTH berbasis data geospasial (PT Telkom Akses Semarang), serta pengalaman kepemimpinan dan kesekretariatan.

### Bagian Konten Wajib
1. **Personal Profile** — Nama, identitas digital, ringkasan profil, dan slot foto profil (`assets/profile.jpg`).
2. **About Me** — Minat teknis di bidang telekomunikasi/FTTH/IoT, karakter kerja, serta tujuan karier.
3. **Education** — Politeknik Negeri Semarang (D4 Teknik Telekomunikasi) dan SMAN 1 Badegan (MIPA).
4. **Skills** — Keahlian Telekomunikasi & FTTH, Sekretaris & Administrasi, Soft Skills, dan Bahasa.
5. **Experience** — Pengalaman magang di PT Telkom Akses Semarang (SDI) dan 3 peran kesekretariatan organisasi/kepanitiaan.
6. **Projects & Achievements** — Desain Jaringan FTTH Area Bandungan, Project Perancangan Jaringan Komputer, Lolos Pendanaan PMW 2025, dan Digital CV.
7. **Certificates** — Cisco Networking Academy: CCNA & Introduction to Networks.
8. **Contact** — Kontak profesional aman untuk publik (`salsabilaathaniadewi3@gmail.com`), tombol salin email, dan form pesan cepat.

### Fitur Interaktif
- **Orbit Interaktif** — Foto profil dikelilingi lingkaran FTTH, CCNA, PMW, dan NET yang berputar dan bisa diklik untuk membuka detail.
- **Progress Bar Scroll** — Indikator posisi halaman di bagian atas.
- **Light / Dark Mode Toggle** — Pengaturan tema tersimpan otomatis di `localStorage`.
- **Simulasi Link Budget FTTH** — Kalkulator interaktif untuk menghitung estimasi redaman fiber, splitter, splice, konektor, serta daya terima ONT (dBm).
- **Filter Interaktif & Detail Modal** — Filter kategori *Skills* dan *Experience*, serta modal rincian proyek dan sertifikat.
- **Responsive Design & Accessibility** — Tampilan rapi pada desktop maupun smartphone, navigasi keyboard, dan dukungan `prefers-reduced-motion`.

---

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik, ARIA attributes, dan metadata SEO dasar.
- **CSS3** — Custom properties (Light/Dark theme), CSS Grid, Flexbox, backdrop-filter, dan `@media print`.
- **JavaScript (Vanilla ES6+)** — IntersectionObserver, kalkulasi link budget FTTH, manajemen modal, dan Web Clipboard API.
- **Google Fonts** — `Plus Jakarta Sans` dan `Inter`.
- **Platform AI Coding** — Google Antigravity.
- **Hosting & Repository** — GitHub (Public) & Vercel.

---

## Struktur Folder

```text
personal-digital-cv-salsabila/
├── assets/
│   └── profile.jpg        # (Opsional) Letakkan foto profil Salsabila di sini
├── css/
│   └── style.css          # Styling responsif, Light/Dark theme, dan print layout
├── js/
│   └── main.js            # Interaktivitas, FTTH Link Budget, Filter & Modal
├── index.html             # Halaman utama Personal Digital CV
└── README.md              # Dokumentasi proyek
```

---

## Cara Deploy ke GitHub & Vercel

1. **Upload ke GitHub (Public):**
   ```bash
   git init
   git add .
   git commit -m "Initial Personal Digital CV"
   git branch -M main
   git remote add origin https://github.com/USERNAME/personal-digital-cv.git
   git push -u origin main
   ```
2. **Deploy ke Vercel:**
   - Buka [vercel.com](https://vercel.com), login menggunakan akun GitHub Salsabila, lalu klik **Add New → Project**.
   - Pilih repository yang baru dibuat dan klik **Deploy** hingga mendapatkan URL `.vercel.app`.

## Menambah Foto

- `assets/profile.jpg` — foto profil
- `assets/certs/` — foto sertifikat (`sekretaris-hmj.jpg`, `sekretaris-warna-jurusan.jpg`, `best-volunteer-eff-2024.jpg`)
- `assets/gallery/` — dokumentasi (`magang-1.jpg`, `organisasi-1.jpg`, `volunteer-1.jpg`, `kampus-1.jpg`, `proyek-1.jpg`, `lainnya-1.jpg`)

Foto yang belum ada otomatis disembunyikan.

## Kantong Foto

Satu foto per bagian, tampil di tengah dan agak besar.

- `assets/about/about-1.jpg` — foto bagian Tentang saya
- `assets/kegiatan/` — `magang-1.jpg`, `effection-1.jpg`, `hmj-1.jpg`, `warna-1.jpg`

Foto yang belum ada otomatis disembunyikan; klik foto untuk memperbesar.
- `assets/certs/` — foto sertifikat: `ccna.jpg`, `itn.jpg`, `srwe.jpg`, `sekretaris-hmj.jpg`, `sekretaris-warna-jurusan.jpg`, `best-volunteer-eff-2024.jpg`
