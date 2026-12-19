# Kerangka Angka — cara membaca semua resep di folder `resep/`

Folder ini berisi **angka konkret** untuk setiap mesin di [DAFTAR-MESIN.md](../DAFTAR-MESIN.md), supaya AI Anda tidak menebak ukuran, posisi, atau gerakan. Resep dasar (kanvas, material toon, overlay, rekam) tetap dari [SKILL.md](../SKILL.md); pilih gaya visual di [GAYA.md](../GAYA.md) dan pakai **kode** di [resep/09-gaya-parameter.md](09-gaya-parameter.md).

| File | Isi |
|---|---|
| `00-KERANGKA.md` | Konvensi, notasi, helper, contoh lengkap (baca dulu) |
| `01-tambang.md` | 20 mesin alat berat pertambangan |
| `02-pertanian.md` | 18 mesin pertanian |
| `03-perkakas.md` | 24 mesin perkakas konvensional |
| `04-manufaktur.md` | 35 mesin produksi manufaktur |
| `05-perkebunan.md` | 28 proses/mesin perkebunan |
| `06-rumahtangga.md` | 30 mesin rumah tangga |
| `07-medis.md` | 27 mesin medis & kesehatan |
| `08-lingkungan.md` | 26 mesin pengolahan lingkungan |
| `09-gaya-parameter.md` | Kode + angka 15 gaya visual (siap salin) |
| `10-part-tambahan.md` | Aturan perakitan padat (18–32 langkah) + daftar part pengisi per bidang |

Total: **208 mesin** (20 + 18 + 24 + 35 + 28 + 30 + 27 + 26).

---

## 1. Konvensi koordinat (wajib sama untuk semua mesin)

- **Y ke atas**, tanah/lantai di `y = 0`. **X** = sumbu panjang mesin (kiri–kanan layar). **Z** = kedalaman, **+Z menghadap kamera**.
- Mesin berpusat di `(0, 0, 0)` pada bidang tanah.
- **1 unit ≈ 1 m** (untuk mesin kecil pakai `skala` di entri, mis. `skala .4` artinya semua angka dikali 0,4).
- Kamera: `az`, `el` (radian), `r` (radius), `ty` (tinggi target). Pakai pola `updateCamera()` SKILL.md dengan angka `cam` di entri.
- Semua angka di entri adalah **satuan unit** di atas, bukan piksel.
- **Semua koordinat di resep = posisi absolut di dunia pada `θ = 0`** (pose istirahat). Berlaku juga untuk part `[dari:induk]` — jangan dikurangi posisi induk dengan tangan; pakai `attach()`.

## 2. Notasi ringkas

```
### <ID> · <Nama>
cam r<radius>·el<elevasi>·ty<tinggi target> | bbox <lebar×tinggi×dalam> | skala <k; boleh kosong>
P: <daftar part>
G: <persamaan gerak>
S: <langkah perakitan, dipisah →>
K: <chapter saat berjalan, dipisah →>
V: <cek numerik>
```

**Part**: `nama geo(ukuran)@(x,y,z) warna [rot] [dari:induk] [pivot…] [hyd]`

- `geo`: `box(w,h,d)` · `cylY(r,h)` sumbu Y · `cylX(r,h)` sumbu X · `cylZ(r,h)` sumbu Z · `tor(R,tube)` cincin di bidang XZ (rotasi default) · `sph(r)` · `cone(r1,r2,h)` · `lathe(profil)` · `plane(w,d)`
- `@(x,y,z)` = posisi **pusat** part di dunia pada `θ = 0`.
- `warna` = token palet: `wood woodD woodDeep gold goldD steel steelD steelL piston red blue orange white dark` atau `#rrggbb`.
- `N×` = part diulang N kali. `±` pada koordinat = kedua tanda. Bila keduanya ada, N = hasil kali jumlah `±` dan sebarannya berurutan (mis. `4×cylZ(.78,.62)@(±1.65,.78,±1.05)` = 4 part di `(+1.65,…,+1.05)`, `(+1.65,…,-1.05)`, `(-1.65,…,+1.05)`, `(-1.65,…,-1.05)`).
- `[rot]`: `rx/ry/rz` + sudut **derajat** = pose saat `θ = 0`. Untuk part `[dari:]`, rotasi ini **relatif terhadap induk** (sudut dunia = jumlah rotasi sepanjang rantai induk).
- `[dari:induk]` = part menjadi anak grup `induk` (atau grup pivot induk bila induk punya `[pivot:…]`) → ikut bergerak saat induk berputar. Posisi lokal dihitung `attach()` (helper 7), bukan manual.
- `[pivot]` (tanpa angka) = part berputar pada pusatnya sendiri (default).
- `[pivot:px,py,pz]` = poros rotasi digeser `(px,py,pz)` dari pusat part, **dalam satuan lokal part sebelum rotasi awal**. Untuk lengan (boom/stick) pakai ujung akar (mis. `-1.3` untuk batang panjang 2,6). `pivotAt()` membuat grup bernama sama; rotasi di `G:` diterapkan ke grup itu; anak memakai `[dari:<nama>]`.
- `[hyd]` = posisi & rotasi part diisi oleh `hydraulic()` setiap frame (silinder hidrolik). Geometri dibuat dengan **tinggi 1** (`CylinderGeometry(r, r, 1, 16)`) supaya bisa di-scale ke panjang A–B; angka `h` di `cylY(r,h)` hanya panjang istirahat.

**Gerak** (`G:`): persamaan JS, `θ` = sudut utama (radian, naik terus), `t` = detik.

- Rotasi: `nama.rotation.<x|y|z> = …` **mengganti** pose awal; nilai pada `θ = 0` harus sama dengan `[rot]`. Bila ingin menambah dari pose awal, tulis `nama.rotation.z += …`.
- Untuk part `[dari:]`, rotasi di `G:` adalah **relatif terhadap induk**.
- Hidrolik: lihat helper 9–10 (`attachPoint` + `hydraulic`).
- Slider-crank: `slider(R, L, θ)` (helper 1). Aliran/partikel: `flow()` (helper 4).

**Waktu** (`S:`/`K:`): default 40 detik seperti SKILL.md: perakitan 0–17.6, IGNITION 17.6–20.5, jalan 20.5–33 (lambat, 1 siklus = 12 dtk), cepat 33–36, hidup 36–40. Kalau entri punya `durasi` sendiri, pakai itu.

## 3. Palet & material

Dari SKILL.md (toon 4 tingkat + outline `EdgesGeometry`). Token warna:

| Token | Hex | Token | Hex |
|---|---|---|---|
| wood | `#c4713c` | red | `#d6503e` |
| woodD | `#9c552c` | blue | `#3f78d8` |
| woodDeep | `#6d3a20` | orange | `#c9762f` |
| gold | `#e2b24a` | white | `#eef2f8` |
| goldD | `#b98632` | dark | `#3f4a5e` |
| steel | `#93a3bd` | piston | `#cbd4e2` |
| steelD | `#6f7e97` | steelL | `#c6d0e0` |

Transparan: `block` steel 0.30 · `head` steelL 0.36 · `liner` red 0.13.

## 4. Helper yang dipakai di semua resep

```js
const TAU = Math.PI * 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// 1) slider-crank: y pin piston untuk R (engkol), L (batang), sudut engkol
const slider = (R, L, a) => R * Math.cos(a) + Math.sqrt(L * L - R * R * Math.sin(a) ** 2);

// 2) ram sine: gerak bolak-balik halus 0..1
const ram = (a) => (Math.sin(a) + 1) / 2;

// 3) partikel fluida: n titik di sepanjang kurva, u = fraksi 0..1
function flow(curve, u, n, arr, phase = 0) {
  for (let i = 0; i < n; i++) {
    const p = curve.getPointAt((u + i / n + phase) % 1);
    arr.setXYZ(i, p.x, p.y, p.z);
  }
  arr.needsUpdate = true;
}

// 4) belt/rantai: link bergerak sepanjang kurva tertutup (pola sama dengan rantai SKILL.md)
const linkU = (i, n, len, speed, theta) => ((i / n) + (theta * speed) / len) % 1;

// 5) baling-baling / impeller: n bilah box tipis berputar bersama poros
function blades(n, len, w, mat, parent) {
  for (let i = 0; i < n; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(len, w, 0.06), mat);
    b.position.set(Math.cos(i / n * TAU) * len / 2, 0, Math.sin(i / n * TAU) * len / 2);
    b.rotation.set(0, i / n * TAU, 0.35 * (i % 2 ? 1 : -1));
    parent.add(b);
  }
}

// 6) roda gigi cepat: pakai makeSprocket dari SKILL.md; jumlah gigi = gigi pada entri

// 7) pasang anak [dari:induk]. Koordinat di resep SELALU absolut dunia pada θ=0.
//    Panggil setelah part induk dipasang (posisi + rotasi awal) dan scene.updateMatrixWorld(true).
function attach(parent, mesh, x, y, z) {
  parent.updateWorldMatrix(true, false);
  mesh.position.copy(parent.worldToLocal(V3(x, y, z)));
  parent.add(mesh);
  return mesh;
}

// 8) poros rotasi digeser [pivot:px,py,pz]; mengembalikan GRUP pivot (pakai grup ini di G:)
function pivotAt(mesh, px, py, pz) {
  const parent = mesh.parent;
  const rot0 = mesh.quaternion.clone();
  const g = new THREE.Group();
  g.position.copy(mesh.position).add(V3(px, py, pz).applyQuaternion(rot0));
  g.quaternion.copy(rot0);
  mesh.quaternion.identity();
  mesh.position.set(-px, -py, -pz);
  parent.add(g);
  g.add(mesh);
  return g;
}

// 9) titik sambung silinder: resep memberi koordinat dunia pada θ=0; simpan versi lokal induk
function attachPoint(obj, wx, wy, wz) {
  obj.updateWorldMatrix(true, false);
  return obj.worldToLocal(V3(wx, wy, wz));
}

// 10) silinder hidrolik A→B. Mesh dibuat dengan tinggi 1, lalu di-scale.
const _up = new THREE.Vector3(0, 1, 0);
function hydraulic(mesh, A, B) {
  const dir = B.clone().sub(A);
  const len = dir.length();
  mesh.position.copy(A).add(B).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(_up, dir.normalize());
  mesh.scale.set(1, len, 1);
}
// tiap frame, setelah rotasi induk diubah:
//   scene.updateMatrixWorld(true);
//   hydraulic(cylBoom, ptA.clone().applyMatrix4(house.matrixWorld), ptB.clone().applyMatrix4(boom.matrixWorld));
```

## 5. Contoh lengkap (pola untuk semua entri)

```
### T-01 · Excavator hidrolik
cam r16·el.22·ty2.1 | bbox 5.6×4.8×2.6
P: trackL trackR box(3.4,.5,.7)@(0,.25,±1.0) dark
   frame box(2.4,.35,1.6)@(-.2,.72,0) steel
   slew cylY(.85,.2)@(-.2,.95,0) gold
   house box(2.2,1.0,1.5)@(-.3,1.52,0) gold [pivot]
   cab box(1.0,.95,.9)@(-1.05,1.75,.45) blue [dari:house]
   counterweight box(.8,1.0,1.4)@(-1.75,1.5,0) woodDeep [dari:house]
   boom box(2.6,.32,.34)@(1.615,2.695,0) gold rz35 [dari:house] [pivot:-1.3,0,0]
   stick box(1.8,.28,.3)@(3.06,2.625,0) gold rz-100 [dari:boom] [pivot:-.9,0,0]
   bucket box(.95,.85,.85)@(3.79,1.6,0) red [dari:stick] [pivot:-.45,.25,0]
   cylBoom cylY(.13,1)@(0,0,0) white [hyd]      // A (0.15,1.05,0) di frame → B (1.73,2.53,0) di boom
   cylStick cylY(.11,1)@(0,0,0) white [hyd]     // A (1.85,3.06,0) di boom  → B (2.98,3.14,0) di stick
   cylBucket cylY(.09,1)@(0,0,0) white [hyd]    // A (3.36,2.32,0) di stick → B (3.49,1.85,0) di bucket
   pile box(3.0,.6,2.2)@(4.2,.3,0) woodD
G: slew = θ*.5; house.rotation.y = slew
   boom.rotation.z   =  0.611 + 0.20*(Math.sin(slew+0.4) - Math.sin(0.4))
   stick.rotation.z  = -1.745 + 0.35*(Math.sin(slew-0.5) - Math.sin(-0.5))
   bucket.rotation.z =  1.134 + 0.70*(Math.sin(slew-1.2) - Math.sin(-1.2))
   // hidrolik: A/B = attachPoint(...) → applyMatrix4(induk.matrixWorld) → hydraulic()
   track: 14 link box(.22,.12,.7) per sisi, u = linkU(i,14,7,1.0,θ)
S: TRACK & FRAME → SLEW RING → HOUSE & CAB → BOOM → STICK → BUCKET → HYDRAULIC CYLINDERS
K: TRACK DRIVE → SLEW → LIFT → DIG → DUMP
V: pada θ=0 pusat boom ≈ (1.62,2.70), stick ≈ (3.06,2.63), bucket ≈ (3.79,1.60) (toleransi .05);
   bucket.y ≥ 0.9; tidak ada part di y<0
```

Cara membaca contoh itu:
- `boom @(1.615,2.695,0) [dari:house]` = saat `θ=0` boom berada di koordinat dunia itu, tetapi **menempel** ke house. `attach()` mengubahnya jadi lokal house. Saat house berputar, boom ikut.
- `rz35` boom = 35° relatif house (rotasi lokal). `rz-100` stick = relatif boom; sudut dunia stick = 35° + (−100°) = −65°. `rz0` bucket relatif stick = 65° di dunia.
- Angka di `G:` dibuat supaya pada `slew = 0` hasilnya sama dengan pose awal (0.611 rad = 35°, −1.745 rad = −100°, 1.134 rad = 65°), jadi tidak ada lonjakan di frame pertama.
- Titik sambung hidrolik ditulis dalam koordinat dunia pada `θ = 0`; `attachPoint()` menyimpannya sebagai titik lokal induk supaya ikut bergerak.

Tambahkan `T:` bila judul tidak memakai pola `['BUILD A', '<MESIN>', 'FROM SCRATCH']`.

## 6. Yang wajib dilakukan AI setelah membaca entri

1. Salin kerangka SKILL.md (kanvas 720×1280, `preserveDrawingBuffer`, loop 5 langkah, overlay, Rekam).
2. Terapkan gaya dari GAYA.md + kode di `resep/09-gaya-parameter.md`.
3. Buat part sesuai `P:` di koordinat absolut. Untuk `[dari:induk]` panggil `attach()`; untuk `[pivot:…]` bungkus dengan `pivotAt()` **sebelum** `attach()` anak-anaknya; `userData.base` diset **setelah** posisi akhir diset (jebakan SKILL.md bagian 12).
4. Terapkan `G:` di `update()`. Rotasi anak = rotasi lokal. Jangan menimpa `position` part yang digerakkan.
5. Isi `STEPS`/`STROKES`/`CHAPTER_TAGS` dari `S:`/`K:`; kalau jumlah langkah beda, bagi rata di rentang 0.6–16.4 dan 21–36.
6. Tulis hook `window.__mesin(t)` yang mengembalikan posisi kunci + jalankan cek `V:`.
7. Pastikan tidak ada part di bawah `y = 0` (kecuali pit/dasar), dan tidak ada part yang melayang di t = 19.
8. **Perakitan padat**: jadikan **18–32 langkah** dengan memecah part besar (badan → baut → paking → tutup → selang → label) dan menambah part pengisi khas bidang — daftar + rumus waktunya di [10-part-tambahan.md](10-part-tambahan.md).

### Jebakan yang paling sering terjadi di resep ini

| Salah | Akibat | Benar |
|---|---|---|
| Menganggap koordinat `[dari:induk]` relatif | anak bergeser 2× posisi induk | `attach()` (helper 7) — resep selalu absolut |
| Rotasi anak ditulis sebagai sudut dunia | lengan menukik/terbalik | rotasi di `G:` = lokal; sudut dunia = jumlah rantai |
| Nilai `G:` pada `θ=0` ≠ `[rot]` | part melonjak di frame pertama | kurangi nilai `sin` pada `θ=0` (lihat contoh) |
| `[pivot:-1.3,0,0]` diabaikan | lengan berputar di tengah, akar lepas | `pivotAt()` lalu rotasi pada grup hasilnya |
| Hidrolik memakai koordinat dunia tetap | silinder lepas dari sambungan | `attachPoint()` + `applyMatrix4(induk.matrixWorld)` |
| Mesh silinder `[hyd]` dibuat dengan tinggi `h` dari resep | panjang tidak berubah | tinggi 1, `scale.y = len` |
| Part induk dipasang setelah anak | `attach()` salah acuan | urutan: induk → pivot → anak |

### Cek cepat bahwa penerapan benar

- Posisi part pada `θ = 0` harus **sama dengan angka `P:`** (toleransi ±0.05). Ini menangkap hampir semua kesalahan `attach`/pivot.
- Pada `θ = 2π` (atau `4π` untuk 4-tak) semua part yang digerakkan kembali ke posisi awal.
- Tidak ada part yang berpindah lebih jauh dari `bbox` entri.
