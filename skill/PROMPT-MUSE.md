# Prompt Siap Pakai untuk Muse

Kumpulan prompt untuk meminta muse membuat video mesin. Pilih satu, ganti bagian dalam `<...>`, tempel ke muse.

Semua prompt mengandalkan file di repo publik:
`https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/...`

---

## 1. Prompt dasar (paling sering dipakai)

```
Baca resep video mesin 3D di repo ini:
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/00-KERANGKA.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/DAFTAR-MESIN.md

Buat video "cara kerja <NAMA MESIN>" — potret 9:16, 720×1280, 40 detik:
- 0–17.6 dtk: rakit komponen satu per satu, minimal 36 langkah (aturan resep/10-part-tambahan.md)
- Kotak label komponen muncul di posisi acak (kiri/kanan/atas/bawah, bergantian) dan TIDAK menutupi part yang sedang dipasang
- 17.6–20.5 dtk: ignition
- 20.5–33 dtk: narasi cara kerja (langkah hisap/kompresi/bakar/buang atau siklus mesinnya)
- 33–40 dtk: mesin hidup penuh + CTA + fade

Gaya visual: cel-shaded (toon 4 tingkat + outline gelap), latar ungu dengan grid dan dial.
Gunakan angka dari resep bidangnya: <01-tambang / 02-pertanian / 03-perkakas / 04-manufaktur / 05-perkebunan / 06-rumahtangga / 07-medis / 08-lingkungan>.md
Kalau bentuk mesinnya tidak ada di resep, ikuti siluet & fungsi aslinya dengan palet yang sama.
Semua label, subtitle, dan judul digambar ke kanvas yang sama agar ikut terekam.
Tombol Ulangi/Jeda/Rekam boleh ada, tapi saat merekam hasilnya harus tanpa UI (lihat bagian 6).
```

---

## 2. Prompt dengan gaya visual pilihan

```
Baca:
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/GAYA.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/09-gaya-parameter.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/00-KERANGKA.md

Buat video "cara kerja <NAMA MESIN>" potret 9:16, 40 detik.
Gaya: <nomor dan nama gaya, mis. 3 X-Ray Neon / 6 Neon Cyberpunk / 14 Industrial Gritty>.
Salin kode gaya dari resep/09-gaya-parameter.md (material, outline, lampu, kamera, overlay, dekorasi) —
jangan mengarang warna sendiri.
Mesin: <keluarga mesin, jumlah silinder, siklus>.
Latar: konsep <nomor> dari https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/PANGGUNG.md
```

Daftar gaya singkat (nomor untuk prompt):

| No | Gaya | Cocok untuk |
|---|---|---|
| 1 | Cel-Shaded | semua mesin (default) |
| 2 | Blueprint | gambar teknik, CAD |
| 3 | X-Ray Neon | mesin kecil, bedah part |
| 4 | Exploded View | perakitan / komponen |
| 5 | Retro Pixel | game feel |
| 6 | Neon Cyberpunk | listrik, masa depan |
| 7 | Minimalist Line Art | penjelasan bersih |
| 8 | Isometric Technical | diagram mekanik |
| 9 | Vintage Blueprint | mesin klasik |
| 10 | Holographic HUD | data / sci-fi |
| 11 | Clay Matte | ramah pemula |
| 12 | Wireframe Hybrid | teknis modern |
| 13 | Anime Cel | konten sosial |
| 14 | Industrial Gritty | tambang, alat berat |
| 15 | Educational Whiteboard | edukasi anak |

---

## 3. Prompt dengan latar/panggung khusus

```
Baca:
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/PANGGUNG.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/00-KERANGKA.md

Buat video "cara kerja <NAMA MESIN>" potret 9:16, 40 detik.
Latar & panggung: konsep <nomor> — <nama konsep> dari PANGGUNG.md.
Model alas: <A meja kerja / B turntable / C pedestal / D panggung pabrik>.
Gaya visual: cel-shaded (atau sebut nomor gaya dari GAYA.md).
Gunakan palet, warna, lampu, kamera, dan properti sesuai resep konsep tersebut.
```

Daftar konsep (nomor untuk prompt): 1 Studio Ungu · 2 Bengkel Kayu · 3 Lantai Kaca · 4 Teater · 5 Hangar · 6 Lab Putih · 7 Luar Angkasa · 8 Bawah Air · 9 Gurun Senja · 10 Hutan · 11 Kota Malam · 12 Tambang · 13 Museum · 14 Panggung Neon.

---

## 4. Prompt dengan babak instalasi (mesin masuk ke bodi)

```
Baca:
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/INSTALASI.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/00-KERANGKA.md
https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/01-tambang.md

Buat video "cara kerja <MESIN>" potret 9:16, 56 detik dengan 5 babak:
0–17.6 rakit mesin (minimal 18 langkah), 17.6–20.5 nyala, 20.5–30 mesin bekerja,
30–40 bodi <excavator/traktor/...> muncul lalu mesin masuk ke ruang mesin (cutaway),
40–50 bodi bekerja, 50–56 CTA.
Pakai entri <T-01> untuk bodi dan aturan skala BODY_SCALE 2.4 / ENGINE_SCALE 0.42.
Jangan reset theta saat babak instalasi. Tambahkan hook __engine sesuai bagian 9 INSTALASI.md.
```

---

## 5. Prompt per bidang (contoh variasi)

```
Baca SKILL.md, resep/00-KERANGKA.md, resep/10-part-tambahan.md, dan resep/07-medis.md.
Buat video "cara kerja ventilator" potret 9:16, 40 detik, 20 langkah perakitan.
Ambil bagian & gerakan kunci dari entri M-05 (ventilator) di resep/07-medis.md:
bellows mengembang-mengempis, paru sefase, udara bolak-balik.
Gaya: 6 Clean Lab Putih (konsep 6 PANGGUNG.md) + cel-shaded.
```

Bisa diganti bidang lain:
- Tambang: `resep/01-tambang.md` (T-01 excavator, T-02 bulldozer, T-10 crusher, T-12 ball mill, dst.)
- Pertanian: `resep/02-pertanian.md` (A-01 traktor, A-09 combine, A-15 rice mill)
- Perkakas: `resep/03-perkakas.md` (P-01 lathe, P-08 CNC, P-15 press)
- Manufaktur: `resep/04-manufaktur.md` (F-01 injection molding, F-18 3D printer, F-22 loom)
- Perkebunan: `resep/05-perkebunan.md` (K-04 screw press, K-16 cane crusher)
- Rumah tangga: `resep/06-rumahtangga.md` (R-01 mesin cuci, R-11 rice cooker)
- Medis: `resep/07-medis.md` (M-02 CT, M-05 ventilator, M-14 autoclave)
- Lingkungan: `resep/08-lingkungan.md` (L-06 RO, L-15 biogas, L-16 scrubber)

---

## 6. Prompt versi bersih (tanpa tombol di video)

Tambahkan di akhir prompt mana pun:

```
Versi bersih / production:
- Video yang direkam TIDAK boleh menampilkan tombol Ulangi/Jeda/Rekam atau tautan.
- Sembunyikan #controls saat merekam: controls.style.visibility = 'hidden' sebelum captureStream,
  kembalikan setelah selesai (atau pakai const PRODUCTION = true; display 'none').
- Stream hanya diambil dari kanvas #view (view.captureStream(30)), bukan dari halaman.
- Overlay narasi tetap ada di dalam kanvas.
```

---

## 7. Prompt singkat (1 paragraf, kalau muse sudah pernah membaca resep)

> Buat video "cara kerja <MESIN>" potret 9:16 40 dtk gaya cel-shaded sesuai SKILL.md + resep/00-KERANGKA.md; ambil angka mesinnya dari resep/<bidang>.md; rakit minimal 18 langkah untuk babak perakitan; substitle di bawah layar; tombol kontrol disembunyikan saat merekam; sertakan hook `__engine(t)`.

---

## 8. Yang paling menentukan hasil

1. **Sebut bidang + nomor entri** (`T-01`, `A-09`, `M-05`) supaya muse tidak mengarang ukuran.
2. **Sebut gaya dengan nomor** (mis. "gaya 3 X-Ray Neon") dan suruh menyalin `resep/09-gaya-parameter.md`.
3. **Minta minimal 18 langkah perakitan** (`resep/10-part-tambahan.md`).
4. **Minta periksa dengan `window.__engine(19)`** sebelum selesai.
5. **Minta versi bersih** kalau hasilnya mau diunggah.
6. **Kalau ingin otomatis penuh** (muse menjalankan tahap 0–6 sendiri tanpa ditanya), pakai mode otomatis di [MULAI.md](MULAI.md) — satu prompt, nilai bawaan sudah diisi.
