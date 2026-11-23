# Product Requirement Document (PRD)
## Web Profil Dosen & Interactive Earthquake Mitigation Platform

---

## 1. Project Overview & Objectives
* **Project Name:** Website Profil Dosen & Media Edukasi Interactive Mitigasi Bencana Gempa Bumi
* **Target User/Owner:** Pak Ilham Wijaya (Dosen Fisika)
* **Target Audience:** Mahasiswa, Siswa Sekolah, Peneliti, dan Masyarakat Umum.
* **Objective:** 
  1. Menampilkan profil profesional Pak Ilham Wijaya sebagai Dosen Fisika.
  2. Menyediakan modul edukasi interaktif tentang mitigasi bencana gempa bumi (konsep fisika gempa, penyebab, jenis gempa, dan langkah mitigasi).
  3. Menyajikan ruang simulasi interaktif / media visual 3D berkonsep kelas virtual (dialog interaktif antara Guru dan banyak Siswa berpengenal nama).
  4. Menyediakan Content Management System (CMS) backend sederhana agar Pak Ilham Wijaya dapat menambahkan atau memperbarui materi edukasi secara mandiri di masa mendatang.

---

## 2. Tech Stack Recommendations & Architecture

| Layer | Recommended Technology | Justification |
| :--- | :--- | :--- |
| **Frontend Framework** | **React.js / Next.js** (dengan Tailwind CSS) | Responsif, modular, sangat cocok untuk komponen UI interaktif & integrasi 3D canvas. |
| **3D Graphic / Animation** | **Three.js / React Three Fiber (R3F)** | Standar web modern untuk rendering 3D interaktif berbasis WebGL tanpa plugin tambahan. |
| **Backend API** | **Node.js (Express.js)** / **Python (FastAPI)** | Performa tinggi, mudah diintegrasikan dengan database MySQL, serta arsitektur RESTful API yang bersih. |
| **Database** | **MySQL** *(Sesuai Permintaan)* | Digunakan untuk menyimpan data profil, manajemen akun admin, materi edukasi, dialog skenario, serta data kuis/interaksi. |
| **State Management & UI** | Tailwind CSS + Lucide Icons + Zustand / Redux | Styling modern, responsif, dan pengelolaan state simulasi yang cepat. |

---

## 3. Key Features & Functional Requirements

### 3.1 Personal Profile Page (Profil Dosen)
* **Hero Section:** Foto profil Pak Ilham Wijaya, deskripsi singkat (Dosen Fisika), quote motivasi, dan *call to action* ke halaman materi mitigasi.
* **About & Academic Background:** Riwayat pendidikan, keahlian utama (Fisika Kebencanaan/Fisika Bumi), riwayat mengajar, dan publikasi ilmiah.
* **Contact & Social Media:** Form kontak langsung, email akademis, tautan LinkedIn, Google Scholar, dan ResearchGate.

### 3.2 Educational Modules (Fisika & Gempa Bumi)
* **Materi Fisika Gempa Bumi:**
  * Pengertian Gempa Bumi (Sudut Pandang Fisika: Pelepasan Energi Gelombang Seismik).
  * Gelombang Seismik (Gelombang P, Gelombang S, Gelombang Permukaan/Rayleigh & Love).
  * Penyebab Gempa Bumi (Tektonik, Vulkanik, Runtuhan/Tumbukan).
  * Alat Ukur & Skala (Seismograf, Skala Richter, Modified Mercalli Intensity).
* **Materi Mitigasi Bencana Gempa Bumi:**
  * **Pra-Bencana:** Persiapan tas siaga bencana, denah jalur evakuasi, penguatan struktur bangunan.
  * **Saat Bencana:** Prinsip *Drop, Cover, Hold On*, tindakan di dalam/luar ruangan, di kendaraan.
  * **Pasca-Bencana:** Penanganan trauma, pemeriksaan kebocoran gas/listrik, tempat kumpul evakuasi (*assembly point*).

### 3.3 Virtual 3D Class Simulation & Interactive Dialog (Fitur Unggulan)
* **Visual Simulation (Canvas 3D / Animasi Interaktif):**
  * Ruang kelas 3D yang berisi tokoh **Guru (Representasi Pak Ilham Wijaya)** dan **Multi-Siswa** (minimal 4-6 karakter siswa bernama unik, misal: *Budi, Siti, Rian, Maya, Doni*).
  * Efek visual simulasi guncangan gempa bumi (Camera Shake & Structural Vibration) untuk mendemonstrasikan fenomena fisika saat gempa terjadi.
* **Dialogue & Scenario System:**
  * Dialog berbasis teks interaktif yang realistis dan edukatif antara Guru dan para Siswa.
  * **Alur Skenario Simulasi:**
    1. *Pengenalan:* Guru memulakan kelas fisika kebencanaan.
    2. *Tanya Jawab Siswa:* Siswa bertanya mengenai alasan gempa terjadi (contoh: Siti bertanya gelombang P dan S).
    3. *Simulasi Gempa Tiba-tiba:* Terjadi guncangan di ruang kelas 3D.
    4. *Tindakan Mitigasi:* Guru menginstruksikan siswa melakukan *Drop, Cover, Hold On* di bawah meja.
    5. *Evakuasi:* Siswa berjalan keluar kelas menuju titik kumpul dengan tenang.
  * Navigasi dialog (Tombol *Next*, *Auto-play*, dan *Choice Selection* untuk partisipasi user).

### 3.4 Content Management System (CMS) / Admin Dashboard
* **Authentication:** Login secure untuk Admin (Pak Ilham Wijaya).
* **Content Editor:**
  * CRUD (Create, Read, Update, Delete) Materi Edukasi (Teks, Gambar, Embed Video YouTube, PDF Download).
  * Manajemen Bab & Sub-bab Mitigasi Gempa.
  * Pengaturan Karakter & Naskah Dialog Simulasi Sederhana.

---

## 4. Database Schema (MySQL)

```sql
-- Database: DB_MITIGASI_GEMPA

-- Table: Admin/User
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Educational Content (Materi)
CREATE TABLE materials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    category ENUM('pengertian', 'penyebab', 'gelombang_fisika', 'mitigasi') NOT NULL,
    content TEXT NOT NULL,
    media_url VARCHAR(255) NULL,
    author_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id)
);

-- Table: Simulation Characters (Siswa & Guru)
CREATE TABLE characters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role ENUM('GURU', 'SISWA') NOT NULL,
    avatar_model_url VARCHAR(255) NULL
);

-- Table: Dialogue Scenarios (Skenario Simulasi)
CREATE TABLE dialogue_scenarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    step_order INT NOT NULL,
    character_id INT NOT NULL,
    dialogue_text TEXT NOT NULL,
    action_trigger VARCHAR(100) DEFAULT 'IDLE', -- contoh: 'SHAKE_CLASSROOM', 'EVACUATE', 'EXPLAIN'
    FOREIGN KEY (character_id) REFERENCES characters(id)
);
```

---

## 5. Non-Functional Requirements

1. **Performance & Responsiveness:**
   * Waktu muat halaman utama $< 2.5$ detik.
   * Model 3D dioptimalkan (*low-poly*) agar dapat berjalan lancar di perangkat *mobile* maupun *desktop*.
2. **UI/UX Design:**
   * Nuansa warna: Biru Akademis (Trust & Science) gabungan Kuning/Oranye Siaga Bencana.
   * Layout ramah pengguna (clean, modern, intuitive).
3. **Security:**
   * Hash password menggunakan `bcrypt`.
   * Proteksi Endpoint API CMS menggunakan JWT (JSON Web Token).
   * Proteksi SQL Injection & XSS.

---

## 6. Development Roadmap & Milestones

* **Phase 1: Design & Environment Setup**
  * Wireframing UI/UX web profil & halaman simulasi.
  * Setup Project (React/Next.js, Node.js REST API, MySQL Database).
* **Phase 2: Core Profile & Static Materials**
  * Integrasi halaman profil Pak Ilham Wijaya.
  * Pengembangan modul materi edukasi gempa & fisika.
* **Phase 3: 3D Simulation & Dialogue Engine**
  * Integrasi Three.js / R3F untuk aset kelas 3D dan karakter.
  * Implementasi *Dialogue Engine* (Interaksi Guru & Siswa).
* **Phase 4: Backend CMS Development**
  * Pembuatan REST API MySQL.
  * Dashboard Admin untuk manajemen materi mandiri.
* **Phase 5: Testing & Deployment**
  * Uji performa 3D dan pengujian kompatibilitas *cross-browser*.
  * Deployment ke Cloud Provider (Vercel/Netlify untuk FE, Railway/VPS untuk BE & MySQL).