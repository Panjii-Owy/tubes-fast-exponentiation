// Uji kebenaran:  node docs/test_algoritma.js
const A = require("./algoritma.js");
let gagal = 0;
function cek(k, p) { if (!k) { console.log("GAGAL:", p); gagal++; } }
function relEq(a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); }

// 1) kasus pasti
cek(A.powIteratif(2, 10) === 1024, "iteratif 2^10");
cek(A.powRekursif(2, 10) === 1024, "rekursif 2^10");
cek(A.powIteratif(7, 0) === 1 && A.powRekursif(7, 0) === 1, "pangkat 0");
cek(A.powRekursif(3, 1) === 3, "pangkat 1");

// 2) iteratif == rekursif untuk banyak (g, n), dan jumlah perkalian sesuai teori
for (let n = 0; n <= 3000; n++) {
  const g = 1 + (n % 97) / 1000 + 0.001;
  const it = A.powIteratifHitung(g, n), re = A.powRekursifHitung(g, n);
  cek(relEq(it.nilai, re.nilai), "nilai sama n=" + n);
  cek(it.ops === n, "ops iteratif = n, n=" + n);
  if (n >= 1) {
    cek(re.ops === A.opsRekursifRumus(n), "ops rekursif = rumus, n=" + n);
    cek(re.ops <= 2 * Math.floor(Math.log2(n)), "ops rekursif <= 2 floor(log2 n), n=" + n);
  }
  cek(relEq(A.powIteratif(g, n), it.nilai) && relEq(A.powRekursif(g, n), re.nilai), "versi cepat = versi hitung n=" + n);
}
// kasus terbaik n=2^k : k perkalian ; terburuk n=2^k-1 : 2(k-1) perkalian
for (let k = 1; k <= 20; k++) {
  cek(A.powRekursifHitung(1.01, 2 ** k).ops === k, "terbaik 2^" + k);
  if (k >= 2) cek(A.powRekursifHitung(1.01, 2 ** k - 1).ops === 2 * (k - 1), "terburuk 2^" + k + "-1");
}

// 3) waktu mencapai target: iteratif == rekursif == rumus, dan definisinya terpenuhi
let s = 12345; const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
for (let i = 0; i < 2000; i++) {
  const v0 = 1 + Math.floor(rnd() * 500), target = v0 * (1.01 + rnd() * 5000), r = 0.001 + rnd() * 0.2;
  const ti = A.cariWaktu(A.powIteratif, v0, target, r);
  const tr = A.cariWaktu(A.powRekursif, v0, target, r);
  cek(ti === tr, "cariWaktu sama");
  cek(Math.abs(ti - A.waktuRumus(v0, target, r)) <= 1, "dekat rumus tertutup");
  cek(v0 * Math.pow(1 + r, ti) >= target * (1 - 1e-12) && v0 * Math.pow(1 + r, ti - 1) < target * (1 + 1e-12), "definisi t minimal");
}
cek(A.cariWaktu(A.powRekursif, 10, 5, 0.1) === 0, "v0 >= target");
cek(A.cariWaktu(A.powRekursif, 1, 1024, 1.0) === 10, "1 -> 1024 dengan r=100%");

console.log(gagal === 0 ? "SEMUA UJI LULUS" : gagal + " uji gagal");
process.exit(gagal === 0 ? 0 : 1);
