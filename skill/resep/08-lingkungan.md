# Resep Angka — Mesin Pengolahan Lingkungan (26 mesin)

Konvensi: [00-KERANGKA.md](00-KERANGKA.md). Banyak tahap berupa tangki + partikel + pipa; pakai `flow()` untuk aliran dan `u=(t*k+i/n)%1` untuk partikel.

---

### L-01 · Koagulasi–flokulasi
cam r14·el.20·ty1.4 | bbox 3.6×1.2×1.4
P: base box(3.0,.2,1.0)@(0,.1,0) steelD; bakCepat cylY(.45,.7)@(-1.0,.55,0) steel transparent .3; mixerCepat cylY(.08,.9)@(-1.0,.65,0) steelD [pivot]; paddleCepat 2×box(.34,.1,.08)@r.16 di mixer gold; bakLambat cylY(.45,.7)@(.2,.55,0) steel transparent .3; mixerLambat cylY(.08,.9)@(.2,.65,0) steelD [pivot]; paddleLambat 2×box(.34,.08,.1)@r.16 di mixer goldD; koagulan box(.2,.2,.2)@(-1.6,1.2,0) blue; partikel 18×sph(.04)@0,0,0 #8a8a9a [pivot]; flok 10×sph(.09)@0,0,0 woodD [pivot]; pipa cylX(.08,.8)@(-.4,.5,0) steelD
G: mixerCepat.rotation.y=θ*3.0; mixerLambat.rotation.y=θ*.6; paddleCepat ikut; partikel halus masuk bak cepat (x -1.4→-.6), berputar (r .3, sudut θ*3); flok tumbuh (scale .3→1) saat berpindah ke bak lambat (x -.6→.5) dan berputar pelan (sudut θ*.6)
S: BASE → FAST MIX → SLOW MIX → COAGULANT → FLOCS → OUTLET
K: COAGULATE → MIX → FLOCCULATE → SETTLE
V: mixer cepat berputar 5× lebih cepat dari lambat (3.0 vs 0.6); partikel bergerak -x→+x; flok membesar

### L-02 · Sedimentasi / clarifier
cam r17·el.18·ty1.4 | bbox 6.0×2.0×6.0
P: tank cylY(2.9,1.4)@(0,.9,0) steel transparent .3; air box(5.6,1.2,5.6)@(0,.9,0) #6fb8e8 transparent .35; rakeArm 4×box(2.6,.12,.16)@1.3,1.1,0 gold [pivot]; shaft cylY(.14,2.0)@(0,1.1,0) steelD [pivot]; bridge box(5.8,.26,.7)@(0,2.3,0) steel; feed cylY(.2,.9)@(0,2.3,0) orange; launder box(6.4,.26,.4)@(0,1.9,2.9) steelD; flok 22×sph(.09)@0,0,0 woodD [pivot]; sludge 10×sph(.1)@0,.3,0 woodDeep [pivot]; overflow 12×sph(.05)@0,1.7,2.7 #8fd8ff [pivot]
G: shaft.rotation.y=θ*.3; rakeArm.rotation.y=θ*.3; flok: turun (y 1.4→.4) sambil menyapu ke tengah (r 2.4→.6); sludge menumpuk di dasar; overflow meluap ke launder
S: TANK → BRIDGE → SHAFT → RAKE ARMS → LAUNDER → FEED
K: FEED → FLOCCULATE → SETTLE → RAKE SLUDGE → OVERFLOW
V: rakeArm r≤2.8; flok tidak keluar bak (r≤2.6); sludge y≈.3

### L-03 · Filtrasi (sand filter)
cam r14·el.20·ty1.6 | bbox 2.4×2.4×2.4
P: base box(1.8,.2,1.8)@(0,.1,0) steelD; tangki cylY(.9,2.0)@(0,1.2,0) steel transparent .35; pasir box(1.6,.7,1.6)@(0,.65,0) #d8c9a0 [pivot]; kerikil box(1.6,.3,1.6)@(0,.3,0) #8a8a8a; air box(1.6,1.0,1.6)@(0,1.95,0) #6fb8e8 transparent .35 [pivot]; kotoran 16×sph(.04)@0,0,0 woodD [pivot]; pipaMasuk cylY(.12,.6)@(0,2.5,0) steelD; pipaKeluar cylX(.12,.6)@(1.1,.4,0) steelD; valve tor(.16,.04)@(.5,2.4,0) red [pivot]; backwash 12×sph(.05)@0,0,0 #8fd8ff [pivot]
G: kotoran: masuk dari atas (y 2.5) turun ke pasir (y 1.1) lalu tertahan (menghilang setelah u=.6); air mengalir turun (y 2.2→.4); valve.rotation.y=θ*.5; pada fase backwash (ram(θ*.2)>.6) air naik dan kotoran terangkat; pasir.scale.y=.9+.1*sin θ*2
S: TANK → SAND → GRAVEL → INLET → OUTLET → BACKWASH
K: FILTER → TRAP → DRAIN → BACKWASH
V: kotoran tidak mencapai pipa keluar pada fase filter; air turun saat filter, naik saat backwash

### L-04 · Klorinasi / disinfeksi
cam r14·el.20·ty1.5 | bbox 3.6×1.6×1.2
P: base box(3.0,.2,.9)@(0,.1,0) steelD; tangkiKlorin cylY(.4,.8)@(-1.3,1.0,0) steelL; pompa box(.4,.4,.4)@(-.8,.6,0) gold [pivot]; pipaSuntik cylX(.08,1.0)@(0,.6,0) steelD; pipaAir cylX(.16,2.4)@(0,.95,0) steelL transparent .35; air 20×sph(.05)@0,.95,0 #6fb8e8 [pivot]; klorin 10×sph(.04)@0,0,0 #f0f060 [pivot]; gelembung 12×sph(.03)@0,0,0 #bfe8ff [pivot]; tangkiKontak box(1.2,.8,.8)@(1.4,1.0,0) steel transparent .3; flowMeter cylZ(.12,.06)@(-.4,1.1,.2) goldD
G: pompa berdenyut (scale 1+.1*|sin θ*4|); klorin: dari tangkiKlorin → pompa → pipaSuntik → pipaAir (x -1.2→1.8); gelembung mengikuti klorin; air bergerak +x
S: TANK → PUMP → INJECTOR → CONTACT TANK → OUTLET
K: MEASURE → DOSE → MIX → CONTACT
V: klorin masuk pipa air di titik x≈-0.4 lalu mengalir bersama air; tidak ada klorin di luar pipa; tangki kontak y≈1.0

### L-05 · UV sterilizer
cam r14·el.20·ty1.5 | bbox 3.0×1.6×1.6
P: base box(2.4,.2,1.2)@(0,.1,0) steelD; selongsong cylX(.28,2.2)@(0,.8,0) steelL transparent .3; lampu cylX(.12,1.6)@(0,.8,0) #bf8cff [pivot]; sinarUV 4×tor(.16,.02)@0,0,0 #b48cff transparent .4 [pivot]; air 20×sph(.05)@0,0,0 #6fb8e8 [pivot]; mikroba 10×sph(.04)@0,0,0 #8a8a9a [pivot]; pipaMasuk cylX(.16,.6)@(-1.5,.8,0) steelD; pipaKeluar cylX(.16,.6)@(1.5,.8,0) steelD; sensor box(.1,.1,.06)@(.6,1.0,.3) goldD; panel box(.3,.2,.05)@(-1.1,1.2,.4) dark
G: sinarUV berdenyut (scale 1+.06*sin θ*6); air mengalir -x→+x (u=(t*.4+i/20)%1); mikroba bersama air lalu menghilang (opacity turun) saat melewati sinar (|x|<.6)
S: BASE → LAMP → SLEEVE → INLET → OUTLET → SENSOR
K: LAMP ON → FLOW → IRRADIATE → STERILIZE
V: air x∈[-2.2,2.2]; mikroba hidup sebelum |x|<.6 dan hilang setelahnya; lampu di sumbu selongsong (y=.8)

### L-06 · Reverse osmosis (RO)
cam r15·el.20·ty1.5 | bbox 3.6×1.6×1.2
P: base box(3.0,.2,.9)@(0,.1,0) steelD; pompa box(.5,.5,.5)@(-1.3,.65,0) gold [pivot]; pipa cylX(.1,1.0)@(-.6,.8,0) steelD; modul cylX(.2,1.6)@(.4,.8,0) steelL transparent .35; membran 3×cylX(.14,1.4)@(.4,.8,0) #cfe8f0 transparent .4; air 16×sph(.05)@0,0,0 #6fb8e8 [pivot]; garam 12×sph(.04)@0,0,0 #8a8a9a [pivot]; permeate cylY(.12,1.0)@(1.3,.4,0) steelD; brine cylY(.12,1.0)@(1.6,1.2,0) steelD; gauge box(.2,.2,.06)@(-.9,1.2,.3) red; airMurni 12×sph(.04)@0,0,0 #8fd8ff [pivot]
G: pompa berdenyut; air: masuk dari kiri dengan tekanan tinggi; di membran: air (biru) melewati ke bawah → permeate (x 1.3, y .4); garam tetap di atas → brine (x 1.6, y 1.2); u=(t*.5+i/16)%1
S: PUMP → MODULE → MEMBRANE → PERMEATE → BRINE
K: PUMP → PRESSURIZE → SEPARATE → COLLECT
V: air murni keluar bawah (permeate); garam keluar atas (brine); tidak ada garam di permeate; pompa x=-1.3

### L-07 · Desalinasi termal (MSF)
cam r16·el.20·ty1.8 | bbox 4.4×1.8×1.6
P: base box(3.8,.2,1.2)@(0,.1,0) steelD; ruangL box(1.2,.8,.9)@(-1.2,1.0,0) steel transparent .3; ruangM box(1.2,.8,.9)@(0,1.0,0) steel transparent .3; ruangR box(1.2,.8,.9)@(1.2,1.0,0) steel transparent .3; pemanas 4×box(.06,.6,.8)@(-1.7,1.0,0) orange [pivot]; uap 16×sph(.05)@0,0,0 white [pivot]; kondensor 3×cylZ(.12,.7)@(-1.2/0/1.2,1.35,0) steelD; tetes 12×sph(.04)@0,0,0 #8fd8ff [pivot]; brineCone cone(.2,.05,.4)@(1.6,.5,0) steelD; airLaut 14×sph(.05)@0,0,0 #6fb8e8 [pivot]; pipaBawah cylX(.08,3.2)@(0,.5,0) steelD
G: uap: naik di ruang kiri (y 1.0→1.6) lalu mengembun di kondensor (tetes jatuh, y 1.3→.8); air laut mengalir dari kanan ke kiri (x 1.6→-1.6) dengan suhu naik; brine keluar kanan bawah
S: HEATER → EVAPORATE → CONDENSE → COLLECT → BRINE OUT
K: HEAT → EVAPORATE → CONDENSE → DISTILL
V: uap hanya naik di ruang kiri lalu turun sebagai tetes; air laut bergerak -x; tetes tidak masuk brine

### L-08 · Aerasi / diffuser
cam r15·el.18·ty1.4 | bbox 4.0×1.4×2.0
P: base box(3.4,.2,1.6)@(0,.1,0) steelD; bak box(3.2,1.0,1.6)@(0,.65,0) steel transparent .3; air box(3.1,.8,1.5)@(0,.65,0) #6fb8e8 transparent .4; blower box(.6,.6,.6)@(-1.8,.45,0) gold [pivot]; blowerBlade 4×box(.4,.08,.08)@r.2 di blower steel; pipaUtama cylX(.1,3.0)@(0,.3,0) steelD; diffuser 4×box(.4,.06,.4)@(-1.0..1.0,.25,0) dark; gelembung 30×sph(.05)@0,0,0 #bfe8ff [pivot]; permukaan box(3.1,.04,1.5)@(0,1.1,0) #8fd8ff transparent .45 [pivot]
G: blower.rotation.x=θ*4.0; gelembung: naik dari diffuser (y .3→1.1) dengan x bergeser +.1*sin(i), scale membesar, opacity turun; permukaan bergoyang (scale/pos y .005)
S: BASE → TANK → BLOWER → HEADER → DIFFUSERS → RISING
K: BLOW → BUBBLE → OXYGENATE → MIX
V: gelembung naik (y .3→1.1), tidak melewati dinding (|x|<1.55); blower.rotation.x=θ*4

### L-09 · Lumpur aktif — clarifier akhir
cam r16·el.18·ty1.5 | bbox 5.0×2.0×4.0
P: base box(4.4,.2,3.4)@(0,.1,0) steelD; bakAerasi box(1.8,.9,2.6)@(-1.5,.65,0) steel transparent .3; airA box(1.7,.7,2.5)@(-1.5,.65,0) #6fb8e8 transparent .4; gelembung 14×sph(.04)@-1.5,0,0 #bfe8ff [pivot]; clarifier cylY(1.3,1.2)@(1.2,.7,0) steel transparent .3; lumpur 16×sph(.07)@0,0,0 woodD [pivot]; airB box(2.4,.9,1.0)@(0,.7,0) #6fb8e8 transparent .35 [pivot]; pipaReturn cylX(.08,2.6)@(0,.25,0) steelD [pivot]; rakeArm box(2.4,.1,.12)@1.2,.9,0 gold [pivot]; airBersih 12×sph(.05)@1.2,1.3,0 #8fd8ff [pivot]; pompaReturn box(.3,.3,.3)@(-.2,.35,0) gold
G: gelembung naik di bak aerasi; lumpur: dari aerasi → clarifier, mengendap (y .8→.3), sebagian dialirkan kembali lewat pipaReturn (x 1.0→-1.5) ke aerasi (pompaReturn berputar); air bersih meluap di atas clarifier; rake berputar
S: AERATION → CLARIFIER → SETTLE → RETURN SLUDGE → EFFLUENT
K: AERATE → SETTLE → RETURN → CLARIFY
V: lumpur kembali ke aerasi lewat pipa (x turun); air bersih hanya keluar atas; pompa berputar

### L-10 · Sludge dewatering (belt press)
cam r15·el.20·ty1.5 | bbox 4.0×1.4×1.4
P: base box(3.4,.2,1.0)@(0,.1,0) steelD; beltBawah box(2.4,.05,.8)@(0,.75,0) dark [pivot]; beltAtas box(2.0,.05,.8)@(0,.9,0) dark rz-6 [pivot]; roller 6×cylZ(.16,.9)@(-1.2/-.4/.4/1.2,.7/0.9,0) steel; lumpur box(1.4,.2,.7)@(-1.4,.95,0) #6a5a3a [pivot]; air 16×sph(.04)@0,0,0 #8fd8ff [pivot]; cake 6×box(.24,.12,.4)@0,0,0 woodD [pivot]; wadah box(1.0,.3,.8)@(1.4,.35,0) steelD; motor box(.4,.4,.4)@(-1.7,.5,0) blue; remas 2×cylZ(.3,.9)@(.7,.8,0) goldD
G: roller.rotation.z=θ*1.6; belt bergerak (tekstur); lumpur masuk → di antara belt (y .85) → air terperas keluar bawah (y .7→.4) → cake keluar kanan dan jatuh ke wadah; wadah scale.y = ram(θ*.4)
S: FEED → BELT → ROLLERS → PRESS → CAKE OUT
K: FEED → PRESS → DEWATER → CAKE
V: lumpur masuk kiri, cake keluar kanan (x≈1.4); air menetes ke bawah; belt tidak berbalik arah

### L-11 · Incinerator
cam r15·el.20·ty2.0 | bbox 3.4×3.0×1.6
P: base box(2.8,.2,1.2)@(0,.1,0) steelD; ruangBakar box(1.6,1.2,1.2)@(-.4,.9,0) steelD; grate 6×box(.8,.06,.06)@-.4,.35,0 steel; api 8×cone(.12,.02,.5)@-.4,.6,0 orange [pivot]; ruangSekunder box(.8,.9,.9)@(.9,1.4,0) steelD; api2 4×cone(.08,.02,.3)@.9,1.4,0 #ffb06a [pivot]; cerobong cylY(.2,1.6)@.9,2.6,0 steel; asap 14×sph(.07)@.9,3.2,0 #8a8a9a [pivot]; sampah 8×box(.16,.12,.16)@-.8,.6,0 woodD [pivot]; abu 8×sph(.05)@-.4,.3,0 dark [pivot]; kipas cylX(.16,.5)@(.9,1.0,0) dark [pivot]; filter box(.4,.2,.5)@.9,2.1,0.6 steelD
G: sampah masuk dan turun ke grate; api berkedip (scale.y .7+.3*|sin θ*6|); abu jatuh; asap naik lewat cerobong (y 2.6→4.0), partikel filter tertahan; kipas.rotation.x=θ*3
S: FEED → GRATE → PRIMARY → SECONDARY → STACK
K: FEED → IGNITE → BURN → ASH OUT → CLEAN GAS
V: sampah berakhir jadi abu (fase); asap hanya dari cerobong; api tidak keluar ruang

### L-12 · Pemilah sampah (sorter)
cam r16·el.20·ty1.5 | bbox 5.0×1.4×1.6
P: base box(4.4,.2,1.0)@(0,.1,0) steelD; conveyor box(4.0,.06,.8)@(0,.7,0) dark [pivot]; roller 6×cylZ(.12,.86)@-1.8..1.8,.7,0 steel; sampah 12×box(.2,.14,.2)@0,0,0 woodD [pivot]; magnet cylY(.4,.5)@(-1.0,1.6,0) goldD [pivot]; logam 4×box(.16,.1,.16)@0,0,0 steel [pivot]; trommel cylX(.6,1.4)@(1.0,.9,0) steel transparent .35 [pivot]; trommelHole 8×box(.1,.1,.06)@r.5 di trommel steelD; plastik 8×box(.16,.1,.16)@0,0,0 #f0e060 [pivot]; blower cylX(.24,.5)@(1.9,1.1,0) dark [pivot]; organik 8×sph(.07)@0,0,0 #6a5a3a [pivot]; wadah 2×box(.6,.4,.6)@(2.4,.4,±.5) steelD
G: conveyor bergerak; sampah +x; di magnet: logam terangkat (y .9→1.4) lalu bergeser; di trommel: plastik tertahan di dalam berputar (trommel.rotation.x=θ*1.2), organik jatuh lewat lubang; blower meniup plastik ke wadah
S: CONVEYOR → MAGNET → TROMMEL → BLOWER → BINS
K: FEED → MAGNET SEPARATE → SCREEN → AIR SEPARATE
V: logam mengikuti magnet; organik jatuh dari trommel (y≈.3); plastik tertiup ke wadah; trommel.rotation.x=θ*1.2

### L-13 · Shredder sampah
cam r14·el.20·ty1.4 | bbox 3.0×1.4×1.4
P: base box(2.4,.2,1.0)@(0,.1,0) steelD; hopper box(1.0,.6,1.0)@(-.7,1.3,0) steelD; rotorL cylX(.3,.8)@(0,.95,±.22) goldD [pivot]; rotorR cylX(.3,.8)@(0,.95,∓.22) steel [pivot]; blade 8×box(.14,.16,.1)@r.3 di kedua rotor steelL; sampah 6×box(.3,.24,.3)@-1.2,1.4,0 woodD [pivot]; serpih 12×box(.1,.06,.1)@0,0,0 woodD [pivot]; conveyor box(1.4,.1,.6)@(1.2,.55,0) dark [pivot]; motor box(.5,.5,.5)@(-1.4,.5,0) blue
G: rotorL.rotation.x=θ*1.4; rotorR.rotation.x=-θ*1.4; sampah masuk hopper lalu tercabik; serpih jatuh ke conveyor (y .6) dan bergerak +x; belt bergerak
S: BASE → HOPPER → ROTORS → BLADES → CONVEYOR
K: FEED → SHRED → DROP → CONVEY
V: rotor berlawanan arah; serpih di conveyor (y≈.6); tidak ada serpih keluar ke belakang

### L-14 · Komposter / bokashi
cam r14·el.20·ty1.4 | bbox 2.8×1.4×1.6
P: base box(2.2,.2,1.2)@(0,.1,0) steelD; bak box(1.6,.8,1.2)@(0,.55,0) woodD; bahan box(1.4,.6,1.0)@(0,.5,0) #6a5a3a [pivot]; pengaduk cylX(.1,1.4)@(0,1.0,0) steelD [pivot]; paddle 6×box(.14,.2,.1)@r.14 di pengaduk steel; kipas cylX(.16,.6)@(1.1,1.2,0) dark [pivot]; pipaUdara 4×cylZ(.04,.4)@(-.6..,.3,0) steelD; uap 12×sph(.05)@0,1.2,0 white [pivot]; motor box(.4,.4,.4)@(-1.3,.5,0) blue; cair 10×sph(.03)@0,.9,0 #6a5a3a [pivot]
G: pengaduk.rotation.x=θ*.6; paddle ikut; kipas.rotation.x=θ*3.0; bahan.scale.y=1-.35*ram(θ*.25) (menyusut) dan warna menghitam (`color.lerp`); uap naik; cairan menetes
S: BIN → WASTE → AUGER → PADDLES → AIR PIPES → FAN
K: FILL → AERATE → TURN → CURE
V: bahan menyusut (scale.y turun) dan berubah warna; uap naik; pengaduk tetap di atas bahan (y≈1.0)

### L-15 · Biogas digester
cam r15·el.20·ty1.8 | bbox 3.0×2.4×2.2
P: base box(2.4,.2,1.6)@(0,.1,0) steelD; tangki cylY(1.0,1.6)@(0,1.0,0) steel transparent .3; limbah box(1.8,1.2,1.8)@(0,.8,0) #6a5a3a transparent .5 [pivot]; pengaduk cylY(.08,1.5)@(0,1.0,0) steelD [pivot]; blade 3×box(.6,.1,.1)@r.4 di pengaduk steel; inlet cylX(.12,.8)@(-1.4,.5,0) steelD; gasHolder dome `cone(.9,.4,.7)`@(0,2.1,0) goldD [pivot]; gas 12×sph(.08)@0,1.8,0 #8fd8ff [pivot]; gelembung 18×sph(.05)@0,0,0 #bfe8ff [pivot]; outlet cylX(.1,.7)@(1.3,1.9,0) steelD; kompor box(.4,.4,.4)@(2.0,.5,0) dark; api 3×cone(.05,.02,.16)@2.0,.8,0 blue
G: pengaduk.rotation.y=θ*.4; blade ikut; gelembung: naik dari limbah (y .9→1.8) berulang; gasHolder.scale.y=1+.15*ram(θ*.3) (mengisi); gas mengalir lewat outlet ke kompor (x 1.3→2.0); api berkedip
S: TANK → INLET → AGITATOR → DOME → GAS OUTLET → STOVE
K: FEED → DIGEST → GAS → BURN
V: gelembung naik ke dalam dome (y .9→1.8), tidak bocor ke samping; gas mengalir ke kompor (x naik); pengaduk.rotation.y=θ*.4

### L-16 · Scrubber basah (wet scrubber)
cam r15·el.20·ty2.2 | bbox 2.8×3.0×2.0
P: base box(2.2,.2,1.4)@(0,.1,0) steelD; menara cylY(.8,2.4)@(0,1.6,0) steel transparent .35; nozzle 3×cone(.12,.04,.2)@0,2.5,0 goldD [pivot]; semprot 18×sph(.05)@0,0,0 #8fd8ff [pivot]; media 3×box(1.2,.2,1.2)@0,1.2/1.5/1.8,0 steelD; gasKotor 14×sph(.06)@0,0,0 #8a8a9a [pivot]; gasBersih 12×sph(.05)@0,0,0 #bfe8ff [pivot]; blower cylX(.24,.5)@(1.2,2.8,0) dark [pivot]; inlet cylX(.2,.7)@(-1.2,.9,0) steelD; outlet cylX(.2,.7)@(1.2,2.8,0) steelD; penampung box(1.2,.4,1.2)@(0,.3,0) steelD; pompa box(.3,.3,.3)@(-.6,.3,0) gold
G: nozzle berputar (rotation.y=θ*1.2); semprot turun dari atas (y 2.4→.6) melawan gas; gasKotor masuk bawah (y .9) naik melewati media; keluar atas sebagai gasBersih; air di penampung
S: INLET → TOWER → NOZZLES → MEDIA → BLOWER → OUTLET
K: GAS IN → SPRAY → ABSORB → CLEAN GAS OUT
V: gas naik, air turun (berlawanan); gas kotor berubah jadi bersih setelah melewati media (y>1.8); nozzle y≈2.5

### L-17 · Cyclone separator
cam r14·el.20·ty1.8 | bbox 2.0×2.6×1.6
P: base box(1.6,.2,1.2)@(0,.1,0) steelD; silinder cylY(.5,1.0)@(0,1.9,0) steel transparent .35; kerucut cone(.5,.16,1.2)@(0,.9,0) steel; inlet cylZ(.2,.8)@(0,2.0,-.8) steelD; vortex cylY(.24,1.2)@(0,2.3,0) gold; debu 24×sph(.045)@0,0,0 woodD [pivot]; gasBersih 10×sph(.04)@0,2.8,0 #bfe8ff [pivot]; outletBawah cylY(.14,.4)@(0,.3,0) dark
G: debu i: spiral ke bawah di dinding (r .42, y 2.2→.8, sudut u*4TAU+i), lalu keluar bawah; gasBersih naik ke vortex (y 2.6→3.4); u=(t*.4+i/24)%1
S: INLET → CYLINDER → CONE → VORTEX FINDER → DUST OUTLET
K: FEED → SWIRL → CENTRIFUGE → SEPARATE
V: debu r∈[.3,.45] (dekat dinding); debu keluar bawah (y<.4); gas bersih keluar atas; tidak ada debu di vortex

### L-18 · Baghouse filter
cam r15·el.20·ty1.8 | bbox 3.0×2.4×1.8
P: base box(2.4,.2,1.4)@(0,.1,0) steelD; rumah box(2.0,1.8,1.4)@(0,1.2,0) steel transparent .3; bag 6×cylY(.14,1.4)@(-.7..0.7,1.2,±.3) white [pivot]; gasKotor 14×sph(.05)@0,0,0 #8a8a9a [pivot]; debu 10×sph(.04)@0,0,0 woodD [pivot]; hopper cone(1.0,.3,.5)@(0,.35,0) steelD [pivot]; pulsa cylX(.08,.6)@(1.2,2.2,0) steelD; gasBersih 10×sph(.04)@0,2.3,0 #bfe8ff [pivot]; kompresor box(.4,.4,.4)@(1.4,1.8,0) blue; katup tor(.1,.03)@(1.0,2.2,0) goldD [pivot]
G: gasKotor masuk bawah-samping naik melewati bag; dalam bag debu tertahan; gas bersih keluar atas; pulsa (setiap ram θ*.5>.9): bag mengembang (scale.x 1+.15*ram) dan debu jatuh ke hopper; hopper.scale.y=1+.3*ram(θ*.5)
S: HOUSING → BAGS → HOPPER → PULSE JET → COMPRESSOR → OUTLET
K: FILTER → COLLECT → PULSE → DISCHARGE
V: gas bersih di atas (y≈2.3); debu jatuh ke hopper (y≈.4); bag tidak rusak (tidak ada debu melewati bag)

### L-19 · Electrostatic precipitator (ESP)
cam r16·el.20·ty1.6 | bbox 4.0×1.8×1.6
P: base box(3.4,.2,1.2)@(0,.1,0) steelD; rumah box(3.0,1.4,1.2)@(0,1.0,0) steel transparent .3; pelat 4×box(.06,1.2,.9)@(-1.0..1.0,1.0,0) steelL [pivot]; wire 4×cylZ(.02,.9)@(-.7..1.3,1.0,0) goldD; debu 16×sph(.04)@0,0,0 woodD [pivot]; gas 12×sph(.05)@0,0,0 #8a8a9a [pivot]; hammer box(.3,.2,.3)@(1.8,1.2,0) gold [pivot]; hopper cone(.9,.2,.5)@(0,.35,0) steelD; tegangan box(.2,.3,.06)@(-1.8,1.4,.3) red; spark 4×sph(.03)@0,1.0,0 #bfe8ff [pivot]
G: gas mengalir -x→+x (u=(t*.25+i/12)%1); debu termuati lalu menempel pelat (r ke pelat, y turun); hammer.rotation.x=θ*(ram(θ*.25)>.8?8:0) (mengetuk); debu jatuh ke hopper saat diketuk; spark berkedip
S: HOUSING → PLATES → WIRES → RAPPING → HOPPER
K: GAS IN → CHARGE → COLLECT → RAP → ASH OUT
V: debu menempel pelat sebelum diketuk; gas bersih di x>1.5; debu jatuh ke hopper (y≈.4)

### L-20 · Catalytic converter
cam r13·el.20·ty1.3 | bbox 3.4×1.0×1.0
P: base box(2.8,.2,.8)@(0,.1,0) steelD; selubung cylX(.28,2.2)@(0,.6,0) steelL transparent .35; honeycomb 2×cylX(.22,.7)@(-.4/.4,.6,0) #c9a06a [pivot]; inlet cone(.2,.14,.4)@(-1.4,.6,0) steelD; outlet cone(.2,.14,.4)@(1.4,.6,0) steelD; molekulKotor 16×sph(.045)@0,0,0 #8a8a9a [pivot]; molekulBersih 12×sph(.04)@0,0,0 #8fd8ff [pivot]; sensor cylY(.06,.3)@(-1.0,.85,0) goldD [pivot]; panas 6×sph(.04)@0,.6,0 #ff9a3c [pivot]
G: molekulKotor mengalir di inlet -x→+x, masuk honeycomb (|x|<.8) lalu keluar sebagai molekulBersih; sensor berkedip; panas bergetar; partikel kecepatan naik saat melewati honeycomb
S: INLET → HONEYCOMB → HOUSING → OUTLET → SENSOR
K: GAS IN → HEAT → REACT → CLEAN OUT
V: sebelum honeycomb: partikel kotor; sesudah: partikel bersih (warna beda); aliran -x→+x konsisten

### L-21 · Water scrubber karbon aktif
cam r14·el.20·ty1.6 | bbox 2.4×2.2×2.0
P: base box(1.8,.2,1.4)@(0,.1,0) steelD; tangki cylY(.7,1.8)@(0,1.2,0) steel transparent .35; karbon 3×cylY(.65,.4)@(0,.7/1.1/1.5,0) dark [pivot]; gasMasuk cylX(.16,.7)@(-1.0,.7,0) steelD; gasKeluar cylX(.16,.7)@(1.0,2.0,0) steelD; bau 16×sph(.05)@0,0,0 #8a8a9a [pivot]; gasBersih 10×sph(.04)@0,2.5,0 #bfe8ff [pivot]; katup tor(.14,.04)@(0,2.2,0) goldD [pivot]; sensor box(.08,.08,.06)@(.8,2.2,.3) red
G: gas masuk bawah-samping (y .7), naik melewati karbon (y .7→1.7), keluar atas (y 2.0); bau menempel di karbon (partikel berhenti/menghilang saat menyentuh karbon); gas bersih keluar atas
S: TANK → CARBON BED → INLET → OUTLET → VALVE
K: GAS IN → ADSORB → CLEAN OUT → SATURATE
V: bau tidak keluar ke outlet; gas bersih keluar y≈2.0; karbon tetap di tangki

### L-22 · Alat penangkap minyak (oil-water separator)
cam r15·el.18·ty1.4 | bbox 4.0×1.4×1.6
P: base box(3.4,.2,1.2)@(0,.1,0) steelD; bak box(3.2,.9,1.4)@(0,.6,0) steel transparent .3; air box(3.1,.7,1.3)@(0,.55,0) #6fb8e8 transparent .4 [pivot]; pelatMiring 4×box(.6,.04,.7)@(-1.0..0.8,.6,0) steelD rz-30; minyak 14×sph(.06)@0,0,0 #f0e060 [pivot]; inlet cylX(.12,.6)@(-1.8,.5,0) steelD; skimmer box(.3,.14,.4)@(1.2,.95,0) dark [pivot]; pipaKeluar cylX(.12,.6)@(1.6,.3,0) steelD; penampung box(.5,.4,.5)@(1.8,.8,0) steelD; airKeluar 10×sph(.04)@0,0,0 #8fd8ff [pivot]
G: minyak masuk dan naik (y .5→.9) karena ringan; partikel minyak menggeser ke kanan mengikuti permukaan; skimmer menyapu ke penampung (x 1.2→1.8); air tetap di bawah dan keluar (x 1.6, y .3); pelat tetap
S: INLET → BAFFLES → GRAVITY → SKIMMER → OUTLETS
K: SEPARATE → FLOAT → SKIM → DISCHARGE
V: minyak di atas (y≈.9), air di bawah (y≈.3); minyak masuk penampung; tidak ada minyak di pipa keluar bawah

### L-23 · Pengolahan sampah elektronik (e-waste)
cam r15·el.20·ty1.5 | bbox 4.2×1.6×1.6
P: base box(3.6,.2,1.0)@(0,.1,0) steelD; conveyor box(3.2,.06,.7)@(-.2,.7,0) dark [pivot]; roller 5×cylZ(.1,.86)@-1.8..1.4,.7,0 steel; papan 8×box(.22,.04,.2)@0,0,0 #2a5a3a [pivot]; magnet cylY(.36,.5)@(-1.0,1.5,0) goldD [pivot]; logam 4×box(.14,.08,.14)@0,0,0 steel [pivot]; crusher box(.6,.5,.6)@(.8,.9,0) goldD; rotor cylX(.16,.5)@(.8,.8,0) steelD [pivot]; serpih 8×box(.1,.06,.1)@0,0,0 woodD [pivot]; meja box(.8,.1,.6)@(1.7,.6,0) steel; plastik 6×box(.14,.1,.14)@0,0,0 #f0e060 [pivot]; wadah 2×box(.5,.3,.5)@(2.4,.3,±.4) steelD
G: conveyor bergerak +x; papan lewat magnet → logam terangkat; papan masuk crusher (rotor.rotation.x=θ*2.4) → serpih; serpih ke meja dan dipilah (plastik vs logam) ke wadah
S: CONVEYOR → MAGNET → CRUSHER → TABLE → BINS
K: FEED → MAGNET → SHRED → SEPARATE → BINS
V: logam diangkat magnet (y≈1.4); serpih di meja; wadah terisi; rotor.rotation.x=θ*2.4

### L-24 · Pemulihan PET (baling + cuci)
cam r15·el.20·ty1.5 | bbox 4.2×1.4×1.4
P: base box(3.6,.2,1.0)@(0,.1,0) steelD; bal box(.8,.6,.7)@(-1.8,.65,0) #cfe8f0 transparent .5; belt box(1.4,.06,.6)@(-.8,.7,0) dark [pivot]; crusher box(.6,.5,.6)@(0,.8,0) goldD; rotor cylX(.16,.4)@(0,.75,0) steelD [pivot]; flake 10×box(.1,.04,.1)@0,0,0 #cfe8f0 [pivot]; bakCuci box(1.2,.6,.8)@(.8,.6,0) steel transparent .3; air box(1.1,.4,.7)@(.8,.55,0) #6fb8e8 transparent .4; gelembung 12×sph(.04)@.8,.5,0 #bfe8ff [pivot]; dryer box(.5,.5,.5)@(1.6,.8,0) steelD; pellet 8×sph(.05)@0,0,0 #cfe8f0 [pivot]; wadah box(.5,.3,.5)@(2.1,.3,0) steelD
G: bal masuk belt → crusher (rotor.rotation.x=θ*2.4) → flake; flake ke bakCuci: gelembung naik, kotoran terlepas; flake ke dryer lalu keluar pellet
S: BALE → BELT → CRUSHER → WASH → DRY → PELLET
K: FEED → SHRED → WASH → DRY
V: flake dari crusher ke bak cuci (x naik); gelembung dalam bak (|x-.8|<.6); pellet keluar x≈2.1

### L-25 · Pengolahan air hujan (rain harvesting)
cam r15·el.20·ty1.6 | bbox 3.6×2.0×1.6
P: base box(3.0,.2,1.2)@(0,.1,0) steelD; atap box(1.0,.08,1.0)@(-1.2,2.0,0) steelD rz10; talang cylX(.1,1.0)@(-.7,1.9,0) steelD; filterDaun box(.3,.3,.4)@(-.2,1.7,0) gold [pivot]; daun 6×box(.08,.02,.06)@0,0,0 #5f8a3a [pivot]; tangki cylY(.6,1.4)@(.3,0.9,0) steel transparent .35; air box(1.0,.8,.9)@(.3,.7,0) #6fb8e8 transparent .4 [pivot]; hujan 16×sph(.04)@0,0,0 #8fd8ff [pivot]; pompa box(.3,.3,.3)@(1.0,.4,0) blue; pipa cylX(.1,.8)@(1.0,.7,0) steelD; overflow cylX(.1,.4)@(.9,1.4,0) steelD; kanopi box(.3,.06,.6)@(.3,1.7,0) steelD
G: hujan turun dari atas (y 2.4→2.0) mengenai atap lalu mengalir ke talang (x -1.2→-.4), masuk filter lalu turun ke tangki; daun tertahan filter; air di tangki naik pelan (scale.y); overflow saat penuh
S: ROOF → GUTTER → LEAF FILTER → TANK → PUMP → OVERFLOW
K: RAIN → CATCH → FILTER → STORE
V: air dari atap ke talang ke tangki (x menaik lalu turun); daun tertahan (tidak masuk tangki); air di tangki y≤1.5

### L-26 · Chiller / cooling tower
cam r16·el.20·ty2.2 | bbox 3.0×3.2×2.4
P: base box(2.4,.2,1.6)@(0,.1,0) steelD; menara cylY(1.0,1.8)@(-.6,1.2,0) steel transparent .35; kipas cylY(.6,.2)@(-.6,2.4,0) goldD [pivot]; kipasBilah 6×box(.6,.08,.14)@r.4 di kipas steel; nozzle 3×cone(.1,.04,.16)@-.6,1.9,0 dark [pivot]; semprot 16×sph(.05)@0,0,0 #8fd8ff [pivot]; uap 12×sph(.07)@0,0,0 white [pivot]; isi box(1.8,.8,1.2)@(-.6,.5,0) #6fb8e8 transparent .4; pompa box(.3,.3,.3)@(1.0,.4,0) blue [pivot]; plateHE 4×box(.06,.8,.6)@(1.4,.8,0) steelL; pipa 2×cylX(.08,1.0)@(1.0,.6/1.2,0) steelD; kompresor cylY(.24,.5)@(2.1,.7,0) steel; airDingin 8×sph(.05)@0,0,0 #8fd8ff [pivot]
G: kipas.rotation.y=θ*2.4; kipasBilah ikut; nozzle.rotation.y=θ*.6; semprot turun di menara (y 1.9→.6); uap naik ke kipas dan keluar atas; pompa.rotation.y=θ*3; air dingin mengalir ke plate HE lalu ke kompresor
S: TOWER → FAN → NOZZLES → FILL → PUMP → HEAT EXCHANGER
K: SPRAY → EVAPORATE → COOL → RETURN
V: semprot turun, uap naik (berlawanan); kipas di atas (y 2.4); air dingin mengalir ke plate HE (x naik)
