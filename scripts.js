// Array untuk menyimpan data anggota (sementara)
let anggotaArray = [];

// Fungsi untuk menampilkan data anggota ke tabel di index.html
function tampilkanAnggota() {
    const tableBody = document.getElementById('anggotaTable');
    if (!tableBody) return; // Jika tidak ada di halaman ini, skip

    if (anggotaArray.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" class="text-muted">Belum ada anggota terdaftar.</td></tr>`;
        return;
    }

    let html = '';
    anggotaArray.forEach((anggota, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${anggota.nama}</td>
                <td>${anggota.email}</td>
                <td>${anggota.bidang}</td>
            </tr>
        `;
    });
    tableBody.innerHTML = html;
}

// Fungsi untuk menyimpan anggota dari form
function simpanAnggota(event) {
    event.preventDefault();

    const nama = document.getElementById('nama')?.value;
    const email = document.getElementById('email')?.value;
    const bidang = document.getElementById('bidang')?.value;

    if (!nama || !email || !bidang) {
        tampilkanAlert('Semua field harus diisi!', 'danger');
        return;
    }

    // Simpan ke array
    anggotaArray.push({ nama, email, bidang });

    // Reset form
    document.getElementById('memberForm').reset();

    tampilkanAlert('Pendaftaran berhasil! Data tersimpan di memori.', 'success');

    // Jika kita berada di halaman form, setelah submit kita redirect ke index untuk melihat data? 
    // Tidak perlu redirect, tapi beri pilihan link.
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Fungsi alert dinamis
function tampilkanAlert(pesan, tipe) {
    const alertDiv = document.getElementById('alertMessage');
    if (alertDiv) {
        alertDiv.innerHTML = `<div class="alert alert-${tipe} alert-dismissible fade show" role="alert">
                                ${pesan}
                                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                              </div>`;
        setTimeout(() => {
            const alert = alertDiv.querySelector('.alert');
            if (alert) alert.remove();
        }, 3000);
    }
}

// Inisialisasi event listener saat halaman siap
document.addEventListener('DOMContentLoaded', () => {
    // Cek apakah form ada
    const form = document.getElementById('memberForm');
    if (form) {
        form.addEventListener('submit', simpanAnggota);
    }

    // Tampilkan data anggota di index
    tampilkanAnggota();
});

// Jika ada perubahan data dari halaman lain, simpan ke localStorage agar tidak hilang saat refresh (opsional)
// Karena diminta array di JavaScript, kita simpan ke localStorage agar data tetap ada saat navigasi
// Ini hanya simulasi "penyimpanan sementara" yang lebih baik
(function loadDataFromStorage() {
    const stored = localStorage.getItem('techCommunityAnggota');
    if (stored) {
        anggotaArray = JSON.parse(stored);
    }
    // Simpan ke storage setiap kali ada perubahan
    function syncStorage() {
        localStorage.setItem('techCommunityAnggota', JSON.stringify(anggotaArray));
    }
    // Override push asli agar sync
    const originalPush = anggotaArray.push;
    anggotaArray.push = function(...args) {
        const result = originalPush.apply(this, args);
        syncStorage();
        tampilkanAnggota(); // refresh tabel jika ada
        return result;
    };
    // Untuk perubahan lain (misal jika ada edit/hapus, tapi tidak diperlukan)
    syncStorage();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tampilkanAnggota);
    } else {
        tampilkanAnggota();
    }
})();