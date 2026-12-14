# Format soal terbuka

Paket soal adalah array JSON. Setiap soal memiliki lima pilihan jawaban dan
pembahasan. Contoh lengkap tersedia di
[`../examples/question-pack.example.json`](../examples/question-pack.example.json).

## Field umum

| Field         | Tipe             | Keterangan                                      |
| ------------- | ---------------- | ----------------------------------------------- |
| `id`          | string           | Unik di dalam paket, misalnya `tiu-numerik-001` |
| `subtest`     | string           | `TWK`, `TIU`, atau `TKP`                        |
| `topic`       | string           | Topik soal, misalnya `Numerik`                  |
| `difficulty`  | string           | `easy`, `medium`, atau `hard`                   |
| `question`    | string           | Pertanyaan                                      |
| `options`     | string[5]        | Lima pilihan yang berbeda dan tidak kosong      |
| `explanation` | string           | Pembahasan                                      |
| `image`       | string, opsional | Rujukan gambar/SVG untuk soal figural           |

## TWK dan TIU

Soal TWK/TIU memakai `answerIndex`, yaitu indeks kunci jawaban mulai dari 0:

```json
{
  "id": "tiu-numerik-001",
  "subtest": "TIU",
  "topic": "Numerik",
  "difficulty": "easy",
  "question": "Jika 3x + 5 = 20, berapakah nilai x?",
  "options": ["3", "4", "5", "6", "7"],
  "answerIndex": 2,
  "explanation": "3x = 15, sehingga x = 5."
}
```

Jawaban benar bernilai 5. Jawaban salah atau kosong bernilai 0.

## TKP

Soal TKP memakai `weights`, yaitu bobot setiap pilihan. Isinya harus angka
1, 2, 3, 4, dan 5 masing-masing tepat sekali, sejajar dengan urutan pilihan:

```json
{
  "id": "tkp-pelayanan-001",
  "subtest": "TKP",
  "topic": "Pelayanan Publik",
  "difficulty": "medium",
  "question": "Berkas seorang warga belum lengkap. Apa tindakan Anda?",
  "options": [
    "Menjelaskan kekurangan berkas dan cara melengkapinya",
    "Meminta warga kembali tanpa penjelasan",
    "Mengabaikan warga tersebut",
    "Menerima berkas tanpa memeriksa",
    "Menyuruh warga bertanya kepada orang lain"
  ],
  "weights": [5, 2, 1, 3, 4],
  "explanation": "Pelayanan yang baik memberi penjelasan yang jelas dan membantu warga."
}
```

Nilai peserta adalah bobot pilihan yang dipilih. Soal kosong bernilai 0.

## Validasi

Validator menolak paket bila menemukan, antara lain:

- subtes atau tingkat kesulitan yang tidak dikenal;
- pilihan tidak tepat lima, kosong, atau duplikat;
- kunci TWK/TIU di luar rentang 0–4;
- bobot TKP bukan permutasi 1–5;
- pembahasan kosong;
- ID soal duplikat.

Semua masalah dilaporkan sekaligus beserta jalurnya, misalnya
`questions[4].weights`, agar berkas impor mudah diperbaiki.
