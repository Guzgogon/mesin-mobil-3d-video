---
name: mesin-3d-prosedural
description: Membuat video animasi 3D prosedural (Three.js) gaya "build from scratch" untuk menjelaskan cara kerja mesin/benda teknik, lengkap dengan label, subtitle, dan tombol rekam. Pakai saat diminta video edukasi 3D potret 9:16 yang dibuat dari kode, tanpa Blender.
---

# Skill: Video Mesin 3D Prosedural (Three.js)

Skill ini merangkum resep video "BUILD A CAR ENGINE FROM SCRATCH" jadi satu file HTML + satu file JS.

## Kapan dipakai
- Diminta menjelaskan cara kerja mesin/benda teknik dalam bentuk video animasi 3D.
- Format video potret 9:16, durasi 30–60 detik.
- Tidak ada Blender / software 3D lain — hanya browser.

## Output yang diharapkan
- `index.html` + `main.js` di root proyek.
- Kanvas 720×1280. WebGL dirender ke `renderer.domElement`, lalu `ctx.drawImage` ke kanvas 2D yang sama, baru overlay digambar di atasnya. Dengan begitu label, subtitle, dan judul **ikut terekam**.
- `renderer.preserveDrawingBuffer = true` wajib, supaya kanvas bisa dibaca `captureStream`.

## Struktur adegan
1. **Latar**: scene gelap `#06060b`, fog, `GridHelper` oranye tipis (opacity 0.3), dua cincin oranye di lantai, `PMREMGenerator` + `RoomEnvironment` untuk pantulan metal.
2. **Cahaya**: hemisphere 0.45, key `DirectionalLight` 2.4 dengan bayangan 2048, rim biru 1.5, fill hangat 0.7.
3. **Material**: metal `metalness 0.9 / roughness 0.32`, steel `1.0 / 0.22`, oranye untuk dudukan, merah untuk tutup, **transparan** (`opacity 0.17–0.2`, `depthWrite: false`) untuk blok dan kepala silinder.
4. **Komponen**: 4 silinder inline. Untuk topik lain, ganti daftar komponen dan geometrinya.
5. **Animasi masuk**: tiap objek disimpan `base` + `from`, lalu saat `t > start` di-offset `(1 - easeOutBack(p))`. Part yang posisinya digerakkan mesin (piston, rod, klep, cam, flywheel, pulley) ditandai `driven` dan offset-nya ditambahkan ke posisi kinematiknya.
6. **Kamera**: orbit pelan, radius mengecil saat perakitan lalu membesar saat mesin hidup. FOV 38, jarak 17–21.

## Kinematika (wajib benar)
```js
const R = 0.55, L = 1.85, CRANK_Y = 1.75;
const PHASE = [0, 1.5 * Math.PI, Math.PI, 0.5 * Math.PI]; // urutan bakar 1-3-4-2
const CYCLE0 = [0, 0.75, 0.5, 0.25];

const a = theta + PHASE[i];
const pinY = CRANK_Y + R * Math.cos(a) + Math.sqrt(L * L - R * R * Math.sin(a) ** 2);
rods[i].rotation.x = Math.atan2(-R * Math.sin(a), pinY - (CRANK_Y + R * Math.cos(a)));

const cycle = ((theta / (Math.PI * 4) + CYCLE0[i]) % 1 + 1) % 1;
// 0–0.25 hisap, 0.25–0.5 kompresi, 0.5–0.75 bakar (kilatan busi), 0.75–1 buang
```
Klep membuka dengan `windowLift(cycle, center, width)` = bump cos², bukan sinus mentah.

## Kecepatan
- 0 sebelum `RUN_START` (21 dtk).
- 1 siklus 4 langkah = 12 dtk saat narasi (`ω = π/3`), jadi tiap langkah 3 dtk — cocok dengan jadwal subtitle.
- Setelah 33 dtk lerp ke `ω = 2π / 0.9` (mesin hidup).

## Overlay (urutan gambar)
1. `drawTitle()` — kartu abu-abu dengan font `Press Start 2P`, efek ketik per huruf, mengecil setelah `IGNITION`.
2. `drawChapterChip()` — chip langkah aktif: HISAP / KOMPRESI / BAKAR / BUANG / URUTAN BAKAR / MESIN HIDUP.
3. Label komponen — `Vector3.project()` → kotak hitam border oranye + garis penunjuk + titik oranye di part. Clamp di area aman.
4. Subtitle — `600 27px` sans, stroke hitam 7px, wrap maksimal 600px.
5. Fade akhir 1.2 dtk.

## Kontrol
- **Ulangi**: reset `t`, `theta`, sembunyikan semua part.
- **Jeda**: toggle `paused`.
- **Rekam**: `view.captureStream(30)` + `MediaRecorder` (pilih mime mp4 → webm), `videoBitsPerSecond: 6_000_000`, rincian di `ondataavailable`, lalu tampilkan `<video>` + tautan unduh di jendela hasil.

## Jebakan yang sering muncul
- Sprite tanpa `map` tampil sebagai kotak solid → selalu beri tekstur radial gradient.
- Jangan panggil `update()` yang menimpa `position` objek yang sedang beranimasi masuk — pakai offset terpisah.
- Kamera terlalu dekat → mesin terpotong di potret; perbesar radius atau kecilkan FOV.
- `theta -=` tidak boleh; engkol selalu bertambah.
- `requestAnimationFrame` bisa berhenti di background; jangan bergantung pada `dt` besar — pakai `Math.min(0.05, dt)`.
- Font pixel harus di-`document.fonts.load()` dulu sebelum frame pertama, jika tidak judul memakai monospace.

## Cara memverifikasi
Buka pratinjau di browser, ambil tangkapan layar di beberapa waktu (6, 10, 18, 25, 32 dtk), periksa: semua part masuk, tidak ada yang menumpuk, subtitle dan chip berganti, piston bergerak.

## Adaptasi topik lain
Ganti `STEPS` (judul label, subtitle, anchor) dan `STROKES` (narasi langkah) di `main.js`. Untuk gearbox: gunakan 2 roda gigi dengan `teeth1/teeth2`, rasio putaran terbalik, dan material kuningan. Untuk baterai: lempeng anoda–katoda–separator, aliran ion sebagai partikel `Points`.
