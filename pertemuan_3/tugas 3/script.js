const KKM = 80;
const siswaForm = document.getElementById('siswaForm');
const tbody = document.getElementById('tbody');
let daftarSiswa = [];

// Load data dari localStorage
function loadData() {
    const savedData = localStorage.getItem('daftarSiswa');
    if (savedData) {
        daftarSiswa = JSON.parse(savedData);
        displayTable();
    }
}

// Tampilkan tabel dan update statistik
function displayTable() {
    tbody.innerHTML = '';
    daftarSiswa.forEach((siswa, index) => {
        const row = document.createElement('tr');
        const status = siswa.nilai >= KKM ? 'LULUS' : 'TIDAK LULUS';
        const statusClass = siswa.nilai >= KKM ? 'lulus' : 'tidak-lulus';
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${siswa.nama}</td>
            <td>${siswa.nisn}</td>
            <td>${siswa.kelas}</td>
            <td>${siswa.nilai}</td>
            <td class="status ${statusClass}">${status}</td>
            <td>
                <button class="btn-hapus" onclick="hapusData(${index})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    updateStatistics();
}

// Update statistik
function updateStatistics() {
    const totalSiswa = daftarSiswa.length;
    const siswaLulus = daftarSiswa.filter(siswa => siswa.nilai >= KKM).length;
    const siswaTidakLulus = totalSiswa - siswaLulus;
    const persenLulus = totalSiswa === 0 ? 0 : Math.round((siswaLulus / totalSiswa) * 100);
    
    document.getElementById('totalSiswa').textContent = totalSiswa;
    document.getElementById('siswaLulus').textContent = siswaLulus;
    document.getElementById('siswaTidakLulus').textContent = siswaTidakLulus;
    document.getElementById('persenLulus').textContent = persenLulus + '%';
}

// Tambah data siswa
siswaForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('nama').value;
    const nisn = document.getElementById('nisn').value;
    const kelas = document.getElementById('kelas').value;
    const nilai = parseInt(document.getElementById('nilai').value);

    // Validasi nilai
    if (nilai < 0 || nilai > 100) {
        alert('Nilai harus antara 0-100');
        return;
    }

    // Tambah ke array
    daftarSiswa.push({
        nama: nama,
        nisn: nisn,
        kelas: kelas,
        nilai: nilai
    });

    // Simpan ke localStorage
    localStorage.setItem('daftarSiswa', JSON.stringify(daftarSiswa));

    // Tampilkan data
    displayTable();

    // Reset form
    siswaForm.reset();
    document.getElementById('nama').focus();
});

// Hapus data
function hapusData(index) {
    if (confirm('Yakin ingin menghapus data ini?')) {
        daftarSiswa.splice(index, 1);
        localStorage.setItem('daftarSiswa', JSON.stringify(daftarSiswa));
        displayTable();
    }
}

// Load data saat halaman dimuat
loadData();