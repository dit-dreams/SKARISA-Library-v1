// js/data.js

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
    loadKelasOptions();
    loadBukuData();
    loadAnggotaData();
    
    // Event listeners for Buku
    document.getElementById('tambahBukuBtn').addEventListener('click', () => openBukuModal('tambah'));
    document.getElementById('simpanBuku').addEventListener('click', saveBuku);
    document.getElementById('searchBuku').addEventListener('keyup', searchBuku);
    
    // Event listeners for Anggota
    document.getElementById('tambahAnggotaBtn').addEventListener('click', () => openAnggotaModal('tambah'));
    document.getElementById('simpanAnggota').addEventListener('click', saveAnggota);
    document.getElementById('searchAnggota').addEventListener('keyup', searchAnggota);
    
    // Modal close buttons
    document.querySelectorAll('#bukuModal .close, #batalBukuModal').forEach(el => {
        el.addEventListener('click', () => closeModal('bukuModal'));
    });
    
    document.querySelectorAll('#anggotaModal .close, #batalAnggotaModal').forEach(el => {
        el.addEventListener('click', () => closeModal('anggotaModal'));
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target == document.getElementById('bukuModal')) {
            closeModal('bukuModal');
        }
        if (e.target == document.getElementById('anggotaModal')) {
            closeModal('anggotaModal');
        }
    });
});

function loadKelasOptions() {
    const kelas = JSON.parse(localStorage.getItem('kelas')) || [];
    const select = document.getElementById('kelasAnggota');
    
    let options = '<option value="">Pilih Kelas</option>';
    kelas.forEach(k => {
        options += `<option value="${k.nama}">${k.nama}</option>`;
    });
    select.innerHTML = options;
}

// Buku Functions
function loadBukuData() {
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const tbody = document.getElementById('bukuList');
    if (buku.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">Tidak ada data buku</td></tr>';
        return;
    }
    
    let html = '';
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
                <td>
                    <button class="btn-primary" onclick="editBuku(${item.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="hapusBuku(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function searchBuku() {
    const keyword = this.value.toLowerCase();
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    const filtered = buku.filter(b => 
        b.judul.toLowerCase().includes(keyword) ||
        b.pengarang.toLowerCase().includes(keyword) ||
        b.penerbit.toLowerCase().includes(keyword) ||
        b.kode.toLowerCase().includes(keyword)
    );
    
    const tbody = document.getElementById('bukuList');
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">Buku tidak ditemukan</td></tr>';
        return;
    }
    
    let html = '';
    filtered.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.kode}</td>
                <td>${item.judul}</td>
                <td>${item.pengarang}</td>
                <td>${item.penerbit}</td>
                <td>${item.tahun}</td>
                <td>${item.stok}</td>
                <td>
                    <button class="btn-primary" onclick="editBuku(${item.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="hapusBuku(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function openBukuModal(mode, bukuId = null) {
    const modal = document.getElementById('bukuModal');
    const modalTitle = document.getElementById('bukuModalTitle');
    
    if (mode === 'tambah') {
        modalTitle.textContent = 'Tambah Buku';
        document.getElementById('bukuForm').reset();
        document.getElementById('bukuId').value = '';
        
        // Generate kode buku otomatis
        const buku = JSON.parse(localStorage.getItem('buku')) || [];
        const lastCode = buku.length > 0 ? buku[buku.length - 1].kode : 'BK-000';
        const lastNumber = parseInt(lastCode.split('-')[1]);
        const newNumber = (lastNumber + 1).toString().padStart(3, '0');
        document.getElementById('kodeBuku').value = `BK-${newNumber}`;
    } else if (mode === 'edit' && bukuId) {
        modalTitle.textContent = 'Edit Buku';
        const buku = JSON.parse(localStorage.getItem('buku')).find(b => b.id == bukuId);
        if (buku) {
            document.getElementById('bukuId').value = buku.id;
            document.getElementById('kodeBuku').value = buku.kode;
            document.getElementById('judulBuku').value = buku.judul;
            document.getElementById('pengarang').value = buku.pengarang;
            document.getElementById('penerbit').value = buku.penerbit;
            document.getElementById('tahunTerbit').value = buku.tahun;
            document.getElementById('stokBuku').value = buku.stok;
        }
    }
    
    modal.style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function saveBuku() {
    const id = document.getElementById('bukuId').value;
    const kode = document.getElementById('kodeBuku').value;
    const judul = document.getElementById('judulBuku').value;
    const pengarang = document.getElementById('pengarang').value;
    const penerbit = document.getElementById('penerbit').value;
    const tahun = parseInt(document.getElementById('tahunTerbit').value);
    const stok = parseInt(document.getElementById('stokBuku').value);
    
    if (!kode || !judul || !pengarang || !penerbit || !tahun || !stok) {
        alert('Semua field harus diisi!');
        return;
    }
    
    const buku = JSON.parse(localStorage.getItem('buku')) || [];
    
    if (id) {
        // Edit
        const index = buku.findIndex(b => b.id == id);
        if (index !== -1) {
            buku[index] = { ...buku[index], kode, judul, pengarang, penerbit, tahun, stok };
        }
    } else {
        // Tambah
        const newBuku = {
            id: generateId(),
            kode,
            judul,
            pengarang,
            penerbit,
            tahun,
            stok
        };
        buku.push(newBuku);
    }
    
    localStorage.setItem('buku', JSON.stringify(buku));
    closeModal('bukuModal');
    loadBukuData();
    showAlert('Data buku berhasil disimpan!');
}

function editBuku(id) {
    openBukuModal('edit', id);
}

function hapusBuku(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        let buku = JSON.parse(localStorage.getItem('buku')) || [];
        buku = buku.filter(b => b.id != id);
        localStorage.setItem('buku', JSON.stringify(buku));
        loadBukuData();
        showAlert('Data buku berhasil dihapus!', 'danger');
    }
}

// Anggota Functions
function loadAnggotaData() {
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    
    const tbody = document.getElementById('anggotaList');
    if (anggota.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Tidak ada data anggota</td></tr>';
        return;
    }
    
    let html = '';
    anggota.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nomorInduk}</td>
                <td>${item.nama}</td>
                <td>${item.kelas || '-'}</td>
                <td>${item.jenis}</td>
                <td>${item.noTelp}</td>
                <td>
                    <button class="btn-primary" onclick="editAnggota(${item.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="hapusAnggota(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function searchAnggota() {
    const keyword = this.value.toLowerCase();
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    
    const filtered = anggota.filter(a => 
        a.nama.toLowerCase().includes(keyword) ||
        a.nomorInduk.toLowerCase().includes(keyword) ||
        (a.kelas && a.kelas.toLowerCase().includes(keyword)) ||
        a.noTelp.includes(keyword)
    );
    
    const tbody = document.getElementById('anggotaList');
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Anggota tidak ditemukan</td></tr>';
        return;
    }
    
    let html = '';
    filtered.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nomorInduk}</td>
                <td>${item.nama}</td>
                <td>${item.kelas || '-'}</td>
                <td>${item.jenis}</td>
                <td>${item.noTelp}</td>
                <td>
                    <button class="btn-primary" onclick="editAnggota(${item.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="hapusAnggota(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function openAnggotaModal(mode, anggotaId = null) {
    const modal = document.getElementById('anggotaModal');
    const modalTitle = document.getElementById('anggotaModalTitle');
    
    if (mode === 'tambah') {
        modalTitle.textContent = 'Tambah Anggota';
        document.getElementById('anggotaForm').reset();
        document.getElementById('anggotaId').value = '';
    } else if (mode === 'edit' && anggotaId) {
        modalTitle.textContent = 'Edit Anggota';
        const anggota = JSON.parse(localStorage.getItem('anggota')).find(a => a.id == anggotaId);
        if (anggota) {
            document.getElementById('anggotaId').value = anggota.id;
            document.getElementById('nomorInduk').value = anggota.nomorInduk;
            document.getElementById('namaAnggota').value = anggota.nama;
            document.getElementById('kelasAnggota').value = anggota.kelas || '';
            document.getElementById('jenisAnggota').value = anggota.jenis;
            document.getElementById('noTelp').value = anggota.noTelp;
            document.getElementById('alamat').value = anggota.alamat;
        }
    }
    
    modal.style.display = 'block';
}

function saveAnggota() {
    const id = document.getElementById('anggotaId').value;
    const nomorInduk = document.getElementById('nomorInduk').value;
    const nama = document.getElementById('namaAnggota').value;
    const kelas = document.getElementById('kelasAnggota').value;
    const jenis = document.getElementById('jenisAnggota').value;
    const noTelp = document.getElementById('noTelp').value;
    const alamat = document.getElementById('alamat').value;
    
    if (!nomorInduk || !nama || !jenis || !noTelp || !alamat) {
        alert('Semua field harus diisi!');
        return;
    }
    
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    
    if (id) {
        // Edit
        const index = anggota.findIndex(a => a.id == id);
        if (index !== -1) {
            anggota[index] = { ...anggota[index], nomorInduk, nama, kelas, jenis, noTelp, alamat };
        }
    } else {
        // Tambah
        const newAnggota = {
            id: generateId(),
            nomorInduk,
            nama,
            kelas,
            jenis,
            noTelp,
            alamat
        };
        anggota.push(newAnggota);
    }
    
    localStorage.setItem('anggota', JSON.stringify(anggota));
    closeModal('anggotaModal');
    loadAnggotaData();
    showAlert('Data anggota berhasil disimpan!');
}

function editAnggota(id) {
    openAnggotaModal('edit', id);
}

function hapusAnggota(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        let anggota = JSON.parse(localStorage.getItem('anggota')) || [];
        anggota = anggota.filter(a => a.id != id);
        localStorage.setItem('anggota', JSON.stringify(anggota));
        loadAnggotaData();
        showAlert('Data anggota berhasil dihapus!', 'danger');
    }
}