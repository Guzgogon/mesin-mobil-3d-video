# Parameter Konkret 15 Gaya Visual

Angka siap pakai untuk tiap gaya di [GAYA.md](../GAYA.md). Struktur: salin `SKILL.md` apa adanya, lalu **ganti hanya** bagian yang disebut di tiap gaya (background, material, outline, cahaya, overlay, kamera). Kinematika tidak diubah.

Legenda: `BG` background, `FOG` [near, far], `OUTLINE` {warna, opacity, threshold, tebal}, `OVERLAY` {kartu, border, teks, aksen}.

---

## 1. Cel-shaded (default proyek ini)
```js
BG = 0x130d26; FOG = [38, 80];
mat = MeshToonMaterial({ gradientMap: 4 langkah Nearest });
OUTLINE = { color: 0x0d0a1a, opacity: 1, thresh: 35 };
light = Hemi(0xbcd0ff, 0x2a1c3e, 1.05) + Dir(0xfff2df, 1.9 @ 7,14,9) + Dir(0x8aa6ff, .85 @ -8,8,-9) + Dir(0xffb27a, .45 @ 2,3,10);
OVERLAY = { card:'#0d0a1c', border:'#e0a040', text:'#f2ead8', sub:'#ffffff', accent:'#ff9a3c', chipOn:'#ff9a3c' };
toneMapping = NoToneMapping; shadows = PCFSoft 2048; camera FOV 38.
```

## 2. Blueprint / Technical Drawing
```js
BG = 0xf4f7fa; FOG = [60, 160];
mat = MeshBasicMaterial({ color: 0xf4f7fa }) untuk fill, wireframe = LineBasicMaterial({ color: 0x0a3a6e });
outline = semua part pakai EdgesGeometry({ thresh: 25 }) warna 0x0a3a6e, opacity 1, tanpa fill (atau fill putih .08);
light = tidak perlu (MeshBasic tidak terpengaruh); matikan shadows.
OVERLAY = { card:'#ffffff', border:'#0a3a6e', text:'#0a3a6e', sub:'#0a3a6e', accent:'#0a3a6e', chipOn:'#0a3a6e' };
font: PIXEL tetap, teks biru; chip aktif teks putih.
Garis grid biru muda: GridHelper(90, 90, 0x9fc0e0, 0xd6e4f0), opacity .35; dial: warna 0xa8c4e0.
camera: OrthographicCamera (frustum ±4.5, aspect 9/16) atau Perspective FOV 26.
```

## 3. X-Ray / Transparent Neon
```js
BG = 0x02050b; FOG = FogExp2(0x02050b, .025);
shell = MeshBasicMaterial({ color: 0x36dffc, transparent:true, opacity:.095, side:DoubleSide, depthWrite:false, blending:AdditiveBlending });
inner = MeshPhongMaterial({ color, emissive: color, emissiveIntensity:.42, shininess:90, transparent:true, opacity:.62, depthWrite:false, side:DoubleSide });
outline = LineBasicMaterial({ color, opacity:.75, transparent:true, blending:AdditiveBlending });
palet = { shell:0x36dffc, piston:0xff4fc8, rod:0xffc857, crank:0xff6b35, intake:0x36e4ff, transfer:0x53ffae, exhaust:0xff7438, plug:0xdffcff };
light = Hemi(0x8cecff, 0x07101f, 1.5) + PointLight(0xff4fc8, 14, 12, 2 @ 0,3.5,1.5);
OVERLAY = { card:'#020b14', border:'#4de1ff', text:'#effdff', sub:'#8fd0e0', accent:'#54e9ff', font: '"Space Mono", monospace' };
overlay tambahan: scanline rgba(85,225,255,.025) tiap 6px, vignette rgba(0,3,10,.72), corner bracket cyan.
Durasi pendek boleh 5–8 dtk; hook `window.__twoStroke`.
```

## 4. Exploded View Cinematic
```js
BG = 0x0b0f14; FOG = [45, 110];
mat = MeshPhongMaterial({ color, shininess: 70, specular: 0x445566 }); outline tetap (thresh 35).
explode: setiap part `userData.off = arah * k`, k = 1.8→2.5 (per komponen k berbeda: luar 2.4, dalam 1.6);
kamera: r 26–28, el .28, az 0.4 + .12*sin(t*.15); FOV 34.
light = Hemi(0x9fc4ff, 0x0a1018, .9) + Dir(0xdfefff, 2.2 @ 6,12,10) + Dir(0xffa060, .9 @ -7,5,-8) (rim oranye).
OVERLAY = { card:'#0b1118', border:'#d0a060', text:'#e8f0ff', sub:'#ffffff', accent:'#ff9a3c' };
```

## 5. Retro Pixel / Low-Poly 8-bit
```js
BG = 0x101820; FOG = [40, 70];
semua geometri: segmen 8–12 (cyl seg 8, sph 8×6); mat = MeshLambertMaterial({ color }) dengan palet 16 warna:
  [0x101820,0x2a3a4a,0x4a6a8a,0x7aa6c8,0xc8d8e8,0x8a4a2a,0xc47a3c,0xe2b24a,0x6a8a3a,0xb0d060,0xd6503e,0x3f78d8,0xe0e0e0,0x8a8a8a,0xffe066,0x1a1020]
outline: LineBasicMaterial 0x000000, opacity 1, thresh 30.
dithering: di overlay, gambar pola titik 2×2 (fillRect 1px) dengan alpha .08; jangan pakai antialias (renderer antialias:false).
camera: OrthographicCamera frustum ±4, zoom 1; atau Perspective FOV 30.
toneMapping = NoToneMapping; shadow matikan.
OVERLAY = { card:'#101820', border:'#e2b24a', text:'#ffe066', sub:'#ffffff', accent:'#e2b24a', font: '"Press Start 2P"' };
```

## 6. Neon Cyberpunk
```js
BG = 0x0a001f; FOG = [30, 70];
mat = MeshToonMaterial({ color: 0x120a24, gradientMap 3 langkah }) + outline neon:
  LineBasicMaterial({ color: 0xff2bd6 } untuk komponen utama, 0x00e5ff untuk pipa/kipas, opacity 1, thresh 28);
grid = GridHelper(90, 90, 0xff2bd6, 0x2a1450), opacity .55;
dial = warna 0xff2bd6.
light = Hemi(0x3a1a6a, 0x05000c, .8) + Dir(0x00e5ff, 1.4 @ 6,10,8) + Dir(0xff2bd6, 1.2 @ -7,6,-8) + Point(0xff2bd6, 8 @ 0,2,2).
OVERLAY = { card:'#0a001f', border:'#ff2bd6', text:'#e8f6ff', sub:'#ffffff', accent:'#00e5ff', chipOn:'#ff2bd6' };
overlay tambahan: scanline (y tiap 4px, alpha .06), glitch sesekali (geser kanvas 2–4px selama 3 frame tiap ~5 dtk).
```

## 7. Minimalist Line Art
```js
BG = 0xf8f4eb; FOG = [80, 200];
mat = tanpa fill: MeshBasicMaterial({ visible:false }) dan hanya EdgesGeometry LineBasicMaterial({ color: 0x111111 }), opacity 1, thresh 20;
light = tidak ada; shadows matikan; renderer clearColor 0xf8f4eb.
grid = tidak ada (atau grid sangat tipis 0xd8d0c0 opacity .15).
OVERLAY = { card:'#f8f4eb', border:'#111111', text:'#111111', sub:'#111111', accent:'#111111', chipOn:'#111111' };
chip aktif teks putih #ffffff, nonaktif border rgba(17,17,17,.4).
camera: OrthographicCamera frustum ±4.2 (paling cocok).
```

## 8. Isometric Technical
```js
camera = OrthographicCamera; posisi (r*sin(30°), r*sin(35°)?) — pakai: az = π/4, el = π/6 (30°), zoom = 2.2;
mat = MeshLambertMaterial({ color }); outline tetap thresh 35 warna 0x1a1a22.
light = Hemi(0xffffff, 0x8a8a9a, 1.2) + Dir(0xffffff, 1.6 @ 8,14,8), shadow bias -0.001, shadow soft.
BG = 0xeef1f4; FOG = [70, 150];
OVERLAY = { card:'#ffffff', border:'#1a1a22', text:'#1a1a22', sub:'#1a1a22', accent:'#c47a1a' };
```

## 9. Vintage Blueprint (Sepia)
```js
BG = 0xe8d9b8; FOG = [70, 180];
mat fill = MeshBasicMaterial({ color: 0xe8d9b8 }); outline LineBasicMaterial({ color: 0x3f2a1f }), thresh 24;
noise: overlay — gambar 400 kotak 2px random alpha .04 warna 0x3f2a1f (deterministik pakai seed);
grid = GridHelper(90, 90, 0x9a7a52, 0xc0a577), opacity .3; dial warna 0x9a7a52.
OVERLAY = { card:'#e8d9b8', border:'#3f2a1f', text:'#3f2a1f', sub:'#3f2a1f', accent:'#7a3a1a', font: 'Georgia, serif' atau PIXEL };
```

## 10. Holographic / Sci-Fi HUD
```js
BG = 0x000814; FOG = FogExp2(0x000814, .03);
mat = MeshBasicMaterial({ color: 0x2ad8ff, transparent:true, opacity:.12, side:DoubleSide, depthWrite:false, blending:AdditiveBlending });
outline = LineBasicMaterial({ color: 0x7ff0ff, opacity:.9, transparent:true });
light = Point(0x2ad8ff, 10 @ 0,4,2) + Hemi(0x0a2a3a, 0x000000, .8);
OVERLAY = { card:'#001018', border:'#2ad8ff', text:'#c8f8ff', sub:'#8fe8ff', accent:'#2ad8ff' };
tambahan: HUD corner brackets 28px, lingkaran target (arc) di part, garis grid tipis 0x0a4a6a opacity .4, teks data kecil (nilai sudut, kecepatan).
```

## 11. Clay / Soft Matte
```js
mat = MeshPhongMaterial({ color, shininess: 8, specular: 0x111111 }); outline matikan (tanpa EdgesGeometry);
light = Hemi(0xffffff, 0x7a808a, 1.4) + Dir(0xffffff, 1.2 @ 5,10,8) + Dir(0xffffff, .6 @ -6,4,-6) + Dir(0xffffff, .4 @ 0,2,10); shadow PCFSoft, bias -0.0015.
BG = 0xd8dde2; FOG = [50, 120];
palet lebih lembut: 0xd08a5a (kayu), 0xe8c070 (emas), 0xb0b8c4 (steel), 0xd88a7a (merah), 0x7a9ad0 (biru).
OVERLAY = { card:'#eef1f4', border:'#8a929c', text:'#2a3038', sub:'#2a3038', accent:'#d08a5a' };
```

## 12. Wireframe + Solid Hybrid
```js
mat fill = MeshToonMaterial (palet cel-shaded default);
tambahan tiap part: `new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 }))`;
outline gelap tetap ada (0x0d0a1a, thresh 35);
BG = 0x0e1420; FOG = [40, 90];
light = sama dengan cel-shaded (sedikit lebih terang: key 2.1).
OVERLAY = { card:'#0e1420', border:'#ffffff', text:'#ffffff', sub:'#e0e8f4', accent:'#ffb347' };
```

## 13. Anime / Thick Outline Cel
```js
mat = MeshToonMaterial({ gradientMap: 3 langkah Nearest }); warna lebih saturated (+15% saturation):
  0xd8402a (merah), 0x2f6fe0 (biru), 0x3a8a4a (hijau), 0xf0b030 (emas), 0xe8f0ff (putih), 0x2a3450 (gelap);
outline = EdgesGeometry({ thresh: 20 }), LineBasicMaterial({ color: 0x000000 }), tebal 4–6 (pakai 2–3 EdgesGeometry bertingkat atau `Line2` bila tersedia);
BG = 0x9fd0e8; FOG = [60, 140];
light = Directional 2.0, shadow keras (jangan PCFSoft — pakai BasicShadowMap untuk bayangan tajam);
OVERLAY = { card:'#ffffff', border:'#000000', text:'#000000', sub:'#000000', accent:'#e04030' };
```

## 14. Industrial Gritty
```js
BG = 0x1a1f24; FOG = [40, 95];
palet: steelD 0x5c6670, karat 0x8b5a2b, minyak 0x2a2f33, aksen 0xc06020;
mat = MeshToonMaterial({ gradientMap: 3 langkah }); outline 0x05070a thresh 40;
noise: texture 128×128 canvas random abu (alpha .1) dipakai sebagai `map` di material atau overlay (repeat 4×);
light = Hemi(0x8a9aaa, 0x101418, .8) + Dir(0xffd0a0, 1.2 @ 6,10,6) + Point(0xff8a3a, 6 @ 0,1,0);
OVERLAY = { card:'#14181c', border:'#c06020', text:'#e8e0d0', sub:'#f0ece0', accent:'#c06020' };
```

## 15. Educational Whiteboard
```js
BG = 0xfafafa; FOG = [100, 240];
mat = tanpa fill (MeshBasicMaterial visible:false) + outline LineBasicMaterial({ color: 0x121212 }), thresh 22;
wobble: setiap part `position.y += .01*Math.sin(t*8 + userData.seed)`;
light = tidak ada; shadows matikan.
OVERLAY = { card:'#fafafa', border:'#121212', text:'#121212', sub:'#121212', accent:'#d04030', font: 'Comic Sans MS, cursive' atau PIXEL };
tambahan: panah penunjuk tangan (garis + segitiga), efek tulis `shown = floor((t-0.15)*16)`.
```

---

## Tabel ringkas (cara memilih cepat)

| Gaya | Latar | Material | Cocok untuk |
|---|---|---|---|
| 1 cel-shaded | ungu gelap | Toon 4 | mesin otomotif |
| 2 blueprint | putih | Basic + wire | mesin teknik/CAD |
| 3 x-ray | hitam | Additive neon | mesin kecil, 5–10 dtk |
| 4 exploded | hitam kebiruan | Phong | perakitan mesin |
| 5 retro pixel | biru tua | Lambert 16 warna | game-feel |
| 6 cyberpunk | ungu gelap | Toon + neon | mesin listrik/futuristik |
| 7 line art | krem | tanpa fill | penjelasan bersih |
| 8 isometric | abu muda | Lambert | diagram mekanik |
| 9 sepia | krem tua | tanpa fill | mesin klasik |
| 10 holographic | biru hitam | Additive cyan | data/HUD |
| 11 clay | abu | Phong matte | ramah pemula |
| 12 wireframe | hitam kebiruan | Toon + putih | teknis modern |
| 13 anime | biru langit | Toon 3 + outline tebal | konten sosial |
| 14 industrial | abu gelap | Toon 3 | tambang/berat |
| 15 whiteboard | putih | tanpa fill | edukasi anak |

Semua gaya memakai **kanvas 720×1280, `preserveDrawingBuffer: true`, loop 5 langkah, overlay di kanvas yang sama, dan `MediaRecorder`** — tidak ada yang boleh dihilangkan.
