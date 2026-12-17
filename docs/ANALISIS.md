# Analisis Kompleksitas: Perpangkatan Iteratif vs Rekursif

Persoalan inti: menghitung `g^n` dengan `g = 1 + r`, dipakai pada model `V(n) = V0 * (1 + r)^n`.
Satuan biaya: satu perkalian bilangan (`double`) dihitung O(1).

## Algoritma iteratif

```
hasil <- 1
untuk i <- 1 sampai n: hasil <- hasil * g
```

Tepat `n` perkalian, jadi `T(n) = n = Θ(n)`. Ruang O(1).

## Algoritma rekursif (bagi dan taklukkan)

```
pangkat(g, n):
    jika n = 0: kembalikan 1
    jika n = 1: kembalikan g
    s <- pangkat(g, floor(n/2))
    jika n genap: kembalikan s * s
    selain itu:   kembalikan g * s * s
```

Relasi rekurens: `T(n) = T(n/2) + c` untuk n >= 2, dengan `T(1) = 0`.
Dengan metode substitusi berulang: `T(n) = T(n/2^k) + k*c`; berhenti saat `n/2^k = 1`, yaitu `k = log2 n`,
sehingga `T(n) = c * log2 n = Θ(log n)`. (Teorema Master: a = 1, b = 2, f(n) = c = Θ(n^0), kasus 2 memberi Θ(log n).)

Jumlah perkalian pasti: `floor(log2 n) + popcount(n) - 1` (popcount = banyaknya bit 1 pada n).

- **Kasus terbaik:** n = 2^k, popcount 1, tepat `k = log2 n` perkalian.
- **Kasus terburuk:** n = 2^k - 1, semua bit 1, tepat `2(k - 1)` perkalian, yaitu kurang dari `2 log2 n`.
- Kedalaman rekursi `floor(log2 n)`, jadi ruang tumpukan O(log n). Tidak ada risiko stack overflow untuk n praktis.

Kedua kasus tetap Θ(log n); selisihnya hanya konstanta (maksimal 2 kali).

## Ringkasan

| | Iteratif | Rekursif |
|---|---|---|
| Waktu | Θ(n) | Θ(log n) |
| Ruang | O(1) | O(log n) |
| Jumlah perkalian | n | floor(log2 n) + popcount(n) - 1 |

## Catatan pengukuran

- Ukuran masukan adalah `n` (eksponen, yaitu jumlah bulan proyeksi).
- Running time diukur di peramban dengan median dari 3 percobaan, tiap percobaan mengulang pemanggilan sampai >= 10 ms.
- Jumlah perkalian tidak bergantung mesin, waktu bergantung perangkat. Untuk n sangat kecil, overhead pemanggilan fungsi
  membuat rekursif bisa tidak lebih cepat; keunggulan asimtotik baru jelas pada n besar.
- Hasil `double` bisa melampaui batas (tak hingga) untuk n besar, tetapi tidak mengubah jumlah operasi.
