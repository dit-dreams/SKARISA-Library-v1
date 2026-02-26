// js/laporan.js

function cetakLaporan(jenis) {
    switch(jenis) {
        case 'buku':
            cetakLaporanBuku();
            break;
        case 'anggota':
            cetakLaporanAnggota();
            break;
        case 'peminjaman':
            cetakLaporanPeminjaman();
            break;
        case 'pengembalian':
            cetakLaporanPengembalian();
            break;
        case 'terlambat':
            cetakLaporanTerlambat();
            break;
        case 'statistik':
            cetakLaporanStatistik();
            break;
    }
}

function downloadLaporan(jenis) {
    switch(jenis) {
        case 'buku':
            downloadLaporanBuku();
            break;
        case 'anggota':
            downloadLaporanAnggota();
            break;
        case 'peminjaman':
            downloadLaporanPeminjaman();
            break;
        case 'pengembalian':
            downloadLaporanPengembalian();
            break;
        case 'terlambat':
            downloadLaporanTerlambat();
            break;
        case 'statistik':
            downloadLaporanStatistik();
            break;
    }
}

function cetakLaporanBuku() {
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        alamatSekolah: 'Jl. Pendidikan No. 123, Jakarta'
    };
    
    let html = `
        <html>
        <head>
            <title>Laporan Data Buku</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; color: #333; }
                .header p { margin: 5px 0; color: #666; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
                th { background: #f5f5f5; }
                .footer { margin-top: 30px; text-align: right; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${pengaturan.namaPerpustakaan}</h1>
                <p>${pengaturan.alamatSekolah}</p>
                <h3 style="margin-top: 20px;">LAPORAN DATA BUKU</h3>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Kode</th>
                        <th>Judul</th>
                        <th>Pengarang</th>
                        <th>Penerbit</th>
                        <th>Tahun</th>
                        <th>Stok</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    buku.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.kode}</td>
                <td>${item.judul}</td>
                <td>${item.pengarang}</td>
                <td>${item.penerbit}</td>
                <td>${item.tahun}</td>
                <td>${item.stok}</td>
            </tr>
        `;
    });
    
    const totalStok = buku.reduce((sum, item) => sum + item.stok, 0);
    
    html += `
                </tbody>
            </table>
            
            <div class="footer">
                <p>Total Judul Buku: ${buku.length}</p>
                <p>Total Stok Buku: ${totalStok}</p>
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

function cetakLaporanAnggota() {
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        alamatSekolah: 'Jl. Pendidikan No. 123, Jakarta'
    };
    
    let html = `
        <html>
        <head>
            <title>Laporan Data Anggota</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; color: #333; }
                .header p { margin: 5px 0; color: #666; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
                th { background: #f5f5f5; }
                .footer { margin-top: 30px; text-align: right; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${pengaturan.namaPerpustakaan}</h1>
                <p>${pengaturan.alamatSekolah}</p>
                <h3 style="margin-top: 20px;">LAPORAN DATA ANGGOTA</h3>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>NIS/NIP</th>
                        <th>Nama</th>
                        <th>Kelas</th>
                        <th>Jenis</th>
                        <th>No. Telp</th>
                        <th>Alamat</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    anggota.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nomorInduk}</td>
                <td>${item.nama}</td>
                <td>${item.kelas || '-'}</td>
                <td>${item.jenis}</td>
                <td>${item.noTelp}</td>
                <td>${item.alamat}</td>
            </tr>
        `;
    });
    
    const siswa = anggota.filter(a => a.jenis === 'Siswa').length;
    const guru = anggota.filter(a => a.jenis === 'Guru').length;
    const staff = anggota.filter(a => a.jenis === 'Staff').length;
    
    html += `
                </tbody>
            </table>
            
            <div class="footer">
                <p>Total Anggota: ${anggota.length}</p>
                <p>Siswa: ${siswa} | Guru: ${guru} | Staff: ${staff}</p>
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

function cetakLaporanPeminjaman() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        alamatSekolah: 'Jl. Pendidikan No. 123, Jakarta'
    };
    
    const peminjamanAktif = peminjaman.filter(p => p.status === 'Dipinjam');
    
    let html = `
        <html>
        <head>
            <title>Laporan Peminjaman Aktif</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; color: #333; }
                .header p { margin: 5px 0; color: #666; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
                th { background: #f5f5f5; }
                .footer { margin-top: 30px; text-align: right; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${pengaturan.namaPerpustakaan}</h1>
                <p>${pengaturan.alamatSekolah}</p>
                <h3 style="margin-top: 20px;">LAPORAN PEMINJAMAN AKTIF</h3>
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
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    peminjamanAktif.forEach((item, index) => {
        const peminjam = anggota.find(a => a.id == item.anggotaId);
        const bukuItem = buku.find(b => b.id == item.bukuId);
        
        const today = new Date();
        const tglKembali = new Date(item.tglKembaliRencana);
        const status = today > tglKembali ? 'Terlambat' : 'Dipinjam';
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.kode}</td>
                <td>${peminjam ? peminjam.nama : '-'}</td>
                <td>${bukuItem ? bukuItem.judul : '-'}</td>
                <td>${formatDateOnly(item.tglPinjam)}</td>
                <td>${formatDateOnly(item.tglKembaliRencana)}</td>
                <td>${status}</td>
            </tr>
        `;
    });
    
    const terlambat = peminjamanAktif.filter(p => {
        const today = new Date();
        const tglKembali = new Date(p.tglKembaliRencana);
        return today > tglKembali;
    }).length;
    
    html += `
                </tbody>
            </table>
            
            <div class="footer">
                <p>Total Peminjaman Aktif: ${peminjamanAktif.length}</p>
                <p>Terlambat: ${terlambat}</p>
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

function cetakLaporanPengembalian() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        alamatSekolah: 'Jl. Pendidikan No. 123, Jakarta'
    };
    
    const pengembalian = peminjaman.filter(p => p.status === 'Dikembalikan');
    
    let html = `
        <html>
        <head>
            <title>Laporan Pengembalian Buku</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; color: #333; }
                .header p { margin: 5px 0; color: #666; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
                th { background: #f5f5f5; }
                .footer { margin-top: 30px; text-align: right; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${pengaturan.namaPerpustakaan}</h1>
                <p>${pengaturan.alamatSekolah}</p>
                <h3 style="margin-top: 20px;">LAPORAN PENGEMBALIAN BUKU</h3>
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
                        <th>Denda</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    pengembalian.forEach((item, index) => {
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
                <td>${formatDateOnly(item.tglKembaliReal)}</td>
                <td>Rp ${(item.denda || 0).toLocaleString()}</td>
            </tr>
        `;
    });
    
    const totalDenda = pengembalian.reduce((sum, item) => sum + (item.denda || 0), 0);
    
    html += `
                </tbody>
            </table>
            
            <div class="footer">
                <p>Total Pengembalian: ${pengembalian.length}</p>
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

function cetakLaporanTerlambat() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        alamatSekolah: 'Jl. Pendidikan No. 123, Jakarta'
    };
    
    const terlambat = peminjaman.filter(p => {
        if (p.status === 'Dipinjam') {
            const today = new Date();
            const tglKembali = new Date(p.tglKembaliRencana);
            return today > tglKembali;
        }
        return false;
    });
    
    let html = `
        <html>
        <head>
            <title>Laporan Keterlambatan</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; color: #333; }
                .header p { margin: 5px 0; color: #666; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
                th { background: #f5f5f5; }
                .footer { margin-top: 30px; text-align: right; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${pengaturan.namaPerpustakaan}</h1>
                <p>${pengaturan.alamatSekolah}</p>
                <h3 style="margin-top: 20px;">LAPORAN KETERLAMBATAN PENGEMBALIAN</h3>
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
                        <th>Keterlambatan (Hari)</th>
                        <th>Estimasi Denda</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    terlambat.forEach((item, index) => {
        const peminjam = anggota.find(a => a.id == item.anggotaId);
        const bukuItem = buku.find(b => b.id == item.bukuId);
        
        const today = new Date();
        const tglKembali = new Date(item.tglKembaliRencana);
        const selisihHari = Math.ceil((today - tglKembali) / (1000 * 60 * 60 * 24));
        
        const pengaturanDenda = JSON.parse(localStorage.getItem('pengaturan')) || { dendaPerHari: 1000 };
        const estimasiDenda = selisihHari * pengaturanDenda.dendaPerHari;
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.kode}</td>
                <td>${peminjam ? peminjam.nama : '-'}</td>
                <td>${bukuItem ? bukuItem.judul : '-'}</td>
                <td>${formatDateOnly(item.tglPinjam)}</td>
                <td>${formatDateOnly(item.tglKembaliRencana)}</td>
                <td>${selisihHari} hari</td>
                <td>Rp ${estimasiDenda.toLocaleString()}</td>
            </tr>
        `;
    });
    
    const totalEstimasiDenda = terlambat.reduce((sum, item) => {
        const today = new Date();
        const tglKembali = new Date(item.tglKembaliRencana);
        const selisihHari = Math.ceil((today - tglKembali) / (1000 * 60 * 60 * 24));
        const pengaturanDenda = JSON.parse(localStorage.getItem('pengaturan')) || { dendaPerHari: 1000 };
        return sum + (selisihHari * pengaturanDenda.dendaPerHari);
    }, 0);
    
    html += `
                </tbody>
            </table>
            
            <div class="footer">
                <p>Total Keterlambatan: ${terlambat.length}</p>
                <p>Total Estimasi Denda: Rp ${totalEstimasiDenda.toLocaleString()}</p>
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

function cetakLaporanStatistik() {
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        alamatSekolah: 'Jl. Pendidikan No. 123, Jakarta'
    };
    
    const bulanIni = new Date().getMonth();
    const tahunIni = new Date().getFullYear();
    
    const peminjamanBulanIni = peminjaman.filter(p => {
        const tgl = new Date(p.tglPinjam);
        return tgl.getMonth() === bulanIni && tgl.getFullYear() === tahunIni;
    });
    
    const pengembalianBulanIni = peminjaman.filter(p => {
        if (p.tglKembaliReal) {
            const tgl = new Date(p.tglKembaliReal);
            return tgl.getMonth() === bulanIni && tgl.getFullYear() === tahunIni;
        }
        return false;
    });
    
    const bukuDipinjam = peminjaman.filter(p => p.status === 'Dipinjam').length;
    const bukuTersedia = buku.reduce((sum, b) => sum + b.stok, 0);
    
    const anggotaAktif = new Set(peminjaman.map(p => p.anggotaId)).size;
    
    let html = `
        <html>
        <head>
            <title>Laporan Statistik Perpustakaan</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; color: #333; }
                .header p { margin: 5px 0; color: #666; }
                .stats-container {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 20px;
                    margin: 30px 0;
                }
                .stat-box {
                    border: 1px solid #ddd;
                    padding: 20px;
                    border-radius: 8px;
                    background: #f9f9f9;
                }
                .stat-box h3 {
                    margin: 0 0 10px 0;
                    color: #667eea;
                }
                .stat-box .number {
                    font-size: 32px;
                    font-weight: bold;
                    color: #333;
                }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
                th { background: #f5f5f5; }
                .footer { margin-top: 30px; text-align: right; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${pengaturan.namaPerpustakaan}</h1>
                <p>${pengaturan.alamatSekolah}</p>
                <h3 style="margin-top: 20px;">LAPORAN STATISTIK PERPUSTAKAAN</h3>
                <p>Periode: ${new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</p>
            </div>
            
            <div class="stats-container">
                <div class="stat-box">
                    <h3>Total Buku</h3>
                    <div class="number">${buku.length}</div>
                </div>
                
                <div class="stat-box">
                    <h3>Total Stok Buku</h3>
                    <div class="number">${bukuTersedia}</div>
                </div>
                
                <div class="stat-box">
                    <h3>Total Anggota</h3>
                    <div class="number">${anggota.length}</div>
                </div>
                
                <div class="stat-box">
                    <h3>Anggota Aktif</h3>
                    <div class="number">${anggotaAktif}</div>
                </div>
                
                <div class="stat-box">
                    <h3>Buku Dipinjam</h3>
                    <div class="number">${bukuDipinjam}</div>
                </div>
                
                <div class="stat-box">
                    <h3>Peminjaman Bulan Ini</h3>
                    <div class="number">${peminjamanBulanIni.length}</div>
                </div>
                
                <div class="stat-box">
                    <h3>Pengembalian Bulan Ini</h3>
                    <div class="number">${pengembalianBulanIni.length}</div>
                </div>
                
                <div class="stat-box">
                    <h3>Total Denda</h3>
                    <div class="number">Rp ${peminjaman.reduce((sum, p) => sum + (p.denda || 0), 0).toLocaleString()}</div>
                </div>
            </div>
            
            <h3>Distribusi Anggota per Jenis</h3>
            <table>
                <thead>
                    <tr>
                        <th>Jenis Anggota</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Siswa</td>
                        <td>${anggota.filter(a => a.jenis === 'Siswa').length}</td>
                    </tr>
                    <tr>
                        <td>Guru</td>
                        <td>${anggota.filter(a => a.jenis === 'Guru').length}</td>
                    </tr>
                    <tr>
                        <td>Staff</td>
                        <td>${anggota.filter(a => a.jenis === 'Staff').length}</td>
                    </tr>
                </tbody>
            </table>
            
            <div class="footer">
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

function downloadLaporanBuku() {
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const csvData = buku.map(b => ({
        'Kode': b.kode,
        'Judul': b.judul,
        'Pengarang': b.pengarang,
        'Penerbit': b.penerbit,
        'Tahun': b.tahun,
        'Stok': b.stok
    }));
    
    exportToCSV(csvData, 'Laporan_Buku');
}

function downloadLaporanAnggota() {
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    
    const csvData = anggota.map(a => ({
        'NIS/NIP': a.nomorInduk,
        'Nama': a.nama,
        'Kelas': a.kelas || '-',
        'Jenis': a.jenis,
        'No. Telepon': a.noTelp,
        'Alamat': a.alamat
    }));
    
    exportToCSV(csvData, 'Laporan_Anggota');
}

function downloadLaporanPeminjaman() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const csvData = peminjaman
        .filter(p => p.status === 'Dipinjam')
        .map(p => {
            const peminjam = anggota.find(a => a.id == p.anggotaId);
            const bukuItem = buku.find(b => b.id == p.bukuId);
            
            const today = new Date();
            const tglKembali = new Date(p.tglKembaliRencana);
            const status = today > tglKembali ? 'Terlambat' : 'Dipinjam';
            
            return {
                'Kode': p.kode,
                'Peminjam': peminjam ? peminjam.nama : '-',
                'Buku': bukuItem ? bukuItem.judul : '-',
                'Tanggal Pinjam': p.tglPinjam,
                'Tanggal Kembali Rencana': p.tglKembaliRencana,
                'Status': status
            };
        });
    
    exportToCSV(csvData, 'Laporan_Peminjaman_Aktif');
}

function downloadLaporanPengembalian() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const csvData = peminjaman
        .filter(p => p.status === 'Dikembalikan')
        .map(p => {
            const peminjam = anggota.find(a => a.id == p.anggotaId);
            const bukuItem = buku.find(b => b.id == p.bukuId);
            
            return {
                'Kode': p.kode,
                'Peminjam': peminjam ? peminjam.nama : '-',
                'Buku': bukuItem ? bukuItem.judul : '-',
                'Tanggal Pinjam': p.tglPinjam,
                'Tanggal Kembali Rencana': p.tglKembaliRencana,
                'Tanggal Kembali Real': p.tglKembaliReal || '-',
                'Denda': p.denda || 0
            };
        });
    
    exportToCSV(csvData, 'Laporan_Pengembalian');
}

function downloadLaporanTerlambat() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || { dendaPerHari: 1000 };
    
    const terlambat = peminjaman.filter(p => {
        if (p.status === 'Dipinjam') {
            const today = new Date();
            const tglKembali = new Date(p.tglKembaliRencana);
            return today > tglKembali;
        }
        return false;
    });
    
    const csvData = terlambat.map(p => {
        const peminjam = anggota.find(a => a.id == p.anggotaId);
        const bukuItem = buku.find(b => b.id == p.bukuId);
        
        const today = new Date();
        const tglKembali = new Date(p.tglKembaliRencana);
        const selisihHari = Math.ceil((today - tglKembali) / (1000 * 60 * 60 * 24));
        const estimasiDenda = selisihHari * pengaturan.dendaPerHari;
        
        return {
            'Kode': p.kode,
            'Peminjam': peminjam ? peminjam.nama : '-',
            'Buku': bukuItem ? bukuItem.judul : '-',
            'Tanggal Pinjam': p.tglPinjam,
            'Tanggal Kembali Rencana': p.tglKembaliRencana,
            'Keterlambatan (Hari)': selisihHari,
            'Estimasi Denda': estimasiDenda
        };
    });
    
    exportToCSV(csvData, 'Laporan_Keterlambatan');
}

function downloadLaporanStatistik() {
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    
    const bulanIni = new Date().getMonth();
    const tahunIni = new Date().getFullYear();
    
    const peminjamanBulanIni = peminjaman.filter(p => {
        const tgl = new Date(p.tglPinjam);
        return tgl.getMonth() === bulanIni && tgl.getFullYear() === tahunIni;
    });
    
    const bukuDipinjam = peminjaman.filter(p => p.status === 'Dipinjam').length;
    const bukuTersedia = buku.reduce((sum, b) => sum + b.stok, 0);
    const anggotaAktif = new Set(peminjaman.map(p => p.anggotaId)).size;
    const totalDenda = peminjaman.reduce((sum, p) => sum + (p.denda || 0), 0);
    
    const csvData = [
        {
            'Kategori': 'Total Buku',
            'Jumlah': buku.length
        },
        {
            'Kategori': 'Total Stok Buku',
            'Jumlah': bukuTersedia
        },
        {
            'Kategori': 'Total Anggota',
            'Jumlah': anggota.length
        },
        {
            'Kategori': 'Anggota Aktif',
            'Jumlah': anggotaAktif
        },
        {
            'Kategori': 'Buku Dipinjam',
            'Jumlah': bukuDipinjam
        },
        {
            'Kategori': 'Peminjaman Bulan Ini',
            'Jumlah': peminjamanBulanIni.length
        },
        {
            'Kategori': 'Total Denda',
            'Jumlah': totalDenda
        }
    ];
    
    exportToCSV(csvData, 'Laporan_Statistik');
}