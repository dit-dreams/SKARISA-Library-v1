// js/pengaturan.js

document.addEventListener('DOMContentLoaded', function() {
    loadPengaturan();
    
    // Settings menu switching
    document.querySelectorAll('.settings-menu-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.settings-menu-item').forEach(i => i.classList.remove('active'));
            document.querySelectorAll('.settings-pane').forEach(p => p.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(`setting-${this.dataset.setting}`).classList.add('active');
        });
    });
    
    // Save settings
    document.getElementById('simpanPengaturan').addEventListener('click', savePengaturan);
    
    // Backup & Restore
    document.getElementById('backupDataBtn').addEventListener('click', backupData);
    document.getElementById('restoreDataBtn').addEventListener('click', restoreData);
    document.getElementById('resetDataBtn').addEventListener('click', resetData);
});

function loadPengaturan() {
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {};
    
    // Umum
    document.getElementById('namaSekolah').value = pengaturan.namaSekolah || 'SMK Swasta Skarisa';
    document.getElementById('alamatSekolah').value = pengaturan.alamatSekolah || 'Jl. Pendidikan No. 123, Jakarta';
    document.getElementById('teleponSekolah').value = pengaturan.teleponSekolah || '(021) 1234567';
    document.getElementById('emailSekolah').value = pengaturan.emailSekolah || 'info@skarisasmk.sch.id';
    
    // Perpustakaan
    document.getElementById('namaPerpustakaan').value = pengaturan.namaPerpustakaan || 'Perpustakaan Skarisa';
    document.getElementById('kepalaPerpus').value = pengaturan.kepalaPerpus || 'Dr. Siti Aminah, M.Pd';
    document.getElementById('petugasPerpus').value = pengaturan.petugasPerpus || 'Ahmad Fauzi, S.Kom';
    document.getElementById('maxPinjam').value = pengaturan.maxPinjam || 3;
    
    // Peminjaman
    document.getElementById('lamaPinjam').value = pengaturan.lamaPinjam || 7;
    document.getElementById('dendaPerHari').value = pengaturan.dendaPerHari || 1000;
    document.getElementById('toleransiKeterlambatan').value = pengaturan.toleransiKeterlambatan || 0;
    document.getElementById('batasiHariLibur').checked = pengaturan.batasiHariLibur || false;
    
    // Notifikasi
    document.getElementById('notifEmail').checked = pengaturan.notifEmail || false;
    document.getElementById('notifWhatsapp').checked = pengaturan.notifWhatsapp || false;
    document.getElementById('notifPengembalian').checked = pengaturan.notifPengembalian || false;
    document.getElementById('notifKeterlambatan').checked = pengaturan.notifKeterlambatan || false;
}

function savePengaturan() {
    const pengaturan = {
        // Umum
        namaSekolah: document.getElementById('namaSekolah').value,
        alamatSekolah: document.getElementById('alamatSekolah').value,
        teleponSekolah: document.getElementById('teleponSekolah').value,
        emailSekolah: document.getElementById('emailSekolah').value,
        
        // Perpustakaan
        namaPerpustakaan: document.getElementById('namaPerpustakaan').value,
        kepalaPerpus: document.getElementById('kepalaPerpus').value,
        petugasPerpus: document.getElementById('petugasPerpus').value,
        maxPinjam: parseInt(document.getElementById('maxPinjam').value),
        
        // Peminjaman
        lamaPinjam: parseInt(document.getElementById('lamaPinjam').value),
        dendaPerHari: parseInt(document.getElementById('dendaPerHari').value),
        toleransiKeterlambatan: parseInt(document.getElementById('toleransiKeterlambatan').value),
        batasiHariLibur: document.getElementById('batasiHariLibur').checked,
        
        // Notifikasi
        notifEmail: document.getElementById('notifEmail').checked,
        notifWhatsapp: document.getElementById('notifWhatsapp').checked,
        notifPengembalian: document.getElementById('notifPengembalian').checked,
        notifKeterlambatan: document.getElementById('notifKeterlambatan').checked,
        
        // Metadata
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem('pengaturan', JSON.stringify(pengaturan));
    showAlert('Pengaturan berhasil disimpan!');
}

function backupData() {
    const data = {
        users: JSON.parse(localStorage.getItem('users')) || [],
        kelas: JSON.parse(localStorage.getItem('kelas')) || [],
        buku: JSON.parse(localStorage.getItem('buku')) || [],
        anggota: JSON.parse(localStorage.getItem('anggota')) || [],
        peminjaman: JSON.parse(localStorage.getItem('peminjaman')) || [],
        pengaturan: JSON.parse(localStorage.getItem('pengaturan')) || {},
        backupDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_perpustakaan_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showAlert('Backup data berhasil dibuat!');
}

function restoreData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            try {
                const data = JSON.parse(e.target.result);
                
                if (confirm('Apakah Anda yakin ingin merestore data? Data yang ada sekarang akan ditimpa!')) {
                    // Restore semua data
                    if (data.users) localStorage.setItem('users', JSON.stringify(data.users));
                    if (data.kelas) localStorage.setItem('kelas', JSON.stringify(data.kelas));
                    if (data.buku) localStorage.setItem('buku', JSON.stringify(data.buku));
                    if (data.anggota) localStorage.setItem('anggota', JSON.stringify(data.anggota));
                    if (data.peminjaman) localStorage.setItem('peminjaman', JSON.stringify(data.peminjaman));
                    if (data.pengaturan) localStorage.setItem('pengaturan', JSON.stringify(data.pengaturan));
                    
                    showAlert('Restore data berhasil!');
                    
                    // Reload page setelah 2 detik
                    setTimeout(() => {
                        location.reload();
                    }, 2000);
                }
            } catch (error) {
                alert('File backup tidak valid!');
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

function resetData() {
    if (confirm('PERINGATAN: Tindakan ini akan menghapus SEMUA data! Apakah Anda yakin?')) {
        if (confirm('Ketik "RESET" untuk konfirmasi penghapusan semua data')) {
            const konfirmasi = prompt('Ketik "RESET" untuk melanjutkan:');
            
            if (konfirmasi === 'RESET') {
                // Hapus semua data kecuali users
                localStorage.removeItem('kelas');
                localStorage.removeItem('buku');
                localStorage.removeItem('anggota');
                localStorage.removeItem('peminjaman');
                localStorage.removeItem('pengaturan');
                
                // Inisialisasi ulang data default
                initializeData();
                
                showAlert('Semua data berhasil direset!');
                
                setTimeout(() => {
                    location.reload();
                }, 2000);
            } else {
                alert('Konfirmasi gagal!');
            }
        }
    }
}