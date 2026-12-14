# Changelog

Semua perubahan penting proyek dicatat di berkas ini. Format mengikuti
[Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan penomoran versi
mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [Belum dirilis]

### Ditambahkan

- Fondasi repository publik: README, lisensi, kode etik, panduan kontribusi,
  kebijakan keamanan, roadmap, dan PRD.
- Kerangka aplikasi TypeScript dengan Hono dan React + Vite.
- Aturan SKD bawaan serta endpoint `/api/health` dan `/api/rules`.
- Skema format soal terbuka dan validator paket soal.
- Logika penilaian TWK, TIU, dan TKP beserta passing grade yang dapat diubah.
- Contoh paket soal dan pengujian otomatis.
- Paket contoh 30 soal orisinal (10 TWK, 10 TIU, 10 TKP) lengkap dengan
  pembahasan, teruji validator paket soal.
- CI GitHub Actions untuk lint, typecheck, test, dan build.
