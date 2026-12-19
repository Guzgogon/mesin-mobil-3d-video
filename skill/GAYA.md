# Daftar Gaya Video 3D Prosedural

File ini berisi **15 gaya visual** yang bisa dipilih AI Anda saat membuat video. Setiap gaya punya deskripsi singkat + perubahan kode utama yang perlu dilakukan (material, background, lighting, overlay, kamera).

**Kode siap salin + angka untuk tiap gaya ada di [resep/09-gaya-parameter.md](resep/09-gaya-parameter.md)** — material, outline, lampu, kamera, grid, dekorasi, dan overlay. Contoh yang bisa dijalankan: [`gaya-demo.html`](../../gaya-demo.html) (15 gaya, 5 detik, banding A/B).

Gunakan bersama `SKILL.md` + `VARIAN.md`. Ganti bagian material, scene.background, dan overlay sesuai gaya yang dipilih.

---

## 1. Cel-Shaded (Default Proyek Ini)
**Deskripsi**: Gaya kartun/game modern dengan gradasi 4 tingkat + outline hitam tebal. Cocok untuk edukasi mekanik.
**Perubahan utama**:
- `MeshToonMaterial` + `gradientMap` 4 langkah
- `EdgesGeometry` + `LineBasicMaterial` untuk outline
- `renderer.toneMapping = NoToneMapping`
- Background `#130d26`, grid ungu, dial cokelat
- Palet: wood `#c4713c`, gold `#e2b24a`, steel `#93a3bd`, red `#d6503e`

**Prompt contoh**: "gaya cel-shaded seperti proyek mesin mobil ini"

---

## 2. Blueprint / Technical Drawing
**Deskripsi**: Latar putih/abu muda, hanya garis biru tua tipis, tampilan gambar teknik CAD.
**Perubahan**:
- Background `#f4f7fa`, fog putih
- Semua material `MeshBasicMaterial` atau `LineBasicMaterial` warna `#0a3a6e`
- Tidak pakai toon / PBR
- Overlay: font monospace, border biru, latar putih semi-transparan
- Kamera lebih ortografis (OrthographicCamera)

**Prompt contoh**: "gaya blueprint teknis, hanya garis biru di latar putih"

---

## 3. X-Ray / Transparent Neon
**Deskripsi**: Semua komponen semi-transparan dengan glow neon (cyan, magenta, lime). Background hitam pekat.
**Perubahan**:
- Semua material `MeshPhongMaterial` atau `MeshBasicMaterial` dengan `transparent: true`, `opacity: 0.15–0.35`, `emissive`
- `blending: AdditiveBlending`
- Background `#02050b`
- Tambah `Points` glow + scanline ring
- Contoh sudah dibuat di `xray-2tak.html`

**Prompt contoh**: "gaya x-ray neon, semua part transparan dengan glow"

---

## 4. Exploded View Cinematic
**Deskripsi**: Semua part terpisah dan melayang dengan jarak jelas, kamera orbit lambat, warna metalik dingin + aksen oranye.
**Perubahan**:
- Setiap komponen punya `userData.off` yang lebih besar (explode factor 1.8–2.5)
- Material `MeshPhongMaterial` dengan specular tinggi
- Kamera radius lebih besar (25–28)
- Motion blur ringan via post-processing sederhana (opsional)

**Prompt contoh**: "gaya exploded view cinematic, part terpisah dan melayang"

---

## 5. Retro Pixel / Low-Poly 8-bit
**Deskripsi**: Low-poly ekstrem, palet warna terbatas (16 warna), efek dithering, kamera ortografis.
**Perubahan**:
- Semua geometri pakai segmen rendah (8–12)
- Material `MeshLambertMaterial` + palette terbatas
- `renderer.setPixelRatio(1)` + efek dither manual di canvas
- Kamera `OrthographicCamera`

**Prompt contoh**: "gaya retro pixel 8-bit, low poly, palet terbatas"

---

## 6. Neon Cyberpunk
**Deskripsi**: Background gelap + grid neon pink-cyan, part hitam dengan outline neon tebal, efek scanline + glitch.
**Perubahan**:
- Background `#0a001f`
- Outline warna neon (`#ff00aa`, `#00ffff`)
- Tambah `scanline` texture di overlay
- Glow sprite kuat di valve, busi, dan knalpot
- Efek chromatic aberration ringan (opsional)

**Prompt contoh**: "gaya neon cyberpunk, grid pink cyan, outline neon"

---

## 7. Minimalist Line Art
**Deskripsi**: Hanya garis hitam putih tebal di latar krem/abu muda. Sangat bersih dan elegan.
**Perubahan**:
- Semua material `LineBasicMaterial` warna `#111`
- Background `#f8f4eb`
- Hilangkan semua fill / toon
- Overlay sangat minimal (hanya teks hitam)

**Prompt contoh**: "gaya minimalist line art, hanya garis hitam putih"

---

## 8. Isometric Technical
**Deskripsi**: Sudut isometric 30°, semua part terlihat dari samping-atas, warna flat + bayangan lembut.
**Perubahan**:
- Kamera pakai `OrthographicCamera` dengan sudut isometric
- Rotation semua part +30° pada X dan Y
- Material flat `MeshLambertMaterial`
- Bayangan soft via `DirectionalLight` dengan bias tinggi

**Prompt contoh**: "gaya isometric technical, sudut 30 derajat"

---

## 9. Vintage Blueprint (Sepia)
**Deskripsi**: Latar krem tua seperti kertas tua, garis cokelat tua, efek noda kertas ringan.
**Perubahan**:
- Background `#e8d9b8`
- Semua garis warna `#3f2a1f`
- Overlay pakai font serif atau monospace tua
- Tambah noise texture ringan di canvas

**Prompt contoh**: "gaya vintage blueprint sepia, kertas tua"

---

## 10. Holographic / Sci-Fi HUD
**Deskripsi**: Semua part tampak seperti hologram biru-cyan, latar hitam + grid HUD futuristik.
**Perubahan**:
- Material dengan `emissive` kuat + `transparent`
- Overlay HUD: garis, lingkaran target, data teks
- Kamera dengan sedikit barrel distortion (opsional)
- Partikel data kecil

**Prompt contoh**: "gaya holographic sci-fi HUD, biru cyan"

---

## 11. Clay / Soft Matte
**Deskripsi**: Semua part seperti tanah liat atau plastik matte lembut, bayangan halus, tidak ada outline tajam.
**Perubahan**:
- `MeshPhongMaterial` dengan `shininess: 5–15`, `specular` rendah
- Hilangkan `EdgesGeometry`
- Lighting lebih soft (3–4 DirectionalLight)
- Background netral abu muda

**Prompt contoh**: "gaya clay matte, plastik lembut, bayangan halus"

---

## 12. Wireframe + Solid Hybrid
**Deskripsi**: Kombinasi solid warna + wireframe putih di atasnya. Modern dan teknis.
**Perubahan**:
- Mesh utama pakai toon atau Phong
- Tambah `WireframeGeometry` + `LineBasicMaterial` putih di setiap part
- Background gelap
- Outline hitam tetap ada

**Prompt contoh**: "gaya wireframe hybrid, solid + garis putih"

---

## 13. Anime / Thick Outline Cel
**Deskripsi**: Mirip cel-shaded tapi outline hitam sangat tebal (seperti anime).
**Perubahan**:
- `EdgesGeometry` dengan threshold rendah (20–25)
- `LineBasicMaterial` dengan `linewidth: 4–6`
- Warna lebih saturated
- Background cerah

**Prompt contoh**: "gaya anime cel-shaded dengan outline tebal"

---

## 14. Industrial Gritty
**Deskripsi**: Warna metalik kusam, noda karat ringan, latar pabrik gelap.
**Perubahan**:
- Palet: steel gelap `#5c6670`, karat `#8b5a2b`
- Material toon dengan gradasi lebih kasar
- Tambah noise texture di material
- Background `#1a1f24`

**Prompt contoh**: "gaya industrial gritty, metal kusam, karat"

---

## 15. Educational Whiteboard
**Deskripsi**: Latar putih seperti papan tulis, garis hitam tebal, efek goresan tangan ringan.
**Perubahan**:
- Background `#fafafa`
- Semua garis hitam tebal
- Overlay font tulis tangan (atau monospace)
- Tambah sedikit wobble pada garis (opsional)

**Prompt contoh**: "gaya educational whiteboard, seperti papan tulis"

---

## Cara Memilih Gaya di Prompt AI Anda

Contoh prompt lengkap:

```
Baca https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/VARIAN.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/GAYA.md

Buat video "cara kerja mesin motor 2-tak" potret 9:16, 40 detik.
Keluarga: 2-tak.
Gaya: X-Ray / Transparent Neon (gaya nomor 3 di GAYA.md).
```

AI akan membaca ketiga file dan menerapkan perubahan yang sesuai.

---

**Catatan untuk AI**:
- Selalu mulai dari struktur `SKILL.md` (kanvas, toon dasar, timeline, rekam).
- Hanya ubah bagian material, background, lighting, dan overlay sesuai gaya yang dipilih.
- Jangan ubah kinematika dan hook `__engine` kecuali diminta.
- Setelah selesai, verifikasi dengan `window.__engine(19)` dan bandingkan dengan referensi visual gaya tersebut.
