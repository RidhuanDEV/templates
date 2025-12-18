# 🚀 My Project Templates

Repository ini berisi kumpulan template siap pakai untuk mempercepat proses development aplikasi web dan manajemen sistem. Dibuat untuk mempermudah setup awal proyek dengan standar yang sudah terkonfigurasi.

## 📋 Tentang Repository Ini

Repository ini menyediakan berbagai template yang sudah dikonfigurasi dengan standar industri, bertujuan agar developer tidak perlu melakukan setup manual dari nol setiap kali memulai project baru.

- **Standardisasi**: Menggunakan ESLint (Flat Config) dan EditorConfig (LF & Indent 2).
- **Siap Pakai**: Struktur folder rapi, konfigurasi database, dan sistem autentikasi dasar.
- **Independen**: Setiap folder template bersifat mandiri dan bisa dipisahkan dari repository utama.

---

## 📦 Template yang Tersedia

| Nama Template | Deskripsi | Teknologi | Status |
| :--- | :--- | :--- | :---: |
| **mern-stack** | Fullstack Auth + MySQL (Sequelize) | React, Express, Node | ✅ Ready |
| **rbac-frontend** | Role-Based Access Control Frontend | React, Vite | ✅ Ready |
| **auth-system** | Sistem Login & Registrasi Backend | Node.js, JWT | 🚧 Dev |

---

## 🚀 Cara Penggunaan

## Mengambil Satu Folder Saja (Direkomendasikan)
Gunakan degit untuk mengambil folder tertentu tanpa sejarah Git repository utama:

npx degit RidhuanDEV/templates/[nama-folder-template] [nama-project-baru]

## Clone Seluruh Repository
Jika ingin menyimpan semua koleksi template di komputer lokal:

git clone https://github.com/RidhuanDEV/templates.git

---

## 🛠️ Langkah Setup

- **Masuk ke folder**: cd [nama-folder-template]
- **Install Dependencies**: npm install
- **Konfigurasi Env**: Salin .env.example menjadi .env
- **Jalankan Project**: npm run dev

---

## 🤝 Kontribusi

Kontribusi selalu terbuka! Silakan Fork repository ini, buat branch baru, dan ajukan Pull Request.

## 📄 License

Project ini menggunakan MIT License. Lihat file LICENSE untuk detail lebih lanjut.

---
Sudah dioptimasi untuk LF (Line Feed) dan Indent Size 2.
Dikelola oleh [RidhuanDEV](https://github.com/RidhuanDEV)
