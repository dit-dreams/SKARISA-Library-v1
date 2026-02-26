// js/peminjaman.js

document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(`tab-${this.dataset.tab}`).classList.add('active');
        });
    });
    
    // Load data
    loadPeminjamanData();
    loadAnggotaOptions();
    loadBukuOptions();
    
    // Set default dates
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('tglPinjam').value = today;
    
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    document.getElementById('tglKembaliRencana').value = nextWeek.toISOString().split('T')[0];
    
    // Generate kode pinjam
    generateKodePinjam();
    
    // Event listeners
    document.getElementById('tambahPeminjamanBtn').addEventListener('click', () => openPeminjamanModal('tambah'));
    document.getElementById('simpanPeminjaman').addEventListener('click', savePeminjaman);
    document.getElementById('cariPeminjamanBtn').addEventListener('click', cariPeminjaman);
    document.getElementById('prosesPengembalianBtn').addEventListener('click', prosesPengembalian);
    
    document.querySelectorAll('#peminjamanModal .close, #batalPeminjamanModal').forEach(el => {
        el.addEventListener('click', () => closeModal('peminjamanModal'));
    });
    
    window.addEventListener('click', function(e) {
        if (e.target == document.getElementById('peminjamanModal')) {
            closeModal('peminjamanModal');
        }
    });
});

function generateKodePinjam() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const lastPinjam = peminjaman[peminjaman.length - 1];
    let lastNumber = 0;
    
    if (lastPinjam && lastPinjam.kode) {
        lastNumber = parseInt(lastPinjam.kode.split('-')[1]) || 0;
    }
    
    const newNumber = (lastNumber + 1).toString().padStart(4, '0');
    document.getElementById('kodePinjam').value = `PJ-${newNumber}`;
}

function loadAnggotaOptions() {
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const select = document.getElementById('anggotaPinjam');
    
    let options = '<option value="">Pilih Anggota</option>';
    anggota.forEach(a => {
        options += `<option value="${a.id}">${a.nama} (${a.nomorInduk})</option>`;
    });
    select.innerHTML = options;
}

function loadBukuOptions() {
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const select = document.getElementById('bukuPinjam');
    
    let options = '<option value="">Pilih Buku</option>';
    buku.filter(b => b.stok > 0).forEach(b => {
        options += `<option value="${b.id}">${b.judul} (Stok: ${b.stok})</option>`;
    });
    select.innerHTML = options;
}

function loadPeminjamanData() {
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const tbody = document.getElementById('peminjamanList');
    if (peminjaman.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">Tidak ada data peminjaman</td></tr>';
        return;
    }
    
    let html = '';
    peminjaman.filter(p => p.status === 'Dipinjam').forEach((item, index) => {
        const peminjam = anggota.find(a => a.id == item.anggotaId);
        const bukuItem = buku.find(b => b.id == item.bukuId);
        const today = new Date();
        const tglKembali = new Date(item.tglKembaliRencana);
        const isTerlambat = today > tglKembali;
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.kode}</td>
                <td>${peminjam ? peminjam.nama : '-'}</td>
                <td>${bukuItem ? bukuItem.judul : '-'}</td>
                <td>${formatDateOnly(item.tglPinjam)}</td>
                <td>${formatDateOnly(item.tglKembaliRencana)}</td>
                <td>
                    <span class="badge ${isTerlambat ? 'badge-danger' : 'badge-success'}">
                        ${isTerlambat ? 'Terlambat' : 'Dipinjam'}
                    </span>
                </td>
                <td>
                    <button class="btn-primary" onclick="editPeminjaman(${item.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="hapusPeminjaman(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function openPeminjamanModal(mode, peminjamanId = null) {
    const modal = document.getElementById('peminjamanModal');
    const modalTitle = document.getElementById('peminjamanModalTitle');
    
    if (mode === 'tambah') {
        modalTitle.textContent = 'Tambah Peminjaman';
        document.getElementById('peminjamanForm').reset();
        document.getElementById('peminjamanId').value = '';
        generateKodePinjam();
        
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('tglPinjam').value = today;
        
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        document.getElementById('tglKembaliRencana').value = nextWeek.toISOString().split('T')[0];
    } else if (mode === 'edit' && peminjamanId) {
        modalTitle.textContent = 'Edit Peminjaman';
        const peminjaman = JSON.parse(localStorage.getItem('peminjaman')).find(p => p.id == peminjamanId);
        if (peminjaman) {
            document.getElementById('peminjamanId').value = peminjaman.id;
            document.getElementById('kodePinjam').value = peminjaman.kode;
            document.getElementById('anggotaPinjam').value = peminjaman.anggotaId;
            document.getElementById('bukuPinjam').value = peminjaman.bukuId;
            document.getElementById('tglPinjam').value = peminjaman.tglPinjam;
            document.getElementById('tglKembaliRencana').value = peminjaman.tglKembaliRencana;
            document.getElementById('keterangan').value = peminjaman.keterangan || '';
        }
    }
    
    modal.style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function savePeminjaman() {
    const id = document.getElementById('peminjamanId').value;
    const kode = document.getElementById('kodePinjam').value;
    const anggotaId = document.getElementById('anggotaPinjam').value;
    const bukuId = document.getElementById('bukuPinjam').value;
    const tglPinjam = document.getElementById('tglPinjam').value;
    const tglKembaliRencana = document.getElementById('tglKembaliRencana').value;
    const keterangan = document.getElementById('keterangan').value;
    
    if (!anggotaId || !bukuId || !tglPinjam || !tglKembaliRencana) {
        alert('Semua field harus diisi!');
        return;
    }
    
    // Cek stok buku
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    const bukuItem = buku.find(b => b.id == bukuId);
    if (bukuItem.stok <= 0) {
        alert('Stok buku tidak mencukupi!');
        return;
    }
    
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    
    if (id) {
        // Edit
        const index = peminjaman.findIndex(p => p.id == id);
        if (index !== -1) {
            const oldBukuId = peminjaman[index].bukuId;
            
            // Jika buku berubah, kembalikan stok buku lama dan kurangi stok buku baru
            if (oldBukuId != bukuId) {
                // Kembalikan stok buku lama
                const oldBukuIndex = buku.findIndex(b => b.id == oldBukuId);
                if (oldBukuIndex !== -1) {
                    buku[oldBukuIndex].stok++;
                }
                
                // Kurangi stok buku baru
                const newBukuIndex = buku.findIndex(b => b.id == bukuId);
                if (newBukuIndex !== -1) {
                    buku[newBukuIndex].stok--;
                }
            }
            
            peminjaman[index] = { 
                ...peminjaman[index], 
                anggotaId, 
                bukuId, 
                tglPinjam, 
                tglKembaliRencana, 
                keterangan 
            };
        }
    } else {
        // Tambah
        const newPeminjaman = {
            id: generateId(),
            kode,
            anggotaId,
            bukuId,
            tglPinjam,
            tglKembaliRencana,
            tglKembaliReal: null,
            status: 'Dipinjam',
            denda: 0,
            keterangan
        };
        peminjaman.push(newPeminjaman);
        
        // Kurangi stok buku
        const bukuIndex = buku.findIndex(b => b.id == bukuId);
        if (bukuIndex !== -1) {
            buku[bukuIndex].stok--;
        }
    }
    
    localStorage.setItem('peminjaman', JSON.stringify(peminjaman));
    localStorage.setItem('buku', JSON.stringify(buku));
    
    closeModal('peminjamanModal');
    loadPeminjamanData();
    loadBukuOptions();
    showAlert('Data peminjaman berhasil disimpan!');
}

function editPeminjaman(id) {
    openPeminjamanModal('edit', id);
}

function hapusPeminjaman(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
        const buku = JSON.parse(localStorage.getItem('buku')) || [];
        
        const deletedPeminjaman = peminjaman.find(p => p.id == id);
        
        // Kembalikan stok buku jika masih dipinjam
        if (deletedPeminjaman && deletedPeminjaman.status === 'Dipinjam') {
            const bukuIndex = buku.findIndex(b => b.id == deletedPeminjaman.bukuId);
            if (bukuIndex !== -1) {
                buku[bukuIndex].stok++;
            }
        }
        
        const newPeminjaman = peminjaman.filter(p => p.id != id);
        
        localStorage.setItem('peminjaman', JSON.stringify(newPeminjaman));
        localStorage.setItem('buku', JSON.stringify(buku));
        
        loadPeminjamanData();
        loadBukuOptions();
        showAlert('Data peminjaman berhasil dihapus!', 'danger');
    }
}

function cariPeminjaman() {
    const kode = document.getElementById('cariKodePinjam').value;
    if (!kode) {
        alert('Masukkan kode peminjaman!');
        return;
    }
    
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const data = peminjaman.find(p => p.kode === kode && p.status === 'Dipinjam');
    
    if (!data) {
        alert('Data peminjaman tidak ditemukan atau sudah dikembalikan!');
        document.getElementById('detailPeminjaman').style.display = 'none';
        return;
    }
    
    const peminjam = anggota.find(a => a.id == data.anggotaId);
    const bukuItem = buku.find(b => b.id == data.bukuId);
    
    document.getElementById('detailKodePinjam').textContent = data.kode;
    document.getElementById('detailPeminjam').textContent = peminjam ? peminjam.nama : '-';
    document.getElementById('detailBuku').textContent = bukuItem ? bukuItem.judul : '-';
    document.getElementById('detailTglPinjam').textContent = formatDateOnly(data.tglPinjam);
    document.getElementById('detailTglKembali').textContent = formatDateOnly(data.tglKembaliRencana);
    
    // Hitung denda
    const today = new Date();
    const tglKembali = new Date(data.tglKembaliRencana);
    const selisihHari = Math.ceil((today - tglKembali) / (1000 * 60 * 60 * 24));
    
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || { dendaPerHari: 1000 };
    const denda = selisihHari > 0 ? selisihHari * pengaturan.dendaPerHari : 0;
    
    document.getElementById('detailDenda').textContent = `Rp ${denda.toLocaleString()}`;
    
    document.getElementById('detailPeminjaman').style.display = 'block';
}

function prosesPengembalian() {
    const kode = document.getElementById('cariKodePinjam').value;
    const catatan = document.getElementById('catatanPengembalian').value;
    
    if (!kode) return;
    
    const peminjaman = JSON.parse(localStorage.getItem('peminjaman')) || [];
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const index = peminjaman.findIndex(p => p.kode === kode && p.status === 'Dipinjam');
    
    if (index === -1) return;
    
    // Update status peminjaman
    peminjaman[index].status = 'Dikembalikan';
    peminjaman[index].tglKembaliReal = new Date().toISOString().split('T')[0];
    peminjaman[index].catatan = catatan;
    
    // Hitung denda
    const today = new Date();
    const tglKembali = new Date(peminjaman[index].tglKembaliRencana);
    const selisihHari = Math.ceil((today - tglKembali) / (1000 * 60 * 60 * 24));
    
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || { dendaPerHari: 1000 };
    peminjaman[index].denda = selisihHari > 0 ? selisihHari * pengaturan.dendaPerHari : 0;
    
    // Kembalikan stok buku
    const bukuIndex = buku.findIndex(b => b.id == peminjaman[index].bukuId);
    if (bukuIndex !== -1) {
        buku[bukuIndex].stok++;
    }
    
    localStorage.setItem('peminjaman', JSON.stringify(peminjaman));
    localStorage.setItem('buku', JSON.stringify(buku));
    
    alert('Pengembalian berhasil diproses!');
    
    // Reset form
    document.getElementById('cariKodePinjam').value = '';
    document.getElementById('catatanPengembalian').value = '';
    document.getElementById('detailPeminjaman').style.display = 'none';
    
    loadPeminjamanData();
    loadBukuOptions();
}