# 🚀 My Project Templates

![Lint Status](https://github.com/RidhuanDEV/templates/actions/workflows/lint.yml/badge.svg)
![License](https://img.shields.io/github/license/RidhuanDEV/templates)
![Node Version](https://img.shields.io/badge/node-%3E%3D20-blue)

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

## 📂 Struktur Repository

```text
.
├── .github/          # GitHub Actions (Linting on Push)
├── .husky/           # Git Hooks (Linting on Commit)
├── [nama-template]/  # Folder mandiri tiap project
├── eslint.config.mjs # Konfigurasi Master ESLint
├── .editorconfig     # Global formatting rules
└── package.json      # DevDependencies & Automation Scripts
```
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
- **Prerequisites**: Pastikan menggunakan Node.js v20+
- **Install Dependencies**: npm install
- **Konfigurasi Env**: Salin .env.example menjadi .env
- **Jalankan Project**: npm run dev

---

## 🤝 Kontribusi

Kontribusi selalu terbuka! Silakan Fork repository ini, buat branch baru, dan ajukan Pull Request.
Pastikan kode kamu lolos pengecekan ```npm run lint``` sebelum mengajukan PR.

## 📄 License

Project ini menggunakan MIT License. Lihat file LICENSE untuk detail lebih lanjut.

---
Sudah dioptimasi untuk LF (Line Feed) dan Indent Size 2.
Dikelola oleh [RidhuanDEV](https://github.com/RidhuanDEV)
