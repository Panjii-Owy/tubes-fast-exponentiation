// algoritma.js
// Dua algoritma untuk menghitung g^n (g = 1 + r), inti dari model V(n) = V0 * (1 + r)^n:
//   - Iteratif : loop, kalikan g sebanyak n kali                       -> Theta(n)
//   - Rekursif : bagi-dan-taklukkan, g^n = (g^(n/2))^2 (x g jika ganjil) -> Theta(log n)
// Tiap algoritma punya versi "cepat" (tanpa penghitung, dipakai untuk mengukur waktu)
// dan versi "Hitung" (menghitung jumlah perkalian, dipakai untuk analisis).
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Algo = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // ---------- ITERATIF ----------
  function powIteratif(g, n) {
    let hasil = 1;
    for (let i = 0; i < n; i++) hasil *= g;
    return hasil;
  }
  function powIteratifHitung(g, n) {
    let hasil = 1, ops = 0;
    for (let i = 0; i < n; i++) { hasil *= g; ops++; }
    return { nilai: hasil, ops: ops };
  }

  // ---------- REKURSIF ----------
  // T(n) = T(n/2) + c  ->  Theta(log n)
  function powRekursif(g, n) {
    if (n === 0) return 1;
    if (n === 1) return g;
    const s = powRekursif(g, Math.floor(n / 2));
    const kuadrat = s * s;
    return n % 2 === 0 ? kuadrat : g * kuadrat;
  }
  function powRekursifHitung(g, n) {
    if (n === 0) return { nilai: 1, ops: 0 };
    if (n === 1) return { nilai: g, ops: 0 };
    const s = powRekursifHitung(g, Math.floor(n / 2));
    const kuadrat = s.nilai * s.nilai;
    if (n % 2 === 0) return { nilai: kuadrat, ops: s.ops + 1 };
    return { nilai: g * kuadrat, ops: s.ops + 2 };
  }

  // Rumus jumlah perkalian rekursif untuk n >= 1: floor(log2 n) + popcount(n) - 1
  function opsRekursifRumus(n) {
    if (n < 1) return 0;
    let lg = 0, pop = 0, x = n;
    while (x > 0) { if (x & 1) pop++; x = Math.floor(x / 2); if (x > 0) lg++; }
    return lg + pop - 1;
  }

  // ---------- Waktu mencapai target ----------
  // Cari n terkecil dengan v0 * g^n >= target memakai pencarian dua tahap
  // (gandakan batas atas, lalu pencarian biner) yang memanggil powFn (iteratif atau rekursif).
  // Mengembalikan -1 bila tidak tercapai dalam batas.
  function cariWaktu(powFn, v0, target, r, batas) {
    batas = batas || 1073741824;
    if (v0 >= target) return 0;
    const g = 1 + r;
    let hi = 1;
    while (v0 * powFn(g, hi) < target) {
      hi *= 2;
      if (hi > batas) return -1;
    }
    let lo = Math.floor(hi / 2);  // v(lo) < target <= v(hi)
    while (hi - lo > 1) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (v0 * powFn(g, mid) >= target) hi = mid; else lo = mid;
    }
    return hi;
  }
  function waktuRumus(v0, target, r) {
    if (v0 >= target) return 0;
    return Math.ceil(Math.log(target / v0) / Math.log1p(r));
  }

  return {
    powIteratif: powIteratif, powIteratifHitung: powIteratifHitung,
    powRekursif: powRekursif, powRekursifHitung: powRekursifHitung,
    opsRekursifRumus: opsRekursifRumus, cariWaktu: cariWaktu, waktuRumus: waktuRumus
  };
});
