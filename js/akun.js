// js/akun.js

document.addEventListener('DOMContentLoaded', function() {
    loadProfilData();
    
    document.getElementById('editProfilBtn').addEventListener('click', openEditProfilModal);
    document.getElementById('simpanEditProfil').addEventListener('click', saveEditProfil);
    document.getElementById('ubahPasswordForm').addEventListener('submit', ubahPassword);
    
    document.querySelectorAll('#editProfilModal .close, #batalEditProfil').forEach(el => {
        el.addEventListener('click', closeEditProfilModal);
    });
    
    window.addEventListener('click', function(e) {
        if (e.target == document.getElementById('editProfilModal')) {
            closeEditProfilModal();
        }
    });
});

function loadProfilData() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === currentUser.id);
    
    if (user) {
        document.getElementById('profileNama').textContent = user.nama;
        document.getElementById('profileUsername').textContent = `@${user.username}`;
        
        document.getElementById('detailNama').textContent = user.nama;
        document.getElementById('detailUsername').textContent = user.username;
        document.getElementById('detailEmail').textContent = user.email || '-';
        document.getElementById('detailRole').textContent = user.role || 'User';
        document.getElementById('detailTerdaftar').textContent = formatDate(user.terdaftar);
        document.getElementById('detailLastLogin').textContent = user.lastLogin ? formatDate(user.lastLogin) : 'Belum pernah login';
    }
}

function openEditProfilModal() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === currentUser.id);
    
    if (user) {
        document.getElementById('editNama').value = user.nama;
        document.getElementById('editEmail').value = user.email || '';
        
        document.getElementById('editProfilModal').style.display = 'block';
    }
}

function closeEditProfilModal() {
    document.getElementById('editProfilModal').style.display = 'none';
}

function saveEditProfil() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const nama = document.getElementById('editNama').value;
    const email = document.getElementById('editEmail').value;
    
    if (!nama) {
        alert('Nama harus diisi!');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.id === currentUser.id);
    
    if (index !== -1) {
        users[index].nama = nama;
        users[index].email = email;
        
        localStorage.setItem('users', JSON.stringify(users));
        
        // Update current user
        localStorage.setItem('currentUser', JSON.stringify(users[index]));
        
        closeEditProfilModal();
        loadProfilData();
        
        // Update display name di header
        document.getElementById('userDisplay').textContent = nama;
        
        showAlert('Profil berhasil diperbarui!');
    }
}

function ubahPassword(e) {
    e.preventDefault();
    
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const passwordLama = document.getElementById('passwordLama').value;
    const passwordBaru = document.getElementById('passwordBaru').value;
    const konfirmasiPassword = document.getElementById('konfirmasiPasswordBaru').value;
    
    if (!passwordLama || !passwordBaru || !konfirmasiPassword) {
        alert('Semua field password harus diisi!');
        return;
    }
    
    if (passwordBaru !== konfirmasiPassword) {
        alert('Password baru dan konfirmasi tidak cocok!');
        return;
    }
    
    if (passwordBaru.length < 6) {
        alert('Password baru minimal 6 karakter!');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.id === currentUser.id);
    
    if (index !== -1) {
        if (users[index].password !== passwordLama) {
            alert('Password lama salah!');
            return;
        }
        
        users[index].password = passwordBaru;
        localStorage.setItem('users', JSON.stringify(users));
        
        document.getElementById('ubahPasswordForm').reset();
        showAlert('Password berhasil diubah!');
    }
}