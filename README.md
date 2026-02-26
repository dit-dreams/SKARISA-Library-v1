// Projek STS genap kelas X RPL 2 //

==Perpustakaan Skarisa - Digital Library System==

Aplikasi Perpustakaan Digital untuk SMK Swasta dengan nama "Perpustakaan Skarisa". Sistem ini dirancang untuk mengelola perpustakaan sekolah secara digital dengan fitur lengkap dan interface yang modern, responsif, dan berwarna.
✨ Fitur Utama


1. Dashboard

    Statistik total buku, anggota, peminjaman aktif

    Grafik dan ringkasan data

    Informasi buku terbaru dan peminjaman terkini

2. Manajemen Kelas

    Tambah, edit, dan hapus data kelas

    Data jurusan dan jumlah siswa per kelas

3. Manajemen Data

    Data Buku: CRUD lengkap dengan kode buku, judul, pengarang, penerbit, tahun, stok

    Data Anggota: CRUD lengkap dengan NIS/NIP, nama, kelas, jenis anggota, kontak

    Fitur pencarian data

4. Peminjaman & Pengembalian

    Peminjaman buku dengan kode otomatis

    Pengembalian buku dengan perhitungan denda otomatis

    CRUD data peminjaman

    Status peminjaman (Dipinjam, Terlambat, Dikembalikan)

5. Kartu Anggota

    Generate kartu anggota secara digital

    Cetak kartu anggota

    Download kartu anggota (format HTML)

6. Riwayat Peminjaman

    Filter berdasarkan anggota, tanggal, status

    Cetak laporan riwayat

    Download laporan (format CSV)

7. Laporan

    Laporan Buku

    Laporan Anggota

    Laporan Peminjaman Aktif

    Laporan Pengembalian

    Laporan Keterlambatan

    Laporan Statistik

    Cetak dan download semua laporan

8. Pengaturan Aplikasi

    Pengaturan umum sekolah

    Pengaturan perpustakaan

    Pengaturan peminjaman (lama pinjam, denda)

    Pengaturan notifikasi

    Backup & restore data

    Reset data

9. Manajemen Akun

    Lihat profil

    Edit profil

    Ubah password

🎨 Tampilan

    Gradient Biru & Ungu sebagai tema utama

    Interface modern dengan efek hover dan animasi

    Responsive design (mobile friendly)

    Warna-warni yang menyenangkan untuk kesan edukatif

🛠️ Teknologi

    HTML5 - Struktur halaman

    CSS3 - Styling dengan gradient, animasi, dan responsive design

    JavaScript (Vanilla) - Logika aplikasi

    Font Awesome 6 - Ikon-ikon modern

    LocalStorage - Penyimpanan data lokal (tanpa database/server)

📁 Struktur File
text

perpustakaan-skarisa/
│
├── index.html              # Halaman Login
├── dashboard.html          # Dashboard utama
├── kelas.html              # Manajemen kelas
├── data.html               # Manajemen buku & anggota
├── peminjaman.html         # Peminjaman & pengembalian
├── kartu-anggota.html      # Cetak kartu anggota
├── riwayat.html            # Riwayat peminjaman
├── laporan.html            # Laporan-laporan
├── pengaturan.html         # Pengaturan aplikasi
├── akun.html               # Profil akun
│
├── css/
│   └── style.css           # Semua styling aplikasi
│
└── js/
    ├── auth.js             # Autentikasi & utilitas
    ├── dashboard.js        # Fungsi dashboard
    ├── kelas.js            # Fungsi manajemen kelas
    ├── data.js             # Fungsi manajemen data
    ├── peminjaman.js       # Fungsi peminjaman
    ├── kartu-anggota.js    # Fungsi kartu anggota
    ├── riwayat.js          # Fungsi riwayat
    ├── laporan.js          # Fungsi laporan
    ├── pengaturan.js       # Fungsi pengaturan
    └── akun.js             # Fungsi profil akun

🚀 Cara Instalasi

    Download atau Clone Repository
    bash

    git clone https://github.com/username/perpustakaan-skarisa.git

    atau download ZIP dan extract.

    Buka di Browser

        Buka file index.html menggunakan browser modern (Chrome, Firefox, Edge, dll)

        Aplikasi siap digunakan!

💻 Cara Penggunaan
Login

    Username: admin

    Password: admin123

    Atau daftar akun baru menggunakan fitur registrasi

Navigasi

    Gunakan sidebar untuk berpindah antar halaman

    Setiap halaman memiliki fungsi CRUD yang lengkap

    Gunakan tombol tambah, edit, hapus untuk mengelola data

Fitur Cetak & Download

    Cetak: Menggunakan fitur print browser

    Download: Format CSV untuk laporan, HTML untuk kartu anggota

🔧 Kustomisasi
Mengubah Tema Warna

Edit file css/style.css pada bagian :root:
css

:root {
    --primary: #667eea;     /* Warna biru */
    --secondary: #764ba2;   /* Warna ungu */
    /* ... warna lainnya ... */
}

Mengatur Denda dan Lama Peminjaman

Masuk ke menu Pengaturan > Peminjaman untuk mengatur:

    Lama peminjaman (hari)

    Denda per hari

    Toleransi keterlambatan

💾 Penyimpanan Data

Semua data disimpan di LocalStorage browser. Data akan tetap ada meskipun browser ditutup, namun akan hilang jika:

    Clear data browser (cache, localStorage)

    Menggunakan mode incognito/private (data hilang setelah tab ditutup)

Backup Data

    Masuk ke menu Pengaturan > Backup & Restore

    Klik Backup Data untuk menyimpan file backup (.json)

    Gunakan Restore Data untuk mengembalikan dari file backup

📱 Tampilan Responsif

Aplikasi ini mendukung berbagai ukuran layar:

    Desktop (> 768px) - Tampilan full dengan sidebar

    Tablet (480px - 768px) - Sidebar collapsed

    Mobile (< 480px) - Layout stack, font menyesuaikan

🔐 Fitur Keamanan

    Login dengan session

    Password tersimpan di localStorage (untuk demo)

    Validasi form di sisi client

    Konfirmasi sebelum hapus data

⚙️ Kebutuhan Sistem

    Browser modern (Chrome, Firefox, Safari, Edge)

    JavaScript enabled

    Minimal resolusi 320px (mobile)

🎯 Target Pengguna

    Petugas Perpustakaan: Mengelola seluruh data perpustakaan

    Guru & Staff: Meminjam buku, melihat riwayat

    Siswa: Meminjam buku, melihat riwayat pribadi

📝 Catatan Penting

    Aplikasi ini menggunakan LocalStorage sehingga data tersimpan di browser masing-masing

    Untuk penggunaan multi-user, setiap pengguna harus menggunakan browser/komputer yang berbeda

    Disarankan untuk melakukan backup data secara berkala

    Gunakan browser terbaru untuk performa optimal

🤝 Kontribusi

Anda dapat berkontribusi dengan:

    Fork repository ini

    Buat branch baru (git checkout -b fitur-baru)

    Commit perubahan (git commit -m 'Menambah fitur baru')

    Push ke branch (git push origin fitur-baru)

    Buat Pull Request

📄 Lisensi

Aplikasi ini dibuat untuk keperluan pendidikan dan dapat digunakan secara bebas untuk pembelajaran.
👨‍💻 Pengembang

Dikembangkan untuk SMK Swasta Skarisa sebagai sistem perpustakaan digital.
📞 Kontak & Dukungan

Untuk pertanyaan, saran, atau laporan bug, silakan hubungi:

    Email: support@skarisasmk.sch.id

    Website: www.skarisasmk.sch.id
