# Kerangka Angka — cara membaca semua resep di folder `resep/`

Folder ini berisi **angka konkret** untuk setiap mesin di [DAFTAR-MESIN.md](../DAFTAR-MESIN.md), supaya AI Anda tidak menebak ukuran, posisi, atau gerakan. Resep dasar (kanvas, material toon, overlay, rekam) tetap dari [SKILL.md](../SKILL.md); pilih gaya visual di [GAYA.md](../GAYA.md) dan pakai parameter angkanya di [resep/09-gaya-parameter.md](09-gaya-parameter.md).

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
| `09-gaya-parameter.md` | Angka konkret 15 gaya visual |

Total: **208 mesin** (20 + 18 + 24 + 35 + 28 + 30 + 27 + 26).

---

## 1. Konvensi koordinat (wajib sama untuk semua mesin)

- **Y ke atas**, tanah/lantai di `y = 0`. **X** = sumbu panjang mesin (kiri–kanan layar). **Z** = kedalaman, **+Z menghadap kamera**.
- Mesin berpusat di `(0, 0, 0)` pada bidang tanah.
- **1 unit ≈ 1 m** (untuk mesin kecil pakai `skala` di entri, mis. `skala .4` artinya semua angka dikali 0,4).
- Kamera: `az`, `el` (radian), `r` (radius), `ty` (tinggi target). Pakai pola `updateCamera()` SKILL.md dengan angka `cam` di entri.
- Semua angka di entri adalah **satuan unit** di atas, bukan piksel.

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

**Part**: `nama geo(ukuran)@(x,y,z) warna [rot] [dari:induk]`

- `geo`: `box(w,h,d)` · `cylY(r,h)` sumbu Y · `cylX(r,h)` sumbu X · `cylZ(r,h)` sumbu Z · `tor(R,tube)` cincin di bidang XZ (rotasi default) · `sph(r)` · `cone(r1,r2,h)` · `lathe(profil)` · `plane(w,d)`
- `@(x,y,z)` = posisi **pusat** part (atau posisi pivot bila part punya `[pivot]`).
- `warna` = token palet: `wood woodD woodDeep gold goldD steel steelD steelL piston red blue orange white dark` atau `#rrggbb`.
- `[rot]`: `rx/ry/rz` plus sudut derajat, mis. `rz-30`.
- `[dari:induk]` = part anak dari grup induk; koordinat relatif ke induk.
- `[pivot]` = titik poros part yang diputar/digeser (default = posisi part).

**Gerak** (`G:`): persamaan JS, `θ` = sudut utama (radian, naik terus), `t` = detik.

- Rotasi grup: `nama.rotation.<x|y|z> = ...`
- Hidrolik teleskopik: `cylLen = ...` lalu `piston.position = base + arah * cylLen`
- Slider-crank: pakai `slider(R, L, θ)` dari bagian 4
- Aliran fluida/partikel: pakai `flow(curve, u, n)` dari bagian 4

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
// 1) slider-crank: y pin piston untuk R (engkol), L (batang), sudut engkol
const slider = (R, L, a) => R * Math.cos(a) + Math.sqrt(L * L - R * R * Math.sin(a) ** 2);
// 2) panjang silinder hidrolik antara dua titik (dipakai untuk batang teleskopik)
const cylLen = (A, B) => A.distanceTo(B);
// 3) ram sine: gerak bolak-balik halus 0..1
const ram = (a) => (Math.sin(a) + 1) / 2;
// 4) partikel fluida: n titik di sepanjang kurva, u = fraksi 0..1
function flow(curve, u, n, arr, phase = 0) {
  for (let i = 0; i < n; i++) {
    const p = curve.getPointAt((u + i / n + phase) % 1);
    arr.setXYZ(i, p.x, p.y, p.z);
  }
  arr.needsUpdate = true;
}
// 5) belt/rantai: link bergerak sepanjang kurva tertutup (pola sama dengan rantai SKILL.md)
const linkU = (i, n, len, speed, theta) => ((i / n) + (theta * speed) / len) % 1;
// 6) baling-baling / impeller: n bilah box tipis berputar bersama poros
function blades(n, len, w, mat, parent, axis = 'y') {
  for (let i = 0; i < n; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(len, w, 0.06), mat);
    b.position.set(Math.cos(i / n * TAU) * len / 2, 0, Math.sin(i / n * TAU) * len / 2);
    b.rotation.set(0, i / n * TAU, 0.35 * (i % 2 ? 1 : -1));
    parent.add(b);
  }
}
// 7) roda gigi cepat: pakai makeSprocket dari SKILL.md; jumlah gigi = gigi pada entri
```

## 5. Contoh lengkap yang sudah jadi (pola untuk semua entri)

```
### T-01 · Excavator hidrolik
cam r16·el.22·ty2.1 | bbox 5.2×4.6×2.6
P: trackL trackR box(3.4,.5,.7)@(0,.25,±1.0) dark
   frame box(2.4,.35,1.6)@(-.2,.72,0) steel
   slew cylY(.85,.2)@(-.2,.95,0) gold
   house box(2.2,1.0,1.5)@(-.3,1.52,0) gold [pivot]
   cab box(1.0,.95,.9)@(-1.1,1.65,.5) blue [dari:house]
   counterweight box(.8,1.0,1.4)@(-1.75,1.5,0) woodDeep [dari:house]
   boom box(2.6,.32,.34)@(1.15,2.35,0) gold rz18 [pivot]
   stick box(1.8,.28,.3)@(2.35,3.05,0) gold rz-62 [dari:boom]
   bucket box(.95,.85,.85)@(3.3,3.0,0) red [dari:stick]
   cylBoom cylY(.13,1.5)@(.5,1.4,0) white [pivot]
   cylStick cylY(.11,1.3)@(2.0,2.6,0) white [pivot]
   cylBucket cylY(.09,.9)@(2.9,2.9,0) white [pivot]
   pile box(3.0,.6,2.2)@(3.2,.3,0) woodD
G: slew = θ*.5 ; house.rotation.y = slew
   boom.rotation.z = 0.30*Math.sin(slew + 0.4) - 0.10
   stick.rotation.z = -1.08 + 0.45*Math.sin(slew - 0.5)
   bucket.rotation.z = -0.2 + 0.8*Math.sin(slew - 1.2)
   tiap cyl: arah = (ujungAtas - ujungBawah).normalize(); rotasi quaternion; panjang = cylLen(A,B)
   track: 14 link box(.22,.12,.7) per track, u = linkU(i,14,7,1.0,θ)
S: TRACK & FRAME → SLEW RING → HOUSE & CAB → BOOM → STICK → BUCKET → HYDRAULIC CYLINDERS
K: TRACK DRIVE → SLEW → LIFT → DIG → DUMP
V: pada θ=π, bucket.z ≈ 3.3±.4; boom.z ∈ [0.1,0.6]; tidak ada part di y<0
```

Tambahkan `T:` bila judul tidak memakai pola `['BUILD A', '<MESIN>', 'FROM SCRATCH']`.

## 6. Yang wajib dilakukan AI setelah membaca entri

1. Salin kerangka SKILL.md (kanvas 720×1280, `preserveDrawingBuffer`, loop 5 langkah, overlay, Rekam).
2. Terapkan gaya dari GAYA.md + angka di `resep/09-gaya-parameter.md`.
3. Buat part sesuai `P:`, pasang di grup sesuai `[dari:]`, set `userData.base` **setelah** posisi akhir diset (jebakan SKILL.md bagian 12).
4. Terapkan `G:` di `update()`; jangan menimpa `position` part yang digerakkan.
5. Isi `STEPS`/`STROKES`/`CHAPTER_TAGS` dari `S:`/`K:`; kalau jumlah langkah beda, bagi rata di rentang 0.6–16.4 dan 21–36.
6. Tulis hook `window.__mesin(t)` yang mengembalikan posisi kunci + jalankan cek `V:`.
7. Pastikan tidak ada part di bawah `y = 0` (kecuali pit/dasar), dan tidak ada part yang melayang di t = 19.
