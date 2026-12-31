# Mode Otomatis — satu prompt, semua tahap

Tempel **satu blok di bagian 2** ke muse Anda, ganti bagian `<...>` saja, lalu muse harus menjalankan seluruh tahap 0–6 sendiri tanpa berhenti di tengah untuk bertanya. Kalau ada yang kosong, muse memakai **nilai bawaan** di bagian 3.

## 1. Kapan dipakai
- Saat Anda ingin muse "langsung jalan" dari baca resep sampai verifikasi, tanpa Anda harus bertanya tahap demi tahap.
- Saat Anda sudah pernah menyalin skill (`tuntas-baca-repo`) dan ingin alurnya otomatis.
- Saat Anda hanya ingin hasil video jadi; Anda tidak mau mengurus urutan sendiri.

## 2. Prompt otomatis (salin ini)

```
MULAI OTOMATIS. Kerjakan semua tahap 0–6 di bawah ini sendiri, berurutan, tanpa
menunggu saya di tengah jalan. Jangan berhenti di rencana, daftar langkah, atau janji.

TOPIK: cara kerja <NAMA MESIN>
BIDANG: <01-tambang / 02-pertanian / 03-perkakas / 04-manufaktur / 05-perkebunan /
         06-rumahtangga / 07-medis / 08-lingkungan>
NOMOR ENTRI: <mis. T-01; kosongkan = muse pilih yang paling dekat>
GAYA: <1–26; kosongkan = 1 Cel-Shaded. Katalog resmi: GAYA.md + resep/09-gaya-parameter.md>
LATAR: <1–24; kosongkan = 1 Studio Ungu. Katalog resmi: PANGGUNG.md>
ALAS: <A–J; kosongkan = rekomendasi latar di PANGGUNG.md>
DURASI: <40 atau 56; kosongkan = 40>
VERSI BERSIH: <ya / tidak; kosongkan = ya>

Tahap 0 — Baca (wajib, jangan menebak):
1. Ambil daftar file dulu dan baca semuanya sampai habis (bukan sebagian):
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/00-KERANGKA.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/<BIDANG>.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/GAYA.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/09-gaya-parameter.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/PANGGUNG.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/10-part-tambahan.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/anti-slop/MASTER.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill-kerja/SKILL.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill-kerja/PELAJARAN.md
2. Kalau ada file yang gagal diambil (tidak ada internet), lanjutkan dengan file yang ada
   dan sebut di laporan file mana yang belum terbaca. Jangan mengarang isinya.
3. Tulis 5 baris "Peta Repo": entri mesin yang dipakai, angka kunci, gaya, latar, alas, cara cek.

Tahap 1 — Pilih parameter:
- Kalau NOMOR ENTRI kosong: pilih entri yang namanya paling dekat dengan TOPIK; kalau
  tidak ada yang cocok, pakai siluet & fungsi mesin yang benar dengan palet SKILL.md.
- Kalau GAYA/LATAR/ALAS kosong: pakai nilai bawaan di bagian 3.
- Nomor GAYA dan LATAR wajib dari katalog resmi (GAYA.md 1–26, PANGGUNG.md 1–24,
  ALAS A–J); jangan membuat nomor atau nama sendiri.
- Jangan mengubah keluarga mesin (4-tak / 2-tak / listrik / dst.) kalau musuhnya sudah jelas.

Tahap 2 — Rencana (tulis 1–5 baris, lalu langsung kerjakan):
- File yang dibuat: index.html + main.js (atau satu file HTML + satu file JS).
- Cara cek: hook window.__engine(t) + publish_preview.
- Yang mungkin tidak bisa dicek: browser sungguhan, rekaman (sebut di laporan).

Tahap 3 — Tulis kode sesuai resep:
- Kanvas 720x1280, satu kanvas: renderer -> ctx.drawImage -> overlay; preserveDrawingBuffer true.
- Render mengikuti gaya yang dipilih; jangan paksa NoToneMapping untuk semua gaya. Gaya 16,
  22, 26 wajib Standard PBR + PMREM/RoomEnvironment + ACES. Gaya 17–25 harus menuntaskan
  efek khususnya memakai helper dan checklist di `resep/09-gaya-parameter.md` bagian 2c.
  Jika satu efek tidak dapat berjalan, perbaiki atau nyatakan jelas sebagai belum selesai.
- Part mesin semua dari resep/<BIDANG>.md; minimal 36 langkah perakitan
  (resep/10-part-tambahan.md); tiap part punya posisi @(x,y,z), ukuran, warna, gerakan G:.
- Kotak label komponen acak (kiri/kanan/atas/bawah), TIDAK menutupi part yang sedang
  dipasang; subtitle di bawah; judul mengecil setelah 3.4 dtk.
- Setelah material dibuat, jalankan **Protokol Wajib** di `resep/09-gaya-parameter.md` bagian 2c: `applyStyleRuntime()` → `addStyleFx()` → `updateStyleFx()` di setiap frame. Jangan hanya menyalin nama `fx`. Checklist 16–26 harus dilaporkan satu per satu.
- Latar sesuai nomor LATAR dan alas sesuai kode ALAS dari PANGGUNG.md; fog, grid, floor,
  cahaya, kamera, properti.
- Subtitle + label + judul digambar ke kanvas yang sama supaya ikut terekam.
- VERSI BERSIH ya: sembunyikan #controls saat merekam; captureStream hanya dari #view.
- Tambahkan hook window.__engine(t) yang merakit dari t = 0 dan mengembalikan posisi part.

Tahap 4 — Verifikasi sendiri:
- Perbaiki error sintaks/import sendiri sampai bisa dijalankan.
- Panggil publish_preview; baca error yang dikembalikan; perbaiki; ulangi sampai sukses.
- Cek window.__engine(19) (dan 10 / 30) sampai hasilnya masuk akal: part masuk, tidak
  menumpuk, tidak melayang. Tulis angka yang gagal dicek, jangan mengklaim sudah dicek.
- Baca `skill-kerja/PELAJARAN.md`; jangan ulangi kesalahan tercatat. Jika protokol 2c bertentangan dengan implementasi yang dipilih, jelaskan perbedaan dan gunakan implementasi yang benar secara visual/fungsional.

Tahap 5 — Perbaikan (maks 3 putaran):
- Sebelum menyatakan selesai, jalankan checklist dan rubrik di `skill/anti-slop/MASTER.md`. Hard fail wajib diperbaiki lebih dulu; sebut skor dan buktinya, bukan penilaian tanpa dasar.
- Kalau ada part melayang, menumpuk, atau subtitle menutupi part: perbaiki sendiri
  (posisi, register/base+off, skala, posisi label) lalu cek ulang.
- Kalau 3 putaran masih gagal: laporkan bagian mana yang gagal dan angkanya.

Tahap 6 — Laporan akhir + belajar:
- 2–5 baris: file yang dibuat, hasil cek (publish_preview + __engine), yang belum dicek,
  langkah saya berikutnya (tekan Run, rekan, atau pakai versi bersih).
- Tambahkan 1–3 pelajaran baru ke PELAJARAN.md (gejala -> sebab -> perbaikan -> cara cek),
  jangan menghapus pelajaran lama.
- Jangan commit/push kecuali saya minta; sebut "belum di-commit" di laporan.

Kapan berhenti dan bertanya padaku (hanya ini):
- NAMA MESIN belum jelas, atau mesin punya 2 makna yang hasilnya beda jauh.
- Butuh izin/akun (GitHub, hosting, API key).
- Perubahan yang tidak bisa dibatalkan (hapus/ubah repo publik).
Selain itu: putuskan sendiri, pilih yang paling dekat, dan sebut pilihanmu di laporan.
```

## 3. Nilai bawaan (kalau bagian `<...>` kosong)

| Field | Bawaan | Alasan |
|---|---|---|
| BIDANG | `01-tambang` kalau TOPIK alat berat, `06-rumahtangga` kalau peralatan rumah, `03-perkakas` kalau mesin perkakas; kalau ragu: `01-tambang` | yang paling lengkap angkanya |
| NOMOR ENTRI | entri yang namanya paling dekat dengan TOPIK | jangan mengarang ukuran |
| GAYA | 1 Cel-Shaded | ada contoh kode lengkap |
| LATAR | 1 Studio Ungu | palet default proyek |
| ALAS | rekomendasi latar (PANGGUNG.md) | selalu cocok dengan konsep |
| DURASI | 40 detik | timeline standar |
| VERSI BERSIH | ya | hasil siap diunggah |
| Langkah perakitan | 36 (dari 18–32 standar; `resep/10-part-tambahan.md`) | aturan proyek terbaru |
| Radius kamera | `r 22.2` untuk rakit (bukan 30) | mesin tidak terpotong |

## 4. Yang muse lakukan sendiri (ringkasan bila Anda ingin memeriksa)

0. Ambil 10 file di atas -> tulis "Peta Repo".

1. Pilih entri + gaya (1–26) + latar (1–24) + alas (A–J) (nilai bawaan kalau kosong).

2. Tulis rencana 1–5 baris -> langsung tulis kode.

   3. Tulis `index.html` + `main.js` (atau versi satu file).

   4. `publish_preview` -> perbaiki error -> ulangi.

   5. Cek `window.__engine(19)`; perbaiki posisi part/label sendiri; cek ulang.

   6. Tulis laporan + pelajaran ke `skill-kerja/PELAJARAN.md`.

## 5. Yang harus Anda lakukan setelah muse selesai
1. Tekan **Run** di chat (atau buka `index.html`).
2. Tekan **Rekam**; video berjalan di layar. Versi bersih: tombol kontrol tidak muncul
   di hasil rekaman (masih ada di luar layar, di halaman).
3. Unduh lewat **Bagikan / Simpan** (iPhone), atau **Unduh video** kalau hosting
   menjalankan server (cek `/healthz` -> JSON).
4. Kalau ada yang tidak cocok: kirim tangkapan layar + angka `__engine(n)` ke saya.

## 6. Catatan jujur
- Prompt ini mengatur **urutan kerja**; hasil bentuk tetap tergantung kemampuan muse dan
  angka di resep. Belum semua 200+ mesin / 26 gaya / 24 latar / 10 alas diuji render
  satu per satu.
- `main.js` / `excavator.js` adalah contoh jadi (tidak wajib dibaca); tambahkan ke prompt
  bila Anda ingin hasil yang paling meniru proyek ini.
- Muse yang tidak punya akses internet harus diberi isi file secara tempel; tanpa itu tahap 0
  tidak jalan dan hasilnya bisa melenceng.
