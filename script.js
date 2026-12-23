// ========== PENCARIAN DAN FILTER ==========
// Ambil elemen yang dibutuhkan dari HTML
const cari = document.querySelector('#cari');
const tombol = document.querySelectorAll('.filter button');
const kartu = document.querySelectorAll('.kartu');
let kategori = 'Semua'; // kategori yang sedang dipilih

// Kartu tampil kalau kategorinya cocok DAN teksnya mengandung kata yang dicari
function saring() {
  const kata = cari.value.trim().toLowerCase();
  let jumlah = 0;
  kartu.forEach(k => {
    const cocok = (kategori === 'Semua' || k.dataset.kategori === kategori)
      && k.textContent.toLowerCase().includes(kata);
    k.hidden = !cocok;
    if (cocok) jumlah++;
  });
  // Pesan muncul kalau tidak ada kartu yang cocok
  document.querySelector('#kosong').hidden = jumlah > 0;
}

// Cari saat mengetik, saat menekan tombol Cari, atau Enter
cari.addEventListener('input', saring);
document.querySelector('#form-cari').addEventListener('submit', e => {
  e.preventDefault(); // supaya halaman tidak dimuat ulang
  saring();
});

// Klik tombol filter: simpan kategorinya, tandai tombol aktif, lalu saring
tombol.forEach(t => t.addEventListener('click', () => {
  kategori = t.dataset.kategori;
  tombol.forEach(x => x.classList.toggle('aktif', x === t));
  saring();
}));

// ========== FORMULIR ==========
// Hanya jalan kalau semua isian sudah lolos pengecekan browser
const formulir = document.querySelector('#formulir');
formulir.addEventListener('submit', e => {
  e.preventDefault();
  document.querySelector('#hasil').textContent =
    'Terima kasih, pertanyaan sudah tercatat (simulasi).';
  formulir.reset(); // kosongkan isian
});
