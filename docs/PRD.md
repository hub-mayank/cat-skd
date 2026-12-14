# PRD — CAT SKD Open Source

**Versi:** 0.1 final
**Tanggal:** 14 Desember 2026
**Pemilik:** Wisnu Satriyadi (`wsatriyadi`)
**Nama repo:** `wsatriyadi/cat-skd`
**Lisensi:** MIT untuk kode, CC BY 4.0 untuk paket soal contoh
**Status:** Disetujui Wisnu pada 14 Desember 2026; keputusan OS-D1 sampai
OS-D7 terkunci. Pembangunan dimulai setelah perintah lanjut dari Wisnu.

---

## 1. Ringkasan

CAT SKD Open Source adalah aplikasi web open source untuk menjalankan simulasi
Computer Assisted Test (CAT) Seleksi Kompetensi Dasar (SKD) CPNS secara
mandiri (_self-hosted_). Pengelola dapat mengimpor bank soalnya sendiri,
membuat paket tryout, lalu peserta mengerjakan simulasi dengan aturan yang
menyerupai CAT asli: 110 soal, 100 menit, tiga subtes TWK, TIU, dan TKP,
penilaian per subtes, serta perbandingan terhadap passing grade.

Proyek ini adalah **mesin tryout**, bukan layanan tryout komersial dan bukan
bank soal produksi.

### 1.1 Batas tegas dengan AyoCPNS

Proyek ini terpisah dari AyoCPNS yang sudah berjalan sebagai layanan Wisnu.

Yang **tidak** ikut dibuka:

- bank soal produksi AyoCPNS;
- data pengguna, pesanan, pembayaran, dan riwayat peserta;
- integrasi pembayaran QRIS/AsetLink;
- kredensial, konfigurasi produksi, dan panel operasional AyoCPNS;
- aset merek dan konten komersial AyoCPNS.

Repo open source hanya berisi mesin aplikasi, dokumentasi, dan paket soal
contoh orisinal yang memang dibuat untuk publik. Dengan batas ini, GitHub
Wisnu mendapat proyek publik yang layak dipamerkan tanpa mengorbankan aset
bisnis yang sudah dibangun.

### 1.2 Mengapa proyek ini

1. **Masalahnya nyata dan khas Indonesia.** Banyak komunitas belajar, bimbel
   kecil, kampus, dan pengembang membutuhkan mesin tryout SKD, tetapi tidak
   semua ingin membangun timer, penilaian TKP, dan impor soal dari nol.
2. **Wisnu sudah menguasai domainnya.** Aturan CAT, komposisi subtes, bobot
   TKP, dan pola paket acak sudah terbukti di AyoCPNS.
3. **Scope bisa dicicil sehat.** Fitur dapat dipecah menjadi issue kecil
   selama 30 hari: validator soal, mesin penilaian, timer, impor, demo,
   dokumentasi, dan rilis. Kontribusi GitHub hijau karena pekerjaan nyata,
   bukan commit kosong.
4. **Bisa dipakai ulang.** Orang lain dapat memasang, mengimpor soalnya,
   memberi star/fork, melaporkan bug, dan menyumbang soal contoh atau kode.

---

## 2. Tujuan dan bukan tujuan

### 2.1 Tujuan

- Menyediakan simulasi SKD yang akurat secara aturan dan nyaman dipakai di
  desktop maupun ponsel.
- Membuat pengelola dapat memasang aplikasi sendiri dengan satu perintah
  Docker atau Node.js.
- Membuat format soal terbuka, terdokumentasi, dan mudah diimpor/diekspor.
- Menyediakan demo publik yang dapat dicoba tanpa daftar.
- Menjadi repo publik unggulan Wisnu: README rapi, demo hidup, CI hijau,
  rilis berkala, issue yang ramah kontributor, dan commit yang bermakna.

### 2.2 Bukan tujuan MVP

- Bukan pengganti CAT BKN dan tidak berafiliasi dengan BKN atau instansi
  pemerintah mana pun.
- Tidak menyediakan bank soal produksi atau menjamin kelulusan peserta.
- Tidak ada pembayaran, langganan, kupon, atau toko paket.
- Tidak ada aplikasi Android/iOS native pada MVP.
- Tidak ada materi video, kelas, forum diskusi, atau chat.
- Tidak ada anti-kecurangan tingkat proctoring, deteksi wajah, atau blokir
  screenshot di web. Aplikasi hanya mencatat peristiwa yang memang dapat
  dideteksi browser.
- Tidak mendukung SKB, PPPK, dan seleksi kedinasan pada MVP. Format soal
  dirancang agar dapat diperluas kelak, tetapi fokus rilis pertama tetap SKD.

---

## 3. Pengguna

### 3.1 Peserta demo

Calon peserta CPNS yang ingin mencoba simulasi tanpa membuat akun. Ia membuka
demo, memilih paket contoh, mengerjakan soal, lalu melihat skor dan pembahasan.

### 3.2 Pengelola self-hosted

Individu, komunitas belajar, bimbel kecil, guru, atau pengembang yang memasang
aplikasi di servernya sendiri. Ia masuk sebagai admin, mengimpor soal, membuat
paket, dan membagikan tautan tryout.

### 3.3 Kontributor

Pengembang atau penulis soal yang ingin memperbaiki kode, menambah terjemahan,
memperbaiki dokumentasi, atau menyumbang soal contoh orisinal melalui pull
request.

---

## 4. Aturan simulasi SKD

Aturan bawaan mengikuti format SKD yang selama ini dipakai Wisnu. Semua angka
dapat diubah admin untuk kebutuhan latihan, tetapi nilai bawaan tidak diubah
tanpa alasan.

| Subtes    | Jumlah soal | Skor per soal               | Skor maksimum | Passing grade bawaan |
| --------- | ----------: | --------------------------- | ------------: | -------------------: |
| TWK       |          30 | Benar 5, salah/kosong 0     |           150 |                   65 |
| TIU       |          35 | Benar 5, salah/kosong 0     |           175 |                   80 |
| TKP       |          45 | Bobot pilihan 1–5, kosong 0 |           225 |                  166 |
| **Total** |     **110** |                             |       **550** |                      |

- Durasi bawaan: **100 menit**.
- Setiap soal memiliki lima pilihan jawaban, A sampai E.
- Urutan soal dan urutan pilihan dapat diacak per peserta.
- Peserta dapat berpindah soal, mengubah jawaban, dan menandai soal ragu-ragu
  selama waktu belum habis.
- Jawaban tersimpan otomatis setiap kali berubah.
- Saat waktu habis, ujian terkirim otomatis.
- Kunci jawaban, bobot TKP, dan pembahasan tidak dikirim ke browser sebelum
  ujian selesai.
- Hasil menampilkan skor TWK, TIU, TKP, total, status terhadap passing grade
  tiap subtes, jumlah benar/salah/kosong, dan pembahasan per soal.

Catatan: passing grade dapat berubah mengikuti ketentuan seleksi yang berlaku.
Aplikasi wajib menampilkan catatan bahwa angka bawaan adalah konfigurasi
latihan dan pengguna harus memeriksa ketentuan resmi terbaru.

---

## 5. Ruang lingkup MVP

### 5.1 Demo publik tanpa akun

- Halaman awal menjelaskan aplikasi, aturan SKD, dan tombol mulai demo.
- Paket contoh dapat langsung dikerjakan tanpa pendaftaran.
- Nama peserta bersifat opsional dan hanya dipakai untuk label hasil serta
  watermark layar ujian bila fitur itu diaktifkan admin.
- Hasil demo dapat dilihat kembali selama sesi browser masih tersedia.
- Demo tidak mengklaim sebagai tryout resmi dan tidak memakai logo instansi.

### 5.2 Mesin ujian

- Membuat sesi ujian dari paket terpilih.
- Mengacak urutan soal dan pilihan sesuai pengaturan paket.
- Membekukan susunan soal dan pilihan pada saat sesi dimulai, sehingga
  perubahan bank soal tidak mengubah ujian yang sedang berjalan.
- Timer berdasarkan tenggat waktu server, bukan hanya hitung mundur browser.
- Navigasi nomor soal dengan status belum dijawab, sudah dijawab, dan
  ragu-ragu.
- Autosave jawaban dan tanda ragu-ragu.
- Peringatan sebelum pengiriman manual, termasuk jumlah soal kosong.
- Pengiriman otomatis saat waktu habis.
- Pencatatan peristiwa pindah tab/jendela sebagai informasi sesi, bukan
  hukuman otomatis.
- Layar hasil dan pembahasan setelah pengiriman.

### 5.3 Paket tryout

Admin dapat:

- membuat, mengubah, mengaktifkan, menonaktifkan, dan menghapus paket yang
  belum pernah dipakai;
- memilih mode **tetap** (set soal tertentu) atau **acak dari pool**
  (mengundi komposisi TWK/TIU/TKP saat peserta mulai);
- mengatur durasi, passing grade, pengacakan, dan tampil atau tidaknya
  pembahasan;
- melihat apakah pool mencukupi komposisi yang dibutuhkan sebelum paket
  diaktifkan.

### 5.4 Bank soal dan impor

- Admin dapat menambah dan mengubah soal melalui formulir.
- Impor massal dari JSON dan CSV.
- Ekspor bank soal ke JSON.
- Validator menolak berkas yang tidak valid dan menunjukkan baris/soal yang
  bermasalah, bukan gagal diam-diam.
- Setiap soal memiliki subtes, topik, tingkat kesulitan, pertanyaan, lima
  pilihan, kunci atau bobot TKP, dan pembahasan.
- Soal dapat memuat gambar atau SVG, termasuk untuk soal figural.
- Soal contoh bawaan berstatus publik; soal impor pengelola tetap berada di
  instalasi pengelola dan tidak terkirim ke server Wisnu.

### 5.5 Admin

- Satu akun admin awal dibuat dari variabel lingkungan atau perintah setup.
- Login admin memakai kata sandi yang disimpan sebagai hash kuat.
- Admin mengelola soal, paket, dan pengaturan dasar.
- Admin dapat melihat daftar sesi selesai dan skor ringkasnya.
- Tidak ada pendaftaran peserta dan tidak ada peran pengajar pada MVP.

### 5.6 Dokumentasi dan pengalaman kontributor

- README Bahasa Indonesia sebagai bahasa utama, ringkasan Bahasa Inggris.
- Panduan pasang lokal, Docker, variabel lingkungan, impor soal, dan backup
  database.
- Contoh format JSON dan CSV.
- `CONTRIBUTING.md`, template issue, template pull request, kode etik, dan
  kebijakan keamanan.
- Roadmap publik dan changelog setiap rilis.
- Label issue: `good first issue`, `help wanted`, `bug`, `enhancement`,
  `documentation`, dan `question-pack`.

---

## 6. Di luar MVP, kandidat berikutnya

Urutan ini bukan janji rilis; setiap butir masuk roadmap setelah MVP stabil.

1. Akun peserta, riwayat skor, dan grafik perkembangan.
2. Latihan per subtes dan per topik tanpa timer ketat.
3. Tryout terjadwal serentak dan papan peringkat per acara.
4. Paket soal contoh lengkap 110 soal.
5. Impor dari spreadsheet dengan templat resmi proyek.
6. Mode bahasa Inggris penuh.
7. Dukungan PostgreSQL untuk instalasi besar.
8. API publik dan webhook hasil ujian.
9. Template seleksi lain di luar SKD.

---

## 7. Paket soal contoh

MVP menyediakan **30 soal contoh orisinal**: 10 TWK, 10 TIU, dan 10 TKP.
Paket ini cukup untuk membuktikan seluruh alur, termasuk satu atau dua soal
figural SVG dan pembahasan lengkap, tanpa membuka bank soal AyoCPNS.

Menuju versi 1.0, paket contoh ditambah bertahap sampai **110 soal**
(30 TWK, 35 TIU, 45 TKP) melalui kontribusi yang ditinjau. Setiap soal contoh
wajib:

- orisinal, bukan salinan soal resmi atau soal bimbel;
- memiliki kunci/bobot dan pembahasan yang dapat dipertanggungjawabkan;
- mencantumkan topik dan tingkat kesulitan;
- lolos validator format dan pemeriksaan duplikat;
- dirilis dengan lisensi CC BY 4.0.

Kontributor yang menyumbang soal menyatakan soal tersebut karya sendiri atau
ia berhak melisensikannya. Maintainer dapat menolak soal yang sumbernya tidak
jelas.

---

## 8. Format soal terbuka

Contoh satu soal TWK/TIU dalam JSON:

```json
{
  "id": "tiu-numerik-001",
  "subtest": "TIU",
  "topic": "Numerik",
  "difficulty": "medium",
  "question": "Jika 3x + 5 = 20, berapakah nilai x?",
  "options": ["3", "4", "5", "6", "7"],
  "answerIndex": 2,
  "explanation": "3x = 15, sehingga x = 5."
}
```

Untuk TKP, `answerIndex` diganti `weights`, yaitu permutasi angka 1 sampai 5
yang sejajar dengan urutan pilihan:

```json
{
  "id": "tkp-pelayanan-001",
  "subtest": "TKP",
  "topic": "Pelayanan Publik",
  "difficulty": "medium",
  "question": "Seorang warga datang dengan berkas belum lengkap. Apa tindakan Anda?",
  "options": [
    "Menjelaskan kekurangan berkas dan cara melengkapinya",
    "Meminta warga kembali tanpa penjelasan",
    "Mengabaikan warga tersebut",
    "Menerima berkas tanpa memeriksa",
    "Menyuruh warga bertanya kepada orang lain"
  ],
  "weights": [5, 2, 1, 3, 4],
  "explanation": "Pelayanan yang baik memberi penjelasan yang jelas dan membantu warga melengkapi berkas."
}
```

Validator memeriksa antara lain:

- subtes hanya TWK, TIU, atau TKP;
- pilihan tepat lima dan tidak ada yang kosong;
- TWK/TIU memiliki satu `answerIndex` yang valid;
- TKP memiliki `weights` berisi 1, 2, 3, 4, dan 5 masing-masing sekali;
- pembahasan tidak kosong;
- ID tidak duplikat;
- gambar yang dirujuk tersedia dan bertipe aman.

---

## 9. Teknis

Stack berikut terkunci melalui OS-D4 pada 14 Desember 2026:

- **Bahasa:** TypeScript.
- **Backend:** Hono di Node.js.
- **Frontend:** React + Vite, responsif dan dapat dipakai dengan keyboard.
- **Database:** SQLite untuk instalasi kecil dan demo; berkas database mudah
  dicadangkan.
- **ORM/query:** Drizzle ORM dengan migrasi yang tercatat di repo.
- **Validasi:** skema bersama untuk formulir, API, dan impor soal.
- **Pengujian:** Vitest untuk logika penilaian, pengacakan, validator, dan
  tenggat waktu; Playwright untuk alur demo dari mulai sampai hasil.
- **CI:** GitHub Actions menjalankan typecheck, lint, test, dan build pada
  setiap pull request.
- **Distribusi:** Docker Compose sebagai jalur utama self-hosted; perintah
  Node.js sebagai jalur pengembangan.
- **Demo:** satu instalasi publik milik Wisnu dengan paket contoh saja dan
  admin demo dimatikan atau dibatasi hanya-baca.

Alasan pilihan ini: stack modern dan dikenal kontributor, tetap ringan untuk
server kecil, dan tidak mengikat pengguna pada satu penyedia cloud.

### 9.1 Model data awal

- `questions` — soal, subtes, topik, kesulitan, pilihan, kunci/bobot,
  pembahasan, dan media.
- `packages` — nama paket, mode tetap/acak, durasi, passing grade, dan
  pengaturan tampilan pembahasan.
- `package_questions` — relasi paket mode tetap dengan soal.
- `exam_sessions` — paket, nama peserta opsional, waktu mulai, tenggat,
  waktu selesai, dan status.
- `exam_items` — snapshot soal dan urutan pilihan untuk satu sesi.
- `answers` — pilihan peserta, tanda ragu-ragu, dan waktu perubahan terakhir.
- `exam_events` — peristiwa sesi seperti pindah tab dan pengiriman otomatis.
- `admin_users` — akun admin dan hash kata sandi.
- `settings` — nama situs, aturan bawaan, dan pengaturan demo.

Kunci jawaban pada snapshot hanya dibaca server untuk penilaian. Respons API
selama ujian tidak boleh memuat kunci, bobot, atau pembahasan.

### 9.2 API awal

- `GET /api/packages` — paket aktif yang dapat dikerjakan.
- `POST /api/exams` — memulai sesi dari paket.
- `GET /api/exams/:id` — keadaan sesi tanpa kunci jawaban.
- `PUT /api/exams/:id/answers/:itemId` — menyimpan jawaban/tanda ragu-ragu.
- `POST /api/exams/:id/submit` — mengirim dan menilai sesi.
- `GET /api/exams/:id/result` — hasil dan pembahasan setelah selesai.
- `POST /api/admin/login` dan `POST /api/admin/logout`.
- CRUD `/api/admin/questions` dan `/api/admin/packages`.
- `POST /api/admin/questions/import` dan
  `GET /api/admin/questions/export`.

---

## 10. Keamanan dan privasi

- Kata sandi admin tidak pernah disimpan sebagai teks biasa.
- Sesi admin memakai cookie `HttpOnly`, `Secure` pada HTTPS, dan
  `SameSite=Lax` atau lebih ketat.
- Semua masukan divalidasi di server, termasuk berkas impor dan unggahan
  gambar.
- SVG dari pengguna disanitasi atau disajikan dengan kebijakan keamanan yang
  mencegah skrip berjalan.
- Batas ukuran berkas impor dan gambar ditetapkan dan didokumentasikan.
- Tidak ada telemetri bawaan. Instalasi self-hosted tidak menghubungi server
  Wisnu.
- Demo publik tidak meminta email, nomor telepon, NIK, atau data pribadi lain.
- Nama peserta pada demo bersifat opsional; kebijakan retensi sesi demo
  ditulis di halaman demo.
- Kerentanan dilaporkan melalui jalur privat pada `SECURITY.md`, bukan issue
  publik.

---

## 11. Aksesibilitas dan pengalaman pengguna

- Seluruh alur ujian dapat dioperasikan dengan keyboard.
- Fokus terlihat jelas; pilihan jawaban adalah kontrol radio yang sebenarnya.
- Kontras teks memenuhi WCAG AA.
- Timer tidak hanya mengandalkan warna untuk memberi peringatan.
- Tata letak ponsel menempatkan navigasi soal tanpa menutupi pertanyaan.
- Rumus dan teks panjang tidak membuat halaman bergeser horizontal.
- Bahasa antarmuka MVP adalah Bahasa Indonesia yang lugas.

---

## 12. Kriteria penerimaan MVP

MVP dianggap selesai bila semua ini terbukti:

1. Pengguna baru dapat menjalankan aplikasi dari README tanpa bantuan Wisnu.
2. Demo 30 soal dapat dikerjakan tanpa akun sampai hasil dan pembahasan
   tampil.
3. Paket mode tetap dan mode acak menghasilkan komposisi sesuai pengaturan;
   mode acak menolak mulai bila pool tidak mencukupi.
4. Penilaian TWK, TIU, TKP, total, dan status passing grade benar pada kasus
   uji yang dihitung manual.
5. Jawaban tetap tersimpan setelah halaman dimuat ulang.
6. Ujian terkirim otomatis saat tenggat server tercapai.
7. Kunci, bobot, dan pembahasan tidak muncul pada respons API sebelum ujian
   selesai.
8. Admin dapat login, mengimpor JSON/CSV yang valid, dan menerima pesan
   kesalahan yang jelas untuk berkas tidak valid.
9. Ekspor lalu impor kembali tidak mengubah isi bank soal.
10. CI hijau, demo publik hidup, dan rilis `v0.1.0` diterbitkan dengan
    changelog serta tangkapan layar.

---

## 13. Rencana menghijaukan GitHub secara sehat

Targetnya bukan sekadar kotak hijau, tetapi repo yang terlihat hidup dan
berkualitas. Pekerjaan dipecah menjadi issue kecil yang benar-benar selesai.

### Minggu 1 — Fondasi

- README, lisensi, kode etik, panduan kontribusi, dan roadmap.
- Kerangka aplikasi, CI, lint, dan pengujian pertama.
- Skema format soal dan validator.
- Logika penilaian TWK/TIU/TKP beserta test.

### Minggu 2 — Mesin ujian

- Paket contoh 30 soal.
- Mulai sesi, pengacakan, snapshot soal, dan timer server.
- Navigasi soal, autosave, tanda ragu-ragu, dan pengiriman otomatis.
- Layar hasil dan pembahasan.

### Minggu 3 — Admin dan impor

- Login admin.
- CRUD soal dan paket.
- Impor JSON/CSV, ekspor JSON, dan pesan validasi.
- Mode paket tetap dan acak dari pool.

### Minggu 4 — Rilis publik

- Demo publik dan tangkapan layar.
- Panduan Docker dan self-hosted.
- Perbaikan aksesibilitas dan tampilan ponsel.
- Issue `good first issue` untuk kontributor.
- Rilis `v0.1.0`, pin repo di profil GitHub, dan pengumuman singkat.

Setelah rilis, irama yang disarankan adalah satu perbaikan atau fitur kecil
yang selesai setiap hari kerja, bukan memecah satu perubahan menjadi commit
kosong. Pull request dari kontributor ditinjau dan digabung dengan kredit yang
jelas.

---

## 14. Ukuran keberhasilan

Diukur 90 hari setelah rilis pertama:

- demo publik dapat diakses dan alur demo selesai tanpa error;
- minimal satu rilis stabil dan changelog yang terawat;
- issue dan pull request mendapat tanggapan maintainer;
- ada pengguna self-hosted atau kontributor di luar Wisnu;
- paket contoh bertambah dari 30 menuju 110 soal;
- profil GitHub Wisnu menampilkan repo ini sebagai proyek unggulan.

Jumlah star dicatat sebagai sinyal, bukan satu-satunya tujuan. Repo yang
dipakai dan dirawat lebih berharga daripada repo ramai sesaat lalu ditinggal.

---

## 15. Risiko dan mitigasi

| Risiko                                     | Mitigasi                                                                                                                    |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Orang mengira ini aplikasi resmi BKN       | Disclaimer jelas di README, halaman awal, dan demo; tanpa logo instansi                                                     |
| Soal contoh dituduh menyalin               | Hanya soal orisinal, proses tinjau, dan pernyataan lisensi kontributor                                                      |
| Proyek menggerus AyoCPNS                   | Batas tegas: mesin dan soal contoh saja; bank produksi dan pembayaran tidak dibuka                                          |
| Scope membengkak                           | MVP tanpa akun peserta, pembayaran, kelas, dan aplikasi native                                                              |
| Maintainer kewalahan oleh permintaan fitur | Roadmap publik, template issue, dan label prioritas                                                                         |
| Kecurangan saat tryout komunitas           | Kunci tidak dikirim sebelum selesai, timer server, pengacakan, dan catatan pindah tab; batas kemampuan web dijelaskan jujur |
| Data demo menumpuk                         | Nama opsional, retensi terbatas, dan pembersihan sesi demo berkala                                                          |

---

## 16. Keputusan terkunci

Wisnu menyetujui PRD ini dan mengunci seluruh keputusan berikut pada
14 Desember 2026.

- **OS-D1 — Nama repo: TERKUNCI.** `cat-skd`.
- **OS-D2 — Batas AyoCPNS: TERKUNCI.** Hanya mesin dan soal contoh yang
  dibuka; bank produksi, pembayaran, dan data pengguna tetap tertutup.
- **OS-D3 — Lisensi: TERKUNCI.** MIT untuk kode, CC BY 4.0 untuk soal contoh.
- **OS-D4 — Stack: TERKUNCI.** TypeScript, Hono, React + Vite, SQLite,
  Docker.
- **OS-D5 — MVP tanpa akun peserta: TERKUNCI.** Demo dan sesi memakai nama
  opsional; akun peserta masuk fase berikutnya.
- **OS-D6 — Soal contoh awal: TERKUNCI.** 30 soal orisinal, ditambah menuju
  110 soal pada versi 1.0.
- **OS-D7 — Demo publik: TERKUNCI.** Disediakan Wisnu dengan paket contoh
  saja.

Langkah berikutnya setelah perintah lanjut dari Wisnu adalah membuat repo
publik, issue fondasi minggu pertama, dan mulai pembangunan dari validator
soal serta logika penilaian.
