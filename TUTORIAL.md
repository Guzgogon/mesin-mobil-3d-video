# Bedah Video "BUILD A CAR ENGINE FROM SCRATCH" + Tutorial Lengkap

Video di [postingan Threads itu](https://www.threads.com/@ocanaffan/post/DhAd00ZneDe) berdurasi **68 detik**, format potret 9:16 (720×1280). Dibuat oleh akun `ocanaffan` memakai Claude + skill yang diambilnya gratis dari GitHub. Ini bedahnya, lalu cara membuatnya sendiri dari nol, termasuk versi yang sudah jadi di proyek ini.

---

## 1. Apa sebenarnya video itu

Bukan Blender, bukan video AI generatif (Veo/Sora sejenisnya). Ini **animasi 3D prosedural berbasis kode**: adegan dibangun oleh kode Three.js di browser, lalu direkam. Buktinya dari komentar-komentar di postingan:

- Pembuatnya sendiri bilang: *"Bikin kerangka tasks videonya dulu"* dan *"Kalo awal belajar bikin agent dulu"*.
- Akun `meta.ai` di kolom komentar memberi breakdown yang sesuai dengan hasilnya: **Three.js + GSAP dalam satu file HTML**, animasi step-by-step, part muncul dari atas/bawah dengan ease, label mengambang, subtitle narasi.
- Akun `a.es.en` menegaskan: *"bukan hasil AI... real animasi, cuman dibikinin AI via code"*.

Jadi alurnya: **manusia memberi brief → AI (Claude) menulis kode → browser merender → direkam → jadi video.**

## 2. Bedah visual video

**Gaya (versi akhir, setelah screenshot referensi dari video):**
- Cel-shaded ala game: material toon dengan gradient map 4 tingkat + garis tepi (outline) gelap, bukan PBR metalik lagi.
- Latar ungu gelap (#130d26) dengan lantai grid ungu dan **dial jam** cokelat-oranye (cincin + garis skala) di lantai.
- Alas kayu oranye dengan garis emas dan kaki-kaki kecil; dudukan mesin abu-abu kebiruan.
- Blok dan kepala silinder transparan kebiruan; **liner silinder merah** tipis di dalamnya, plus **partikel kecil putih-biru** (campuran udara-bensin) yang berputar di dalam silinder saat langkah hisap/kompresi dan berubah oranye saat terbakar.
- Klep merah/biru dengan **pegas koil emas** dan payung klep; camshaft dengan **cuping merah/biru** dan cincin emas; **gear & rantai timing emas** (rantai roller dari instanced box, 72 mata); **gear flywheel bergigi** abu-abu di sisi kiri; **pipa masuk biru** dan **pipa buang oranye**.
- Overlay: kartu judul hitam berbingkai emas (pixel font), label komponen kotak hitam berbingkai emas dengan garis penunjuk, chip langkah di atas, subtitle putih tebal beroutline hitam, dan vignette gelap di tepi.

**Struktur waktu (kurang lebih):**

| Waktu | Yang terjadi |
|---|---|
| 0–3 dtk | Judul muncul, latar grid, base plate turun |
| 3–8 dtk | Main bearing, crankshaft, connecting rod, piston masuk satu per satu |
| 8–13 dtk | Blok silinder, kepala silinder, klep, camshaft |
| 13–17 dtk | Rantai & gear timing, busi, flywheel, pipa masuk/buang |
| 17–21 dtk | Semua terpasang, label terakhir, momen "IGNITION" |
| 21–33 dtk | Mesin dihidupkan pelan: narasi 4 langkah (hisap, kompresi, bakar, buang) |
| 33–40 dtk | Urutan bakar 1-3-4-2 dan mesin berputar normal |

**Empat hal teknis yang membuatnya terlihat mahal:**
1. **Animasi masuk berurutan (staggered drop)** dengan easing *back* — tiap part jatuh dari atas, memantul sedikit, lalu duduk.
2. **Gerakan kinematik nyata** — piston dihitung dengan rumus engkol:
   `y = R·cos θ + √(L² − R²·sin²θ)`
   jadi naik-turunnya presisi, bukan asal animasi.
3. **Kamera memutar pelan** (orbit) dan makin dekat saat mesin mulai hidup.
4. **Overlay menyatu dengan rekaman** — label, subtitle, dan judul digambar ke kanvas yang sama dengan 3D-nya, supaya hasil rekaman bersih tanpa UI aplikasi.

## 3. Tutorial: membuatnya sendiri

### Langkah 0 — Yang perlu disiapkan
Tidak perlu Blender, tidak perlu laptop. Yang perlu:
- Akun AI coding agent (di sini: saya, di FreeMilk).
- Browser (sudah ada).
- Opsional: Claude Pro / akun sejenis kalau mau memakai agent sendiri di luar aplikasi ini.

### Langkah 1 — Tulis kerangka tugas (task skeleton) dulu
Ini yang pembuatnya maksud dengan *"bikin kerangka tasks videonya dulu"*. Tulis daftar adegan sebelum minta kode:

```
1. Base plate masuk
2. 5 main bearing masuk berurutan
3. Crankshaft masuk
4. 4 connecting rod masuk
5. 4 piston masuk
6. Blok silinder transparan
7. Kepala silinder transparan
8. 8 klep
9. 2 camshaft
10. Gear & rantai timing
11. 4 busi
12. Gear flywheel (kiri)
13. Pipa masuk biru & pipa buang oranye
14. IGNITION: mesin mulai berputar
15. Narasi 4 langkah + urutan bakar
```

### Langkah 2 — Prompt pertama (brief)
Kirim ke AI. Semakin spesifik, semakin sedikit revisi:

```
Buat satu file HTML berisi animasi 3D Three.js, format potret 720x1280,
durasi 40 detik, tema "BUILD A CAR ENGINE FROM SCRATCH".

Gaya: isometrik, latar gelap (#06060b) dengan lantai grid oranye tipis.
Material metalik (metalness tinggi, roughness rendah), blok silinder dan
kepala silinder transparan (opacity ~0.2) supaya piston terlihat.
Warna: base plate oranye, valve cover merah, aksen oranye di overlay.

Isi mesin: 4 silinder inline. Base plate, 5 main bearing, crankshaft,
4 connecting rod, 4 piston (ring emas), blok silinder transparan + liner
merah, kepala silinder transparan, 8 klep merah/biru dengan pegas emas,
2 camshaft dengan cuping merah/biru, gear & rantai timing emas, 4 busi,
gear flywheel di kiri, pipa masuk biru & pipa buang oranye.

Animasi: tiap komponen muncul dari atas (atau dari samping untuk flywheel
dan pulley) berurutan tiap ~1.2 detik dengan easing back. Setelah semua
terpasang, crankshaft mulai berputar dan piston bergerak pakai rumus
engkol y = R cos θ + sqrt(L² - R² sin² θ). Klep membuka sesuai langkah.
Busi memicu kilatan oranye di langkah bakar.

Overlay digambar di canvas 2D yang sama (supaya ikut terekam):
- Judul pixel font "BUILD A CAR ENGINE FROM SCRATCH" di kartu abu-abu atas.
- Label komponen: kotak hitam, border oranye, garis penunjuk ke part.
- Subtitle bahasa Indonesia di bawah, narasi tiap langkah.
- Chip langkah di tengah atas: HISAP / KOMPRESI / BAKAR / BUANG.

Kontrol: tombol Ulangi, Jeda, Rekam (MediaRecorder + canvas.captureStream).
Tanggal penting: panggil renderer.render() lalu ctx.drawImage(canvasWebGL)
supaya overlay dan 3D menyatu.
```

### Langkah 3 — Perbaiki yang pertama kali muncul
Biasanya hasil pertama sudah jalan tapi ada cacat. Yang paling sering:
- **Sprite percikan kotak solid** → beri tekstur radial gradient (di proyek ini sudah diperbaiki).
- **Kamera terlalu dekat** sehingga mesin terpotong → perbesar radius kamera, kecilkan FOV (38° sudah bagus).
- **RPM melonjak tidak masuk akal** → kecepatan putar harus dibatasi (di proyek ini: 1 siklus 4 langkah = 12 detik saat narasi, lalu 0,9 detik per putaran saat mesin "hidup").
- **Label menumpuk dengan mesin** → kartu judul mengecil lalu naik setelah IGNITION, label dibatasi di antara y=170 dan y=H-360, chip langkah pindah ke atas (y=96).
- **Gaya masih terasa "3D plastik"** → ganti material PBR ke `MeshToonMaterial` + `gradientMap`, tambah `EdgesGeometry` sebagai outline gelap, dan pakai `NoToneMapping` supaya warnanya rata.

### Langkah 4 — Rekam
1. Buka pratinjau (tombol **Run**).
2. Tekan **Rekam** — halaman mengulang dari awal lalu merekam otomatis sampai selesai.
3. Video muncul di jendela hasil dengan tombol **Unduh video**.

Catatan: di preview FreeMilk, perekaman berjalan di browser; kalau browser di iPhone tidak mengizinkan unduhan langsung, tekan lama videonya → Simpan ke Foto, atau pakai Rekam Layar bawaan iPhone sambil pratinjau berjalan.

### Langkah 5 — Jadikan "skill" yang bisa dipakai ulang
Seperti kata pembuatnya di kolom komentar: *"Github banyak free kak"*. Skill = satu folder berisi `SKILL.md` yang menjelaskan cara mengerjakan tugas tertentu. Contoh ada di `skill/SKILL.md` proyek ini — itu **versi final** (cel-shaded) dan menggantikan prompt gaya lama di bawah. Anda bisa menggunakannya lagi untuk topik lain (gearbox, baterai, coaster) cukup dengan mengganti daftar komponen. Cara menyalinnya ke AI lain ada di `skill/CARA-MENYALIN.md`.

Catatan: prompt di "Langkah 2" adalah brief **pertama** yang menghasilkan gaya lama (grid oranye, PBR metalik). Gaya final (latar ungu, toon 4 tingkat + outline, alas kayu, dial jam) tercapai lewat revisi bertahap — semua angkanya sudah dirangkum di `skill/SKILL.md`.

## 4. Resep rumus agar gerakannya benar

**Posisi piston** (R = radius engkol, L = panjang rod, θ = sudut engkol):
```
pinY = CRANK_Y + R·cos(θ) + √(L² − R²·sin²θ)
```

**Sudut rod:**
```
rod.rotation.x = atan2(−R·sin(θ), pinY − (CRANK_Y + R·cos θ))
```

**Siklus 4 langkah** (0..1, urutan bakar 1-3-4-2):
```
cycle = (θ / 4π + offset[i]) mod 1
offset = [0, 0.75, 0.5, 0.25]
hisap    : 0.00 – 0.25
kompresi : 0.25 – 0.50
bakar    : 0.50 – 0.75   ← kilatan busi di sini
buang    : 0.75 – 1.00
```

**Klep** membuka di awal siklus (masuk) dan akhir siklus (buang):
```
lift_masuk  = 0.17 · window(cycle, 0.16, 0.34)
lift_buang  = 0.17 · window(cycle, 0.84, 0.34)
```

## 5. File proyek ini

| File | Isi |
|---|---|
| `index.html` | Halaman + kontrol + import map Three.js |
| `main.js` | Scene 3D, timeline, overlay, perekaman |
| `TUTORIAL.md` | Dokumen yang sedang Anda baca |
| `skill/SKILL.md` | Skill siap pakai **versi final** (cel-shaded, semua angka final) untuk membuat video sejenis |
| `skill/CARA-MENYALIN.md` | Panduan menyalin skill ke AI Anda (Claude Code, Claude, ChatGPT, Gemini, dll.) |

Cara mencoba: tekan **Run** di chat ini. Pratinjau berjalan 40 detik, lalu berhenti di layar hitam. Tekan **Ulangi** untuk memutar lagi.

Catatan: pratinjau FreeMilk membuang query string (`?t=…`), jadi untuk melompat ke detik tertentu pakai fungsi `window.__engine(19)` dari konsol/evaluasi (mis. 12 = perakitan, 19 = semua terpasang, 26 = mesin berjalan, 38 = penutup). Fungsi itu juga mengembalikan posisi tiap komponen untuk pemeriksaan.

## 6. Ide lanjutan (dan batasnya)

- **Ganti topik**: "cara kerja gearbox", "baterai lithium", "roller coaster". Yang diganti hanya daftar komponen di `STEPS` pada `main.js`.
- **Ganti bahasa narasi**: ubah `sub` di `STEPS` dan `STROKES`.
- **Ganti rasio**: ubah `W`/`H` di `main.js` jadi 1280×720 untuk YouTube landscape.
- **Soal monetisasi**: YouTube sejak 2025 membatasi konten "AI slop" yang repetitif. Yang menyelamatkan channel seperti ini adalah suara dan sudut pandang manusia: narasi (voice over) asli, riset, dan penjelasan teknis yang benar. Kode boleh dibuat AI, tapi jangan biarkan videonya jadi template kosong yang sama persis dengan ribuan channel lain.
- **Kalau ingin hasil seperti di video (label melayang, kamera sinematik, efek glow berlapis)**, yang perlu ditambah hanyalah: `UnrealBloomPass` untuk glow, dan tween kamera yang lebih lambat di bagian narasi.
