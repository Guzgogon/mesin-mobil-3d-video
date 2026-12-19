# Konsep Instalasi — mesin masuk ke bodi mesin besar

Konsep video 4 babak:

1. **RAKIT** — komponen terpisah lalu menyatu jadi mesin.
2. **NYALA** — busi menyala, mesin mulai berputar.
3. **JALAN** — 4 langkah / urutan bakar terlihat jelas, mesin bekerja sempurna.
4. **INSTALASI** — bodi mesin besar muncul (ghost → solid), mesin terbang masuk ke *bay*, panel menutup, lalu mesin itu **bekerja di dalam bodinya** (excavator menggali, traktor jalan, mobil meluncur).
5. **CTA** — penutup.

Ini menjawab "apakah bisa": bisa, dan hanya perlu 4 hal teknis:
(a) semua part mesin dipindah ke satu grup `engineRoot` supaya bisa digeser sebagai satu benda;
(b) satu grup `bodyRoot` untuk bodi + angka `bay` (titik masuk mesin);
(c) perpanjang timeline + tambah babak baru;
(d) kamera & fog disesuaikan untuk bodi yang lebih besar.

---

## 1. Timeline

Dua pilihan. **B (56 dtk) disarankan** karena babak instalasi butuh napas.

| Babak | A · 40 dtk | B · 56 dtk |
|---|---|---|
| RAKIT | 0 – 10.6 | 0 – 17.6 |
| NYALA (IGNITION) | 10.6 – 12.4 | 17.6 – 20.5 |
| JALAN (4 langkah) | 12.4 – 23.0 | 20.5 – 30.0 |
| BODI muncul (ghost → solid) | 23.0 – 26.0 | 30.0 – 34.0 |
| MESIN masuk bay | 26.0 – 29.6 | 34.0 – 38.0 |
| PANEL menutup + kamera melebar | 29.6 – 31.4 | 38.0 – 40.0 |
| BEKERJA (bodi beraksi) | 31.4 – 37.0 | 40.0 – 50.0 |
| CTA + fade | 37.0 – 40.0 | 50.0 – 56.0 |

```js
// B · 56 detik
const BUILD_END = 17.6, IGNITE = 17.6, RUN_START = 20.5, RUN_END = 30.0;
const BODY_IN = 30.0, BODY_IN_DUR = 4.0;      // bodi tersusun
const MOVE_T = 34.0, MOVE_DUR = 4.0;          // mesin terbang ke bay
const CLOSE_T = 38.0, CLOSE_DUR = 2.0;        // panel menutup
const WORK_T = 40.0, WORK_END = 50.0;         // bodi bekerja
const CTA_T = 50.0, END_T = 56.0;
```

Kalau tetap 40 dtk: pakai kolom A. Semua `STEPS` dirapatkan (`0.6 + i*(10.0/13)`) dan `STROKES` jadi 4 babak saja.

## 2. Struktur kode (wajib)

```js
// 1) dua grup induk
const engineRoot = new THREE.Group();   scene.add(engineRoot);
const bodyRoot   = new THREE.Group();   scene.add(bodyRoot); bodyRoot.visible = false;

// 2) semua part mesin: ganti `scene.add(x)` → `engineRoot.add(x)`
//    (crank, rods, pistons, block, head, valves, cams, sprockets, chain, plugs, flywheel, pipes, basePlate)
//    jangan pindahkan: floor, grid, dial, lights, charge particles (milik scene)
// 3) bodi: semua part bodi masuk bodyRoot
// 4) angka bay — lokal terhadap bodyRoot
const BODY_SCALE = 2.4;      // bodi diperbesar 2.4× agar proporsional dengan mesin
const ENGINE_SCALE = 0.42;   // mesin diperkecil ke 0.42 saat masuk
const BAY = new THREE.Vector3(-0.72, 3.35, 0);   // contoh excavator
const BAY_ROT = new THREE.Euler(0, Math.PI / 2, 0);
bodyRoot.scale.setScalar(BODY_SCALE);
```

**Aturan skala** (supaya mesin muat di bay):
`bayHeight(body unit) = 5.5 * ENGINE_SCALE / BODY_SCALE`. Dengan `ENGINE_SCALE 0.42` dan `BODY_SCALE 2.4` → bay tinggi ≈ 0.96 satuan bodi, pas untuk `house`/`hood` yang tingginya 0.9–1.0 di resep. Untuk bodi mobil (hood 0.9) pakai `BODY_SCALE 1.6`, `ENGINE_SCALE 0.35` → 1.20.

## 3. Bodi muncul: ghost → solid

```js
const bodyParts = [];   // { obj, t, from } hasil register() versi bodyRoot
function registerBody(obj, start, from = [0, 3.5, 0]) {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.userData.mat0 = o.material;
      o.material = o.material.clone();
      o.material.transparent = true;
      o.material.opacity = 0;            // mulai tak terlihat
      o.material.depthWrite = false;
    }
  });
  obj.position.add(new THREE.Vector3(...from));
  bodyRoot.add(obj);
  bodyParts.push({ obj, t: start, from: new THREE.Vector3(...from) });
}
// setiap frame di update():
const bt = t - BODY_IN;
for (const p of bodyParts) {
  if (bt < p.t - BODY_IN) continue;
  const k = clamp((bt - (p.t - BODY_IN)) / 0.5, 0, 1);
  const e = easeOutBack(k);
  p.obj.position.copy(p.obj.userData.base).addScaledVector(p.from, 1 - e);
  p.obj.traverse((o) => { if (o.isMesh) o.material.opacity = Math.min(1, k * 1.2) * 0.9; });
  // 0.9 bukan 1: sisakan tembus pandang supaya mesin di dalam tetap terlihat (cutaway)
}
```

Variasi: **ghost dulu** — semua bodi muncul serentak dengan opacity 0.12 sejak `BODY_IN`, lalu memadat 0.5 dtk saat komponennya tiba (lebih dramatis bila ada 15+ part). Pakai `opacity = 0.12 + 0.78 * e`.

## 4. Mesin terbang ke bay

```js
// posisi dunia bay (untuk path): bodyRoot.localToWorld(BAY.clone())
const bayWorld = new THREE.Vector3();
function updateInstall(dt) {
  const k = clamp((t - MOVE_T) / MOVE_DUR, 0, 1);
  const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;  // easeInOutCubic
  bodyRoot.updateMatrixWorld(true);
  bayWorld.copy(BAY).applyMatrix4(bodyRoot.matrixWorld);

  // mesin mulai di (0,0,0) skala 1; akhir di bayWorld skala ENGINE_SCALE
  const from = new THREE.Vector3(0, 3.0, 0);
  engineRoot.position.lerpVectors(from, bayWorld, e);
  engineRoot.position.y += Math.sin(e * Math.PI) * 4.2;      // busur: naik lalu turun
  engineRoot.rotation.z = Math.sin(e * Math.PI) * 0.25;       // miring sedikit di puncak
  const s = 1 + (ENGINE_SCALE - 1) * e;
  engineRoot.scale.setScalar(s);
  engineRoot.rotation.y = BAY_ROT.y * e;

  // selama terbang mesin tetap berputar
  // (theta tetap maju; jangan dihentikan)
}
```

Setelah `k = 1`, `engineRoot` menjadi anak `bodyRoot` (`bodyRoot.attach(engineRoot)`) supaya ikut bergerak/berbelok saat bodi beraksi. Simpan `engineRoot.position` sebagai lokal bodi, bukan dunia.

**Panel menutup** (`CLOSE_T`, 2 dtk): 2 panel tipis (`box(0.06, 1.0, 1.2)`) di sisi bay digeser masuk dari `±0.9` ke `0`, opacity turun 0.9 → 0.25 (tetap tembus pandang untuk cutaway). Kalau ingin tertutup penuh, 1.0 dan mesin tak terlihat — pilihan gaya: cutaway (default) atau tertutup.

## 5. Kamera per babak

| Babak | r | el | az | ty |
|---|---|---|---|---|
| RAKIT | 22.2 → 20.8 | 0.30 | 0.90 + 0.10 sin | 3.0 |
| JALAN | 20.4 | 0.27 | 0.58 | 3.2 |
| BODI masuk | 30.0 | 0.26 | 0.70 | 4.5 |
| MESIN masuk | 26.0 → 22.0 | 0.24 | 0.62 | 4.0 |
| BEKERJA | 38.0 | 0.22 | 0.75 + 0.15 sin(t*0.25) | 6.0 (excavator) |

`r` akhir = `r_resep * BODY_SCALE * 0.95`. Fog saat babak 4: `Fog.near = 60, far = 130` (kalau tetap 38–80, bodi tenggelam di fog).

## 6. Bodi bekerja (babak 5)

Pakai persamaan `G:` dari entri resep mesin itu, tetapi pada `bodyRoot`:
- **Excavator**: `slew = θ*.25; house.rotation.y = slew; boom/stick/bucket` sesuai `resep/01-tambang.md` T-01 (`boom.rotation.z = 0.611 + 0.20*(sin(slew+0.4)-sin(0.4))` dst), `track` link bergerak `linkU(i,14,7,1,θ)`.
- **Traktor**: `wheelRear.rotation.z = -θ*.85`, `pto.rotation.x = θ*1.6`, `wheelFront = -θ*.85*1.95`.
- **Mobil**: roda berputar `-θ*.9`, bodi maju di grid (`bodyRoot.position.x = 0` tetap, putar roda saja; latar bergerak lebih aman daripada memindahkan mesin).

Selama babak 5, mesin di dalam bay tetap berputar dan partikel tetap muncul — jangan di-`paused`. Untuk performa, `plugs`/`charge` boleh dimatikan bila bodi menutup penuh.

## 7. Angka per mesin (bay → bodi)

`bay` = koordinat part mesin/kabin di resep (dikalikan `BODY_SCALE`); `bodyScale` 2.4 untuk semua di bawah kecuali mobil/motor.

| Mesin (resep) | Bodi | Part bay di resep | BAY lokal (`bodyRoot`) | Aksi babak 5 |
|---|---|---|---|---|
| Excavator (T-01) | house + track + boom/stick/bucket | house @(-.3,1.52,0) 2.2×1.0×1.5 | (-0.72, 3.35, 0), ry 90° | slew + gali + dump |
| Bulldozer (T-02) | chassis + track + blade | engine @(-.5,1.5,0) 1.5×.75×1.2 | (-1.2, 3.3, 0) | maju + blade |
| Wheel loader (T-03) | body + 4 roda + boom | engine @(-1.5,1.5,0) 1.1×.7×1.3 | (-3.6, 3.3, 0) | bucket naik-turun |
| Dump truck (T-04) | chassis + 6 roda + bak | di bawah kabin @(1.75,2.0,0) | (4.2, 3.6, 0) | bak naik-turun |
| Traktor (A-01) | hood + roda + kabin | engine @(1.1,1.35,0) 1.5×.6×.9 | (2.64, 2.9, 0) | roda + PTO |
| Combine (A-09) | header + drum + tangki | frame @(-.2,1.5,0) | (-0.48, 3.4, 0) | reel + drum |
| Mobil (main.js) | bodi 4.6×1.5×1.9 (buat baru) | hood @(1.2,0.95,0) | (1.2, 0.95, 0), bodyScale 1.6, engineScale .35 | roda berputar |
| Motor (VARIAN) | rangka + 2 roda 2.2×1.2×0.6 | antara roda @(0,0.6,0) | (0, 0.6, 0), bodyScale 1.4, engineScale .30 | roda + rantai |
| Genset (dari T-03 loader) | rangka + tangki + panel | @(0,0,0) | (0, 0.6, 0) | lampu + kipas |
| Pompa air (A-14) | bak + pipa + paddy | body @(.1,.85,0) | (0.24, 2.0, 0) | air mengalir |
| Mesin jahit (R-22) | meja + kain | arm @(0,.85,0) | (0, 2.0, 0) | jarum + kain maju |
| Bor duduk (P-04) | kolom + meja | head @(-.3,2.2,0) | (-0.72, 5.3, 0) | mata bor turun |
| Gergaji pita (P-11) | rangka + meja | column @(-.7,1.1,0) | (-1.68, 2.6, 0) | arm turun |
| Mixer (R-08) | mangkuk + pengaduk | body @(0,.6,.3) | (0, 1.4, 0.7) | mangkuk berputar |
| Blender (R-07) | gelas + tutup | body @(0,.5,0) | (0, 1.2, 0) | pisau + vorteks |
| Mesin cuci (R-01) | body + drum + pintu | motor @(-.9,.6,0) | (-2.16, 1.4, 0) | drum berputar |

Untuk mesin yang tidak punya "bodi" (crusher, thickener, conveyor): konsepnya jadi **instalasi** — mesin masuk ke dalam *plant* (hopper, conveyor, tangki) memakai angka yang sama; babak 5 = material mengalir melewatinya.

## 8. Overlay

```js
const TITLE_LINES = ['BUILD A', 'EXCAVATOR', 'FROM SCRATCH'];   // judul babak rakit tetap
const STEPS = [ ... ];                    // 13 langkah komponen, 0–17.6 dtk
const CHAPTER_TAGS = [
  { t: 0.6, label: 'RAKIT' }, { t: 17.6, label: 'NYALA' }, { t: 20.5, label: 'JALAN' },
  { t: 30.0, label: 'BODI' }, { t: 34.0, label: 'PASANG' }, { t: 40.0, label: 'BEKERJA' },
];
const STROKES = [
  { t: 20.5, name: 'LANGKAH HISAP',   sub: '…' },   // 4 langkah seperti biasa
  { t: 27.5, name: 'MESIN SIAP',      sub: 'Semua komponen bekerja serempak.' },
  { t: 30.0, name: 'BODI EXCAVATOR',  sub: 'Rumah, lengan, dan rangka muncul dari biru.' },
  { t: 34.0, name: 'PASANG KE RUMAH', sub: 'Mesin masuk ke ruang mesin di belakang kabin.' },
  { t: 40.0, name: 'EXCAVATOR BEKERJA', sub: 'Sekarang tenaga mesin menggerakkan lengan dan track.' },
  { t: 48.0, name: 'SELESAI',         sub: 'Dari komponen lepas, jadi mesin yang bekerja.' },
];
const END_T = 56;
```

Kotak label "IGNITION" di `18.4` juga bisa dipakai sebagai "TERPASANG" di `38.2` (pakai `drawBadge(text, t)` yang sama).

## 9. Verifikasi

```js
window.__engine = (time) => { /* … */ return {
  t, enginePos: engineRoot.position.toArray().map(r2),
  engineScale: +engineRoot.scale.x.toFixed(3),
  bayWorld: bayWorld.toArray().map(r2),
  inBay: engineRoot.position.distanceTo(bayWorld) < 0.05,
  bodyOpacity: bodyParts[0]?.obj.children[0]?.material.opacity,
  theta: +theta.toFixed(2),
}; };
```

Cek:
- `t = 20` → `enginePos ≈ (0,0,0)`, `inBay false`.
- `t = 33` → `enginePos` masih (0,0,0), `bodyOpacity ≥ 0.12`; bodi mulai terlihat.
- `t = 37` → `enginePos.y` di puncak busur; `t = 38` → `inBay true`, `engineScale 0.42`.
- `t = 40..50` → `theta` terus naik, lengan excavator bergerak, tidak ada part bodi menembus mesin.
- Semua part bodi di `y ≥ 0` (kecuali track bawah).

## 10. Jebakan

| Salah | Akibat | Benar |
|---|---|---|
| Part mesin tetap `scene.add` | mesin terbang, bodi diam, tapi mesin tidak ikut masuk | semua part mesin → `engineRoot` |
| `engineRoot` digeser tapi tidak `attach` ke `bodyRoot` | setelah bodi belok, mesin tertinggal | `bodyRoot.attach(engineRoot)` setelah mendarat |
| Fog tetap 38–80 | bodi hilang di kabut saat kamera r 38 | `fog.near = 60, far = 130` di babak 4 |
| Shadow frustum ±9 | bayangan bodi terpotong | `±14`, `top 18`, `far 70` |
| Grid 90 & dial radius 7.9 | mesin/bodi keluar grid | skala grid ke 120, dial 10.5 (atau matikan dial) |
| Bodi solid 1.0 | mesin dalam tidak kelihatan | opacity 0.9 / cutaway, panel 0.25 |
| `theta` di-reset saat babak 4 | mesin berhenti mendadak | jangan sentuh `theta`; lanjutkan `speedAt` |
| Kamera `ty` tetap 3.0 | bodi terpotong atas/bawah | `ty 6.0` untuk excavator, `4.0` mobil |
| Skala mesin 1.0 di bay | mesin lebih besar dari bodi | `ENGINE_SCALE = 5.5 … lihat aturan skala` |
| Memindahkan mesin dengan `position.x +=` di `update` entrances | tabrakan dengan animasi masuk komponen | `engineRoot` terpisah; `entrances` hanya part |

## 11. Prompt siap pakai

```
Baca SKILL.md, GAYA.md, PANGGUNG.md, resep/00-KERANGKA.md, resep/01-tambang.md (entri T-01),
dan INSTALASI.md.
Buat video "cara kerja excavator" potret 9:16, 56 detik:
0–17.6 rakit 13 komponen; 17.6–30 mesin hidup (4 langkah + urutan bakar);
30–40 bodi excavator muncul lalu mesin masuk ke ruang mesin (cutaway);
40–50 excavator bekerja (slew, gali, dump); 50–56 CTA.
Gaya: 14 Industrial Gritty (kode di resep/09-gaya-parameter.md).
Latar: konsep 12 Tambang Bawah Tanah (PANGGUNG.md).
Gunakan angka T-01 untuk bodi dan skala BODY_SCALE 2.4 / ENGINE_SCALE 0.42.
Jangan ubah kinematika mesin; tambahkan hook __engine seperti bagian 9 INSTALASI.md.
```

## 12. Catatan

- Konsep ini **menambah** babak; video 40 dtk tetap bisa (kolom A) tapi instalasi terasa tergesa — 56 dtk lebih enak.
- Untuk mesin 6 silinder/V8, `ENGINE_SCALE` sama (0.42); hanya `BAY` yang lebih lebar, jadi `BODY_SCALE` bisa 2.0.
- Untuk gaya X-Ray (3) dan Holographic (10), bodi cukup dibuat transparan seluruhnya (opacity 0.10–0.16) — cocok dengan konsep "mesin terlihat di dalam".
- Konsep ini belum diuji render; angka `BAY` berasal dari koordinat part di resep. Kalau mesin tampak menonjol dari bodi, turunkan `ENGINE_SCALE` 0.05 dan geser `BAY` 0.15 ke belakang.
