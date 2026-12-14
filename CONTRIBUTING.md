# Panduan kontribusi

Terima kasih sudah ingin membantu CAT SKD. Kontribusi dapat berupa kode,
dokumentasi, laporan bug, usulan fitur, atau soal contoh orisinal.

## Memulai

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
npm run check
```

Sebelum membuka pull request, pastikan `npm run check` lulus. Jelaskan
perubahan dan cara mengujinya pada template pull request.

## Issue

- Cari issue berlabel `good first issue` untuk kontribusi pertama.
- Laporkan bug dengan langkah reproduksi, hasil yang diharapkan, dan hasil
  yang terjadi.
- Usulan fitur sebaiknya menjelaskan masalah pengguna, bukan hanya solusi.
- Kerentanan keamanan jangan dilaporkan sebagai issue publik; ikuti
  [SECURITY.md](SECURITY.md).

## Kontribusi soal contoh

Soal contoh harus orisinal. Jangan menyalin soal resmi, soal bimbel, atau
materi berhak cipta lain. Setiap soal wajib memiliki:

- subtes, topik, dan tingkat kesulitan;
- lima pilihan jawaban yang berbeda;
- kunci jawaban untuk TWK/TIU atau bobot 1–5 untuk TKP;
- pembahasan yang dapat dipertanggungjawabkan.

Dengan mengirim soal contoh, kontributor menyatakan soal itu karya sendiri
atau ia berhak melisensikannya dengan CC BY 4.0. Maintainer dapat menolak soal
yang sumbernya tidak jelas.

## Gaya kode

- TypeScript strict; hindari `any` kecuali benar-benar perlu dan dijelaskan.
- Logika domain diletakkan di `src/domain/` dan disertai test.
- Kunci jawaban, bobot TKP, dan pembahasan tidak boleh dikirim ke browser
  sebelum ujian selesai.
- Teks antarmuka memakai Bahasa Indonesia yang lugas.
