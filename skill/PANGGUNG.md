# Konsep Latar & Panggung Video

Katalog resmi **24 konsep latar & panggung** dan **10 model alas (A–J)** untuk muse: ganti latar dan alas mesin tanpa mengubah resep mesin (`SKILL.md` + `resep/`). Setiap konsep berdiri sendiri: latar (`scene.background` + fog), lantai, grid, panggung/alas mesin, properti, cahaya, kamera, dan aksen overlay. Konsep 1–14 memakai alas A–D; konsep 15–24 memakai alas E–J.

Cara pakai: pilih satu konsep, salin potongan `buildStage()`-nya menggantikan `buildEnvironment()`/lantai di `main.js`, lalu ganti warna overlay (`bar`, `border`, `accent`) supaya serasi. Kinematika tidak diubah.

Semua konsep tetap mematuhi: kanvas 720×1280, `preserveDrawingBuffer: true`, `renderer.toneMapping = NoToneMapping` (kecuali disebut), overlay digambar di kanvas yang sama, dan `captureStream` + `MediaRecorder`.

---

## 0. Anatomi panggung (enum bagian)

| Bagian | Variabel | Catatan |
|---|---|---|
| Langit/latar | `BG` + `FOG` | `scene.background`, `scene.fog = new THREE.Fog(BG, a, b)` |
| Lantai | `plane(w,d)` | `PlaneGeometry`, `rotation.x = -π/2`, `receiveShadow` |
| Garis bantu | `grid` | `GridHelper(n, n, a, b)`, `y = 0.004` |
| Alas mesin | `pedestal` | kayu / batu / besi / kaca / panggung — **selalu ada**, ini "model panggung" |
| Properti | `props` | barang di belakang/samping yang tidak bergerak |
| Cahaya | `light` | key, rim, fill, + lampu panggung |
| Kamera | `cam` | `r`, `el`, `az`, `ty` |
| Overlay | `ov` | `bar`, `border`, `accent`, dekorasi |

**Model panggung** yang saya maksud = alas tempat mesin berdiri + lantai di sekitarnya + batas pandang (vignette/bingkai). Sepuluh model dasar yang bisa dipakai di konsep mana pun (A–D ukuran tetap; E–J diskalakan dengan `D`, sisi terpanjang tapak mesin):

```js
// A. Meja kerja kayu — alas persegi panjang, 4 kaki
const bench = new THREE.Group();
mesh(box(3.8, 0.16, 2.6), M.wood).position.set(0, -0.08, 0);        // daun meja
mesh(box(4.0, 0.06, 2.8), M.woodDeep).position.set(0, -0.19, 0);   // lis bawah
for (const [x, z] of [[-1.6, -1.0], [1.6, -1.0], [-1.6, 1.0], [1.6, 1.0]]) {
  const leg = mesh(box(0.18, 1.6, 0.18), M.woodDeep);
  leg.position.set(x, -1.0, z);
}

// B. Meja putar (turntable) — silinder 2 tingkat, berputar lambat
const turn = new THREE.Group();
mesh(cylY(3.0, 0.16, 64), M.steelD).position.y = -0.20;
mesh(cylY(2.6, 0.10, 64), M.gold).position.y = -0.10;
mesh(cylY(3.2, 0.04, 64), M.dark).position.y = -0.30;
// di update(): turn.rotation.y = t * 0.12;

// C. Pedestal museum — balok batu/plester tinggi 0.8
mesh(box(4.2, 0.8, 3.0), M.white).position.y = -0.4;      // badan
mesh(box(4.5, 0.10, 3.3), M.steelD).position.y = -0.05;   // tutup tipis

// D. Panggung pabrik — lantai beton bertangga + bingkai besi
mesh(box(6.0, 0.25, 4.0), M.dark).position.y = -0.125;
for (const x of [-2.6, 2.6]) mesh(box(0.14, 1.4, 0.14), M.steelD).position.set(x, 0.7, -1.7);
mesh(box(5.4, 0.12, 0.14), M.steelD).position.set(0, 1.4, -1.7);

// E–J memakai D = sisi terpanjang tapak mesin terakit (ukuran dunia).
// Contoh: mesin 4 silinder D ≈ 6.4; excavator 1 silinder terskala D ≈ 3.2.
// Semua alas dipusatkan di bawah tapak mesin, bukan di pivot engkol.
// E. Cakram bertingkat — dua silinder + lis metal
mesh(cylY(D * 0.82, 0.16, 48), M.steelD).position.y = -0.16;
mesh(cylY(D * 0.76, 0.08, 48), M.gold).position.y = -0.04;
mesh(cylY(D * 0.86, 0.05, 48), M.dark).position.y = -0.28;

// F. Lift gunting — dek, dua pasang lengan X, kaki
mesh(box(D * 1.4, 0.12, D * 1.2), M.steelD).position.y = -0.06;
for (const z of [-D * 0.38, D * 0.38]) {
  for (const s of [-1, 1]) {
    const arm = mesh(box(D * 0.9, 0.10, 0.12), M.gold);
    arm.position.set(0, -0.34, z); arm.rotation.z = s * 0.32;
  }
  mesh(box(D * 0.16, 0.12, 0.20), M.dark).position.set(0, -0.60, z);
}

// G. Pelat lapangan — beton, sudut baja, garis pengaman kuning
mesh(box(D * 1.55, 0.18, D * 1.35), M.dark).position.y = -0.09;
for (const x of [-1, 1]) for (const z of [-1, 1])
  mesh(box(D * 0.14, 0.20, D * 0.14), M.steelD).position.set(x * D * 0.68, -0.08, z * D * 0.55);
for (const z of [-1, 1]) {
  const stripe = mesh(box(D * 1.35, 0.02, 0.10), M.gold);
  stripe.position.set(0, 0.015, z * D * 0.55);
}

// H. Rel servis — dua balok baja + lima bantalan melintang + pelat dudukan
for (const z of [-D * 0.32, D * 0.32])
  mesh(box(D * 1.5, 0.18, 0.24), M.steelD).position.set(0, -0.09, z);
for (let i = -2; i <= 2; i++) {
  mesh(box(D * 0.12, 0.10, D * 0.9), M.dark).position.set(i * D * 0.28, -0.18, 0);
}
mesh(box(D * 1.25, 0.05, D * 0.82), M.steel).position.y = 0.0;

// I. Kisi modular — rangka + 16 bilah sejajar + dua strip beban
for (const x of [-D * 0.72, D * 0.72])
  mesh(box(D * 0.10, 0.24, D * 1.3), M.steelD).position.set(x, -0.12, 0);
for (const z of [-D * 0.65, D * 0.65])
  mesh(box(D * 1.5, 0.20, D * 0.10), M.steelD).position.set(0, -0.10, z);
for (let i = 0; i < 16; i++)
  mesh(box(D * 1.36, 0.08, D * 0.055), M.steel).position.set(0, -0.02, (i - 7.5) * D * 0.077);
for (const x of [-D * 0.42, D * 0.42])
  mesh(box(D * 0.14, 0.04, D * 1.22), M.gold).position.set(x, 0.03, 0);

// J. Podium heksagonal — prisma 6 sisi + sabuk cahaya
mesh(cylY(D, 0.28, 6), M.dark).position.y = -0.14;
const belt = mesh(cylY(D * 1.012, 0.035, 6), M.gold);
belt.position.y = -0.04;
belt.material = new THREE.MeshBasicMaterial({ color: 0x59d8ff });
```

---

## 1. Studio Ungu + Dial (default proyek ini)
Mood: misterius, fokus ke mesin. Cocok untuk semua gaya cel-shaded.

```js
BG 0x130d26; FOG [38, 80];
floor: plane(140,140) toon 0x1a1230, y 0
grid: GridHelper(90, 90, 0x7a63b8, 0x3b2d64) y .004 opacity .5
stage: panggung B (turntable, rotasi pelan) ATAU kayu A
props: 3 cincin dial (4.72/6.15/7.9), 72 tick box (0x9a6238)
light: Hemi(0xbcd0ff,0x2a1c3e,1.05) + key Dir(0xfff2df,1.9 @ 7,14,9) + rim(0x8aa6ff,.85) + fill(0xffb27a,.45)
cam r 22.2→20.4, el .30→.27, ty 3.0→3.2
ov: bar #0d0a1c · border #e0a040 · accent #ff9a3c · decor vignette
```

## 2. Bengkel Kayu (workshop)
Mood: hangat, akrab, "dibuat tangan". Cocok untuk pertanian, rumah tangga, perkakas.

```js
BG 0x2a1c14; FOG [26, 60];
floor: plane(30,30) toon 0x3a2a1c; papan lantai 14 box(0.9,0.04,30) selang 1.0 (woodDeep) y .01
grid: tidak ada
stage: A (meja kerja kayu) + alas mesin box(4.6,0.12,1.9) wood
props: rak dinding 2 box(4.2,0.1,0.3) y 2.6,4.0; gergaji & palu siluet 4 box tipis; lampu gantung cone + glow
light: Hemi(0xffe0b0,0x201410,.7) + Dir(0xffc98a,2.2 @ 4,9,7) + Point(0xffb060,8,9 @ 0,4.2,0)
cam r 19, el .26, ty 3.0
ov: bar #241812 · border #c78a4a · accent #ffb45c · decor vignette
```

## 3. Lantai Kaca Gelap (showroom)
Mood: bersih, mahal, futuristik. Cocok untuk mesin listrik, mobil, motor modern.

```js
BG 0x05070c; FOG [40, 100];
floor: plane(60,60) MeshStandardMaterial({color 0x0a0e16, roughness .18, metalness .6})
  + cermin palsu: duplikat mesin di bawah (scale.y = -1, opacity .18, depthWrite false)
grid: GridHelper(60, 60, 0x14324a, 0x0a1826) y .006 opacity .35
stage: B (turntable) + 2 cincin tor(3.4,.03) steelL glow
props: 6 lampu strip box(0.06,0.04,6) di langit-langit (white emissive), 2 pilon kaca
light: Hemi(0x9fd0ff,0x05070c,.6) + 2 spot(0xffffff, 30, 26, 40° @ ±4,9,3) + rim(0x66d8ff,1.2)
cam r 20.5, el .22, ty 3.2
ov: bar #06090f · border #3a7ca8 · accent #66d8ff · decor vignette + 2 refleksi tipis
```

## 4. Panggung Teater
Mood: dramatis, sorotan tunggal. Cocok untuk mesin klasik (uap, lokomotif, jam).

```js
BG 0x0a0508; FOG [30, 70];
floor: plane(60,60) toon 0x1a0f0c + karpet: box(14,0.04,8) 0x5a1418
stage: C (pedestal) tinggi 0.9, tutup beludru box(4.4,0.06,3.2) 0x7a1c22
props: 2 tirai box(0.2,9,0.6) @ ±4.2, y 4.5, 0x6a1820 (menggantung), 6 tirai lipatan silinder kecil
light: Spot(0xfff0d0, 60, 30 @ 0,9,2, angle .42, penumbra .5) + Hemi(0x2a1a20,0x000000,.35) + rim(0xffa060,.6 @ -5,4,-6)
cam r 21, el .18, ty 3.0
ov: bar #120a0c · border #c8a050 · accent #ffb060 · decor vignette kuat (alpha .7)
```

## 5. Hangar Industri
Mood: berat, berisik, skala besar. Cocok untuk tambang, manufaktur, perkakas.

```js
BG 0x10161c; FOG [40, 110];
floor: plane(80,80) toon 0x2a3038 + marka kuning: 4 box(0.18,0.02,20) 0xc8a020 y .01
grid: tidak ada; ganti rangka lantai: 10 box(80,0.06,0.12) steelD tiap 2 unit
stage: D (panggung pabrik) + plat mesin box(4.8,0.14,2.2) steelD
props: 4 kolom baja box(0.4,9,0.4) @ ±6, y 4.5, -3; 2 balok rangka atas; 2 lampu gantung box(0.5,0.1,0.2) emissive 0xffd8a0
light: Hemi(0x8a9aaa,0x101418,.55) + 3 Point(0xffd0a0, 22, 18 @ ±3,7,0) + Dir(0xbfd8ff,.7 @ -6,8,-6)
cam r 23, el .24, ty 3.2
ov: bar #0e1418 · border #d08a30 · accent #ffb040 · decor vignette + garis aman kuning di tepi
```

## 6. Laboratorium Putih
Mood: bersih, klinis, presisi. Cocok untuk medis, laboratorium, elektronik.

```js
BG 0xeef3f7; FOG [50, 140];
floor: plane(40,40) MeshPhongMaterial(0xf6fafc, shininess 40)
grid: GridHelper(40, 40, 0xbfd4e2, 0xdbe8f0) y .004 opacity .6
stage: C (pedestal putih) + garis aksen box(4.4,0.02,3.2) 0x4aa8d8 di tepi atas
props: 2 panel kaca box(0.06,3.2,2.4) @ ±3.4, y 1.6, -2 (transparent .22); 3 lampu panel box(1.6,0.04,0.5) white emissive di langit
light: Hemi(0xffffff,0xc0d0e0,1.1) + Dir(0xffffff,1.5 @ 6,12,8) + Dir(0xcfe8ff,.6 @ -6,6,-8)
cam r 20, el .26, ty 3.0
ov: bar #ffffff · border #4aa8d8 · accent #1a7ab0 · decor bracket
```

## 7. Luar Angkasa / Orbit
Mood: sunyi, megah. Cocok untuk roket, satelit, mesin besar.

```js
BG 0x02030a; FOG tidak dipakai (null);
floor: tidak ada lantai — mesin melayang; ganti dengan bayangan palsu plane(10,10) radial gradient opacity .35 di y -0.6
grid: 16 bintang Points (size .06, white) di radius 30–60; 1 planet sph(6) 0x2a4a8a di (-14, -2, -30)
stage: B (turntable tipis) tanpa kaki, warna 0x1a2230
props: 2 panel surya box(2.2,0.04,1.0) 0x2a4a7a di kiri-kanan bawah; 4 lampu kecil sph .06 white
light: Hemi(0x1a2a4a,0x000000,.5) + Dir(0xffffff,2.6 @ 10,6,8) (matahari) + rim(0x4a8aff,1.0 @ -8,-2,-8)
cam r 21, el .20, ty 3.0, orbit terus (az = t*0.08)
ov: bar #03050c · border #4a8aff · accent #8fc8ff · decor bracket + vignette
```

## 8. Bawah Air
Mood: tenang, cahaya bergelombang. Cocok untuk pompa, kapal, lingkungan (air).

```js
BG 0x062030; FOG [12, 46] (fog tebal biru);
floor: plane(60,60) toon 0x0e3a4a + pasir: 8 box datar acak woodDeep opacity .4
grid: tidak ada
stage: C (pedestal batu) warna 0x2a5a6a
props: 20 gelembung sph .04–.1 (white, opacity .5) naik loop; 6 rumput laut box(0.08,1.4,0.08) 0x2a7a4a bergoyang; 3 berkas cahaya cone transparan
light: Hemi(0x4aa8c8,0x062030,.9) + Dir(0x9fe8ff,1.2 @ 4,14,2) + Point(0x2a8aa8,6 @ 0,2,2)
caustic: overlay gambar 5 garis lengkung putih opacity .06 bergerak (sin(t*1.2))
cam r 20, el .22, ty 3.0
ov: bar #041824 · border #3ab0c8 · accent #7fe0ff · decor vignette + bubbles overlay
```

## 9. Gurun Senja
Mood: panas, luas. Cocok untuk pertanian, traktor, mesin luar ruang.

```js
BG 0x3a2418 (langit) → horizon 0xe08a40; FOG [24, 90]; langit: sphere(60, BackSide) dengan gradien vertex atau 2 plane
floor: plane(80,80) toon 0x8a5a34 + bukit: 3 cone(8,8,4) 0x7a4e2e di z -18
grid: tidak ada
stage: A (meja kayu) atau langsung alas box(4.6,0.12,2.0) wood di atas pasir
props: 2 kaktus box(0.24,2.2,0.24) 0x3a6a3a; 3 batu sph .5 0x6a4a30; matahari sph(3) 0xffc060 emissive di (10, 6, -24)
light: Hemi(0xffd0a0,0x3a2418,.7) + Dir(0xffb060, 2.4 @ 12,5,6) + rim(0x6a4a8a,.5 @ -8,3,-8)
cam r 21, el .20, ty 3.0
ov: bar #2a1a12 · border #e0a050 · accent #ffb060 · decor vignette + gradasi bawah oranye
```

## 10. Hutan / Kanopi
Mood: organik, segar. Cocok untuk perkebunan, pertanian, lingkungan.

```js
BG 0x0e1a10; FOG [16, 50] hijau tua;
floor: plane(50,50) toon 0x1e3a1c + rumput: 12 box(1.2,0.06,1.0) 0x2a5a22 acak
grid: tidak ada
stage: A (meja kayu) dengan lumut: 4 box tipis 0x3a6a2a
props: 8 batang pohon cylY(.28, 8) 0x3a2a1c di belakang (z -6..-14), 8 kanopi sph(1.6–2.4) 0x1e5a24 y 6–8, 6 berkas cahaya cone transparan 0xd8ffb0 opacity .12
light: Hemi(0x8ad080,0x0e1a10,.7) + Dir(0xfff0c0, 1.8 @ 6,14,4) + Point(0x9fff8a, 5 @ 0,3,3)
cam r 20, el .24, ty 3.0
ov: bar #0c180e · border #6aa84a · accent #b0e060 · decor vignette + daun jatuh overlay (4 partikel)
```

## 11. Kota Malam / Rooftop
Mood: urban, teknologi. Cocok untuk motor, mobil, listrik, cyberpunk.

```js
BG 0x070a18; FOG [30, 100];
floor: plane(40,40) toon 0x141a28 + tegel 12×12 box(2.6,0.06,2.6) 0x1c2434
grid: tidak ada
stage: D (panggung pabrik) dengan pagar: 12 box(0.06,1.0,0.06) @ tepi depan, rail box(3.4,0.06,0.06) y 1.0
props: 14 gedung box(2–4, 6–18, 2–4) 0x0e1420 di z -12..-30 dengan 30 jendela kecil box(0.3,0.4,0.02) emissive 0xffd070/0x80c8ff; 2 lampu jalan box(0.08,3.2,0.08) + sph .2 0xfff0c0
light: Hemi(0x2a3a6a,0x05060e,.5) + Dir(0x9fb8ff,1.0 @ -6,10,-8) + 2 Point(0xffb060, 12, 16 @ ±3,4,1) + Point(0x4a8aff, 6, 14 @ 0,2,-4)
cam r 21, el .22, ty 3.0
ov: bar #05070f · border #5a7ac8 · accent #ffb060 · decor vignette + scanline tipis
```

## 12. Tambang Bawah Tanah
Mood: gelap, berdebu, lampu kuning. Cocok untuk excavator, crusher, LHD, conveyor.

```js
BG 0x0a0806; FOG [10, 34] coklat gelap;
floor: plane(40,40) toon 0x2a2018 + rel: 2 box(30,0.08,0.12) steelD y .02, ±0.8
grid: tidak ada
stage: D (panggung pabrik) + alas box(5.0,0.16,2.4) 0x3a2a1c
props: dinding batu: 10 box(3–5, 4–6, 1) 0x2a2018 di z -8..-12 dan x ±8; 10 tiang kayu box(0.24,3.6,0.24) 0x3a2a1c di baris y 1.8; 4 lampu helm sph .1 0xffc060 emissive + glow; 20 debu Points size .04 opacity .35
light: Hemi(0x3a2a1a,0x050403,.45) + 3 Point(0xffb040, 16, 14 @ ±4,4,2) + Dir(0x8aa0c0,.3 @ -4,6,4)
cam r 20, el .20, ty 2.9
ov: bar #0b0906 · border #b08030 · accent #ffb040 · decor vignette kuat + vignette dalam (alpha .8)
```

## 13. Museum / Vitrine
Mood: rapi, terkurasi, "objek berharga". Cocok untuk mesin klasik, jam, roket mini.

```js
BG 0x14161a; FOG [26, 80];
floor: plane(40,40) toon 0x1e2228 + pola karpet box(8,0.02,6) 0x2a2a34
grid: tidak ada
stage: C (pedestal) putih 0xf0f0f0, tutup box(4.4,0.06,3.2) 0x2a2e36
props: vitrin: 4 tiang kaca box(0.06,4.4,0.06) @ ±2.6, y 2.2, ±1.9 (transparent .18) + atap box(5.2,0.06,3.8) steelD + 2 lampu sorot di atap (cone transparan .12)
light: Hemi(0xc8d0e0,0x0a0c10,.5) + 2 Spot(0xffffff, 40, 26 @ ±3,6,0, angle .34, penumbra .6) + rim(0xffe0b0,.8 @ 0,5,-5)
cam r 20, el .22, ty 3.0
ov: bar #121418 · border #c8b070 · accent #ffe0a0 · decor bracket + label kecil (nama mesin + tahun) di kanan bawah
```

## 14. Panggung Neon (grid virtual)
Mood: digital, ritmis. Cocok untuk listrik, elektronik, data/HUD.

```js
BG 0x06021a; FOG [30, 90];
floor: plane(60,60) toon 0x0e0828 + grid neon GridHelper(60,60, 0xff2bd6, 0x4a1a8a) opacity .7 y .004
stage: B (turntable gelap) + 2 cincin tor(3.2,.03) 0x00e5ff emissive
props: 4 pilar grid box(0.06,6,0.06) 0x00e5ff opacity .4 di x ±3.6, z -3; 2 pita tor(5,.02) 0x00e5ff y 2.5, 4.5
light: Hemi(0x2a1a5a,0x05000c,.6) + Dir(0x00e5ff,1.2 @ 6,8,6) + Dir(0xff2bd6,1.4 @ -6,6,-6) + Point(0xff2bd6, 8, 12 @ 0,2,2)
cam r 21, el .24, ty 3.1
ov: bar #06021a · border #ff2bd6 · accent #00e5ff · decor scan
```

## 15. Studio Cyclorama
Mood: studio produk bersih. Cocok untuk gaya 16, 20, 22, 26.
```js
BG 0xb9c1ca; FOG [45, 140];
floor: plane(80,80) MeshStandardMaterial(0xb9c1ca, roughness .62) + dinding lengkung setengah silinder radius 28 (BackSide) untuk menyambung lantai tanpa garis horizon
grid: tidak ada
stage: E (cakram bertingkat)
props: 2 softbox panel kotak emissive putih di kiri-atas (-6,7,2) & kanan (7,5,-6); 2 kaki lampu ramping
light: Hemi(0xffffff,0xaab0b8,1.0) + Dir key(0xffffff,2.2 @ -6,10,6) + Dir rim(0xdcecff,1.4 @ 7,6,-7)
cam r 21, el .18, ty 3.1
ov: bar #aeb7c1 · border #323b46 · text #151b22 · accent #ff6840 · decor vignette tipis
```
## 16. Pit Balap
Mood: garasi balap modern, berteknologi, kontras. Cocok untuk mobil, motor, mesin performa.
```js
BG 0x22262e; FOG [30, 90];
floor: plane(60,60) MeshStandardMaterial(0x272a30, roughness .72)
grid: tidak ada; ganti garis lantai: 2 strip putih box(30,0.02,0.08) & pita kotak merah-putih di depan
stage: F (lift gunting)
props: rangka pintu garasi (2 tiang + balok atas) di z -8; 4 lampu strip memanjang emissive 0xf2f8ff di langit-langit; 2 tumpukan ban di sisi
light: Hemi(0xbfd4ff,0x15171d,.65) + Dir(0xffffff,1.8 @ -4,11,5) + Point(0xff5a35,18,18 @ 4,6,-3)
cam r 20.5, el .20, ty 3.0
ov: bar #171a20 · border #e04a35 · accent #ffb13c · decor vignette
```
## 17. Pelabuhan Fajar
Mood: hangat, luas, industri logistik. Cocok untuk alat berat pelabuhan, dredge, crane, mesin kapal.
```js
BG 0xe5b18f; FOG [40, 130];
floor: plane(70,40) beton 0x6f6c68 pada z 0..15; air plane(80,30) 0x4e7e8a (roughness .25) di z -20..-50
grid: tidak ada
stage: G (pelat lapangan)
props: 12 kontainer bertumpuk (2–3 lapis) warna 0x5d707f, 0x9b5d47, 0x4f7a72 di kiri/kanan belakang; siluet crane (2 tiang + balok) di x -10, z -18; 4 bollard pendek
light: Hemi(0xffe4c8,0x5a4942,.7) + Dir matahari rendah dari kanan(0xffb56b,2.4 @ 12,4,-10) + Dir pengisi dingin(0x88b6ff,.55 @ -8,8,4)
cam r 22, el .18, ty 3.1
ov: bar #352721 · border #e5a75b · accent #ffb76b · decor vignette
```
## 18. Bengkel Kereta
Mood: bengkel rel klasik, berat, teratur. Cocok untuk lokomotif, mesin kapal, gearbox besar.
```js
BG 0x484e58; FOG [35, 100];
floor: plane(60,60) toon 0x30353c + 2 rel box(40,0.08,0.14) steelD di z ±1.5, bantalan tiap 1.2
grid: tidak ada
stage: H (rel servis)
props: dinding belakang dengan 6 jendela tinggi (panel emissive lembut 0xc9d8e6) di z -12, y 5; 4 kolom baja; 2 lampu kerja tripod
light: Hemi(0x9aa8b8,0x252b32,.7) + Dir(0xcfe0ff,1.8 @ -7,9,4) + Dir(0xffc88a,.65 @ 6,5,-6)
cam r 20.5, el .24, ty 3.0
ov: bar #242b32 · border #a7b5bf · accent #f2b35e · decor bracket
```
## 19. Sawah Pagi
Mood: segar, hijau, berkabut tipis. Cocok untuk traktor, pompa irigasi, mesin pertanian.
```js
BG 0xb7cfbe; FOG [30, 100];
floor: plane(80,80) toon 0x5d8763 + 5 teras box(30,0.25,3) naik bertahap di z -8..-24
grid: tidak ada
stage: G (pelat lapangan)
props: 6 rumpun padi box ramping 0x6f9a54; 2 siluet pohon palem jauh; 2 bidang kabut transparan putih opacity .08
light: Hemi(0xe8f0dc,0x3d5141,.8) + Dir hangat dari belakang(0xffe1ad,1.9 @ -6,7,-12) + Dir pengisi(0xffffff,.55 @ 5,8,6)
cam r 22, el .18, ty 3.1
ov: bar #263f33 · border #b3cf9e · accent #f5c572 · decor vignette
```
## 20. Tambang Terbuka
Mood: panas, berdebu, berskala besar. Cocok untuk excavator, dump truck, crusher, drill rig.
```js
BG 0xbf8154; FOG [35, 115];
floor: plane(90,90) toon 0x8b6444 + jenjang batu 5 box(20,3,4) bertingkat di kiri/kanan belakang; jalan angkut strip 0x9b7855
grid: tidak ada
stage: G (pelat lapangan)
props: 6 batu cone 0x684d3a; 2 bidang debu transparan; punggung bukit jauh
light: Hemi(0xffd7b0,0x4a3223,.7) + Dir matahari kiri-atas(0xffc37c,2.3 @ -9,9,-6) + Dir pengisi(0x8fb0d0,.4 @ 8,6,5)
cam r 22, el .24, ty 3.2
ov: bar #3a271e · border #e9aa54 · accent #ffbd55 · decor vignette
```
## 21. Ruang Turbin
Mood: teknisi, dingin, presisi. Cocok untuk turbin, pompa, genset, mesin listrik.
```js
BG 0x263c48; FOG [25, 85];
floor: plane(50,50) MeshStandardMaterial(0x26343b, roughness .5, metalness .4) + GridHelper(40,40, 0x456675, 0x263b45) opacity .35
stage: I (kisi modular)
props: 8 pipa vertikal cylY(.35–.70, 12) 0x3a505b di x ±6, z -4..-10 + 2 cincin gold; catwalk box(12,0.12,1.8) y 6.2, z -5; 4 lampu strip putih
light: Hemi(0x9ed5e5,0x0e1a20,.65) + Dir(0xdff6ff,1.8 @ 0,12,4) + Point(0x6bb8d0,10,20 @ 5,5,-2)
cam r 20.5, el .24, ty 3.2
ov: bar #172731 · border #6baec2 · accent #b0e8f2 · decor scan
```
## 22. Galeri Marmer
Mood: tenang, mahal, bersih. Cocok untuk jam, mesin presisi, produk premium.
```js
BG 0xe2dad2; FOG [45, 140];
floor: plane(70,70) MeshStandardMaterial(0xd9d1c7, roughness .38, metalness .02)
grid: tidak ada
stage: E (cakram bertingkat)
props: 6 panel dinding batu box(3,9,0.25) 0xe7e0d8 di z -10 dengan celah; 4 kolom cylY(.35,7) 0xf0ebe4 di x ±7; 2 celah cahaya vertikal emissive
light: Hemi(0xffffff,0xb8ada2,.85) + Dir(0xfff3e4,1.8 @ -6,10,5) + Dir(0xdfe9ff,.75 @ 8,5,-7)
cam r 21, el .18, ty 3.1
ov: bar #433d39 · border #c7a97d · accent #dfb67c · decor bracket
```
## 23. Tundra Salju
Mood: sunyi, dingin, lapang. Cocok untuk mesin pemanas, kendaraan salju, turbin angin.
```js
BG 0xb4cedf; FOG [40, 130];
floor: plane(100,100) MeshStandardMaterial(0xdce7ec, roughness .82)
grid: tidak ada
stage: J (podium heksagonal)
props: 4 gunung jauh cone(10,7,4) 0xb8cedd di z -25 dengan tutup salju cone(5,3,4) 0xf0f7fc; 6 bongkahan es 0xc5d7df
light: Hemi(0xdff3ff,0x6a8294,.8) + Dir kiri dingin(0xe6f6ff,2.0 @ -8,8,3) + Dir rim hangat samar(0xffd3b0,.4 @ 7,6,-8)
cam r 22, el .18, ty 3.1
ov: bar #24394b · border #91bbd8 · accent #d1ecff · decor vignette
```
## 24. Dermaga Lepas Pantai
Mood: luas, sunyi, berangin. Cocok untuk mesin kapal, pompa, turbin lepas pantai.
```js
BG 0x18334a; FOG [35, 115];
floor: dek plane(60,40) 0x324954 (roughness .65) + laut plane(90,50) 0x1d4e63 (roughness .2, metalness .25) di y -0.8, z -25
grid: tidak ada
stage: I (kisi modular)
props: pagar dek (12 tiang ramping + 2 rel horizontal) di z 2.2; 4 bollard; mercusuar jauh cylY(.3,4) di (-14,2,-30) + bola mantel; 3 tiang lampu hangat
light: Hemi(0x6d91a8,0x122432,.6) + Dir hangat rendah dari kanan(0xffb45e,2.2 @ 12,4,-4) + Dir dingin(0x7eabd0,.8 @ -8,6,5)
cam r 21, el .20, ty 3.1
ov: bar #0e2130 · border #70a9bd · accent #ffc47c · decor scan
```

---

## Tabel pilihan cepat

| Konsep | Latar | Model panggung | Paling cocok untuk gaya |
|---|---|---|---|
| 1 Studio Ungu | ungu gelap | turntable / kayu | cel-shaded, neon, wireframe |
| 2 Bengkel Kayu | coklat hangat | meja kerja | cel-shaded, clay |
| 3 Lantai Kaca | hitam biru | turntable + refleksi | x-ray, clay, neon |
| 4 Teater | hitam merah | pedestal | cel-shaded, sepia, anime |
| 5 Hangar | abu gelap | panggung pabrik | industrial, cel-shaded |
| 6 Lab Putih | putih kebiruan | pedestal | blueprint, isometric, line art, clay |
| 7 Luar Angkasa | hitam pekat | turntable melayang | x-ray, holographic, retina |
| 8 Bawah Air | biru hijau | pedestal batu | x-ray, neon, clay |
| 9 Gurun Senja | oranye | meja / alas pasir | cel-shaded, industrial, anime |
| 10 Hutan | hijau tua | meja kerja | cel-shaded, clay, anime |
| 11 Kota Malam | biru tua | panggung pabrik | cyberpunk, neon, x-ray |
| 12 Tambang | coklat gelap | panggung pabrik | industrial, cel-shaded |
| 13 Museum | abu gelap | pedestal + vitrin | cel-shaded, sepia, blueprint |
| 14 Neon Grid | ungu magenta | turntable gelap | cyberpunk, holographic, x-ray |
| 15 Studio Cyclorama | abu terang | cakram bertingkat (E) | 16, 20, 22, 26 |
| 16 Pit Balap | abu gelap | lift gunting (F) | 16, 25 |
| 17 Pelabuhan Fajar | oranye muda | pelat lapangan (G) | 16, 18, 26 |
| 18 Bengkel Kereta | abu kebiruan | rel servis (H) | 19, 25, 26 |
| 19 Sawah Pagi | hijau pucat | pelat lapangan (G) | 18, 19, 20 |
| 20 Tambang Terbuka | coklat oranye | pelat lapangan (G) | 16, 26 |
| 21 Ruang Turbin | biru hijau tua | kisi modular (I) | 25, 26 |
| 22 Galeri Marmer | krem | cakram bertingkat (E) | 22, 26 |
| 23 Tundra Salju | biru pucat | podium heksagonal (J) | 20, 22 |
| 24 Dermaga Lepas Pantai | biru tua | kisi modular (I) | 16, 25 |

## Prompt siap pakai

```
Baca SKILL.md, GAYA.md, PANGGUNG.md, dan resep/09-gaya-parameter.md.
Buat video "cara kerja <MESIN>" potret 9:16, 40 detik.
Gaya: <nomor 1–26 GAYA.md> — <nama gaya>.
Latar: <nomor 1–24 PANGGUNG.md> — <nama konsep>.
Alas: <kode A–J PANGGUNG.md> — <nama alas>.
Pakai resep angka mesin di resep/<bidang>.md; jangan mengubah kinematika G: dan hook __engine.
```

## Catatan

- Katalog resmi: **26 gaya** di `GAYA.md` + `resep/09-gaya-parameter.md`, **24 latar** dan **10 alas A–J** di file ini. Nomor yang sama dipakai di `MULAI.md`; jangan membuat nomor baru.
- Semua konsep hanya mengubah **latar, alas, properti, cahaya, kamera**; part mesin dan `G:` tetap dari resep. Untuk gaya 16, 22, 26, `toneMapping` mengikuti `09-gaya-parameter.md` (bukan `NoToneMapping`).
- Ukuran alas A–D tetap untuk mesin 4 silinder. Alas E–J memakai `D` = sisi terpanjang tapak mesin terakit; hitung dari bounding box mesin, lalu pusatkan di bawah tapak (bukan pivot engkol).
- Untuk mesin yang sangat besar (excavator, dump truck, combine), perbesar `stage` (meja kerja 3.8 → 6.0) dan kurangi `ty`/ perbesar `r` sekitar 15–20%.
- Untuk mesin kecil (blender, bor, jam), `skala` 1.4–1.6 dan panggung mengecil; lantai tetap lebar supaya tidak terlihat tepinya.
- Tambahkan `shadow` yang sama seperti `SKILL.md`; `floor.receiveShadow = true` dan `renderer.shadowMap.enabled = true`.
- Jangan menaruh properti tinggi di depan mesin (z > 0) karena akan menutupi di format 9:16.
