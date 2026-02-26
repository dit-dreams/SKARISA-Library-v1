// js/kartu-anggota.js

document.addEventListener('DOMContentLoaded', function() {
    loadAnggotaOptions();
    
    document.getElementById('pilihAnggotaKartu').addEventListener('change', function() {
        const btn = document.getElementById('tampilkanKartuBtn');
        btn.disabled = !this.value;
    });
    
    document.getElementById('tampilkanKartuBtn').addEventListener('click', tampilkanKartu);
    document.getElementById('cetakKartuBtn').addEventListener('click', cetakKartu);
    document.getElementById('downloadKartuBtn').addEventListener('click', downloadKartu);
});

function loadAnggotaOptions() {
    const anggota = JSON.parse(localStorage.getItem('anggota')) || [];
    const select = document.getElementById('pilihAnggotaKartu');
    
    let options = '<option value="">-- Pilih Anggota --</option>';
    anggota.forEach(a => {
        options += `<option value="${a.id}">${a.nama} (${a.nomorInduk})</option>`;
    });
    select.innerHTML = options;
}

function tampilkanKartu() {
    const anggotaId = document.getElementById('pilihAnggotaKartu').value;
    if (!anggotaId) return;
    
    const anggota = JSON.parse(localStorage.getItem('anggota')).find(a => a.id == anggotaId);
    const pengaturan = JSON.parse(localStorage.getItem('pengaturan')) || {
        namaPerpustakaan: 'Perpustakaan Skarisa',
        kepalaPerpus: 'Dr. Siti Aminah, M.Pd'
    };
    
    const kartuHtml = `
        <div class="kartu-preview" id="kartuAnggota">
            <div class="kartu-header">
                <i class="fas fa-book-open"></i>
                <h3>${pengaturan.namaPerpustakaan || 'Perpustakaan Skarisa'}</h3>
            </div>
            
            <div class="kartu-body">
                <div class="kartu-info">
                    <div class="label">Nomor Induk</div>
                    <div class="value">${anggota.nomorInduk}</div>
                </div>
                
                <div class="kartu-info">
                    <div class="label">Nama Lengkap</div>
                    <div class="value">${anggota.nama}</div>
                </div>
                
                <div class="kartu-info">
                    <div class="label">Kelas</div>
                    <div class="value">${anggota.kelas || '-'}</div>
                </div>
                
                <div class="kartu-info">
                    <div class="label">Jenis Anggota</div>
                    <div class="value">${anggota.jenis}</div>
                </div>
                
                <div class="kartu-info">
                    <div class="label">No. Telepon</div>
                    <div class="value">${anggota.noTelp}</div>
                </div>
            </div>
            
            <div class="kartu-footer">
                <p>Kepala Perpustakaan</p>
                <p><strong>${pengaturan.kepalaPerpus || 'Dr. Siti Aminah, M.Pd'}</strong></p>
                <p style="margin-top: 10px; font-size: 10px;">Berlaku selama menjadi anggota perpustakaan</p>
            </div>
        </div>
    `;
    
    document.getElementById('kartuPreview').innerHTML = kartuHtml;
    document.getElementById('kartuContainer').style.display = 'block';
}

function cetakKartu() {
    const kartu = document.getElementById('kartuAnggota');
    if (!kartu) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Kartu Anggota Perpustakaan</title>
                <style>
                    body {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        min-height: 100vh;
                        font-family: Arial, sans-serif;
                        margin: 0;
                        padding: 20px;
                    }
                    .kartu-preview {
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        border-radius: 15px;
                        padding: 30px;
                        color: white;
                        max-width: 400px;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    }
                    .kartu-header {
                        display: flex;
                        align-items: center;
                        gap: 15px;
                        margin-bottom: 30px;
                        padding-bottom: 20px;
                        border-bottom: 2px solid rgba(255,255,255,0.2);
                    }
                    .kartu-header i {
                        font-size: 40px;
                    }
                    .kartu-header h3 {
                        margin: 0;
                    }
                    .kartu-info {
                        margin-bottom: 15px;
                    }
                    .kartu-info .label {
                        font-size: 12px;
                        opacity: 0.8;
                        margin-bottom: 5px;
                    }
                    .kartu-info .value {
                        font-size: 18px;
                        font-weight: bold;
                    }
                    .kartu-footer {
                        text-align: center;
                        font-size: 12px;
                        opacity: 0.8;
                        padding-top: 20px;
                        border-top: 2px solid rgba(255,255,255,0.2);
                    }
                </style>
            </head>
            <body>
                ${kartu.outerHTML}
                <script>
                    window.onload = function() { window.print(); }
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
}

function downloadKartu() {
    const kartu = document.getElementById('kartuAnggota');
    if (!kartu) return;
    
    const anggotaId = document.getElementById('pilihAnggotaKartu').value;
    const anggota = JSON.parse(localStorage.getItem('anggota')).find(a => a.id == anggotaId);
    
    // Simpan sebagai HTML
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Kartu Anggota - ${anggota.nama}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .kartu-preview {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 15px;
                    padding: 30px;
                    color: white;
                    max-width: 400px;
                    margin: 0 auto;
                }
                /* ... tambahkan style lainnya ... */
            </style>
        </head>
        <body>
            ${kartu.outerHTML}
        </body>
        </html>
    `;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Kartu_Anggota_${anggota.nama}.html`;
    a.click();
    window.URL.revokeObjectURL(url);
}