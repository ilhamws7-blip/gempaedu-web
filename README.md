# GempaEdu — Web Profil Dosen & Platform Mitigasi Gempa Bumi

Frontend statis untuk **profil dosen**, **modul edukasi fisika kebencanaan**, **simulasi kelas virtual 3D**, dan **dashboard CMS admin**. Dibuat berdasarkan dokumen PRD `product_requirement_document_prd_web_profil_mitigasi_gempa_bumi.md`.

![Pratinjau kelas virtual 3D](assets/img/kelas-preview.svg)

## Demo Online

Website ini sudah terpasang dan bisa diakses publik di:

**https://ilhamws7-blip.github.io/gempaedu-web/**

Repository: https://github.com/ilhamws7-blip/gempaedu-web

## Fitur

- **Profil dosen** — hero, statistik, tentang, keahlian, riwayat pendidikan, publikasi, testimoni, dan form kontak demo.
- **Materi edukasi** — 8 modul fisika & mitigasi, filter kategori, pencarian, daftar isi, navigasi materi sebelumnya/berikutnya, progres belajar, serta tombol cetak dan salin tautan.
- **Simulasi kelas 3D** — ruang kelas Three.js dengan guru dan lima siswa, efek guncangan, debu, animasi *Drop, Cover, Hold On*, evakuasi, dan formasi titik kumpul.
- **Dialog interaktif** — 26 langkah skenario, pilihan tindakan, auto-play, ulangi, daftar karakter, dan pintasan keyboard (`→` lanjut, `R` ulang).
- **Login admin** — validasi form, tampilkan/sembunyikan password, dan sesi demo 8 jam.
- **Dashboard CMS** — ringkasan statistik, CRUD materi, CRUD & urutan langkah dialog, kartu karakter, pengaturan sesi, reset data demo, dan logout.
- **Penyimpanan demo** — perubahan CMS langsung tercermin di halaman publik melalui `localStorage`.

## Halaman

| Halaman | Fungsi |
| --- | --- |
| `index.html` | Profil dosen dan beranda |
| `materi.html` | Daftar materi dan detail modul |
| `simulasi.html` | Simulasi kelas virtual 3D + dialog |
| `login.html` | Login admin |
| `dashboard.html` | Dashboard CMS |

## Menjalankan

Tidak perlu build atau instalasi dependensi.

**Cara tercepat:** buka `index.html` langsung di browser.

**Disarankan — jalankan server statis lokal** agar semua fitur dan path aset berjalan optimal:

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```

Lalu buka `http://localhost:8080/`.

> Koneksi internet diperlukan karena Tailwind CSS, Lucide Icons, dan Three.js dimuat melalui CDN.

## Akun Demo Admin

- **Username:** `admin` atau `ilham.wijaya@kampus.ac.id`
- **Password:** `admin123`

Login demo disimulasikan di browser. Sesi disimpan selama 8 jam.

## Struktur Project

```text
.
├── index.html
├── materi.html
├── simulasi.html
├── login.html
├── dashboard.html
├── assets/
│   ├── css/styles.css
│   ├── img/
│   └── js/
│       ├── data.js          # Konten demo: profil, materi, dialog, karakter
│       ├── store.js         # localStorage, auth, progres, CRUD
│       ├── layout.js        # Navigasi, footer, toast, form kontak
│       ├── ui.js            # Helper kategori dan kartu materi
│       ├── main.js          # Beranda
│       ├── materi.js        # Routing materi & detail
│       ├── simulasi.js      # Mesin dialog & kontrol simulasi
│       ├── simulasi-scene.js# Scene Three.js
│       ├── login.js         # Login admin
│       └── admin.js         # Dashboard CMS
└── product_requirement_document_prd_web_profil_mitigasi_gempa_bumi.md
```

## Data Demo

Data disimpan di `localStorage` browser:

- `gempa_materials_v1` — materi
- `gempa_dialogues_v1` — langkah dialog
- `gempa_progress_v1` — progres belajar
- `gempa_auth_v1` — sesi admin

Reset materi, dialog, dan progres melalui **Dashboard → Pengaturan**.

## Teknologi

- HTML5, CSS3, JavaScript (vanilla, tanpa framework)
- [Tailwind CSS Play CDN](https://tailwindcss.com/docs/installation/play-cdn)
- [Lucide Icons](https://lucide.dev/)
- [Three.js](https://threejs.org/) 0.160 (ES modules + OrbitControls)

## Batasan Versi Frontend

- Autentikasi dan penyimpanan data masih disimulasikan di browser; belum terhubung ke backend, MySQL, JWT, atau REST API.
- Konten profil, materi, publikasi, dan dialog merupakan data demo/placeholder.
- Editor CMS belum mendukung unggah gambar/PDF atau embed video YouTube.
- Seluruh halaman membutuhkan koneksi internet untuk CDN.

## Rencana Pengembangan

Sesuai PRD: REST API (Node.js/FastAPI), database MySQL, autentikasi JWT + bcrypt, upload media/PDF, serta editor konten yang lebih lengkap.

---

Dibuat sebagai prototipe frontend untuk media edukasi mitigasi gempa bumi.
