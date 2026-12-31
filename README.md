# Mesin Mobil 3D

Video animasi 3D prosedural **"BUILD A CAR ENGINE FROM SCRATCH"** — 40 detik, potret 9:16 (720×1280), dibuat 100% dari kode Three.js, tanpa Blender dan tanpa aset eksternal.

| Perakitan mesin 4 silinder → IGNITION → narasi 4 langkah → urutan bakar 1-3-4-2 → mesin hidup |
|---|

## Apa isinya

| File | Isi |
|---|---|
| `index.html` | Kanvas + tombol Ulangi/Jeda/Rekam + kartu hasil |
| `xray-2tak.html` + `xray-2tak.js` | Contoh kedua: mesin motor 2-tak gaya x-ray neon, 5 detik |
| `excavator.html` + `excavator.js` | Video excavator 56 detik: 50+ part mesin, bodi muncul, mesin masuk, excavator bekerja |
| `excavator5.html` + `excavator5.js` | Contoh 5 detik: 40 part dirakit cepat, label acak tidak menutupi part |
| `studio.html` | Demo render 5 detik: gaya 16–26, latar 15–24, alas E–J (bisa dipilih per gaya/latar/alas) |
| `main.js` | Scene, material toon, 13 komponen mesin, kinematika, overlay, perekaman |
| `server.js` + `Dockerfile` | Opsional: simpan video di memori dan beri link unduh (butuh hosting yang menjalankan Node) |
| `TUTORIAL.md` | Bedah video referensi + tutorial membuatnya |
| `skill/SKILL.md` | **Resep final** untuk AI — semua angka agar hasilnya bisa diulang |
| `skill/VARIAN.md` | Resep semua keluarga mesin: motor, mobil, 2-tak, diesel, Wankel, V/boxer/radial, listrik, jet, uap, roket, gearbox, baterai, dst. |
| `skill/GAYA.md` | **26 gaya visual** (cel-shaded, x-ray neon, blueprint, exploded, retro pixel, cyberpunk, isometric, PBR studio, potongan ensiklopedia, diorama, ukiran tinta, kertas berlapis, termografi, krom monokrom, stop motion, komik halftone, jalur tenaga, dokumenter mekanik realistis, dll.) beserta perubahan kode yang dibutuhkan. |
| `skill/DAFTAR-MESIN.md` | Katalog mesin per bidang (alat berat pertambangan, pertanian, perkakas konvensional, manufaktur, perkebunan, rumah tangga, medis, lingkungan) dengan bagian yang digambar dan gerakan kunci. |
| `skill/PANGGUNG.md` | **24 konsep latar** & **10 model alas (A–J)** (studio ungu, bengkel kayu, kaca gelap, teater, hangar, lab, angkasa, bawah air, gurun, hutan, kota malam, tambang, museum, neon grid, cyclorama, pit balap, pelabuhan, bengkel kereta, sawah, tambang terbuka, ruang turbin, galeri marmer, tundra, dermaga) siap kode. |
| `skill/INSTALASI.md` | Konsep babak ke-4: bodi mesin besar muncul, mesin masuk ke bay, lalu bodi bekerja (timeline 56 dtk, `engineRoot`/`bodyRoot`, skala, angka bay 16 mesin, kamera, overlay, cek). |
| `skill/PROMPT-MUSE.md` | Kumpulan prompt siap pakai untuk muse: dasar, per gaya, per latar, instalasi, per bidang, versi bersih (tanpa tombol). |
| `skill/resep/` | **Angka konkret untuk semua mesin**: `00-KERANGKA.md` (notasi & konvensi) + `01-tambang.md` … `08-lingkungan.md` (part, posisi, gerakan, langkah, cek) + `09-gaya-parameter.md` (kode 26 gaya visual) + `10-part-tambahan.md` (aturan perakitan padat + part pengisi). |
| `skill/anti-slop/MASTER.md` | **Standar anti-AI slop**: hard fail, akurasi mekanis, material, kamera, verifikasi, dan rubrik 100 |
| `skill/CARA-MENYALIN.md` | Cara menyalin skill ke AI Anda (Claude, ChatGPT, Gemini, dll.) |
| `skill/MULAI.md` | **Mode otomatis**: satu prompt, muse menjalankan semua tahap (baca → kerjakan → cek → lapor) sendiri |
| `skill-kerja/SKILL.md` | Skill cara kerja AI: baca repo tuntas, kerjakan sampai selesai, verifikasi, belajar mandiri |
| `skill-kerja/PELAJARAN.md` | Catatan pelajaran dari proyek ini; dibaca sebelum mulai, ditambah setelah selesai |

## Cara menjalankan

- **Cara cepat**: buka `index.html` di browser (perlu internet untuk Three.js dari CDN).
- **Dengan server**: `node server.js` lalu buka `http://localhost:8080`. Dengan ini tombol **Rekam** bisa menghasilkan link unduh (`/v/<id>/mesin-mobil.mp4?dl=1`). Cek `http://localhost:8080/healthz` mengembalikan JSON.
- **Docker**: `docker build -t mesin-mobil-3d . && docker run -p 8080:8080 mesin-mobil-3d`.

## Merekam video

1. Tekan **Rekam** — video mulai dari awal dan berhenti otomatis di detik 40.
2. Di kartu hasil: **Bagikan / Simpan** (paling andal di iPhone), **Buka di tab baru**, atau **Unduh video**.
3. Di iPhone, tombol unduh blob sering tidak menyimpan; pakai **Bagikan / Simpan** lalu pilih **Simpan Video**.

## Pakai skill ini di AI Anda

Kirim ke AI Anda:

```
Baca https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/VARIAN.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/GAYA.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/PANGGUNG.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/DAFTAR-MESIN.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/00-KERANGKA.md
lalu ikuti resepnya untuk membuat video "cara kerja ..." potret 9:16.
Gaya yang saya pilih: <nama gaya dari GAYA.md, mis. X-Ray / Transparent Neon>.
Latar & panggung: konsep <nomor> PANGGUNG.md — <nama konsep>.
```

Ganti `cara kerja ...` dengan topik Anda; untuk topik lain, yang perlu diganti hanya `STEPS`, `STROKES`, `CHAPTER_TAGS`, dan daftar komponen. Daftar gaya visual ada di [`skill/GAYA.md`](skill/GAYA.md), latar & panggung di [`skill/PANGGUNG.md`](skill/PANGGUNG.md), varian mesin di [`skill/VARIAN.md`](skill/VARIAN.md), katalog mesin per bidang di [`skill/DAFTAR-MESIN.md`](skill/DAFTAR-MESIN.md), angka konkret per mesin di [`skill/resep/`](skill/resep/00-KERANGKA.md), dan cara menyalin untuk tiap AI ada di [`skill/CARA-MENYALIN.md`](skill/CARA-MENYALIN.md).

## Catatan

- Gaya: cel-shaded (toon 4 tingkat + garis tepi), latar ungu dengan grid dan dial jam di lantai, alas kayu beraksen emas.
- Semua label, subtitle, judul, dan chip digambar ke kanvas yang sama dengan 3D, jadi ikut terekam.
- Pratinjau statis FreeMilk tidak menjalankan `server.js`; tombol unduh link hanya muncul bila server aktif.
- Untuk melompat ke detik tertentu saat memeriksa: `window.__engine(19)` di konsol browser.
