# Daftar Mesin per Bidang (siap dijadikan video)

File ini melengkapi [VARIAN.md](VARIAN.md) dan [GAYA.md](GAYA.md). Isinya katalog mesin per bidang: **nama mesin → bagian yang perlu digambar → gerakan kuncinya**. Semua bisa dikerjakan dengan resep [SKILL.md](SKILL.md) (kanvas + toon + overlay + rekam); angka kinematika piston memakai rumus di VARIAN bagian 2–3, sedangkan mesin non-piston memakai satu variabel sudut `theta` yang diputar terus.

**Angka konkret (ukuran, posisi, gerakan) untuk semua mesin di daftar ini ada di folder [resep/](resep/00-KERANGKA.md)** — satu file per bidang, plus parameter tiap gaya visual di [resep/09-gaya-parameter.md](resep/09-gaya-parameter.md).

Cara pakai di prompt AI Anda:

```
Baca SKILL.md, VARIAN.md, dan DAFTAR-MESIN.md.
Buat video "cara kerja <nama mesin>" potret 9:16, 40 detik, gaya <pilih di GAYA.md>.
Ambil bagian & gerakan kunci dari DAFTAR-MESIN.md, lalu isi STEPS/STROKES sesuai mesin itu.
```

Aturan umum untuk semua mesin di bawah:
- **Mesin berputar** (pompa, kipas, turbin, motor listrik, kompresor): `theta` naik konstan; blade/impeller/rotor ikut `theta`.
- **Mesin bolak-balik** (piston, press, katup): pakai `Math.sin(theta)` atau noken eksentrik seperti resep camshaft.
- **Mesin aliran fluida**: `Points` bergerak sepanjang `CatmullRomCurve3` (pola sama seperti partikel campuran di SKILL.md).
- **Semua mesin bergerak sendiri**: tetap satu kanvas 720×1280, overlay digambar ke kanvas yang sama, tombol Rekam/Bagikan seperti biasa.

---

## 1. Alat berat pertambangan

| Mesin | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| Excavator hidrolik | Undercarriage + track, slew ring, boom, stick, bucket, silinder hidrolik (2–3), kabin, hydraulic pump | Slew ring berputar `theta`, boom naik-turun, stick lipat, bucket mengeruk; silinder teleskopik memanjang sesuai sudut boom |
| Bulldozer | Track, sprocket penggerak, idler, blade + silinder hidrolik, ripper, kabin | Track berjalan (link `InstancedMesh` bergerak), blade maju-mundur mendorong tanah (kotak cokelat) |
| Wheel loader | Roda besar, boom angkat, bucket, silinder, kabin | Bucket naik → tuang (rotasi bucket); roda berputar `theta` |
| Dump truck / haul truck | Roda raksasa (6), bak dump, silinder hidrolik angkat bak, kabin | Bak terangkat 55°, lalu turun; roda berputar sesuai jarak tempuh |
| Dragline / rope shovel | Boom panjang, bucket gantung, kabel hoist & drag, rumah sleeping | Drum hoist berputar, bucket tergantung mengayun masuk-keluar |
| Bucket wheel excavator | Roda bucket besar (6–8 ember), boom conveyor, counterweight, crawler | Roda bucket berputar `theta`, ember berganti terisi-kosong; conveyor belt berjalan |
| Longwall shearer | Drum pemotong (2), ranging arm, shearer body, conveyor AFC | Drum berputar `theta`, mesin bergerak menyusuri coal face (translasi) |
| Jumbo drill (underground) | Boom ganda, drill rig, shank + bit, crawler | Bit berputar + maju (feed), boom diarahkan ke muka terowongan |
| Rock drill / jackhammer | Piston impactor, shank, bit, silinder udara | Piston maju-mundur cepat (`sin` frekuensi tinggi), bit menembus batu |
| Jaw crusher | Rahang tetap, rahang ayun, eccentric shaft (flywheel), toggle plate | Rahang ayun membuka-menutup; flywheel berputar `theta`; batu masuk → pecah di ceruk |
| Cone crusher | Mantle, bowl liner, eccentric shaft, drive gear | Mantle berputar eksentrik (orbit) menghancurkan batu di celah |
| Ball mill | Drum silinder, liner bergelombang, bola baja, gear ring + pinion | Drum berputar `theta`, bola naik lalu jatuh bergiliran (simulasi 12–20 bola) |
| Hydrocyclone | Silinder atas, kerucut bawah, pipa masuk tangensial, vortex finder | Partikel berputar spiral (Points), keluar halus di atas / kasar di bawah |
| Thickener / clarifier | Tangki lebar, rake arm, shaft, scraper, overflow launder | Rake berputar pelan `theta`, flok mengendap, air jernih keluar atas |
| Slurry pump | Impeller, volute casing, suction, discharge | Impeller berputar `theta`, partikel tersuspensi keluar |
| Belt conveyor tambang | Pulley ujung, idler roller, belt, motor, batu di atas belt | Belt berjalan (tekstur / roller `theta`), batu bergerak searah belt |
| Mine hoist (shaft) | Drum kabel, kabel, cage/skip, sheave atas, motor | Drum berputar bolak-balik, kabel naik-turun, cage bergerak di shaft |
| LHD loader (underground) | Bucket depan, badan rendah, roda, kabin samping | Bucket mengeruk → angkat → tuang ke dump |
| Dredge | Ember rantai (bucket ladder) / cutterhead, ponton, meja kocok | Rantai ember berputar `theta`, pasir terangkat ke sluice box |
| Motor grader | Blade panjang + circle, scarifier, roda 6 | Blade berputar (circle `theta`) dan miring, roda berjalan |

Teks langkah saran: `BOOM & STICK` → `HYDRAULIC PUMP` → `PISTON & SLEW` → `TRACK DRIVE`; untuk pengolahan: `CRUSHING` → `GRINDING` → `SEPARATION` → `DEWATERING`.

---

## 2. Mesin perkakas pertanian

| Mesin | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| Traktor roda 4 | Mesin (blok kecil + piston), roda belakang besar, roda depan kecil, setir, poros PTO, kopling | Roda berputar `theta`, piston mengikuti siklus, PTO berputar |
| Traktor tangan (power tiller) | Mesin 1 silinder, rotor bajak (roda gigi cakar), setang | Rotor berputar `theta` menggarap tanah; tanah cokelat teraduk |
| Bajak singkal | Mata bajak melengkung, standard, beam, hitch | Mata bajak membalik tanah (kotak cokelat berbalik) |
| Rotavator | Poros rotor, banyak pisau L, gearbox, hitch | Pisau berputar `theta`, tanah remuk |
| Garu (harrow) | Rangka, gigi-gigi garu, hitch | Gigi menarik dan meratakan tanah |
| Seeder / penanam biji | Corong benih, seed plate, tabung jatuh, furrow opener, covering wheel | Seed plate berputar `theta`, biji jatuh satu per satu ke parit |
| Transplanter padi | Meja bibit, lengan penanam (2–4), float, crank | Lengan mengambil bibit → menancap → kembali; crank berputar `theta` |
| Sprayer boom | Tangki, pompa, pompa diafragma, boom + nozzle, katup | Pompa berdenyut, droplet `Points` keluar nozzle menyebar di atas tanaman |
| Combine harvester (padi/gandum) | Header reel, cutter bar, threshing drum, concave, sieve, blower, tank, tangki keluar | Reel berputar `theta`, drum memisahkan gabah, jerami keluar belakang, gabah masuk tangki |
| Thresher | Drum perontok, concave, kipas pembersih, ayakan | Drum berputar cepat, gabah jatuh lewat ayakan, kipas meniup jerami |
| Corn sheller | Drum pemipil, concave, puli, saringan | Drum berputar `theta`, jagung terpipil, tongkol keluar |
| Baler | Piston penekan, ruang tekan, needle, ikatan tali | Piston maju-mundur, bal jerami terbentuk lalu terikat |
| Chopper (perajang rumput) | Drum pisau, corong masuk, blower keluar | Drum berputar `theta`, rumput terpotong dan terlempar |
| Pompa air irigasi | Impeller, casing, pipa masuk-keluar, motor/pompa bahan bakar | Impeller berputar, air `Points` teralir ke saluran |
| Rice mill / huller | Rol karet (2), ayakan, blower, husk collector | Rol berputar berlawanan arah, gabah terkelupas, sekam tertiup |
| Power weeder | Cakram/rol penyiang, pisau, mesin kecil | Rol berputar `theta` mencabut gulma |
| Sugarcane harvester | Topper, crop divider, basecutter, chopper drum, elevator | Basecutter memotong, drum mencacah, elevator mengangkat tebu |
| Potato digger | Share penggali, belt separator, saringan | Share membalik tanah, umbi berjalan di belt |
| Trailer / gerobak pertanian | Rangka, roda, silinder tipper | Silinder teleskopik mengangkat bak |

Teks langkah saran: `MESIN & TRANSMISI` → `ROTOR/CUTTER` → `SISTEM HANTAR` → `PEMISAHAN`.

---

## 3. Mesin perkakas konvensional

| Mesin | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| Mesin bubut (lathe) | Headstock + chuck 3 rahang, spindle, tailstock, carriage, cross slide, tool post, leadscrew, chip | Chuck + benda kerja berputar `theta`; pahat maju menyusuri sumbu (translasi), chip tembaga menempel |
| Mesin frais vertikal | Spindle + collet + cutter, meja, saddle, knee, column, leadscrew | Cutter berputar `theta`; meja maju-mundur → bentuk alur |
| Mesin frais horizontal | Arbor + cutter, overarm, meja | Cutter berputar, meja bergerak melintang |
| Mesin bor duduk | Motor atas, pulley + belt, spindle, chuck, mata bor, meja | Spindle berputar `theta`, mata bor turun (gerakan feed) |
| Mesin bor radial | Kolom, lengan radial, kepala bor, spindle | Lengan berputar mengelilingi kolom, kepala bergeser di lengan |
| Mesin gerinda datar (surface grinder) | Roda gerinda, meja, chuck magnet, spindle | Roda berputar `theta`, meja gerak bolak-balik |
| Mesin gerinda silinder | Roda gerinda, benda kerja (2 center), meja | Benda kerja berputar, roda berputar, saling kontak |
| Mesin bubut CNC | Turret 8 pahat, chuck, ballscrew, slide, control panel | Turret berputar `theta`, slide gerak program tersimulasi |
| Mesin ketam (shaper) | Ram + pahat, meja, crank + connecting rod | Ram maju-mundur (crank `theta`), pahat memangkas |
| Mesin serut (planer) | Meja panjang bolak-balik, portal + pahat | Meja maju-mundur, pahat naik-turun tiap langkah |
| Mesin gergaji pita (bandsaw) | Roda 2, pita gergaji, vise, rangka | Roda berputar `theta`, pita bergerak memotong |
| Mesin gergaji potong (chop saw) | Piringan gergaji, lengan, vise | Piringan berputar, lengan turun |
| Smeralda / EDM | Elektroda (tool), benda kerja, dielektrik, spark | Elektroda turun pelan, percikan api `Points` |
| Wire EDM | Kawat bergerak, drum 2, benda kerja | Kawat bergerak vertikal, celah memotong |
| Mesin press hidrolik / mekanik | Ram, silinder hidrolik / flywheel + clutch, die, bolster | Ram turun-naik (atas: flywheel berputar), benda kerja terpancang |
| Shearing machine | Bilah atas (ram), bilah bawah, backgauge, kopling | Bilah atas turun memotong pelat |
| Press brake (lip folding) | Ram, punch, V-die, backgauge | Punch menekan pelat ke V-die → lengkungan |
| Tapping / threading | Spindle + tap, benda kerja, coolant | Spindle berputar maju-mundur `theta` |
| Gear hobbing | Hob cutter, blank, arbor, feed | Hob dan blank berputar sinkron (rasio gigi) |
| Gear shaper | Cutter shaper, blank, ram | Ram maju-mundur, blank berputar sinkron |
| Broaching machine | Broach (batang tajam berjajar), puller | Broach ditarik melewati benda kerja |
| Power hammer / forging | Ram, anvil, die, crank miring | Ram turun cepat, benda kerja memanjang |
| Thread rolling | Rol 2 (atau 3), blank | Rol berputar berlawanan, ulir terbentuk |
| Jig borer | Spindle presisi, meja berkoordinat, handwheel | Handwheel berputar → meja bergeser (skala koordinat) |

Teks langkah saran: `MESIN & SPINDLE` → `PENCEKAM BAHAN` → `GERAK POTONG` → `GERAK HANTAR`.

---

## 4. Mesin produksi manufaktur

| Mesin | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| Injection molding | Hopper, barrel + screw, heater band, nozzle, mold 2 belah, clamping unit | Screw mendorong maju, mold menutup → plastik cair mengisi → mold buka → produk jatuh |
| Blow molding | Extruder + parison head, mold 2 belah, blowing rod | Parison turun, mold menutup, udara mengembang mempreng parison ke dinding |
| Extrusion | Hopper, screw, barrel, die, haul-off, cutter | Screw berputar `theta`, plastik keluar kontinu, cutter memotong |
| Blow film (plastic bag) | Die melingkar, gelembung film, rol penarik, rol gulung | Gelembung melar ke atas, rol berputar `theta`, gulungan membesar |
| Thermoforming | Pemanas, lembar plastik, mold, vakum | Lembar melunak → vakum menarik ke mold → terpotong |
| Die casting | Injection chamber, plunger, mold, die | Plunger mendorong logam cair ke mold, mold terbuka |
| Stamping press | Press ram, die atas-bawah, strip logam, feeder | Strip maju tiap langkah, ram turun memotong/mencetak bentuk |
| CNC press brake | Ram, punch, V-die, backgauge | Punch menekan strip sesuai sudut |
| Las robot | Lengan robot (6 sumbu), torch las, meja jig, busur | Lengan bergerak mengikuti jalur, percikan `Points` di titik las |
| Robot rakitan / pick and place | Lengan + gripper, conveyor masuk-keluar | Gripper ambil → angkat → taruh (loop ikut `theta`/time) |
| Conveyor + packing | Belt, roller, sensor, box, sealer | Kotak bergerak di belt, sealer turun merekatkan |
| Mesin filling botol | Nozzle isi, katup, botol di conveyor, capping head | Nozzle mengisi botol, botol bergerak, cap diputar `theta` |
| Mesin cuci botol (rotary) | Pegangan botol, nozzle semprot, drum putar | Drum berputar, botol disemprot air `Points` |
| Mesin label / labeling | Rol label, aplikator, botol, belt | Label terkelupas dari rol, menempel saat botol lewat |
| Mesin carton sealer | Belt, flap folder, selotip roll | Karton lewat, selotip terpasang, flap dilipat |
| SMT pick and place | Head dengan nozzle, reel komponen, PCB, kamera | Nozzle menghisap komponen → tempatkan di PCB; PCB bergerak |
| Wave soldering | Pompa gelombang solder, palet PCB, preheater | PCB melewati gelombang solder (gelombang naik-turun halus) |
| 3D printer FDM | Spool filament, extruder/hotend, bed, poros X/Y/Z | Hotend bergerak X-Y, filament keluar, objek menumpuk lapis demi lapis |
| Resin printer SLA | Vat resin, platform, laser + cermin, lapisan | Platform naik pelan, laser memindai tiap lapis |
| Laser cutter | Sumber laser, cermin + lensa, nozzle udara, bed, kisi | Head X-Y bergerak, garis potong bercahaya menyusuri pelat |
| Waterjet cutting | Pompa tekanan tinggi, nozzle + orifice, penangkap, head | Head X-Y bergerak, aliran air + abrasif memotong (garis biru) |
| Mesin tenun (loom) | Benang lungsin (warp), benang pakan (weft), shuttle/rapier, heddle, reed, roller | Heddle naik-turun, pakan melintas, reed menekan → kain terbentuk |
| Mesin jahit (produksi) | Jarum, hook/rotary, benang atas + bawah, feed dog, motor | Jarum naik-turun cepat, kain maju; benang membentuk jahitan |
| Mesin rajut (knitting) | Jarum-jarum rajut, cam, benang, silinder | Jarum naik-turun bergantian, kain rajut memanjang |
| Mesin pintal (spinning frame) | Rol draft, spindle + bobbin, traveler, benang | Rol memanjangkan serat, spindle berputar `theta` melilit benang |
| Mesin kertas (paper machine) | Headbox, wire, press, dryer (silinder), kalender, reel | Bubur kertas di wire, air menetes, silinder pengering `theta`, gulungan membesar |
| Cetak offset | Plat, blanket, silinder cetak, silinder tinta, kertas | Silinder berputar sinkron, tinta pindah plat → blanket → kertas |
| Cetak flekso / rotogravure | Silinder cetak, doctor blade, ank, kertas | Silinder berputar, tinta mengisi cel, kertas menerima cetakan |
| Mesin rolling baja | Rol atas-bawah, billet, meja, pendingin | Rol berputar, billet memanjang dan menipis, air pendingin `Points` |
| Continuous casting | Ladle, tundish, mold, rol pemandu, billet | Logam cair mengalir, billet memadat lalu dibengkokkan keluar |
| Mesin injection PET (preform) | Screw, mold multi-cavity, pendingin | Siklus injeksi → dingin → buka → preform jatuh |
| Mesin pasta / mie | Roll press, ekstruder, cetakan | Adonan ditekan, mie tercetak keluar |
| Palletizer | Lengan/robot, gripper, kartus, palet | Kotak disusun berlapis-lapis |
| Resin winding / filament | Mandrel, rol serat, bak resin | Serat dililit ke mandrel yang berputar |
| Mesin las titik (spot welding) | Elektroda 2, transformator, pelat | Elektroda menekan, percikan di titik las |
| Blister packing | Lembar plastik, pemanas, mold, foil | Plastik dipanaskan → vakum → foil disegel |

---

## 5. Mesin perkebunan

| Mesin / proses | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| Pabrik kelapa sawit — sterilizer | Tangki horizontal, keranjang buah (cage), katup uap, rel | Keranjang masuk → ditutup → uap menyemprot (uap `Points`) |
| Pabrik kelapa sawit — thresher (bunch stripper) | Drum berputar + batang pemukul, konveyor, fruit, tandan kosong | Drum berputar `theta`, buah lepas dari tandan, tandan keluar terpisah |
| Pabrik kelapa sawit — digester | Tangki silinder, pengaduk (beater arm), motor | Pengaduk berputar `theta`, buah hancur jadi bubur |
| Pabrik kelapa sawit — screw press | Screw (auger) tirus, barrel berlubang, cake discharge, crude oil bawah | Screw berputar, minyak keluar lewat lubang saring (garis kuning), cake keluar tengah |
| Pabrik kelapa sawit — kernel cracker | Rotor pemukul, ripple mill, ayakan | Rotor berputar, cangkang pecah, kernel keluar |
| Pabrik kelapa sawit — kernel separator | Blower + cyclone, ayakan getar | Kipas meniup cangkang (lebih ringan), kernel jatuh |
| Pabrik kelapa sawit — boiler + turbine | Boiler, pipa uap, turbin + generator, air feed | Uap mengalir dari boiler (Points putih), turbin berputar `theta` |
| Pengupas kelapa | Mata pengupas + tuas, akar kelapa, poros | Tuas menarik kelopak kelapa |
| Penggerus kelapa (coconut grater) | Silinder penggerus, motor | Silinder berputar, kelapa terparut |
| Oil expeller / pengepres biji | Screw, barrel, heater, nozzle minyak | Screw menekan biji, minyak menetes |
| Kopi pulper | Silinder pemeras, drum berlubang, pengaduk | Drum memisahkan pulp dan biji, air menyemprot |
| Kopi huller | Rol karet, ayakan, blower | Rol menggosok sekam, biji bersih keluar |
| Kopi roaster | Drum berputar + burner + cooling tray | Drum berputar, biji berubah warna (cokelat makin gelap), udara panas |
| Kakao fermenter + dryer | Bak fermentasi, rak deret, pengaduk | Biji berpindah rak, pengaduk mengaduk tiap jam tersimulasi |
| Kakao winnower + conch | Pemecah, ayakan, blower, drum conch + roller | Blower memisahkan nib dan shell; conch mengaduk cokelat lama (putaran `theta`) |
| Pabrik gula — cane crusher (roll mill) | Rol bergelombang 3–4, gigi miring, cane carrier, ampas | Rol berputar sinkron, nira keluar bawah (garis hijau), ampas keluar conveyor |
| Pabrik gula — clarifier + evaporator | Tangki pengendap, pan evaporator multi-efek, pipa uap | Uap mengalir, nira mengental, kotoran mengendap |
| Pabrik gula — centrifuge | Bak silindris berlubang, katup bawah, penggerak | Bak berputar `theta`, kristal menempel dinding, cairan keluar |
| Pengering (dryer) rotary | Drum berputar, burner, hembusan udara panas | Drum berputar dan sedikit miring; bahan bergerak turun |
| Tembakau curing barn | Rak daun, pemanas, kipas sirkulasi | Kipas berputar, udara panas bersirkulasi, daun menguning lalu kering |
| Pengolahan teh | Withering trough (kipas), rolling ball, dryer bertekanan | Kipas berputar, daun menguning; rol menggulung daun; panas mengeringkan |
| Pengolahan karet — creping | Rol mangle bergelombang, koagulum, air semprot | Rol berputar, lembar karet berkerut |
| Karet — shredder | Rol penggiling, pisau, conveyor | Rol berputar menghancurkan koagulum |
| Pemanen sawit (motor sawit) | Lengan teleskopik + pisau dodos/sickle, motor | Lengan memanjang, pisau memotong tandan |
| Brondolan collector / perambut buah | Rake/konveyor, tongkat penarik | Alat menyapu buah yang jatuh |
| Pompa irigasi tetes | Pompa, filter, pipa utama, emitter | Pompa berdenyut, titik air menetes di tiap emitter (`Points`) |
| Mesin fogging / termal | Silinder pembakar, nozzle, kipas/blower | Asap `Points` berhembus keluar |
| Pengolah lahan gambut | Excavator kecil + drainase, traktor | Excavator menggali saluran, tanah gambut berwarna gelap |

---

## 6. Mesin rumah tangga

| Mesin | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| Mesin cuci bukaan depan | Drum berlubang, pulley + belt, motor, door glass, baling-baling pengangkat | Drum berputar `theta` maju-mundur, pakaian berputar, air + gelembung `Points` |
| Mesin cuci bukaan atas | Agitator/pulsator, tabung, motor + gearbox | Pulsator berputar bolak-balik, air mencipta pusaran |
| Pengering pakaian | Drum, kipas, heater, filter | Drum berputar `theta`, udara panas bersirkulasi |
| Kulkas | Kompresor (piston/scroll), pipa kondensor (belakang), kapiler, evaporator, thermostat | Kompresor berdenyut, fluida `Points` berputar siklus freon: kompres → dingin → menguap |
| AC split | Kompresor, kondensor (unit luar) + kipas, katup ekspansi, evaporator (unit dalam) + blower | Kipas luar-dalam berputar `theta`, udara dingin keluar (garis biru) |
| Vacuum cleaner | Motor + turbin (impeller), filter, reservoir debu, pipa, nozzle | Impeller berputar cepat, partikel debu tersedot masuk |
| Blender | Motor, kopling, mata pisau 4, jar | Pisau berputar cepat, potongan buah berputar (partikel) |
| Mixer / hand mixer | Motor, roda gigi, pengaduk (beater), mangkuk | Pengaduk berputar `theta`, adonan berputar |
| Food processor | Motor, poros, cakram pisau/slicer, mangkuk | Cakram berputar, bahan teriris |
| Juicer | Mesin peras: auger, saringan, corong pulp | Auger berputar `theta`, air buah keluar satu lubang, ampas lubang lain |
| Rice cooker | Inner pot, elemen pemanas, sensor thermostat, tutup | Air menguap (`Points` uap), nasi matang, tutup mengunci |
| Microwave oven | Magnetron, waveguide, turntable, stirrer, logam | Magnetron memancarkan gelombang (garis), turntable berputar `theta`, molekul air bergetar |
| Oven listrik | Elemen pemanas atas-bawah, kipas konveksi, rak | Elemen membara (orange), kipas berputar |
| Toaster | Kawat nikelin, lift carriage, timer | Slot memanas, roti naik-turun (pegas) |
| Dispenser air | Tangki, tabung panas-dingin, kran, kompresor/pemanas | Air mengalir saat kran ditekan, gelembung muncul |
| Kondisi kompresor / jet pump | Motor, impeller, casing, tabung tekanan, pipa hisap & tekan, foot valve | Impeller berputar, air tersedot lalu tertekan ke pipa |
| Pompa submersible kolam | Impeller, strainer, casing | Impeller berputar, air teralir ke atas |
| Electric fan | Motor, baling-baling, guard, tombol kecepatan | Baling-baling berputar `theta` |
| Air purifier | Pre-filter, HEPA, karbon, kipas sentrifugal | Kipas berputar, partikel debu tersaring makin rapat |
| Kompor gas | Burner, lubang api, injektor, katup | Api biru (kerucut kecil), katup mengatur besar api |
| Range hood / cooker hood | Impeller sentrifugal, filter kisi, lampu | Impeller berputar, asap naik tersedot |
| Mesin jahit rumah tangga | Jarum, hook, feed dog, roda tangan, pedal | Jarum naik-turun, kain maju |
| Setrika uap | Tangki air, elemen pemanas, pompa, soleplate | Uap `Points` keluar lubang, pelat panas |
| Hair dryer | Motor, kipas, elemen pemanas, nozzle | Kipas berputar, udara panas keluar |
| Electric shaver | Motor, pisau putar/osilasi, foil | Mata pisau berputar/bergetar cepat |
| Bor listrik | Motor, reduction gear, chuck, mata bor, saklar | Chuck dan mata bor berputar `theta` |
| Air fryer | Basket, elemen pemanas, kipas konveksi | Kipas berputar, udara panas berputar mengelilingi makanan |
| Water heater (listrik/gas) | Tangki, elemen/pembakar, termostat, pipa air | Air mengalir, elemen menyala, uap naik |
| Dispenser sabun otomatis | Sensor, pompa kecil, tabung sabun | Pompa mendorong sabun keluar saat sensor aktif |
| Gerobak / mesin jahit portable | — | — |

---

## 7. Mesin medis dan kesehatan

| Mesin | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| X-ray radiografi | Tabung sinar-X (katoda + anoda berputar), kolimator, detektor, meja pasien | Elektron dari katoda ke anoda (partikel), sinar keluar sebagai berkas garis, bayangan tulang di detektor |
| CT scanner | Gantry (cincin), tabung sinar-X berputar, detektor busur, meja | Gantry berputar `theta`, meja bergerak masuk, berkas menyapu potongan (slice) |
| MRI | Magnet utama (kumparan superkonduktor), gradien (3 sumbu), kumparan RF, meja | Molekul hidrogen berputar menyejajarkan (spin), pulsa RF, sinyal keluar; meja masuk |
| Ultrasound / USG | Probe (transduser), berkas akustik, layar | Gelombang suara memantul (garis lengkung), gambar dibentuk dari gema |
| Ventilator | Blower/turbin, katup inspirasi & ekspirasi, tabung, humidifier, bellows | Bellows mengembang (udara masuk) lalu mengempis (keluar), kurva tekanan di layar |
| Anesthesia machine | Vaporizer, rotameter (tabung aliran), tabung soda lime, reservoir bag, ventilator | Gas mengalir dari rotameter (gelembung di tabung), bag mengembang-mengempis |
| Infusion pump / syringe pump | Motor stepper, lead screw, penghisap (plunger), IV line, tabung | Plunger/cairan mendorong maju pelan, tetes jatuh dari drip chamber |
| Dialysis machine | Pompa darah (roller), dialyzer (serat kapiler), pompa dialisat, klem, bubble trap | Roller pompa berputar `theta`, darah mengalir ke dialyzer, zat buangan berpindah ke dialisat |
| Defibrillator | Kapasitor, pengisi daya, elektroda 2, saklar, layar | Kapasitor mengisi (bar), tombol ditekan → lonjakan listrik ke elektroda (percikan) |
| ECG / monitor pasien | Elektroda, amplifier, filter, layar | Gelombang P-QRS-T bergerak di layar, kabel menempel di badan |
| Patient monitor | Modul SpO2, NIBP, ECG, layar | Tracing berjalan, angka vital berubah |
| Hematology analyzer / lab analyzer | Jarum hisap sampel, reagen, kuvet, lampu + fotodetektor, mixer | Jarum mengambil sampel, reagen mengalir, kuvet dibaca (berkas cahaya), hasil muncul |
| Lab centrifuge | Rotor 6–12 tabung, poros, motor, penutup | Rotor berputar cepat `theta`, tabung miring ke luar (gaya sentrifugal), sel mengendap |
| Mikroskop | Lensa objektif (revolver), okuler, meja, lampu, fokus | Lensa berputar (revolver), meja naik-turun untuk fokus, berkas cahaya menembus objek |
| Autoclave | Ruang tekanan, tutup, seal, elemen pemanas, katup uap, pipa | Uap mengisi ruang (Points), tekanan naik (bar), katup membuang |
| Inkubator bayi | Lempeng pemanas, kipas, humidifier, dinding akrilik, sensor | Sirkulasi udara hangat, uap embun keluar, suhu stabil |
| Nebulizer | Kompresor, tabung obat, nozzle, masker | Kompresor berdenyut, kabut obat keluar (partikel awan) |
| Oxygen concentrator | Kompresor, zeolit (2 tangki), katup, kanula | Kompresor berdenyut, tangki bergantian menyerap/menghasilkan oksigen, oksigen tersalur |
| Mesin terapi sinar (LINAC) | Gantry, kepala radiasi (MLC / multileaf collimator), meja | Gantry berputar mengelilingi pasien, daun penahan membentuk berkas sesuai target |
| Robotic surgery | Lengan robot (4), instrumen, kamera, console | Lengan bergerak halus mengikuti tangan operator, instrumen berputar |
| Heart-lung machine (CPB) | Pompa roller, oksigenator, reservoir, tabung, filter | Roller berputar `theta`, darah mengalir ke oksigenator, bubbles/gas keluar, kembali ke tubuh |
| Endoscope | Tabung lentur, serat optik, lensa, sumber cahaya | Ujung tabung menekuk (tip deflection), cahaya mengarah ke jaringan, gambar di layar |
| Defibrillator AED | Kapasitor, speaker, elektroda | Suara perintah, kapasitor mengisi, tombol siap menyala |
| Dental chair unit | Kursi, lampu, handpiece (bor gigi), cairan air + hisap, scaler | Bor gigi berputar `theta`, air menyemprot ke titik bor, hisap menyedot |
| Syringe pump (portable) | Motor, lead screw, penekan, syringe | Penekan maju pelan memeras syringe |
| Blood pressure monitor | Pompa (bulb), manset, sensor, katup | Manset mengembang (tekanan naik), katup buka pelan, pulse menggebub |
| Infant warmer | Lempeng inframerah, rak, kulit, sensor | Sinar inframerah menyinari bayi (kerucut cahaya), suhu tampil |
| Mesin cuci instrumen (washer disinfector) | Rak, nozzle putar 2, pompa, pemanas | Nozzle berputar, semprotan air + deterjen ke instrumen |

---

## 8. Mesin pengolahan lingkungan

| Mesin / tahap | Bagian yang digambar | Gerakan kunci |
|---|---|---|
| Koagulasi–flokulasi | Tangki cepat (mixer cepat), tangki lambat (mixer lambat), koagulan | Mixer cepat berputar (pengaduk cepat), partikel kecil berkumpul jadi flok (partikel menggumpal) |
| Sedimentasi / clarifier | Tangki lebar, rake arm, pipa masuk tengah, launder keluar | Rake berputar pelan, flok mengendap ke dasar, air jernih meluap atas |
| Filtrasi (sand filter) | Tangki, lapisan pasir, kerikil, underdrain, katup backwash | Air meresap ke bawah, kotoran tertahan di pasir, backwash ke atas |
| Klorinasi / disinfeksi | Pompa dosis, tangki NaClO, pipa suntik, tangki kontak | Pompa berdenyut menyuntik klorin (tetes), gelembung bercampur |
| UV sterilizer | Lampu UV, pipa kuarsa, selongsong, sensor | Air mengalir di selongsong, sinar UV ungu menembus, mikroba mati (partikel hilang) |
| Reverse osmosis (RO) | Pompa tekanan tinggi, modul membran spiral, tangki permeate, brine | Pompa mendorong air (tekanan), air murni lewat membran, garam tertahan dan keluar sebagai brine |
| Desalinasi termal (MSF) | Ruang evaporator bertingkat, kondensor, pemanas, brine | Uap mengembun di kondensor (tetes air), air garam pekat keluar |
| Aerasi / diffuser | Blower, pipa bawah, diffuser (gelembung), bak | Blower berdenyut, gelembung udara naik (partikel) mengaduk air |
| Lumpur aktif — clarifier akhir | Bak aeration, clarifier, pompa return sludge | Lumpur mengendap, sebagian dikembalikan ke aerasi, air bersih keluar |
| Sludge dewatering (belt press / filter press) | Belt berjalan, rol penekan, plat filter, cake | Belt berjalan, air terperas keluar, cake kering jatuh |
| Incinerator | Ruang bakar, burner, ruang sekunder, cerobong, grate | Sampah masuk, api menyala (partikel oranye), asap naik ke cerobong (setelah filter) |
| Pemilah sampah (sorter) | Conveyor, pemilah magnet, layar trommel, blower | Magnet menarik logam, trommel berputar memilah ukuran, kipas meniup plastik ringan |
| Shredder sampah | Rotor pisau 2 poros, hopper, grid saringan | Pisau berputar berlawanan, sampah tercabik |
| Komposter / bokashi | Bak, pengaduk, kipas, pipa udara | Pengaduk berputar, uap keluar, bahan menyusut dan menghitam |
| Biogas digester | Tangki kedap, pengaduk, inlet limbah, penampung gas (gas holder), gas | Limbah masuk, pengaduk berputar, gelembung metana naik (partikel), gas terisi ke penampung |
| Scrubber basah (wet scrubber) | Menara, nozzle semprot, media isian, demister, blower | Gas masuk bawah, semprotan air dari atas (tetes), gas bersih keluar atas |
| Cyclone separator | Silinder atas, kerucut bawah, pipa masuk tangensial, vortex finder | Gas berputar spiral, debu keluar bawah, gas bersih keluar atas |
| Baghouse filter | Kain filter (bag), cage, hopper, pulsa udara | Gas lewat ke kain, debu tertahan, pulsa udara membalik melepas debu ke hopper |
| Electrostatic precipitator (ESP) | Elektroda negatif (kawat), pelat pengumpul, hammer ketuk | Partikel termuati menempel pelat, hammer mengetuk (berdenyut) menjatuhkan debu |
| Catalytic converter | Dua blok sarang lebah (honeycomb), selubung, sensor O2 | Gas buang lewat, molekul kotor berubah jadi molekul bersih |
| Water scrubber karbon aktif | Tangki karbon, inlet/outlet, katup | Gas lewat lapisan karbon, bau/zat beracun terjerat |
| Alat penangkap minyak (oil-water separator) | Bak pemisah, pelat miring (corrugated), skimmer, pipa | Minyak mengapung ke atas (warna kuning), air keluar bawah, skimmer menyapu minyak |
| Pengolahan sampah elektronik (e-waste) | Conveyor, pemisah magnet, krios, crusher, meja pemisahan | Sampah dipilah, logam magnet terpisah, plastik terpisah |
| Pemulihan PET (baling + cuci) | Bal, belt, crusher, bak cuci, pengering, pellet | PET dicacah, dicuci (gelembung), kering, jadi pellet |
| Pengolahan air hujan (rain harvesting) | Talang, filter daun, tangki, pompa, overflow | Hujan masuk, filter menyaring daun, air terkumpul, pompa menyalurkan |
| Chiller / cooling tower | Menara pendingin, kipas, pompa, pelat penukar panas, kondensor | Kipas berputar, air disemprot dari atas, uap air naik, air dingin turun |

---

## Tips memilih mesin pertama

Untuk video pertama dari katalog ini, pilih mesin yang gerakannya paling mudah dibaca dalam 10–40 detik:

1. **Excavator hidrolik** — silinder teleskopik + boom: langsung dikenali.
2. **Mesin bubut** — benda kerja berputar + pahat maju: satu sumbu gerak saja.
3. **Mesin jahit** — jarum naik-turun + kain maju: sederhana, akrab.
4. **Mesin cuci bukaan depan** — drum berputar + air: mudah dibuat dan dicapai.
5. **Ventilator** — bellows mengembang-mengempis + kurva: sangat jelas di grafik.
6. **Cyclone separator** — spiral partikel debu: hemat geometri, efek besar.
7. **Pompa air** — impeller + aliran: paling dasar.
8. **Injection molding** — siklus lengkap: bagus untuk 40 detik penuh.

## Cara memverifikasi mesin baru

- Masih dengan `window.__engine(t)` (atau hook serupa): pastikan posisi part bergerak dan tidak melayang di t = 19.
- Untuk mesin berputar: cek `theta` naik sesuai waktu; part berputar mengikuti `theta`.
- Untuk mesin siklus (piston, press, katup): cek di 1 siklus penuh (`theta = 2π` atau `4π`) bagian kembali ke posisi awal.
- Teks overlay harus jujur: nama mesin sesuai, komponen sesuai, tidak mengarang angka kapasitas/tekanan/suhu.
