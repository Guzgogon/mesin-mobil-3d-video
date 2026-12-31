---
name: mesin-3d-prosedural
description: Meresep video animasi 3D prosedural (Three.js) gaya cel-shaded "build from scratch" untuk menjelaskan cara kerja mesin/benda teknik — 40 detik, potret 720x1280, semua digambar ke satu kanvas sehingga label, subtitle, judul, dan chip langkah ikut terekam. Pakai saat diminta video edukasi 3D potret yang dibuat dari kode, tanpa Blender.
---

# Skill: Video Mesin 3D Prosedural (Three.js, cel-shaded)

Resep lengkap video "BUILD A CAR ENGINE FROM SCRATCH" versi final: satu file `index.html` + satu file `main.js`, tanpa Blender, tanpa aset eksternal (hanya Three.js 0.160.0 dari CDN). Semua yang di bawah ini sudah teruji di proyek ini; ikuti angkanya kalau ingin hasil yang sama.

## Kapan dipakai
- Diminta menjelaskan cara kerja mesin / benda teknik lewat video animasi 3D.
- Format potret 9:16, 30–60 detik, tampilan game/cartoon (cel-shaded).
- Tidak ada Blender/laptop — hanya browser. AI cukup menulis kode.

## Hasil akhir yang harus terpenuhi
- 40 detik: 0–17.6 perakitan 13 komponen, 17.6–20.5 "IGNITION", 20.5–33 narasi 4 langkah, 33–36 urutan bakar 1-3-4-2, 36–40 mesin hidup + CTA + fade.
- Satu kanvas 720×1280: WebGL dirender, di-`ctx.drawImage` ke kanvas 2D, overlay digambar setelahnya → judul/label/subtitle/chip **ikut terekam**.
- Tombol `Ulangi`, `Jeda`, `Rekam`; hasil rekaman tampil di kartu dengan tombol bagikan.
- Gaya: toon 4 tingkat + garis tepi gelap, latar ungu, alas kayu, dial jam cokelat di lantai.

## Berkas
| File | Isi |
|---|---|
| `index.html` | Kanvas + tombol + kartu hasil + import map Three.js + error handler |
| `main.js` | Scene, material toon, geometri mesin, kinematika, overlay, rekam, unggah |
| `server.js` + `Dockerfile` | Opsional: simpan video di memori dan beri link unduh (butuh host server, tidak jalan di pratinjau statis) |
| `TUTORIAL.md` | Bedah video referensi |
| `skill/SKILL.md` | Skill ini |

---

## 1. Render & kanvas (jangan diubah)

```js
const W = 720, H = 1280;
const view = document.getElementById('view');
view.width = W; view.height = H;
const ctx = view.getContext('2d', { alpha: false });

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);          // false: jangan timpa CSS ukuran
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;   // wajib untuk toon

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x130d26);
scene.fog = new THREE.Fog(0x130d26, 38, 80);
const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 200);
```

Loop tiap frame (urutan wajib): `update(dt)` → `updateCamera()` → `renderer.render(scene, camera)` → `ctx.drawImage(renderer.domElement, 0, 0, W, H)` → `drawOverlay()`. `preserveDrawingBuffer: true` wajib supaya `captureStream` dan `drawImage` dapat isi.

**Cahaya** (jangan pakai `RoomEnvironment`/PMREM — itu untuk PBR):
- `HemisphereLight(0xbcd0ff, 0x2a1c3e, 1.05)`
- key `DirectionalLight(0xfff2df, 1.9)` di `(7, 14, 9)`, bayangan 2048, frustum kiri/kanan ±9, atas 11, bawah −6, near 1, far 44, `bias -0.0008`
- rim `DirectionalLight(0x8aa6ff, 0.85)` di `(-8, 8, -9)`
- fill `DirectionalLight(0xffb27a, 0.45)` di `(2, 3, 10)`

## 2. Material toon + palet

```js
function gradientMap(steps) {
  const data = new Uint8Array(steps);
  for (let i = 0; i < steps; i++) data[i] = Math.round(255 * (i / (steps - 1)));
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RedFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}
const GRAD = gradientMap(4);
const toon = (color, opts = {}) => new THREE.MeshToonMaterial({ color, gradientMap: GRAD, ...opts });
```

Palet `C`:
`floor 0x1a1230`, `wood 0xc4713c`, `woodDark 0x9c552c`, `woodDeep 0x6d3a20`, `gold 0xe2b24a`, `goldDark 0xb98632`, `steel 0x93a3bd`, `steelDark 0x6f7e97`, `steelLight 0xc6d0e0`, `piston 0xcbd4e2`, `red 0xd6503e`, `blue 0x3f78d8`, `orange 0xc9762f`, `white 0xeef2f8`, `dark 0x3f4a5e`, `line 0x0d0a1a`.

Transparan: `block` = toon(steel, `transparent, opacity 0.3, depthWrite:false`); `head` = toon(steelLight, opacity 0.36); `liner` = toon(red, opacity 0.13, `DoubleSide`). Garis: `LINE` (0x0d0a1a), `LINE_SOFT` (opacity 0.55), `LINE_HI` (0xbcd2ff, opacity 0.55) — semuanya `LineBasicMaterial`.

## 3. Helper geometri (salin apa adanya)

```js
function mesh(geo, mat, cast = true, receive = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function outline(m, mat = LINE, thresh = 35) { m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, thresh), mat)); return m; }
function cylX(r, len, mat, seg = 22) { const g = new THREE.CylinderGeometry(r, r, len, seg); g.rotateZ(Math.PI / 2); return mesh(g, mat); }
const cylY = (r, len, mat, seg = 22) => mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
const box = (w, h, d, mat) => mesh(new THREE.BoxGeometry(w, h, d), mat);
function lathe(profile, mat, seg = 28) { return mesh(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y)), seg), mat); }
function fan(shape, depth, mat) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); g.rotateY(Math.PI / 2); return mesh(g, mat); }
function spring(r, y0, y1, turns, mat) { const pts = [], n = Math.max(8, Math.round(turns * 10)); for (let i = 0; i <= n; i++) { const u = i / n, a = u * turns * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, y0 + (y1 - y0) * u, Math.sin(a) * r)); } return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.round(turns * 14), 0.028, 6, false), mat); }
function pipe(points, radius, mat) { const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))); const m = mesh(new THREE.TubeGeometry(c, 40, radius, 12, false), mat); outline(m, LINE_SOFT, 45); return m; }
```

Catatan: `outline` memakai `EdgesGeometry(geo, thresh)` — threshold 20 untuk bidang besar (blok), 45–60 untuk part kecil. Jangan garis tepi di atas `LineSegments` skala kecil.

## 4. Latar

- Lantai: `PlaneGeometry(140, 140)` toon `floor`, `rotation.x = -Math.PI/2`, receive tanpa cast.
- Grid: `GridHelper(90, 90, 0x7a63b8, 0x3b2d64)` di `y 0.004`, opacity 0.5, `depthWrite:false`.
- Dial jam di lantai (`y 0.006`, `MeshBasicMaterial 0x9a6238`): 3 cincin `RingGeometry` `[4.72,4.78,op 0.75]`, `[6.15,6.19,0.4]`, `[7.9,7.93,0.22]`, 128 segmen, `rotation.x = -Math.PI/2`.
- 72 garis skala: box `(0.055, 0.004, len)`, `len 0.52` tiap 6, `0.3` lainnya, radius `5.14 + len/2`, `rotation.y = Math.PI/2 - a`, opacity 0.72.

## 5. Mesin 4 silinder inline — konstanta & jadwal masuk

```js
const R = 0.55, L = 1.85, CRANK_Y = 1.75, PIN_Y = 2.75;
const XS = [-1.8, -0.6, 0.6, 1.8];
const PHASE = [0, 1.5 * Math.PI, Math.PI, 0.5 * Math.PI]; // urutan bakar 1-3-4-2
const CYCLE0 = [0, 0.75, 0.5, 0.25];
const BLOCK_BOT = 2.55, BLOCK_TOP = 4.45, HEAD_TOP = 5.15, CAM_Y = 5.45;
```

Sistem animasi masuk — **wajib** begini supaya part yang bergerak tidak melompat:

```js
const entrances = [];
function register(obj, start, from = [0, 3, 0], driven = false) {
  obj.userData.base = obj.position.clone();
  obj.userData.start = start;
  obj.userData.from = new THREE.Vector3(...from);
  obj.userData.off = new THREE.Vector3();
  obj.userData.driven = driven;
  obj.position.add(obj.userData.from);
  obj.scale.setScalar(0.9);
  entrances.push(obj);
  return obj;
}
// tiap frame:
const p = clamp((t - o.userData.start) / 0.8, 0, 1);
if (p <= 0) { o.visible = false; o.userData.off.set(0,0,0); continue; }
o.visible = true;
const e = easeOutBack(p);                     // 1 + c3(x-1)^3 + c1(x-1)^2, c1=1.70158
o.userData.off.copy(o.userData.from).multiplyScalar(1 - e);
o.scale.setScalar(0.9 + 0.1 * Math.min(1, p * 2));
o.position.copy(o.userData.base).add(o.userData.off);
```

Part yang digerakkan mesin: posisinya = `base + off` **lalu** ditambah gerakan kinematik. Part masuk selalu `base + off`. Jangan pernah menimpa `position` tanpa `off`.

Komponen (posisi, `start`, `from`, `driven`):

| Komponen | Posisi | Mulai | Dari | Digerakkan |
|---|---|---|---|---|
| Pelat dasar | (0,0,0) | 0.6 | (0,2.5,0) | – |
| 5 bantalan utama | x = −2.7, −1.2, 0, 1.2, 2.7 | 2.6 + i·0.25 | (0,3.2,0) | – |
| Poros engkol | (0, 1.75, 0) | 3.9 | (0,4.5,0) | ✓ (rot.x = θ) |
| 4 batang piston | (XS, 1.75, 0) | 5.4 + i·0.3 | (0,3.5,0) | ✓ |
| 4 piston | (XS, 2.75, 0) | 6.6 + i·0.25 | (0,3,0) | ✓ |
| Blok silinder | (0, 3.5, 0) | 7.9 | (0,3.5,0) | – |
| 4 liner | (XS, 3.5, 0) | 7.9 + i·0.07 | (0,3.5,0) | – |
| Kepala silinder | (0, 4.8, 0) | 9.2 | (0,3.5,0) | – |
| 8 klep | (XS, 4.42, ±0.3) | 10.4 + i·0.2 (+0.1 buang) | (0,2.5,0) | ✓ |
| 2 camshaft | (0, 5.45, ±0.3) | 11.6 (+0.3 buang) | (0,2.5,0) | ✓ (rot.x = θ/2) |
| Sprocket engkol | (3.15, 1.75, 0) | 12.8 | (2.5,0,0) | ✓ (rot.x = θ) |
| Sprocket cam | (3.15, 5.45, 0) | 13.0 | (2.5,0,0) | ✓ (rot.x = θ/2) |
| 4 busi | (XS, 4.6, 0) | 14.0 + i·0.15 | (0,3,0) | – |
| Flywheel | (−3.02, 1.75, 0) | 15.2 | (−3,0,0) | ✓ (rot.x = θ) |
| Pipa masuk/buang | (0,0,0) | 16.4 | (0,2.5,0) | – |

Bentuk tiap komponen (semua sudah final):
- **Pelat dasar**: slab `box(7.6,0.38,3.5)` kayu gelap y 0.35; atas `box(7.3,0.1,3.2)` kayu y 0.57; trim `box(7.72,0.07,3.62)` emas y 0.15; 4 kaki `cylY(0.2,0.16,goldDark,12)` di (±3.3, 0.08, ±1.35).
- **Bantalan**: shape (−0.5,0)→(0.5,0)→(0.5,1.15)→(0.22,1.15)→`absarc(0,1.15,0.22,0,π,true)`→(−0.5,1.15) close; extrude 0.3, bevel 0.025, translate z −0.15, `rotateY(π/2)`; y 0.58; 4 baut `cylY(0.075,0.09,steel,6)` di (±0.08, 1.16, ±0.34).
- **Engkol**: poros `cylX(0.16, 6.9, steel, 24)`; 4 throw `rotation.x = PHASE[i]`, pin `cylX(0.14,0.34,gold,18)` di (XS, R, 0); 2 web `box(0.15,1.45,0.34)` di x ±0.25 dari pin, y R/2; sayap penyeimbang busur `a0=1.08π`, `a1=1.92π`, jari 0.62 / 0.18 di pusat (0,−0.12), `fan(shape, 0.15)`; baut `cylX(0.06,0.06,dark,6)` di (XS±0.25, −0.52, ±0.3).
- **Batang piston**: web `box(0.075, L−0.1, 0.11)` oranye y L/2; 2 sayap `box(0.2, L−0.15, 0.05)` di z ±0.085; leher `box(0.16,0.3,0.16)` y 0.25; ujung besar `cylX(0.22,0.28,steel,20)` + garis tutup `cylX(0.225,0.02,dark,20)` y −0.09 + 2 baut `cylY(0.05,0.2,dark,6)` (0,−0.16,±0.13); ujung kecil `cylX(0.13,0.26,steel,18)` y L + bus `cylX(0.07,0.3,gold,14)` y L.
- **Piston**: badan `lathe([[0.001,-0.25],[0.3,-0.25],[0.34,-0.21],[0.34,0.25],[0.3,0.25],[0.26,0.2],[0.001,0.19]])` 32 seg (mahkota cekung); 2 alur `Torus(0.336,0.012,6,32)` gelap y 0.2, 0.08; 3 ring emas `Torus(0.345,0.026,8,32)` y 0.185, 0.065, −0.055 (rot.x π/2); pin `cylX(0.1,0.42,dark,16)` + 2 klip `Torus(0.11,0.02,6,20)` emas `rot.y = π/2` di x ±0.15.
- **Blok**: `box(4.6, 1.9, 1.5)` transparan, `outline(LINE_HI, 20)`, tanpa bayangan; 4 liner `CylinderGeometry(0.41,0.41,1.9,28,1,true)` merah transparan.
- **Kepala**: `box(4.6, 0.7, 1.5)` transparan, `outline(LINE_HI, 20)`, tanpa bayangan.
- **Klep**: sisi kiri biru (masuk), kanan merah (buang); poppet `lathe([[0.001,-0.1],[0.15,-0.1],[0.19,-0.06],[0.18,-0.01],[0.13,0.05],[0.07,0.1],[0.05,0.16],[0.05,0.95],[0.001,0.95]])` 24 seg; keeper `cylY(0.085,0.05,steelDark,12)` y 0.72; pegas `spring(0.125, 0.18, 0.6, 4.4, gold)`; topi `cylY(0.13,0.1,steelDark,16)` y 0.66. Simpan `{ g, cyl, side, base: g.userData.base.clone() }` — `base` harus diambil **setelah** `g.position.set(XS, 4.42, side*0.3)` dan `register`.
- **Camshaft**: kiri biru `center = 0.16`, kanan merah `center = 0.84`; poros `cylX(0.11, 6.6, steel, 16)`; 2 cincin `cylX(0.15,0.1,gold,16)` x ±2.95; 4 cuping group `rotation.x = (CYCLE0[i] − center) * 2π`. Cuping telur: `R0=0.19, RL=0.15, D=0.21, N=56`; untuk tiap `phi`: `dx=cos, dy=sin`, `b=-D*dy`, `disc=b*b-D*D+RL*RL`, kalau `disc>0` lalu `t1=b+sqrt(disc)` dan `r=max(r,t1)`; point `(dx*r, dy*r)`; extrude 0.24, translate z −0.12, `rotateY(π/2)`, `outline 60`; kunci `box(0.26,0.05,0.06,steelDark)` y 0.2; cuping di x = XS[i].
- **Sprocket** `makeSprocket(radius, teeth, spoked)`: hub `cylX(radius*0.32, 0.28, steel, 16)`; kalau `spoked` → rim `Torus(radius*0.84, radius*0.085, 8, 30)` emas `rot.y=π/2` + 5 jari `box(0.16, radius*1.55, radius*0.16)` emas `rotation.x = a` (a = i/5·2π + 0.3); kalau tidak → cakram `cylX(radius*0.82, 0.22, gold, 24)`; gigi: `tw = (2π·radius/teeth)·0.55`, `box(0.19, 0.16, tw)` di `(0, cos(a)·(radius+0.03), sin(a)·(radius+0.03))`, `rotation.x = a`. Cam: radius 0.66, 26 gigi, spoked. Engkol: radius 0.33, 13 gigi, cakram. `SPR_X = 3.15`.
- **Rantai**: kurva tertutup di bidang YZ (x = 3.15): busur atas (radius 0.66 di y 5.45) dari `2π−tA` ke `2π+tA` langkah 0.11, titik singgung `(yBot − a·R_CRANK, b·R_CRANK)` dengan `a = (0.66−0.33)/(5.45−1.75)`, `b = sqrt(1−a²)`, `tA = atan2(b,−a)`, lalu busur bawah (radius 0.33 di y 1.75) dari `tA+0.11` ke `2π−tA`. `CatmullRomCurve3(pts, true, 'centripetal')`. `InstancedMesh(BoxGeometry(0.15,0.13,0.155), toon(0xffffff), 72)`, warna selang-seling `0xcdd6e4`/`0x8b98ad`, `DynamicDrawUsage`. Tiap frame: `phase = (θ·0.33)/chainLen`, `u = (i/72 + phase) % 1`, `p = getPointAt(u)`, `tan = getTangentAt(u)`, dummy `rotation.set(atan2(-tan.y, tan.z), 0, 0)`. Tampil hanya `t >= 13.0`.
- **Busi**: logam `lathe([[0.001,-0.34],[0.055,-0.34],[0.055,-0.24],[0.085,-0.22],[0.085,-0.06],[0.001,-0.06]])` 20 seg + 2 ulir `Torus(0.055,0.012,6,18)` gelap y −0.31, −0.28; mur segi enam `cylY(0.115,0.13,gold,6)` y 0.025; isolator keramik putih berusuk `lathe([[0.001,0.09],[0.075,0.09],[0.095,0.15],[0.08,0.19],[0.095,0.24],[0.08,0.29],[0.095,0.34],[0.075,0.42],[0.06,0.5],[0.06,0.62],[0.001,0.62]])` 24 seg; terminal `cylY(0.045,0.16,steel,12)` y 0.68.
- **Flywheel**: hub `cylX(0.24,0.36,steelDark,20)`; rim `Torus(0.95,0.09,8,44)` steel `rot.y=π/2`; 5 jari `box(0.2,1.9,0.2)` `rotation.x = i/5·2π + 0.2`; 40 gigi `box(0.28,0.22,0.15)` di radius 1.13, `rotation.x = a`.
- **Pipa**: masuk biru `[[1.5,4.9,-0.66],[1.95,5.05,-0.92],[2.15,5.7,-1.0],[2.05,6.3,-1.0]]` r 0.22 + flange `Torus(0.24,0.05,8,24)` `rot.x=π/2` di ujung; buang oranye `[[1.45,4.5,0.72],[2.05,4.35,0.96],[2.32,3.5,1.02],[2.36,2.7,1.02]]` r 0.22 + flange di (2.36, 2.68, 1.02).

## 6. Ruang bakar, percikan, partikel

- Tekstur kilau `glowTexture()`: kanvas 128×128, gradien radial `(255,255,235,1)` → 0.25 `(255,190,90,0.9)` → 0.6 `(255,110,30,0.35)` → 1 `(255,80,0,0)`. Sprite tanpa `map` akan jadi kotak solid — selalu beri `CanvasTexture`.
- 4 ruang bakar: `CylinderGeometry(0.33,0.33,1,24,1,true)`, `MeshBasicMaterial 0xff8a2b`, additive, `DoubleSide`, `depthWrite:false`. Per frame: `pistonTop = pinY + 0.25`, `hgt = max(0.02, 4.45 − pistonTop)`, `scale.y = hgt`, `position.y = pistonTop + hgt/2`. Opacity `0.05 + glow*0.5`.
- 4 percikan: `Sprite(GLOW, 0xffc477)` additive di (XS[i], 4.45, 0), scale dasar 1.2 → `1.0 + glow*0.9`; opacity = `glow`.
- 4 gumpalan partikel: `THREE.Points`, 26 butir, `PointsMaterial 0xcfe4ff size 0.09`, posisi acak `{ u, ang, r: 0.06..0.32, w: 0.6..2.2 }`. Per frame: `cycle<0.5` → tampil putih-biru (`0xcfe4ff`); `0.5..0.6` → tampil oranye (`0xffa64d`) berputar lebih cepat; selain itu sembunyi. Hanya saat `t > 21`. `top = pistonTop + 0.1`, `range = 4.36 − top`; `ang = q.ang + t*q.w*(hot?4.2:1.3)`; `x = cos(ang)*r`, `y = top + u*range`, `z = sin(ang)*r`.

## 7. Kinematika (wajib benar)

```js
const a = theta + PHASE[i];
const pinY = CRANK_Y + R * Math.cos(a) + Math.sqrt(L*L - R*R*Math.sin(a)**2);
const crankPinY = CRANK_Y + R * Math.cos(a);
const crankPinZ = R * Math.sin(a);
pistons[i].position.set(XS[i], pinY, 0).add(pistons[i].userData.off);
rods[i].position.set(XS[i], crankPinY, crankPinZ).add(rods[i].userData.off);
rods[i].rotation.x = Math.atan2(-crankPinZ, pinY - crankPinY);

const cycle = ((theta / (Math.PI * 4) + CYCLE0[i]) % 1 + 1) % 1;
const firing = cycle > 0.5 && cycle < 0.56;          // kilatan busi
const intakeLift  = 0.17 * windowLift(cycle, 0.16, 0.34);
const exhaustLift = 0.17 * windowLift(cycle, 0.84, 0.34);
// klep: v.g.position.y = v.base.y - lift + v.g.userData.off.y;
```

`windowLift(cycle, c, w)`: `d = ((cycle − c + 0.5) mod 1) − 0.5`; `x = |d|/w`; hasil `x>=1 ? 0 : cos²(xπ/2)` (bump halus, bukan sinus mentah).

Rotasi: camshaft `θ/2`, engkol `θ`, sprocket engkol `θ`, sprocket cam `θ/2`, flywheel `θ`. `theta` selalu bertambah (jangan `-=`). Integrasi per frame di 4 sublangkah (`h = dt/4`) supaya kecepatan berubah mulus.

Siklus 0–1: `0–0.25` hisap, `0.25–0.5` kompresi, `0.5–0.75` bakar, `0.75–1` buang.

## 8. Timeline, teks, kecepatan

`STEPS` (t, label, anchor, sub singkat) — pakai gaya ini, ganti isi untuk topik lain:
0.6 BASE PLATE → 2.6 MAIN BEARINGS → 3.9 CRANKSHAFT → 5.4 CONNECTING RODS → 6.6 PISTONS → 7.9 CYLINDER BLOCK → 9.2 CYLINDER HEAD → 10.4 VALVES & SPRINGS → 11.6 CAMSHAFT → 12.8 TIMING CHAIN → 14.0 SPARK PLUGS → 15.2 FLYWHEEL → 16.4 INTAKE & EXHAUST. Anchor = titik 3D yang diproyeksikan (lihat tabel komponen; flywheel (−3.02, 2.0, 0.6), pipa (2.0, 5.2, 0.95), rantai (3.15, 4.4, 0.45)).

- `CUE_IGNITION = 17.6`, `RUN_START = 20.5`, `END_T = 40`, `CTA_T = 37.2`.
- `STROKES` (t, name, sub): 21 LANGKAH HISAP, 24 LANGKAH KOMPRESI, 27 LANGKAH BAKAR, 30 LANGKAH BUANG, 33 URUTAN BAKAR 1-3-4-2, 36 MESIN HIDUP.
- `CHAPTER_TAGS` (t, label chip): 21 HISAP, 24 KOMPRESI, 27 BAKAR, 30 BUANG, 33 URUTAN, 36 HIDUP.
- Semua narasi berbahasa Indonesia, kalimat pendek (muat 2–3 baris subtitle).

Kecepatan:
```js
const OMEGA_SLOW = Math.PI / 3;         // 1 siklus 4 langkah = 12 dtk (2 putaran)
const OMEGA_FAST = (Math.PI * 2) / 0.9; // mesin hidup ~1,1 putaran/dtk
function speedAt(time) {
  if (time < 21) return 0;
  if (time < 33) return OMEGA_SLOW;
  if (time < 36) return lerp(OMEGA_SLOW, OMEGA_FAST, (time - 33) / 3);
  return OMEGA_FAST;
}
```
Langkah 3 dtk per takaran → cocok dengan `STROKES` (21, 24, 27, 30).

## 9. Kamera

```js
const build = Math.min(1, t / 18);
let radius = 22.2 - 1.4 * build, az = 0.9 + 0.1 * Math.sin(t * 0.22), el = 0.3, ty = 3.0 + 0.15 * build;
if (t > 20.5) { const k = min(1, (t-20.5)/2);  radius=lerp(radius,20.4,k); az=lerp(az,0.58,k); el=lerp(el,0.27,k); ty=lerp(ty,3.2,k); }
if (t > 30)   { const k = min(1, (t-30)/6);    radius=lerp(radius,21.4,k); az=lerp(az,0.95,k); el=lerp(el,0.3,k);  ty=lerp(ty,3.05,k); }
camera.position.set(radius * cos(el) * sin(az), ty + radius * sin(el), radius * cos(el) * cos(az));
camera.lookAt(0, ty, 0);
```

FOV 38. Radius di bawah ~19 akan memotong mesin di potret; lebih baik perbesar radius daripada mengecilkan FOV.

## 10. Overlay (urutan gambar)

1. **Vignette** (canvas sekali buat): radial gradien pusat `(W/2, H*0.45)`, radius `H*0.22 → H*0.78`, `rgba(0,0,0,0)` → `rgba(8,5,18,0.55)`.
2. **Kartu judul** — `x 66, y 96, w 588, h 256`. `collapse = clamp((t − 3.4)/0.9, 0, 1)`, `scale = 1 − 0.45c`, `alpha = 1 − c`, `shiftY = −46c`; gambar pakai `save/translate(0, shiftY)/scale` di sekitar `(66, 96)`. Latar `#0d0a1c`, border emas `#e0a040` tebal 5 (inset 5), garis dalam `#5a4a7a` tebal 2 (inset 15). Tiga baris pixel font: `BUILD A` 38px `#f2ead8` y+92; `CAR ENGINE` 52px `#ff9a3c` y+164; `FROM SCRATCH` 22px `#b9aed6` y+222; x = cardX + 44. Efek ketik: `shown = floor((t − 0.15) * 16)` huruf, kursor blok `fillRect(x+w+4, y − size*0.75, size*0.5, size*0.85)`.
3. **Label komponen** — 1 label aktif saja per waktu: for `STEPS`, tampil selama `t` di `[s.t, next.t)` dengan alpha `min(1,(t−s.t)/0.35) * min(1, max(0,(next−t)/0.3))`; `next` = langkah berikutnya atau `CUE_IGNITION`. Proyeksikan anchor → `(x,y)`. Font `16px "Press Start 2P"`, padding 14, box tinggi 44. Posisi `bx = p.x + 70`, `by = p.y − 96`; kalau overflow kanan pindah ke kiri (`p.x − 70 − boxW`); clamp `bx` 18..W−18−boxW, `by` `max(t<4.4 ? 430 : 170, min(H − 360, by))`. Garis penunjuk emas 2.5 dari anchor ke sisi box terdekat; titik radius 6 `#ff9a3c` + border `#2a1e14` 2; box `#0d0a1c`, border `#e0a040` 3, garis dalam `rgba(90,74,122,0.85)` 1.5 inset 5, teks `#fff6e8`.
4. **Subtitle** — `700 31px` sans, tengah, wrap `W − 96` (= 624), line-height 40, `baseY = H − 300 − (baris−1)*40`; stroke hitam `rgba(0,0,0,0.9)` lebar 9 (`lineJoin: round`), fill `#fff`. Subtitle dari `STEPS` dan `STROKES` (alpha sama seperti label; `next` stroke = stroke berikutnya atau `CTA_T − 0.1`).
5. **Chip langkah** — `11px` pixel, gap 8, padding 10, tinggi 32, y 96, di tengah; tampil hanya `t` 21–36.6. Aktif: bg `#ff9a3c`, border `#ffe0a8`, teks `#1a1225`. Nonaktif: bg `rgba(13,10,28,0.78)`, border `rgba(224,160,64,0.45)`, teks `rgba(244,239,226,0.7)`.
6. **Bar progres** — 5px di `H−5`, putih 0.12, isi `#ff9a3c` sepanjang `t/40`.
7. **"IGNITION"** — `t` 17.6–20.0, alpha masuk 0.2 dtk dan keluar 0.4 dtk. Font `34px` pixel, tengah, box `w = tw+52, h 68` di `(W/2 − tw/2 − 26, H − 300 − 34)`, bg `#0d0a1c`, border `#e0a040` 3; teks `#ffb347`, `shadowColor #ff5a1f`, `shadowBlur 24`, di `(W/2, H−300)`.
8. **CTA** — mulai 37.2. `a = min(1,(t−37.2)/0.8) * min(1, max(0,(40.1−t)/0.6))`. Overlay gelap penuh `rgba(6,4,14,0.72)`. Box di tengah `y = H*0.46`: baris 1 `BUILD YOURS` 28px pixel `#f2ead8` (glow `#ff5a1f`, blur 16); baris 2 `satu file HTML, tanpa Blender` `600 24px` sans `rgba(244,239,226,0.82)` di y+46. Box `w = max(w1,w2)+56`, `h 124`, `by = y − 46`, bg `#0d0a1c`, border emas 3, garis dalam `rgba(90,74,122,0.85)` 1.5 inset 6.
9. **Fade akhir** — `t > 38.8`: hitam penuh dalam 1.2 dtk.

Font: `const PIXEL = '"Press Start 2P", monospace'`, `SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'`. Muat font sebelum frame pertama: `await document.fonts.load('16px "Press Start 2P"'); await document.fonts.ready;` dalam `try/catch` — kalau gagal tetap jalan dengan monospace.

## 11. Kontrol, rekam, simpan

`index.html` wajib punya: `#view` (kanvas), `#btnRestart`, `#btnPause`, `#btnRec`, `#status`, `#result[hidden]` berisi `#resultVideo`, `#dl`, `#openVideo`, `#shareBtn`, `#copyLink`, `#closeResult`, `#linkNote`. Jangan lupa CSS `#result[hidden]{display:none}` karena `display:flex` menimpa atribut `hidden`. Tambah handler `window.addEventListener('error', e => status.textContent = 'Error: ' + e.message)`.

Import map: `three → https://unpkg.com/three@0.160.0/build/three.module.js`, `three/addons/ → https://unpkg.com/three@0.160.0/examples/jsm/`. Font `Press Start 2P` dari Google Fonts. `main.js` dimuat sebagai module.

- **Ulangi**: `t = 0; theta = 0; paused = false;` teks tombol `Jeda`; sembunyikan semua `entrances`, `off = 0`, `position = base + from`; `chain.visible = false`. Nonaktif saat merekam.
- **Jeda**: toggle `paused`, teks `Jeda` ↔ `Lanjut`. Saat `t >= 40`, `paused = true` otomatis (video berhenti di layar hitam — itulah akhir video).
- **Rekam**: `view.captureStream(30)` + `MediaRecorder`. Pilih MIME berurutan: `video/mp4;codecs=avc1.42E01E`, `video/mp4`, `video/webm;codecs=vp9`, `video/webm;codecs=vp8`, `video/webm`; `videoBitsPerSecond: 6_000_000`. Saat mulai, panggil `restart()` lalu `recorder.start()`; saat `t >= 40`, `stopRecording()`.
- **Saat stop**: `blob = new Blob(chunks, { type: mime.split(';')[0] })`, simpan `lastBlob`, `URL.createObjectURL`, isi `resultVideo.src`, `dl.href/download`, `openVideo.href`, `openVideo.removeAttribute('target')` (supaya link mengunduh, bukan membuka tab), tampilkan `shareBtn`, sembunyikan `copyLink`, tampilkan `#result`.
- **Bagikan/Simpan** (`shareBtn`): `new File([lastBlob], 'mesin-mobil.' + ext, { type })`; kalau `navigator.canShare({ files: [file] })` → `await navigator.share({ files: [file], title: 'Mesin Mobil 3D' })`. Ini jalan terbaik di iPhone/Safari (blob `<a download>` sering diam saja di iOS). Kalau tidak didukung → buka URL unggahan di tab baru.
- **Unggah opsional** (`uploadVideo`): `POST /api/video` dengan `body: blob`, `content-type: blob.type`. Harapkan **JSON** `{ url, dl, bytes }` (`content-type` harus berisi `json` — kalau dapat HTML berarti server tidak aktif). Kalau sukses: `dl.href = info.dl` dan `dl.removeAttribute('download')`, `openVideo.href = info.url` + `target="_blank"`, tampilkan `copyLink`, `linkNote` menjelaskan bahwa link berlaku selama server hidup. Kalau gagal: fallback ke blob.
- **Server** (`server.js`, tanpa dependensi): `/healthz` → `{ ok: true, videos }`; `POST /api/video` menyimpan video di `Map` memori, maks 120 MB (`text/plain`/raw body), balas `{ url: '/v/<id>/mesin-mobil.mp4', dl: '...?dl=1', bytes }`; `GET /v/:id/...` dengan `Content-Disposition` (`attachment` kalau `?dl`), dukungan `Range` (206/416), `accept-ranges: bytes`, `cache-control: no-store`; file statis dari root dengan MIME map; listen `0.0.0.0:${PORT || 8080}`. `Dockerfile`: `FROM node:22-slim`, `WORKDIR /app`, `COPY . .`, `ENV PORT=8080`, `EXPOSE 8080`, `CMD ["node", "server.js"]`. Video hilang saat server restart.
- **Penting soal pratinjau**: pratinjau statis tidak menjalankan `server.js`. Cek dengan `fetch('/healthz').then(r => r.text())` — kalau jawabannya HTML "Site not found", server tidak aktif dan tombol unduh-link tidak muncul; tombol **Bagikan / Simpan** tetap jalan dengan blob. Link unduh sungguhan baru ada kalau repo terhubung ke GitHub dan Dockerfile ikut ter-build.

## 12. Jebakan yang sudah pernah kena (jangan diulang)

- Sprite tanpa `map` → kotak solid. Selalu `CanvasTexture` gradien.
- `update()` yang menimpa `position` membuat part masuk melompat/berhenti salah tempat. Selalu `base + off`; simpan `base` **setelah** posisi akhir diset, sebelum `register`.
- Part "melayang" (camshaft, flywheel, sprocket, klep) → offset `register` tidak diterapkan; cara di atas menyelesaikannya.
- `base` klep diambil sebelum offset → ambil `g.userData.base.clone()` setelah `g.position.set(...)` dan `register(...)`.
- `theta -=` → salah arah; selalu bertambah.
- Kamera terlalu dekat → mesin terpotong; radius ≥ 20, FOV 38.
- `requestAnimationFrame` berhenti di background; jangan andalkan `dt` besar → `dt = Math.min(0.05, (now − last)/1000)`.
- Font pixel belum dimuat → judul jatuh ke monospace; tunggu `document.fonts.load/ready` sebelum frame pertama.
- `?t=18` tidak sampai ke kode di FreeMilk (query string dibuang). Untuk melompat ke detik tertentu pakai hook `window.__engine(n)` (lihat di bawah).
- Blok/kepala transparan tidak perlu bayangan (`castShadow = false`) dan jangan beri `depthWrite`; kalau tidak, liner dan piston di dalamnya hilang.
- Jangan `RoomEnvironment`/PMREM/tone mapping bersama toon — warna jadi abu-abu dan gradasi toon rusak.
- Jangan pakai `MeshStandardMaterial` (PBR) — hasil terlihat plastik, bukan gaya video referensi.
- Rekaman tidak bisa diuji hanya dari kode: `captureStream`/`MediaRecorder` perlu browser sungguhan (dan hanya ada di klien).

## 13. Cara memverifikasi tanpa membuka konsol

Sisipkan di akhir `main.js`:

```js
window.__engine = (time) => {
  const target = Math.min(Math.max(0, time ?? t), END_T - 0.2);
  t = 0; theta = 0;
  const step = 1 / 60;
  for (let s = 0; s < target; s += step) {
    t = s;
    const h = step / 4;
    for (let k = 0; k < 4; k++) theta += speedAt(s + h * k) * h;
    update(step);
  }
  t = target; update(0); renderOnce();
  const p = (o) => { const v = new THREE.Vector3(); o.getWorldPosition(v); return [Math.round(v.x*100)/100, Math.round(v.y*100)/100, Math.round(v.z*100)/100]; };
  return { t, basePlate: p(basePlate), bear0: p(bearings[0]), crank: p(crank), rod0: p(rods[0]), piston0: p(pistons[0]),
    block: p(block), head: p(head), valve0: p(valves[0].g), cam0: p(cams[0].g), camSprocket: p(camSprocket),
    crankSprocket: p(crankSprocket), plug0: p(plugs[0]), flywheel: p(flywheel), pipes: p(pipes) };
};
```

Fungsi ini juga harus memanggil `renderOnce()` (update → camera → render → drawImage → overlay) supaya tangkapan layar pada detik itu benar. Periksa:
- `__engine(10)` — semua part tahap awal di tempatnya, belum ada yang menumpuk.
- `__engine(19)` — semua part terpasang: `bear0.y ≈ 0.58`, `piston0.y` antara 2.3–3.3, `cam0.y ≈ 5.45`, `flywheel.x ≈ −3.02`, `block.y ≈ 3.5`, `head.y ≈ 4.8`.
- `__engine(26)` — mesin berjalan: `piston0.y` berubah sesuai rumus, `crankshaft` berputar, partikel tampil.
- `__engine(30)` / `__engine(38)` — langkah buang / penutup.
- Cek visual: 13 part masuk urut, garis tepi ada, judul mengecil di 3.4, chip di 21–36.6, CTA di 37.2, layar hitam mulai 38.8.

## 14. Adaptasi ke topik lain

- **Semua varian** (motor, mobil, 2-tak, diesel, Wankel, V, boxer, radial, listrik, jet, uap, roket, gearbox, baterai, dst.) ada di [VARIAN.md](VARIAN.md): tabel keluarga, rumus `PHASE`/`CYCLE0`, kinematika 3D universal untuk V/radial/boxer, daftar part yang diganti, template teks, dan prompt siap pakai.
- **Daftar gaya visual** (26 gaya: cel-shaded, x-ray neon, blueprint, exploded, retro pixel, cyberpunk, isometric, PBR studio, potongan ensiklopedia, diorama, ukiran tinta, kertas berlapis, termografi, krom monokrom, stop motion, komik halftone, jalur tenaga, dokumenter mekanik realistis, dll.) ada di [GAYA.md](GAYA.md). Kode + angka: `resep/09-gaya-parameter.md`; demo: `gaya-demo.html` (1–15) dan `studio.html` (16–26). AI tinggal memilih nomor gaya dan menerapkan perubahannya.
- **Konsep latar & panggung** (24 latar: 1–14 lama + 15 studio cyclorama, 16 pit balap, 17 pelabuhan fajar, 18 bengkel kereta, 19 sawah pagi, 20 tambang terbuka, 21 ruang turbin, 22 galeri marmer, 23 tundra salju, 24 dermaga lepas pantai) ada di [PANGGUNG.md](PANGGUNG.md): 10 model alas (`A–D` lama + `E` cakram bertingkat, `F` lift gunting, `G` pelat lapangan, `H` rel servis, `I` kisi modular, `J` podium heksagonal) + angka warna/cahaya/kamera/properti per konsep.
- **Standar anti-AI slop** ada di [anti-slop/MASTER.md](anti-slop/MASTER.md): hard fail, akurasi mekanis, material per fungsi, shot list, checklist verifikasi, dan rubrik 100. Baca sebelum menyatakan video selesai.
- **Konsep instalasi** (babak ke-4: bodi mesin besar muncul, mesin masuk ke *bay*, lalu bodi bekerja) ada di [INSTALASI.md](INSTALASI.md): timeline 56 dtk / 40 dtk, `engineRoot` + `bodyRoot`, aturan skala `BAY`, angka bay untuk 16 mesin, kamera, overlay, verifikasi, dan jebakan.
- **Katalog mesin per bidang** (alat berat pertambangan, mesin pertanian, perkakas konvensional, produksi manufaktur, perkebunan, rumah tangga, medis, pengolahan lingkungan) ada di [DAFTAR-MESIN.md](DAFTAR-MESIN.md): nama mesin, bagian yang digambar, dan gerakan kuncinya.
- **Angka konkret semua mesin** ada di folder [resep/](resep/00-KERANGKA.md): `00-KERANGKA.md` (konvensi & notasi), `01-tambang.md` … `08-lingkungan.md` (part, posisi, gerakan, langkah, cek), dan `09-gaya-parameter.md` (angka tiap gaya visual). Baca kerangka dulu sebelum memakai file bidang.
- Ganti `STEPS`, `STROKES`, `CHAPTER_TAGS`, `TITLE_LINES`, `CTA` → topik baru (gearbox, baterai lithium, roller coaster, dsb.). Judul kartu memakai 3 baris, huruf ±27 total supaya efek ketik pas.
- Gearbox: 2 roda gigi dengan jumlah gigi berbeda, rasio putaran berbalik, material kuningan; pakai `makeSprocket` sebagai dasar gigi.
- Baterai: lempeng anoda–katoda–separator, aliran ion sebagai `Points` (pola sama seperti partikel campuran), elektron di kabel sebagai `Points` kecil.
- Kamera & overlay tidak perlu diubah selama durasi tetap ~40 dtk dan aspek 9:16.

## Checklist penerimaan
- [ ] 13 komponen masuk berurutan, tidak ada yang menumpuk atau melayang, tidak ada yang muncul sebelum waktunya.
- [ ] `theta` = 0 sebelum 21 dtk; piston mengikuti `CRANK_Y + R·cos a + √(L² − R²·sin²a)`.
- [ ] Klep hanya membuka di siklusnya (masuk 0.16, buang 0.84), busi hanya menyala di `cycle` 0.50–0.56, partikel putih-biru → oranye → hilang.
- [ ] Rantai muncul ≥ 13 dtk dan bergerak sinkron; camshaft/sprocket cam = setengah putaran engkol; sprocket engkol & flywheel searah engkol.
- [ ] Blok dan kepala transparan; piston dan liner terlihat; liner merah samar ada.
- [ ] Judul mengecil & naik di 3.4 dtk; label komponen tidak menimpa judul atau kartu; chip hanya 21–36.6; IGNITION 17.6; CTA 37.2; fade 38.8–40.
- [ ] Subtitle Indonesia terbaca (stroke hitam), berganti tiap langkah; baris terakhir sebelum CTA.
- [ ] Rekam → ulang otomatis → berhenti di 40 dtk → kartu hasil dengan video; Bagikan/Simpan jalan di iOS; tombol Unduh jatuh ke blob kalau server tidak aktif.
- [ ] Tidak ada error di `#status`; `window.__engine(19)` mengembalikan koordinat yang masuk akal.
- [ ] Gaya sesuai referensi: latar ungu + grid + dial cokelat, alas kayu beraksen emas, toon + outline, bukan PBR/plastik.
