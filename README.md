# CAT SKD Open Source

[![CI](https://github.com/wsatriyadi/cat-skd/actions/workflows/ci.yml/badge.svg)](https://github.com/wsatriyadi/cat-skd/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Mesin tryout **Seleksi Kompetensi Dasar (SKD) CPNS** yang open source dan dapat
dipasang sendiri (_self-hosted_). Pengelola memakai bank soalnya sendiri,
membuat paket tryout, lalu peserta mengerjakan simulasi TWK, TIU, dan TKP
dengan aturan yang menyerupai CAT asli.

> **Status:** fondasi versi 0.1 sedang dibangun. Validator soal, logika
> penilaian, API aturan, dan kerangka web sudah tersedia. Mesin ujian, admin,
> dan impor soal dikerjakan pada tahap berikutnya sesuai [roadmap](ROADMAP.md).

## Aturan simulasi bawaan

| Subtes    |    Soal | Skor maksimum | Passing grade bawaan |
| --------- | ------: | ------------: | -------------------: |
| TWK       |      30 |           150 |                   65 |
| TIU       |      35 |           175 |                   80 |
| TKP       |      45 |           225 |                  166 |
| **Total** | **110** |       **550** |                      |

Durasi bawaan 100 menit. TWK/TIU benar bernilai 5, salah atau kosong bernilai
0. TKP dinilai mengikuti bobot pilihan 1–5, kosong bernilai 0.

Aplikasi ini adalah alat latihan mandiri dan **tidak berafiliasi dengan BKN**
atau instansi pemerintah mana pun. Passing grade dapat berubah; periksa
ketentuan resmi terbaru sebelum memakai angka bawaan untuk keputusan penting.

## Menjalankan untuk pengembangan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
```

- Web pengembangan: <http://localhost:5173>
- API: <http://localhost:3000/api/health>
- Aturan SKD: <http://localhost:3000/api/rules>

Pemeriksaan lengkap:

```bash
npm run check
```

Perintah itu menjalankan lint, typecheck, test, dan build.

## Format soal

Format soal terbuka dan divalidasi sebelum dipakai. Contoh format berisi satu
soal TWK, TIU, dan TKP tersedia di
[`examples/question-pack.example.json`](examples/question-pack.example.json),
sedangkan paket contoh 30 soal orisinal (10 TWK, 10 TIU, 10 TKP) lengkap
dengan pembahasan tersedia di
[`examples/question-pack.sample.json`](examples/question-pack.sample.json).
Penjelasan field dan aturan validasinya ada di
[`docs/QUESTION_FORMAT.md`](docs/QUESTION_FORMAT.md).

## Dokumen proyek

- [PRD](docs/PRD.md) — ruang lingkup, keputusan, dan kriteria penerimaan MVP
- [Roadmap](ROADMAP.md) — tahapan pembangunan menuju rilis pertama
- [Panduan kontribusi](CONTRIBUTING.md)
- [Kode etik](CODE_OF_CONDUCT.md)
- [Kebijakan keamanan](SECURITY.md)
- [Changelog](CHANGELOG.md)

## Lisensi

Kode dirilis dengan [lisensi MIT](LICENSE). Paket soal contoh yang disertakan
repo dirilis dengan [CC BY 4.0](LICENSE-QUESTIONS.md). Bank soal yang diimpor
pengelola ke instalasinya sendiri tetap milik pengelola tersebut.

---

## English summary

CAT SKD is an independent, self-hosted practice simulator for Indonesia's
civil-service basic competency exam (SKD). It is unaffiliated with BKN or
any government agency.

The default practice session lasts 100 minutes across 110 questions:
30 civic knowledge (TWK), 35 general aptitude (TIU), and 45 personal
characteristics (TKP). Correct TWK and TIU answers earn five points;
incorrect or blank answers earn zero. TKP answers earn one to five points
depending on the selected option, or zero if left blank. Passing thresholds
are configurable; refer to the current official rules for the actual exam.

For local development, use Node.js 22 or later:

```bash
npm install
npm run dev
```

The web app runs at <http://localhost:5173>. Run `npm run check` for lint,
type checking, tests, and a production build. See the
[contribution guide](CONTRIBUTING.md) and [question format](docs/QUESTION_FORMAT.md)
for more details.

Code is [MIT-licensed](LICENSE). The included sample questions use
[CC BY 4.0](LICENSE-QUESTIONS.md).
