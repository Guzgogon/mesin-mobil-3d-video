# Resep Semua Varian Mesin (motor, mobil, mesin lain)

## 0. Batas yang jujur
Tidak ada dokumen yang bisa mendaftar *setiap* mesin yang pernah dibuat manusia — jumlahnya jutaan dan banyak yang cuma beda nama. Yang ada di file ini: **semua keluarga mekanisme utama** (mesin piston, 2-tak, diesel, Wankel, radial, V, boxer, uap, turbin gas/jet, roket, motor listrik, plus transmisi) dan **cara menurunkan mesin baru** dari keluarga itu. Kalau diminta "mesin X", AI tinggal cari keluarganya di daftar ini, ambil angkanya, dan terapkan rumus bagian 2–4. Resep untuk mewujudkannya: bagian 1–4, 9–13 di [SKILL.md](SKILL.md) tetap berlaku.

## 1. Tetap vs ganti
**Tetap apa adanya** (dari SKILL.md): bagian 1 (kanvas/render/cahaya), 2 (toon + palet + garis), 3 (helper), 4 (latar + dial), 9 (kamera), 10 (overlay), 11 (rekam/server), 13 (hook `__engine`).
**Ganti**: jumlah silinder `N`, `XS`, `PHASE`, `CYCLE0`, bentuk & jumlah part, `STEPS`/`STROKES`/`CHAPTER_TAGS`, `TITLE_LINES`, `CTA`.

## 2. Rumus universal (pakai ini selalu)

```js
// N = jumlah silinder. theta = sudut engkol (rad). rank[i] = urutan 0-based dalam urutan bakar.
// 4-TAK (1 siklus = 4π, 2 putaran engkol):
const thFire4 = (i) => rank[i] * (Math.PI * 4) / N;
PHASE[i]  = ((-(thFire4(i)) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);   // 0 = pin di atas (TDC)
CYCLE0[i] = ((0.5 - thFire4(i) / (Math.PI * 4)) % 1 + 1) % 1;
const cycle = ((theta / (Math.PI * 4) + CYCLE0[i]) % 1 + 1) % 1;
// hisap 0–0.25, kompresi 0.25–0.5, bakar 0.5–0.75 (busi 0.50–0.56), buang 0.75–1

// 2-TAK (1 siklus = 2π, 1 putaran engkol):
const thFire2 = (i) => rank[i] * (Math.PI * 2) / N;
PHASE[i]  = ((-(thFire2(i)) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
CYCLE0[i] = ((0.45 - thFire2(i) / (Math.PI * 2)) % 1 + 1) % 1;
const cycle2 = ((theta / (Math.PI * 2) + CYCLE0[i]) % 1 + 1) % 1;
// 0–0.5 kompresi (port tertutup), 0.5–0.75 bakar, 0.75–1 pembilasan; busi 0.44–0.48
```

Kalau `PHASE[i]` dihitung dari rumus lalu hasilnya negatif, tambah `2π` sampai masuk `[0, 2π)`. Semua sudut `theta/(4π)` = putaran engkol 720°; jangan lupa for-loop silinder di `update()` harus ikut `N`.

Urutan bakar (contoh umum — pakai rumus di atas; cek ulang urutan untuk mesin pabrikan tertentu):

| Konfigurasi | Urutan bakar | Interval nyala (engkol) |
|---|---|---|
| 1 silinder | 1 | 720° |
| 2 inline | 1-2 | 360° |
| 3 inline | 1-2-3 | 240° |
| 4 inline | 1-3-4-2 | 180° |
| 5 inline | 1-2-4-5-3 | 144° |
| 6 inline | 1-5-3-6-2-4 | 120° |
| V6 | 1-4-2-5-3-6 (tergantung) | 120° |
| V8 | 1-8-4-3-6-5-7-2 (Ford) / 1-8-7-2-6-5-4-3 (GM) | 90° |
| V10 | 1-6-5-10-2-7-3-8-4-9 | 72° |
| V12 | 1-7-5-11-3-9-6-12-2-8-4-10 | 60° |
| Flat-4 | 1-4-3-2 (VW) | 180° |
| Flat-6 | 1-6-2-5-3-4 (Porsche) | 120° |
| Flat-12 | 1-12-5-8-3-10-6-7-2-11-4-9 | 60° |

## 3. Kinematika 3D universal (untuk V, radial, boxer, inline)

Ini lebih benar daripada trik `PHASE` per silinder: **satu pin engkol, sumbu silinder miring** — berlaku untuk semua tata letak.

```js
// crankCenter = (0, CRANK_Y, 0) (atau posisi poros engkol)
// pin = titik big-end; u = arah silinder (unit vector), mis. inline: (0,1,0),
// V/radial: (0, cos β, sin β) dari bank yang diputar β terhadap sumbu X.
const pin = new THREE.Vector3(xs, R * Math.cos(theta + pinPhase), R * Math.sin(theta + pinPhase)).add(crankCenter);
const p = pin.clone().sub(crankCenter);
const along = p.dot(u);
const perp2 = p.lengthSq() - along * along;
const s = along + Math.sqrt(Math.max(0, L * L - perp2));   // jarak sepanjang silinder
const pistonPos = crankCenter.clone().add(u.clone().multiplyScalar(s));
const dir = pistonPos.clone().sub(pin).normalize();
rod.position.copy(pin).add(rodOff);                          // big-end di pin
rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
```

Kemiringan bank: `bank.rotation.x = β` (V kiri `+V/2`, kanan `−V/2`; radial silinder ke-k `2πk/N`; boxer `±π/2`). TDC bank terjadi saat `theta + pinPhase = β (mod 2π)`. Waktu nyala (`theta_fire`) pilih salah satu TDC bank (β + k·2π) sesuai interval pabrikan:
- V-twin 90° (Ducati): interval 270°/450° → `thFire = V/2 + [0, 270°]` (bank A lalu bank B).
- V-twin 45° (Harley): interval 315°/405°.
- V8 cross-plane 90°: satu pin bersama, 4 pin pada engkol 90°; `pinPhase` = sudut pin tiap bank (0/π atau 0/π/2).
- Radial: satu pin, silinder `β = 2πk/N`, nyala `k·4π/N` (urutan 1-3-5-7-9-2-4-6-8).
- Boxer twin: dua pin 180°, `pinPhase` 0 dan π, silinder ±π/2, nyala 0 dan 2π.

Kalau memakai rumus 3D ini, buang `PHASE`/`CYCLE0` dari `update()` dan pakai `cycle` untuk klep/busi; `theta_fire[i]` dipakai untuk busi (`firing` saat `cycle` dekat 0.5 — atau langsung `theta` dalam `[theta_fire, theta_fire + 0.06·4π]`).

## 4. Daftar keluarga + angka kuncinya (diperluas)

| Keluarga | Siklus | Bagian yang digambar | Perbedaan utama |
|---|---|---|---|
| 4-tak bensin | 4π | blok, liner, piston, klep+pegas, camshaft, busi, intake/exhaust | resep dasar SKILL.md |
| 2-tak bensin | 2π | blok, liner berport, piston deflector, karburator/reed valve, ekspansi chamber | tanpa klep/cam/busi-di-kepala; port buka-tutup oleh piston |
| Diesel 4-tak | 4π | sama + injektor (bukan busi), glow plug opsional, turbo opsional | injektor di tengah kepala; nyala 0.55–0.58; partikel gelap |
| Wankel rotary | 6π | rumah epitrochoid, rotor Reuleaux, poros eksentrik, busi (2/rotor), port | rotor berputar θ/3, tidak ada klep/piston |
| Radial | 4π | pusat engkol, N silinder bintang, master rod + link rod | satu pin; β = 2πk/N |
| V | 4π | 2 bank miring, pin bersama | β = ±V/2 |
| Boxer | 4π | 2/4/6 silinder mendatar ±π/2 | pin 180° terpisah |
| Opposed-piston | 4π | dua piston saling berhadapan dalam satu silinder, dua engkol | tidak ada kepala silinder; dua piston bertemu di tengah |
| Atkinson / Miller | 4π | sama seperti 4-tak tapi timing klep berbeda (late intake valve closing) | siklus lebih efisien, power stroke lebih panjang |
| Stirling | – | dua piston (power + displacer), regenerator, sumber panas & pendingin | siklus tertutup, tidak ada pembakaran di dalam silinder |
| Motor listrik (BLDC) | – | stator coil, rotor magnet, baterai, inverter, kabel | tanpa engkol/klep; rotor berputar ω tetap |
| Turbin gas / jet | – | inlet, kompresor (fan/blade), ruang bakar, turbin, nozzle, poros | blade berputar; partikel udara & gas |
| Mesin uap | – | boiler, silinder, piston, klep geser + eksentrik, flywheel, roda | klep geser maju-mundur, uap putih |
| Mesin roket | – | ruang bakar, nozzle lonceng, pompa/tangki, plume | api panjang dari nozzle, tidak ada engkol |
| Gearbox | – | roda gigi, poros, selector, kopling | rasio gigi; gigi berputar berlawanan |
| Diferensial | – | crown gear, pinion, spider gear, rumah | 2 roda gigi samping berputar beda saat belok |
| CVT / rantai | – | pulley primer + sekunder + belt karet (CVT), atau rantai + 2 sprocket | belt/rantai bergerak, pulley berubah jarak; bukan roda gigi |
| Baterai lithium | – | anoda, katoda, separator, ion Li⁺ | partikel ion bolak-balik saat cas/nyala |
| Turbocharger | – | kompresor, turbin, poros, wastegate | turbin diputar gas buang, kompresor menghisap |
| Hydraulic motor | – | rotor dengan vane atau piston, saluran oli bertekanan | digerakkan oleh tekanan fluida |
| Mechanical watch | – | mainspring, balance wheel, escapement, gear train, hands | osilasi balance wheel mengatur waktu |
| Sewing machine | – | needle bar, shuttle/hook, feed dog, tension assembly | gerakan naik-turun jarum + putaran shuttle |
| Typewriter | – | key, typebar, ribbon, platen, escapement | mekanisme huruf dan spasi |

## 5. Sepeda motor (semua jenis)

Skala: kecilkan semua `R`, `L`, jarak `XS`, dan `*_Y` sekitar 0.65–0.75 dari mobil (mis. `R = 0.42`, `L = 1.45`, cam `CAM_Y ≈ 4.2`), radius kamera `× 0.75`, judul tetap 3 baris. Tambahkan **sirip pendingin** (box tipis bertumpuk di sekeliling silinder, `toon(steel)`) untuk mesin udara.

| Varian motor | Silinder | Siklus | Ganti dari resep mobil |
|---|---|---|---|
| Bebek / underbone 4-tak | 1 | 4π | `N=1`, `XS=[0]`, `PHASE=[0]`, `CYCLE0=[0.5]`; blok 1.6 lebar; karburator + filter di belakang; kopling + 4 roda gigi opsional; rantai ke roda belakang |
| Scooter CVT | 1 | 4π | sama + pulley CVT (dua cakram + belt) di sisi kiri, bukan rantai |
| Motor 2-tak (bebek/sport) | 1 | 2π | port hisap/buang di liner; piston deflector; expansion chamber; reed valve; tanpa klep/cam; `CYCLE0=[0.45]` |
| Parallel twin 180° | 2 | 4π | `N=2`, `XS=[-0.6,0.6]`; `PHASE=[0,π]`; `CYCLE0=[0.5,0.75]`; urutan 1-2 |
| Parallel twin 270° | 2 | 4π | two pins 270° apart; pinPhase `[0, 1.5π]`; nyala 270°/450°; suara khas |
| V-twin 90° | 2 | 4π | satu pin, bank ±45°, `u` dari β; nyala 45° dan 315° (270°/450°); silinder depan-belakang |
| V-twin 45° | 2 | 4π | bank ±22.5°, nyala 315/405; gas buang bentuk V |
| Boxer twin (BMW) | 2 | 4π | silinder ±π/2 (mendatar), dua pin 180°; nyala 0/2π; roda gigi/rantai primer di belakang crank |
| Inline-4 sport | 4 | 4π | `N=4`, `XS=[-1.8,-0.6,0.6,1.8]`; versi paling tepat dari rumus: `PHASE=[0,π,π,0]`, `CYCLE0=[0.5,0.75,0.25,0]`; tambah fairing + lampu + knalpot 4-in-1 |
| Motor listrik | 0 | – | hub motor di roda belakang: stator coil ring, rotor magnet (merah/biru), baterai pack di rangka bawah, inverter + kabel oranye; roda berputar, tidak ada knalpot |

## 6. Mobil (semua keluarga)

| Varian | Silinder | Siklus | Ganti |
|---|---|---|---|
| Inline-3 | 3 | 4π | `N=3`, `XS=[-1.2,0,1.2]`, urutan 1-2-3; blok 3.6 × 1.5 |
| Inline-4 | 4 | 4π | resep proyek ini (mobil); versi paling tepat dari rumus: `PHASE=[0,π,π,0]`, `CYCLE0=[0.5,0.75,0.25,0]` |
| Inline-5 | 5 | 4π | `N=5`, `XS` simetris ±0.6, ±1.8 + 0; urutan 1-2-4-5-3; blok 5.8 |
| Inline-6 | 6 | 4π | `N=6`, `XS` −2.5…2.5 langkah 1.0; urutan 1-5-3-6-2-4; blok 7.0 |
| V6 | 6 | 4π | 2 bank ±30° (60° V), 3 pin bersama, tiap bank 3 silinder; urutan 1-4-2-5-3-6 (cek pabrikan) |
| V8 | 8 | 4π | 2 bank ±45° (90° V), 4 pin cross-plane; urutan 1-8-4-3-6-5-7-2 (Ford) atau 1-8-7-2-6-5-4-3 (GM); blok pendek gemuk |
| V10 / V12 | 10/12 | 4π | pola sama; 5/6 pin per bank; pinPhase `i·2π/5` (V10) atau `i·π/3` (V12); urutan di tabel atas |
| W16 | 16 | 4π | 2 bank VR6 bersilang 15° + 2 bank lain (W); boleh disederhanakan jadi 4 bank × 4 silinder |
| Flat-4 / Flat-6 | 4/6 | 4π | boxer mendatar ±π/2, pin 180° terpisah, 2 camshaft kiri-kanan; blok rendah di atas |
| Wankel 2-rotor | 2 rotor | 6π | rumah epitrochoid (2 lengkung), rotor Reuleaux berputar θ/3, poros eksentrik, 4 busi |
| Diesel 4-tak | 4/6 | 4π | mesin sama; ganti busi dengan injektor (nozzle + badan), nyala 0.55–0.58, asap gelap, + turbo |
| Hybrid | 4 | 4π | mesin bensin + motor listrik di samping poros engkol/lain, baterai kecil, kabel oranye |
| EV | 0 | – | motor listrik (stator + rotor) di antara dua roda, baterai lantai (pack sel), inverter, kabel oranye; roda gigi reduksi 1 tingkat |
| 2-tak mobil (Suzuki/Saab lama) | 2/3 | 2π | resep 2-tak + 3 silinder; tanpa klep/cam |

## 7. Mesin lain yang pernah dibuat manusia

- **Turbin gas / jet (turbojet, turbofan)**: inlet cone → fan (deretan blade `box` diputar di poros) → kompresor (3–5 baris blade makin kecil) → ruang bakar (cincin + 8 injektor, glow oranye) → turbin (3–4 baris blade emas) → nozzle kerucut. Sumbu X. Putaran `theta` dengan `ω` tinggi (blade = `theta`), partikel udara biru masuk dari kiri, gas oranye keluar kanan. `STEPS`: AIR INTAKE, COMPRESSOR, COMBUSTION, TURBINE, EXHAUST.
- **Mesin uap (stasioner/lokomotif)**: boiler silinder + cerobong, silinder uap horizontal (piston + crosshead + batang piston + engkol + flywheel besar), klep geser D di atas silinder yang digerakkan eksentrik `rotation = θ` (fase 90° dari engkol), pipa uap ke silinder, roda penggerak untuk lokomotif (dua roda besar dihubungkan batang penghubung `coupling rod`). Uap = partikel putih dari cerobong; api/arang di bawah boiler.
- **Mesin roket**: ruang bakar (silinder/bola) + nozzle lonceng (`lathe` profil melebar), kepala injektor, pipa oksidator biru + bahan bakar oranye, 2 pompa turbo, plume = `Points` api + kerucut cahaya additive. Tidak ada engkol; getaran kecil + kamera menjauh saat menyala.
- **Motor listrik BLDC**: stator = cincin 12 coil (`box`/`torus` berjajar, 3 warna fase A/B/C), rotor = silinder dengan 8 magnet (merah N, biru S) berputar `theta`, poros, baterai (pack sel), inverter (kotak + 3 kabel fase). Saat berputar, coil aktif berganti (opacity/emissive); partikel elektron kecil di kabel. Tanpa klep, tanpa knalpot; suara tidak ada — andalkan gerakan.
- **Turbin angin**: menara (silinder tinggi), nacelle (kotak) di puncak, hub + 3 bilah (`box` tipis melengkung/kuning) berputar `rotation.z = theta` pelan, generator di dalam nacelle, kabel ke bawah. Untuk sebuah video "cara kerja turbin angin".
- **Pompa air / kompresor**: piston + klep satu arah (2 klep), silinder, roda+engkol, pipa masuk/keluar, partikel air/udara. Siklus: hisap lalu tekan.
- **Mesin bubut / bor / gergaji**: poros motor + sabuk/pulley + chuck; bagian berputar `theta`, tidak ada siklus 4 langkah.
- **Transmisi**: gearbox (roda gigi `makeSprocket` tanpa rantai), kopling (pelat + pegas diafragma), diferensial (crown gear + pinion + 2 side gear + 2 spider), CVT (pulley primer + sekunder + belt karet), rantai/belt ke roda.
- **Baterai lithium-ion**: lempeng anoda, katoda, separator (lapisan tipis bergantian), ion Li⁺ sebagai `Points` bolak-balik saat siklus cas (ions dari katoda ke anoda) / nyala (kebalikan).

## 8. Bentuk part yang perlu diubah per keluarga

- **Blok lebih banyak silinder**: ganti `box(4.6, 1.9, 1.5)` → `box(2.3*N − 0.6, 1.9, 1.5)` (untuk inline). Piston, liner, klep, cam, busi, pin engkol jadi `N` buah; `bearings` jadi `N+1` (jangan lupa array `XS`).
- **Bos V/radial**: buat `bank = new THREE.Group()` lalu `bank.rotation.x = β`; isi semua part bank (silinder, liner, klep, cam, busi) jadi anak `bank`; posisinya tetap `(xs, y, 0)` lokal. Untuk radial, semua `N` bank berbagi `(0, 0, 0)` dan berputar `k·2π/N`.
- **2-tak**: buang `valves`, `cams`, `camSprocket`, `chain`; ganti dengan **port** = celah di liner (`torus`/`box` oranye di hisap, merah di buang, dikelilingi silinder transparan); piston pakai mahkota `lathe` dengan bukit `deflector`; tambah pipa ekspansi = `lathe` atau `pipe` panjang membesar (kuningan/oranye) menuju belakang.
- **Diesel**: ganti `plugs` → `injectors` (silinder kecil + ujung nozzle 6 lubang, warna steel/gold) di tengah kepala; ruang bakar lebih landai (piston top lebih dekat kepala ~0.12); tambah `turbo` = dua berkas kipas `Torus`/`box` + poros + pipa snout.
- **Wankel**: rumah = `lathe`/Extrude epitrochoid (panjang 2 gigi elips); rotor = Shape Reuleaux (3 busur, R ~0.75) diekstrusi 0.3; poros eksentrik = `cylX` di center + pin pada radius eksentrik; rotor group `position = e*(cos θ, sin θ)`, `rotation.x = −θ/3` (tanda berlawanan wajib); 2 busi di rumah per rotor; port hisap/buang di sisi rumah.
- **Turbin**: blade = `box` 0.04 tebal, lurus diputar `theta`; tiap baris punya radius makin kecil (kompresor) / makin besar (turbin); nozzle = `lathe` terbuka.
- **Motor listrik**: coil = `Torus`/`box` melingkar 12 di stator, 3 warna; magnet = 8 `box` di rotor (merah-biru selang-seling); berputar `theta`; tidak ada `cycle`, `theta` boleh konstan.
- **Semua**: part yang berputar dengan `theta` tetap di `base + off`; untuk part yang `quaternion`-nya dihitung (rod), jangan pakai `rotation.x` lagi.

## 9. Timeline & teks (template — tulis singkat, bahasa Indonesia)

Panjang perakitan: untuk mesin dengan K komponen, `start` komponen ke-c ≈ `0.6 + i * (13.5 / K)` supaya tetap selesai sebelum 17.6 dtk. Kalau K jauh lebih sedikit (motor 1 silinder, ~8 komponen), mulai 0.6 dan langkah 1.3; selesai 14.0. Kalau lebih banyak (V12, ~24 komponen), mulai 0.5 langkah 0.55. `CUE_IGNITION`, `RUN_START`, `STROKES`, `END_T = 40`, `CTA_T = 37.2` tidak wajib diubah; putar engine mulai 21 dtk.

Judul 3 baris: `['BUILD A', 'MOTORCYCLE', 'FROM SCRATCH']` / `['BUILD A', 'DIESEL ENGINE', 'FROM SCRATCH']` / `['HOW A', 'JET ENGINE', 'WORKS']` / `['HOW A', 'WANKEL ROTARY', 'WORKS']` / `['HOW AN', 'ELECTRIC MOTOR', 'WORKS']` — total 24–30 huruf, muat 1 kartu.

Langkah perakitan memakai nama komponen keluarga itu (contoh): BASE PLATE → MAIN BEARINGS → CRANKSHAFT → CONNECTING RODS → PISTONS → CYLINDER BLOCK → CYLINDER HEAD → VALVES & SPRINGS → CAMSHAFT → TIMING CHAIN → SPARK PLUGS (atau INJECTORS) → FLYWHEEL → INTAKE & EXHAUST. Untuk 2-tak: ... PORTS & REED VALVE → EXPANSION CHAMBER. Untuk listrik: STATOR COILS → ROTOR & MAGNETS → BATTERY PACK → INVERTER → WHEELS. Untuk jet: INLET → FAN → COMPRESSOR → COMBUSTION CHAMBER → TURBINE → NOZZLE.

`STROKES`/`CHAPTER_TAGS` untuk 4-tak tetap HISAP → KOMPRESI → BAKAR → BUANG → URUTAN → HIDUP (atau `LANGKAH …` seperti di proyek ini). Untuk 2-tak: LANGKAH KOMPRESI, LANGKAH BAKAR, PEMBILASAN, URUTAN BAKAR, MESIN HIDUP. Untuk listrik: ARUS MASUK, MEDAN PUTAR, ROTOR BERPUTAR, MESIN HIDUP. Untuk jet: UDARA MASUK, KOMPRESI, PEMBAKARAN, TURBIN, GAS BUANG. Subtitle: satu kalimat fakta per langkah, maks 70 huruf; jangan mengklaim angka pabrikan yang tidak diuji.

## 10. Prompt siap pakai untuk AI Anda

```
Baca https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
dan https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/VARIAN.md
lalu buat video "cara kerja <NAMA MESIN>" potret 9:16, 40 detik, gaya cel-shaded.
Keluarga: <4-tak inline / 2-tak / V / boxer / Wankel / diesel / radial / listrik / jet / uap / roket>.
Jumlah silinder: <N>. Urutan bakar: <...>. Pakai rumus di VARIAN bagian 2–3.
```

Kalau meminta mesin spesifik, sebut nama + keluarga + jumlah silinder + urutan bakar; AI tinggal mengisi angka. Untuk topik non-mesin (gearbox, baterai, coaster, dsb.) cukup SKILL.md + daftar komponen sendiri.

## 11. Verifikasi tambahan

- `__engine(t)` masih mengembalikan posisi; `piston[i]` bergerak sesuai rumus; tidak ada part yang melayang saat t = 19.
- Cek sudut: pada `theta = theta_fire[i]` (mod 2π), pin silinder i harus di posisi tertinggi. Tambah fungsi `window.__fireCheck = () => [0,1,2,3].map(i => …)` yang mengembalikan `cos(theta_fire[i] + PHASE[i]) ≈ 1` (4-tak) — kalau tidak 1, `PHASE`/`CYCLE0` salah.
- Untuk V/radial/boxer: pada `theta = beta_k` (TDC bank k), `s` harus maksimum (`R + sqrt(L²)`); kalau tidak, sumbu `u` atau tanda `β` salah (tanda `u.z` harus konsisten dengan `pin.z = R sin θ`).
- 2-tak: busi menyala di `cycle2 ≈ 0.45`, piston hampir di TDC; port buang terbuka saat piston di bawah (`cycle2` 0.6–0.9), bukan di TDC.
- Wankel: rotor berputar 1/3 kecepatan poros, arah berlawanan; tidak pernah menyentuh rumah (cukup celah 0.03).
- Listrik: tidak ada `valves`/`cams` di scene; rotor berputar konstan; coil aktif berganti tiap 1/3 putaran.
- Semua keluarga: teks di layar jujur (nama yang benar, jumlah silinder, urutan bakar); tidak ada klaim performa seperti "200 cc" tanpa data nyata.
