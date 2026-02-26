// js/riwayat.js

document.addEventListener('DOMContentLoaded', function() {
    loadAnggotaOptions();
    loadRiwayatData();
    
    document.getElementById('terapkanFilterBtn').addEventListener('click', loadRiwayatData);
    document.getElementById('cetakRiwayatBtn').addEventListener('click', cetakRiwayat);
    document.getElementById('downloadRiwayatBtn').addEventListener('click', downloadRiwayat);
});

function loadAnggotaOptions() {
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const select = document.getElementById('filterAnggota');
    
    let options = '<option value="">Semua Anggota</option>';
    anggota.forEach(a => {
        options += `<option value="${a.id}">${a.nama}</option>`;
    });
    select.innerHTML = options;
}

function loadRiwayatData() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    // Get filter values
    const filterAnggota = document.getElementById('filterAnggota').value;
    const filterTanggalAwal = document.getElementById('filterTanggalAwal').value;
    const filterTanggalAkhir = document.getElementById('filterTanggalAkhir').value;
    const filterStatus = document.getElementById('filterStatus').value;
    
    // Apply filters
    let filteredData = [...peminjaman];
    
    if (filterAnggota) {
        filteredData = filteredData.filter(p => p.anggotaId == filterAnggota);
    }
    
    if (filterTanggalAwal) {
        filteredData = filteredData.filter(p => p.tglPinjam >= filterTanggalAwal);
    }
    
    if (filterTanggalAkhir) {
        filteredData = filteredData.filter(p => p.tglPinjam <= filterTanggalAkhir);
    }
    
    if (filterStatus) {
        filteredData = filteredData.filter(p => p.status === filterStatus);
    }
    
    // Sort by date (newest first)
    filteredData.sort((a, b) => new Date(b.tglPinjam) - new Date(a.tglPinjam));
    
    const tbody = document.getElementById('riwayatList');
    if (filteredData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center">Tidak ada data riwayat</td></tr>';
        return;
    }
    
    let html = '';
    filteredData.forEach((item, index) => {
        const peminjam = anggota.find(a => a.id == item.anggotaId);
        const bukuItem = buku.find(b => b.id == item.bukuId);
        
        let statusClass = 'badge-success';
        if (item.status === 'Dipinjam') {
            const today = new Date();
            const tglKembali = new Date(item.tglKembaliRencana);
            statusClass = today > tglKembali ? 'badge-danger' : 'badge-warning';
        } else if (item.status === 'Dikembalikan') {
            statusClass = 'badge-info';
        }
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.kode}</td>
                <td>${peminjam ? peminjam.nama : '-'}</td>
                <td>${bukuItem ? bukuItem.judul : '-'}</td>
                <td>${formatDateOnly(item.tglPinjam)}</td>
                <td>${formatDateOnly(item.tglKembaliRencana)}</td>
                <td>${item.tglKembaliReal ? formatDateOnly(item.tglKembaliReal) : '-'}</td>
                <td><span class="${statusClass}">${item.status}</span></td>
                <td>Rp ${(item.denda || 0).toLocaleString()}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function cetakRiwayat() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        alamatSekolah: 'Jl. Pendidikan No. 123, Jakarta'
    };
    
    // Get filter values
    const filterAnggota = document.getElementById('filterAnggota').value;
    const filterTanggalAwal = document.getElementById('filterTanggalAwal').value;
    const filterTanggalAkhir = document.getElementById('filterTanggalAkhir').value;
    const filterStatus = document.getElementById('filterStatus').value;
    
    // Apply filters
    let filteredData = [...peminjaman];
    
    if (filterAnggota) {
        filteredData = filteredData.filter(p => p.anggotaId == filterAnggota);
    }
    
    if (filterTanggalAwal) {
        filteredData = filteredData.filter(p => p.tglPinjam >= filterTanggalAwal);
    }
    
    if (filterTanggalAkhir) {
        filteredData = filteredData.filter(p => p.tglPinjam <= filterTanggalAkhir);
    }
    
    if (filterStatus) {
        filteredData = filteredData.filter(p => p.status === filterStatus);
    }
    
    // Sort by date
    filteredData.sort((a, b) => new Date(b.tglPinjam) - new Date(a.tglPinjam));
    
    let html = `
        <html>
        <head>
            <title>Laporan Riwayat Peminjaman</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; color: #333; }
                .header p { margin: 5px 0; color: #666; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
                th { background: #f5f5f5; }
                .footer { margin-top: 30px; text-align: right; }
                .badge-success { color: #28a745; }
                .badge-danger { color: #dc3545; }
                .badge-warning { color: #ffc107; }
                .badge-info { color: #17a2b8; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${pengaturan.namaPerpustakaan}</h1>
                <p>${pengaturan.alamatSekolah}</p>
                <p>Telp: ${pengaturan.teleponSekolah || '-'} | Email: ${pengaturan.emailSekolah || '-'}</p>
                <h3 style="margin-top: 20px;">LAPORAN RIWAYAT PEMINJAMAN</h3>
                <p>Periode: ${filterTanggalAwal || 'Semua'} s/d ${filterTanggalAkhir || 'Semua'}</p>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Kode</th>
                        <th>Peminjam</th>
                        <th>Buku</th>
                        <th>Tgl Pinjam</th>
                        <th>Tgl Kembali</th>
                        <th>Tgl Kembali Real</th>
                        <th>Status</th>
                        <th>Denda</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    filteredData.forEach((item, index) => {
        const peminjam = anggota.find(a => a.id == item.anggotaId);
        const bukuItem = buku.find(b => b.id == item.bukuId);
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.kode}</td>
                <td>${peminjam ? peminjam.nama : '-'}</td>
                <td>${bukuItem ? bukuItem.judul : '-'}</td>
                <td>${formatDateOnly(item.tglPinjam)}</td>
                <td>${formatDateOnly(item.tglKembaliRencana)}</td>
                <td>${item.tglKembaliReal ? formatDateOnly(item.tglKembaliReal) : '-'}</td>
                <td>${item.status}</td>
                <td>Rp ${(item.denda || 0).toLocaleString()}</td>
            </tr>
        `;
    });
    
    const totalDenda = filteredData.reduce((sum, item) => sum + (item.denda || 0), 0);
    
    html += `
                </tbody>
            </table>
            
            <div class="footer">
                <p>Total Denda: Rp ${totalDenda.toLocaleString()}</p>
                <p>Jakarta, ${new Date().toLocaleDateString('id-ID')}</p>
                <br><br>
                <p>Kepala Perpustakaan</p>
                <br><br>
                <p>${pengaturan.kepalaPerpus || '____________________'}</p>
            </div>
        </body>
        </html>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
}

function downloadRiwayat() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    // Get filter values
    const filterAnggota = document.getElementById('filterAnggota').value;
    const filterTanggalAwal = document.getElementById('filterTanggalAwal').value;
    const filterTanggalAkhir = document.getElementById('filterTanggalAkhir').value;
    const filterStatus = document.getElementById('filterStatus').value;
    
    // Apply filters
    let filteredData = [...peminjaman];
    
    if (filterAnggota) {
        filteredData = filteredData.filter(p => p.anggotaId == filterAnggota);
    }
    
    if (filterTanggalAwal) {
        filteredData = filteredData.filter(p => p.tglPinjam >= filterTanggalAwal);
    }
    
    if (filterTanggalAkhir) {
        filteredData = filteredData.filter(p => p.tglPinjam <= filterTanggalAkhir);
    }
    
    if (filterStatus) {
        filteredData = filteredData.filter(p => p.status === filterStatus);
    }
    
    // Prepare data for CSV
    const csvData = filteredData.map(item => {
        const peminjam = anggota.find(a => a.id == item.anggotaId);
        const bukuItem = buku.find(b => b.id == item.bukuId);
        
        return {
            'Kode': item.kode,
            'Peminjam': peminjam ? peminjam.nama : '-',
            'Buku': bukuItem ? bukuItem.judul : '-',
            'Tanggal Pinjam': item.tglPinjam,
            'Tanggal Kembali Rencana': item.tglKembaliRencana,
            'Tanggal Kembali Real': item.tglKembaliReal || '-',
            'Status': item.status,
            'Denda': item.denda || 0
        };
    });
    
    exportToCSV(csvData, 'Riwayat_Peminjaman');
}