# 🏎️ CAR_SHOWROOM_PRO

Sistem manajemen inventaris showroom mobil berbasis web yang dibangun menggunakan **React** (Frontend), **Express.js** (Backend), dan **MySQL** (Database). Proyek ini dirancang dengan antarmuka *Clean & Professional Dark Mode* yang responsif untuk berbagai perangkat.

## 🚀 Fitur Utama
* **Secure Login**: Sistem autentikasi statis untuk keamanan akses.
* **Full CRUD Operations**: Kemampuan untuk Tambah (Create), Lihat (Read), Ubah (Update), dan Hapus (Delete) data unit mobil.
* **Responsive Layout**: Antarmuka adaptif yang otomatis menyesuaikan tampilan pada layar ponsel (max-width: 768px).
* **Modern UI**: Estetika profesional menggunakan font Inter dan skema warna Deep Navy.

## 🛠️ Tech Stack
* **Frontend**: React.js (Vite)
* **Backend**: Node.js & Express.js
* **Database**: MySQL (MariaDB)
* **Development**: XAMPP (Local Server)

## 📋 Persiapan Database
1. Buka **phpMyAdmin** di XAMPP kamu.
2. Buat database baru dengan nama `showroom_db`.
3. Masuk ke tab **SQL** dan jalankan perintah berikut:

```sql
CREATE TABLE cars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  price BIGINT NOT NULL,
  year INT NOT NULL
);
⚙️ Cara Menjalankan Proyek
1. Persiapan Awal
Pastikan kamu sudah menginstal Node.js dan XAMPP sudah berjalan (Apache & MySQL).

2. Konfigurasi Backend
Buka terminal dan masuk ke folder backend: cd backend.

Instal dependensi: npm install.

Jalankan server:

Bash
node index.js
Server akan berjalan di http://localhost:5000.

3. Konfigurasi Frontend
Buka terminal baru dan masuk ke folder frontend: cd frontend.

Instal dependensi: npm install.

Jalankan aplikasi:

Bash
npm run dev
Akses aplikasi di URL yang muncul (biasanya http://localhost:5173).

🔐 Akses Login
Gunakan kredensial berikut untuk masuk ke dashboard:

Username: admin

Password: 1234

Proyek ini dikembangkan oleh Izza sebagai bagian dari penilaian kompetensi Sesi 2 - April 2026.
