/* ==========================================================
   PKWU HUB — SCRIPT
   Isi: ganti bahasa (ID/EN) tanpa reload halaman
   ========================================================== */

// Fungsi ganti bahasa
function setLang(lang) {
  // 1. Ganti semua teks yang punya atribut data-id / data-en
  const elemen = document.querySelectorAll('[data-' + lang + ']');
  elemen.forEach(function (el) {
    el.innerHTML = el.getAttribute('data-' + lang);
  });

  // 2. Ubah atribut lang di <html> (baik untuk aksesibilitas)
  document.documentElement.lang = lang;

  // 3. Tandai tombol bahasa yang sedang aktif
  document.getElementById('btn-id').classList.toggle('active', lang === 'id');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');

  // 4. Simpan pilihan bahasa supaya tidak hilang saat halaman dibuka lagi
  localStorage.setItem('pkwu-lang', lang);
}

// Saat halaman dibuka: pakai bahasa terakhir yang dipilih (default: Indonesia)
const savedLang = localStorage.getItem('pkwu-lang') || 'id';
setLang(savedLang);
