// js/kelas.js

document.addEventListener('DOMContentLoaded', function() {
    loadKelasData();
    
    // Event listeners
    document.getElementById('tambahKelasBtn').addEventListener('click', function() {
        openModal('tambah');
    });
    
    document.getElementById('simpanKelas').addEventListener('click', saveKelas);
    
    document.querySelectorAll('.close, #batalModal').forEach(el => {
        el.addEventListener('click', closeModal);
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('kelasModal');
        if (e.target == modal) {
            closeModal();
        }
    });
});

function loadKelasData() {
    const kelas = JSON.parse(localStorage.getItem('kelas')) || [];
    
    const tbody = document.getElementById('kelasList');
    if (kelas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada data kelas</td></tr>';
        return;
    }
    
    let html = '';
    kelas.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.jurusan}</td>
                <td>${item.jumlahSiswa} Siswa</td>
                <td>
                    <button class="btn-primary" onclick="editKelas(${item.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="hapusKelas(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function openModal(mode, kelasId = null) {
    const modal = document.getElementById('kelasModal');
    const modalTitle = document.getElementById('modalTitle');
    
    if (mode === 'tambah') {
        modalTitle.textContent = 'Tambah Kelas';
        document.getElementById('kelasForm').reset();
        document.getElementById('kelasId').value = '';
    } else if (mode === 'edit' && kelasId) {
        modalTitle.textContent = 'Edit Kelas';
        const kelas = JSON.parse(localStorage.getItem('kelas')).find(k => k.id == kelasId);
        if (kelas) {
            document.getElementById('kelasId').value = kelas.id;
            document.getElementById('namaKelas').value = kelas.nama;
            document.getElementById('jurusan').value = kelas.jurusan;
            document.getElementById('jumlahSiswa').value = kelas.jumlahSiswa;
        }
    }
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('kelasModal').style.display = 'none';
}

function saveKelas() {
    const id = document.getElementById('kelasId').value;
    const nama = document.getElementById('namaKelas').value;
    const jurusan = document.getElementById('jurusan').value;
    const jumlahSiswa = parseInt(document.getElementById('jumlahSiswa').value);
    
    if (!nama || !jurusan || !jumlahSiswa) {
        alert('Semua field harus diisi!');
        return;
    }
    
    const kelas = JSON.parse(localStorage.getItem('kelas')) || [];
    
    if (id) {
        // Edit
        const index = kelas.findIndex(k => k.id == id);
        if (index !== -1) {
            kelas[index] = { ...kelas[index], nama, jurusan, jumlahSiswa };
        }
    } else {
        // Tambah
        const newKelas = {
            id: generateId(),
            nama,
            jurusan,
            jumlahSiswa
        };
        kelas.push(newKelas);
    }
    
    localStorage.setItem('kelas', JSON.stringify(kelas));
    closeModal();
    loadKelasData();
    showAlert('Data kelas berhasil disimpan!');
}

function editKelas(id) {
    openModal('edit', id);
}

function hapusKelas(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        let kelas = JSON.parse(localStorage.getItem('kelas')) || [];
        kelas = kelas.filter(k => k.id != id);
        localStorage.setItem('kelas', JSON.stringify(kelas));
        loadKelasData();
        showAlert('Data kelas berhasil dihapus!', 'danger');
    }
}