# Part Tambahan & Aturan Perakitan Padat

Supaya babak perakitan tidak monoton, setiap mesin wajib dirakit dalam **minimal 36 langkah** (disarankan 40–55). Caranya: part besar dipecah jadi sub-langkah (badan → baut → paking → selang → label), lalu tambahkan **part pengisi** khas bidangnya dari daftar di bawah.

## Aturan (berlaku untuk semua mesin di resep/)

1. **Satu part = satu langkah** bila part itu terlihat jelas. Grup besar (blok, boom) dipecah: *badan → baut → paking → tutup → selang → label*.
2. **Jeda waktu 0,25–0,9 detik** antar langkah; total harus selesai sebelum `17.6` (CUE_IGNITION) atau sebelum `BODY_IN` untuk konsep instalasi.
3. **Part kecil masuk berkelompok**: 4 baut ditaruh pada 4 waktu berurutan (`t, t+0.05, t+0.1, t+0.15`) supaya terlihat seperti dikencangkan satu per satu.
4. **Setiap kelompok punya `STEPS` sendiri** (label + sub), walau hanya 3 kata. Ini yang membuat video terasa "penuh".
5. **Part pengisi tidak boleh mengubah kinematika**: ia hanya `reg()` biasa (tidak driven) atau anak dari grup yang sudah ada.
6. **Minimal 36 langkah, maksimal 56 langkah**; kalau lebih, gabungkan part sejenis jadi satu langkah.
7. Teks sub jujur dan singkat (≤ 70 huruf), menjelaskan fungsi part, bukan mengarang angka performa.

Rumus waktu cepat:

```js
// N = jumlah langkah, mulai 0.6, selesai 16.6
const stepT = (i, N) => 0.6 + (16.0 * i) / (N - 1);
```

## Daftar part pengisi per bidang

Semua part di bawah memakai helper & palet `SKILL.md`; ukuran relatif terhadap mesin bersangkutan (0,05–0,3 unit).

### 1. Tambang / alat berat
baut track (16–20), roller bawah, idler, gear penggerak, pin bucket, gigi bucket (4–5), silinder hidrolik + batang krom, selang hidrolik, lampu kerja, knalpot, tangga, rel dek, counterweight, papan nama, kaca kabin, spion, tangki bahan bakar, filter udara, radiator + kipas, baterai.

### 2. Pertanian
baut roda, mur as, piringan cakram, mata bajak, pisau rotavator, pegas tine, rantai feeder, sabuk, pulley, filter udara, tangki bensin, keran bahan bakar, tuas gas, setir, lampu, ban + tapak, beban pemberat (ballast), saringan (screen), bantingan (shaker).

### 3. Perkakas konvensional
baut meja, T-slot, pahat + tool post, baut pahat, eretan (saddle), roda tangan (handwheel), skala (dial), tuas kopling, sabuk, pulley bertingkat, motor + tutup kipas, saklar, lampu kerja, bak penampung chip, wiper kaca, kunci chuck, pelindung (guard), rel (guideway), mur pengunci.

### 4. Manufaktur
baut rangka, pelat dasar, rel pemandu, sabuk, rantai, sensor (fotoelektrik/proximity), tombol emergency-stop, panel HMI, silinder pneumatik, selang angin, katup solenoid, filter, tabung pendingin, nozel semprot, conveyor, stopper, jig, pengunci (clamp), label mesin.

### 5. Perkebunan
baut tangki, tutup tangki, pipa uap, katup, saringan (strainer), perangkap (trap), pengukur tekanan, termometer, rantai ember, sabuk, pulley, motor + gearbox, poros pengaduk, blade/batang, layar getar (screen), penampung, selokan keluaran, lampu, panel kontrol.

### 6. Rumah tangga
baut casing, karet kaki (4), paking pintu, engsel, kabel + steker, saklar + lampu indikator, tutup, pengunci (latch), filter, selang, kran, tatakan (tray), rak, piringan (disc), bantalan (bearing), seal, roda (untuk mesin beroda), label panduan, baut motor.

### 7. Medis / kesehatan
baut casing, roda (4) + rem, pegangan dorong, soket warna (merah/biru), kabel sensor, elektroda, selang, klem, filter, layar + tombol, lampu indikator, alarm, rak/keranjang aksesori, layar pelindung, barcode scanner, pengunci kastor.

### 8. Lingkungan
baut tangki, tangga akses, pagar/railing, pipa inlet/outlet, flange + baut flange, katup (gate/butterfly), manometer, sensor level, pompa + coupling, motor, panel kontrol, indikator lampu, skimmer, pelampung (float), cover, saluran luapan, papan peringatan.

## Contoh: menambah langkah pada mesin besar

Mesin 4-silinder (seperti `main.js`) naik dari 13 → 28 langkah:

```
BASE PLATE → MOUNT BOLTS → MAIN BEARINGS → MAIN CAPS → CRANKSHAFT → FLYWHEEL →
CONNECTING RODS (×4) → PISTON 1 → RING 1 → PISTON 2 → ... →
BLOCK → BLOCK BOLTS → HEAD GASKET → HEAD → HEAD BOLTS →
VALVES (×8) → SPRINGS (×8) → CAMSHAFT → CAM CAPS →
TIMING CHAIN → TIMING COVER → FRONT SEAL →
SPARK PLUGS (×4) → IGNITION COILS →
INTAKE MANIFOLD → THROTTLE BODY → AIR FILTER →
EXHAUST MANIFOLD → O2 SENSOR →
OIL PAN → OIL FILTER → DIPSTICK →
PULLEYS → BELT → ALTERNATOR → STARTER → BATTERY → NAMEPLATE
```

## Contoh: excavator 1 silinder (sudah diterapkan di `excavator.js`)

32 langkah, `t` 0.6–16.2: BASE PLATE, MOUNT BOLTS, CRANKSHAFT, FLYWHEEL NUT, MAIN BEARINGS, CONNECTING ROD, PISTON, PISTON PIN, OIL PAN, DIPSTICK, OIL FILTER, CYLINDER BLOCK, BLOCK BOLTS, HEAD GASKET, CYLINDER HEAD, HEAD BOLTS, VALVES & SPRINGS, CAMSHAFT, VALVE COVER, CRANK PULLEY, TIMING CHAIN, TIMING COVER, ALTERNATOR, SPARK PLUG, DRIVE BELT, INTAKE PIPE, EXHAUST PIPE, SENSOR, STARTER, AIR FILTER, BATTERY, NAMEPLATE.

Part pengisi yang ditambahkan: 4 baut alas, mur flywheel, tutup bantalan + 2 baut, pin piston, bak oli, dipstick, filter oli, 4 baut blok, paking kepala, 4 baut kepala, tutup katup, pulley engkol, tutup rantai, alternator + braket, sabuk, sensor + kabel, starter + gear, saringan udara + elbow, baterai + 2 terminal, papan nama.

## Cara memakai

```
Baca SKILL.md, resep/00-KERANGKA.md, dan resep/10-part-tambahan.md.
Untuk mesin yang saya minta, terapkan aturan perakitan padat:
minimal 18 langkah, setiap part besar dipecah jadi badan → baut → paking → tutup → selang → label,
dan tambahkan part pengisi dari daftar bidangnya.
```
