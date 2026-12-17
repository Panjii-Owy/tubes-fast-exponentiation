# Perpangkatan Iteratif vs Rekursif pada Proyeksi Kunjungan Destinasi Wisata

Tugas Besar Analisis Kompleksitas Algoritma (Semester Ganjil 2026/2027).

**Masalah:** memproyeksikan jumlah kunjungan destinasi wisata dengan model pertumbuhan eksponensial
`V(n) = V0 * (1 + r)^n` dan menentukan berapa bulan sampai target kunjungan tercapai, memakai data
Indonesia Tourism Destination (Kaggle). Inti perhitungannya adalah perpangkatan `(1 + r)^n`.

| Algoritma | Ide | Kompleksitas waktu |
|---|---|---|
| Iteratif | kalikan `g` sebanyak `n` kali dengan loop | Θ(n) |
| Rekursif | bagi dan taklukkan: `g^n = (g^(n/2))^2` (dikali `g` bila n ganjil) | Θ(log n) |

Penjelasan, relasi rekurens, dan analisis kasus terbaik/terburuk ada di [docs/ANALISIS.md](docs/ANALISIS.md).

## Aplikasi (web)

Folder `docs/` berisi aplikasi web (HTML + JavaScript, tanpa instalasi dan tanpa internet):

1. Antarmuka utama
2. Pilih algoritma **iteratif** atau **rekursif**
3. Tentukan **ukuran masukan** n (bulan)
4. **Tabel** perbandingan running time iteratif vs rekursif (plus jumlah perkalian), bisa diunduh sebagai CSV
5. **Grafik** running time (pilihan: waktu atau jumlah perkalian, skala linear atau log)

Ukuran masukan yang tersedia: deret beragam 1 sampai 10.000, kasus terbaik rekursif (n = 2^k),
kasus terburuk rekursif (n = 2^k − 1), dan kustom.

**Cara membuka di Mac:** klik dua kali `docs/index.html` (terbuka di Safari/Chrome). Atau di VS Code
klik kanan `docs/index.html` lalu *Reveal in Finder* dan buka dari sana.

**Cara menaruhnya online (GitHub Pages):** di repo GitHub, buka *Settings > Pages*, pilih
*Deploy from a branch*, branch `main`, folder `/docs`, lalu *Save*. Tautan aplikasi muncul beberapa menit kemudian.

**Uji kebenaran:** `node docs/test_algoritma.js` (butuh Node.js). Menguji iteratif = rekursif untuk n sampai 3000,
jumlah perkalian sesuai teori, kasus terbaik/terburuk, dan pencarian waktu mencapai target.

## Data

`data/tourism_with_id.csv` dan `data/tourism_rating.csv` (Kaggle, A. Prabowo:
https://www.kaggle.com/datasets/aprabowo/indonesia-tourism-destination). Dataset tidak memuat jumlah kunjungan,
jadi `V0` diproksikan dengan **jumlah rating per destinasi**. Laju `r` dan target adalah parameter di aplikasi
(default 5% per bulan dan 1000 kunjungan). `docs/data.js` adalah ringkasan 437 destinasi dari dataset itu.

## Alat bantu tambahan (C++)

Folder `src/`, `tests/`, `Makefile`, dan `jalankan.sh` berisi program C++ baris perintah yang membandingkan
perpangkatan iteratif naif dan iteratif cepat. Dipakai sebagai pembanding independen, bukan bagian utama tugas.
Tekan Cmd+Shift+B di VS Code untuk menjalankannya.

## Tautan pengumpulan

- Source code: (isi link repo GitHub ini)
- Aplikasi online: (isi link GitHub Pages)
- Laporan: dikumpulkan lewat LMS
- Video presentasi: (isi link)
