// js/auth.js

// Inisialisasi data default
function initializeData() {
    // Cek apakah sudah ada data users
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            {
                id: 1,
                nama: 'Administrator',
                username: 'admin',
                password: 'admin123',
                email: 'admin@skarisasmk.sch.id',
                role: 'Admin',
                terdaftar: new Date().toISOString(),
                lastLogin: null
            }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    
    // Inisialisasi data lainnya jika belum ada
    if (!localStorage.getItem('kelas')) {
        const defaultKelas = [
            { id: 1, nama: 'X RPL 1', jurusan: 'RPL', jumlahSiswa: 35 },
            { id: 2, nama: 'X RPL 2', jurusan: 'RPL', jumlahSiswa: 34 },
            { id: 3, nama: 'XI TKJ 1', jurusan: 'TKJ', jumlahSiswa: 32 }
        ];
        localStorage.setItem('kelas', JSON.stringify(defaultKelas));
    }
    
    if (!localStorage.getItem('buku')) {
        const defaultBuku = [
            { id: 1, kode: 'BK-001', judul: 'Pemrograman Web Dasar', pengarang: 'John Doe', penerbit: 'Erlangga', tahun: 2023, stok: 10 },
            { id: 2, kode: 'BK-002', judul: 'Database MySQL', pengarang: 'Jane Smith', penerbit: 'Andi Offset', tahun: 2023, stok: 8 },
            { id: 3, kode: 'BK-003', judul: 'Java Programming', pengarang: 'Robert Johnson', penerbit: 'Gramedia', tahun: 2022, stok: 5 }
        ];
        localStorage.setItem('buku', JSON.stringify(defaultBuku));
    }
    
    if (!localStorage.getItem('anggota')) {
        const defaultAnggota = [
            { id: 1, nomorInduk: '2024001', nama: 'Budi Santoso', kelas: 'X RPL 1', jenis: 'Siswa', noTelp: '081234567890', alamat: 'Jakarta' },
            { id: 2, nomorInduk: '2024002', nama: 'Ani Wijaya', kelas: 'X RPL 2', jenis: 'Siswa', noTelp: '081234567891', alamat: 'Jakarta' }
        ];
        localStorage.setItem('anggota', JSON.stringify(defaultAnggota));
    }
    
    if (!localStorage.getItem('peminjaman')) {
        localStorage.setItem('peminjaman', JSON.stringify([]));
    }
}

// Panggil inisialisasi
initializeData();

// Fungsi Login
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const logoutBtn = document.getElementById('logoutBtn');
    
    // Toggle form login/register
    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('.login-form').style.display = 'none';
            document.querySelector('.register-form').style.display = 'block';
        });
    }
    
    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('.register-form').style.display = 'none';
            document.querySelector('.login-form').style.display = 'block';
        });
    }
    
    // Fungsi Login
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            const username = document.getElementById('username')?.value;
            const password = document.getElementById('password')?.value;
            
            if (!username || !password) {
                alert('Username dan password harus diisi!');
                return;
            }
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                // Update last login
                user.lastLogin = new Date().toISOString();
                localStorage.setItem('users', JSON.stringify(users));
                
                // Simpan session
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                // Redirect ke dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Username atau password salah!');
            }
        });
    }
    
    // Fungsi Register
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            const nama = document.getElementById('regNama')?.value;
            const username = document.getElementById('regUsername')?.value;
            const password = document.getElementById('regPassword')?.value;
            const confirmPassword = document.getElementById('regConfirmPassword')?.value;
            
            if (!nama || !username || !password || !confirmPassword) {
                alert('Semua field harus diisi!');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Password dan konfirmasi password tidak cocok!');
                return;
            }
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Cek username sudah ada
            if (users.some(u => u.username === username)) {
                alert('Username sudah digunakan!');
                return;
            }
            
            // Buat user baru
            const newUser = {
                id: users.length + 1,
                nama: nama,
                username: username,
                password: password,
                email: '',
                role: 'User',
                terdaftar: new Date().toISOString(),
                lastLogin: null
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            alert('Registrasi berhasil! Silakan login.');
            
            // Kembali ke form login
            document.querySelector('.register-form').style.display = 'none';
            document.querySelector('.login-form').style.display = 'block';
        });
    }
    
    // Cek session di halaman selain login
    if (!window.location.pathname.includes('index.html') && !window.location.pathname.endsWith('/')) {
        const currentUser = localStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = 'index.html';
        } else {
            // Tampilkan nama user
            const user = JSON.parse(currentUser);
            const userDisplay = document.getElementById('userDisplay');
            if (userDisplay) {
                userDisplay.textContent = user.nama;
            }
        }
    }
    
    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});

// Fungsi utilitas untuk mendapatkan user saat ini
function getCurrentUser() {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
}

// Fungsi untuk format tanggal
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Fungsi untuk format tanggal saja
function formatDateOnly(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}

// Fungsi untuk generate ID unik
function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

// Fungsi untuk show alert
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = message;
    
    const content = document.querySelector('.content');
    if (content) {
        content.insertBefore(alertDiv, content.firstChild);
        
        // Hapus setelah 3 detik
        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }
}

// Fungsi untuk export ke PDF (sederhana)
function exportToPDF(elementId, filename) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>${filename}</title>
                <link rel="stylesheet" href="css/style.css">
                <style>
                    body { padding: 20px; }
                    @media print {
                        body { padding: 0; }
                    }
                </style>
            </head>
            <body>
                ${element.outerHTML}
                <script>
                    window.onload = function() { window.print(); }
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
}

// Fungsi untuk export ke Excel/CSV
function exportToCSV(data, filename) {
    const csvContent = data.map(row => 
        Object.values(row).map(value => 
            typeof value === 'string' ? `"${value}"` : value
        ).join(',')
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}