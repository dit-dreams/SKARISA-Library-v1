// js/dashboard.js

document.addEventListener('DOMContentLoaded', function() {
    loadDashboardData();
});

function loadDashboardData() {
    // Load statistik
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    
    // Total buku
    document.getElementById('totalBuku').textContent = buku.length;
    
    // Total anggota
    document.getElementById('totalAnggota').textContent = anggota.length;
    
    // Buku dipinjam
    const bukuDipinjam = peminjaman.filter(p => p.status === 'Dipinjam').length;
    document.getElementById('bukuDipinjam').textContent = bukuDipinjam;
    
    // Pengembalian hari ini
    const hariIni = new Date().toISOString().split('T')[0];
    const pengembalianHariIni = peminjaman.filter(p => 
        p.tglKembaliRencana === hariIni && p.status === 'Dipinjam'
    ).length;
    document.getElementById('pengembalianHariIni').textContent = pengembalianHariIni;
    
    // Load buku terbaru
    loadBukuTerbaru();
    
    // Load peminjaman aktif
    loadPeminjamanAktif();
}

function loadBukuTerbaru() {
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const bukuTerbaru = buku.slice(-5).reverse(); // Ambil 5 buku terbaru
    
    const tbody = document.getElementById('bukuTerbaruList');
    if (bukuTerbaru.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-center">Tidak ada data</td></tr>';
        return;
    }
    
    let html = '';
    bukuTerbaru.forEach(buku => {
        html += `
            <tr>
                <td>${buku.judul}</td>
                <td>${buku.pengarang}</td>
                <td>${buku.stok}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function loadPeminjamanAktif() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const peminjamanAktif = peminjaman
        .filter(p => p.status === 'Dipinjam')
        .slice(0, 5); // Ambil 5 data terbaru
    
    const tbody = document.getElementById('peminjamanAktifList');
    if (peminjamanAktif.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-center">Tidak ada peminjaman aktif</td></tr>';
        return;
    }
    
    let html = '';
    peminjamanAktif.forEach(p => {
        const peminjam = anggota.find(a => a.id == p.anggotaId);
        const bukuItem = buku.find(b => b.id == p.bukuId);
        
        html += `
            <tr>
                <td>${peminjam ? peminjam.nama : '-'}</td>
                <td>${bukuItem ? bukuItem.judul : '-'}</td>
                <td>${formatDateOnly(p.tglKembaliRencana)}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}