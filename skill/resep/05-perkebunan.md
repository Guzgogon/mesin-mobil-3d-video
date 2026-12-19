# Resep Angka — Mesin & Proses Perkebunan (28 mesin)

Konvensi: [00-KERANGKA.md](00-KERANGKA.md). Banyak mesin di sini berbagi bentuk (tangki silinder + pengaduk + pipa); angka di bawah bisa dipakai ulang dengan ganti warna/ukuran.

---

### K-01 · Sterilizer (pabrik kelapa sawit)
cam r14·el.20·ty1.6 | bbox 3.6×1.6×1.6
P: base box(3.0,.22,1.2)@(0,.11,0) steelD; tangki cylX(.7,2.6)@(0,1.0,0) steel; cage box(2.0,.9,.9)@(0,1.0,0) dark [pivot]; buah 14×sph(.12)@0,0,0 orange [pivot]; tutupL tutupR cylX(.74,.12)@(±1.35,1.0,0) goldD [pivot]; steamPipe cylY(.08,.7)@(-.8,1.7,0) steelD; steam 14×sph(.05)@0,0,0 white [pivot]; katup tor(.16,.04)@(.6,1.75,0) red [pivot]; rail box(3.2,.08,.2)@(0,1.55,0) steelD
G: cage.position.x=.6*Math.sin(θ*.3); buah ikut cage; steam i: dari pipa (y 1.7) turun menyebar (r .6, y 1.2→.6); katup.rotation.x=θ*2; tutupL.position.x=-1.35-.25*ram(θ*.3); tutupR.position.x=1.35+.25*ram(θ*.3)
S: BASE → TANK → CAGE → FRUITS → STEAM PIPE → VALVE → DOORS
K: CHARGE → CLOSE → STEAM → BLOW → DISCHARGE
V: cage tidak keluar dari tangki (|x|≤.7); steam y∈[.6,1.7]; tutup bergerak simetris

### K-02 · Thresher / bunch stripper
cam r14·el.20·ty1.6 | bbox 3.4×1.6×1.8
P: base box(2.8,.22,1.4)@(0,.11,0) steelD; drum cylX(.5,1.6)@(0,1.1,0) gold [pivot]; batang 8×box(.08,.2,.08)@r.5 di drum goldD [dari:drum]; tandan 6×box(.3,.3,.3)@0,0,0 woodD [pivot]; buah 14×sph(.1)@0,0,0 orange [pivot]; conveyorIn box(1.4,.1,.7)@(-1.6,.8,0) dark; conveyorOut box(1.6,.1,.8)@(.9,.55,0) dark [pivot]; under cylX(.12,.8)@(.2,.5,0) steel; tandanOut 4×box(.3,.25,.3)@2.0,.7,0 woodD [pivot]; chute box(.6,.3,.6)@(-.9,1.3,0) steelD
G: drum.rotation.x=θ*1.6; tandan masuk dari kiri lalu dilempar ke drum; buah lepas di u=.2 lalu jatuh ke bawah (y 1.0→.5) dan bergerak ke conveyorOut (+x); tandanOut keluar +x; under.rotation.x=θ*2.4
S: BASE → DRUM → BARS → CONVEYOR IN → CONVEYOR OUT → UNDER
K: FEED → STRIKE → FRUIT FALL → EMPTY BUNCH OUT
V: buah keluar y≈.5; tandanOut x≥1.9; drum & bawah sinkron

### K-03 · Digester
cam r14·el.20·ty1.6 | bbox 2.6×2.4×2.0
P: base box(2.0,.22,1.4)@(0,.11,0) steelD; tagki cylY(.9,1.5)@(0,1.2,0) steel; ring 2×tor(.9,.06)@(0,.6/1.9,0) goldD; beater cylY(.14,1.6)@(0,1.2,0) steelD [pivot]; arm 6×box(.2,.16,.8)@0,0,0 gold [pivot]; blade 6×box(.2,.1,.3)@0,0,0 goldD [pivot]; motor box(.5,.5,.5)@(0,2.3,0) blue; buah 16×sph(.1)@(0,1.0,0) woodD [pivot]; bubur 12×sph(.07)@(0,1.1,0) orange [pivot]; inlet cylX(.16,.6)@(-1.1,1.8,0) steelD; outlet cylY(.16,.5)@(.7,.45,0) steelD
G: beater.rotation.y=θ*1.4; arm & blade ikut; buah i: sudut=(i/16)*TAU+θ*1.4, r=.55, y=1.1+.1*Math.sin(i); bubur: naik-turun mengaduk (y 1.0+.25*Math.sin(θ*2+i))
S: BASE → TANK → BEATER → ARMS → BLADES → MOTOR → INLET/OUTLET
K: CHARGE → AGITATE → DIGEST → DISCHARGE
V: arm r≤.85; bubur tetap dalam tangki (r≤.8); beater.rotation.y=θ*1.4

### K-04 · Screw press
cam r14·el.20·ty1.4 | bbox 3.6×1.4×1.4
P: base box(3.0,.22,1.0)@(0,.11,0) steelD; barrel cylX(.36,2.2)@(0,.9,0) steel [pivot]; slot 10×box(.06,.5,.06)@0,0,0 steelD; screw cylX(.24,2.4)@(0,.9,0) goldD [pivot]; flight 10×tor(.3,.05)@0,0,0 gold [pivot]; feed cone(.4,.2,.5)@(-1.4,1.3,0) gold; cakeCone cone(.26,.12,.4)@(1.4,.9,0) steelD; oilPan box(2.0,.16,.9)@(0,.5,0) dark; oil 12×sph(.05)@0,0,0 gold [pivot]; cake 6×box(.2,.16,.2)@0,0,0 woodD [pivot]; drum drive cylX(.3,.3)@(-1.7,.9,0) blue [pivot]
G: screw.rotation.x=θ*1.2; flight ikut; drive.rotation.x=θ*1.2; oil: keluar dari slot (x -.6→.6) jatuh ke pan (y .8→.55) lalu mengalir ke -x; cake keluar +x (x 1.2→2.0) dan jatuh
S: BASE → BARREL → SCREW → FLIGHTS → FEED → OIL PAN → CAKE CONE
K: FEED → PRESS → OIL OUT → CAKE OUT
V: oil masuk pan (y≈.5); cake x∈[1.2,2.0]; screw & drive sinkron

### K-05 · Kernel cracker (ripple mill)
cam r14·el.20·ty1.4 | bbox 3.0×1.4×1.4
P: base box(2.4,.22,1.0)@(0,.11,0) steelD; housing box(1.6,.7,.9)@(0,1.0,0) steel transparent .3; rotor cylX(.34,1.0)@(0,1.0,0) steelD [pivot]; hammer 8×box(.1,.24,.1)@r.34 di rotor gold [dari:rotor]; ripple box(1.0,.3,.5)@(-.5,1.0,0) steel; nut 8×box(.14,.12,.14)@(-1.0,1.5,0) woodD [pivot]; shell 10×sph(.07)@0,0,0 woodD [pivot]; kernel 10×sph(.06)@0,0,0 goldD [pivot]; sieve box(1.4,.06,.8)@(.3,.6,0) goldD [pivot]; blower cylX(.24,.6)@(-1.2,.7,0) dark [pivot]
G: rotor.rotation.x=θ*2.6; hammer ikut; nut jatuh ke celah lalu pecah saat u=.3 → shell & kernel terpisah; shell ditiup ke -x, kernel jatuh ke sieve; blower.rotation.x=θ*3.2; sieve.rotation.x=.06*Math.sin(θ*3)
S: BASE → HOUSING → ROTOR → HAMMERS → RIPPLE → SIEVE → BLOWER
K: FEED → CRACK → SEPARATE → SCREEN → DISCHARGE
V: shell x<-1.2; kernel y≈.6; rotor.rotation.x=θ*2.6

### K-06 · Kernel separator (blower + cyclone)
cam r14·el.20·ty1.8 | bbox 3.0×2.2×1.4
P: base box(2.4,.22,1.0)@(0,.11,0) steelD; blower cylX(.4,.9)@(-1.0,.9,0) dark [pivot]; impeller 6×box(.3,.1,.1)@r.3 di blower gold [dari:blower]; duct box(1.6,.4,.5)@(.1,1.2,0) steel; cyclone cylY(.5,.9)@(.9,1.6,0) steel transparent .35; cone cone(.5,.16,.9)@(.9,.9,0) steel; shell 12×sph(.06)@0,0,0 woodD [pivot]; kernel 14×sph(.055)@0,0,0 goldD [pivot]; rotaryValve cylY(.16,.24)@(.9,.5,0) goldD [pivot]; air 12×sph(.04)@0,0,0 blue [pivot]
G: blower.rotation.x=θ*3.0; impeller ikut; shell i: ditiup mengikuti duct lalu berputar di cyclone (spiral r .4, y 1.6→1.2) lalu keluar lewat bawah; kernel i: jatuh lurus setelah keluar dari duct (x .3→.6, y 1.0→.5); rotaryValve.rotation.y=θ*1.6
S: BASE → BLOWER → DUCT → CYCLONE → ROTARY VALVE
K: BLOW → SEPARATE → CYCLONE → DISCHARGE
V: shell & kernel terpisah secara visual (shell mengikuti spiral); kernel y≥.5; blower.rotation.x=θ*3

### K-07 · Boiler + turbin (pabrik)
cam r17·el.20·ty2.2 | bbox 5.0×2.8×1.8
P: base box(4.4,.22,1.2)@(0,.11,0) steelD; boiler cylY(.8,2.0)@(-1.6,1.4,0) steel; furnace box(.9,.7,.9)@(-1.6,.5,0) dark; api 6×cone(.1,.02,.4)@(-1.6,.6,0) orange [pivot]; drum cylY(.6,.8)@(-.6,1.9,0) steelD; pipa cylX(.12,1.6)@(.2,2.1,0) steelD; turbin cylX(.5,1.2)@(1.2,1.2,0) goldD [pivot]; blade 10×box(.08,.4,.08)@r.5 di turbin steel [dari:turbin]; generator cylX(.42,.9)@(2.3,1.2,0) blue [pivot]; steam 16×sph(.05)@0,0,0 white [pivot]; air 20×sph(.04)@0,0,0 white [pivot]; katup tor(.14,.04)@(.4,2.1,0) red [pivot]; cerobong cylY(.2,1.4)@(-2.4,2.6,0) steelD; asap 8×sph(.06)@(-2.4,3.4,0) dark [pivot]
G: turbin.rotation.x=θ*2.4; blade ikut; generator.rotation.x=θ*2.4; steam i: boiler→pipa→turbin (y 2.1→1.2), lalu mengembun (turun); air: kembali ke boiler; asap naik dari cerobong; api berkedip
S: BOILER → FURNACE → DRUM → PIPES → TURBINE → GENERATOR
K: HEAT → STEAM → SPIN → GENERATE → CONDENSE
V: steam bergerak -x→+x; turbin & generator.rotation.x=θ*2.4; tidak ada part y<0

### K-08 · Pengupas kelapa
cam r12·el.20·ty1.4 | bbox 2.4×1.4×1.4
P: base box(1.6,.22,1.0)@(0,.11,0) steelD; stand box(.3,1.0,.4)@(-.7,.6,0) steelD; tuas box(.12,1.4,.12)@(.2,1.2,0) rz20 [pivot]; handle cylZ(.07,.4)@(1.0,.9,0) dark [pivot]; mata box(.28,.1,.3)@(.4,.9,0) steelL [dari:tuas]; kelapa sph(.34)@(-.1,.75,0) woodD [pivot]; sabut 8×box(.2,.08,.3)@0,0,0 wood [pivot]; keranjang box(.7,.3,.7)@(-1.2,.4,0) dark; pegang cylY(.12,.5)@(-.1,.45,0) steel
G: tuas.rotation.z=.25*Math.sin(θ*1.4); handle ikut; mata ikut; kelapa.rotation.y=θ*.8; sabut terlepas saat tuas maju (u): sabut jatuh ke keranjang
S: BASE → STAND → HOLDER → COCONUT → LEVER → BLADE → BASKET
K: LOAD → GRIP → PEEL → RELEASE
V: tuas sudut ±.25; mata di sekitar kelapa (r .34); sabut jatuh x≈-1.2

### K-09 · Penggerus kelapa (coconut grater)
cam r12·el.20·ty1.3 | bbox 2.0×1.2×1.2
P: base box(1.4,.22,.9)@(0,.11,0) steelD; motor box(.4,.4,.4)@(-.7,.5,0) blue; drum cylZ(.3,.5)@(0,.8,0) steel [pivot]; teeth 12×cone(.04,.01,.1)@r.3 di drum goldD [dari:drum]; kelapa sph(.3)@(.35,.85,0) woodD [pivot]; parutan 10×box(.06,.02,.06)@0,0,0 white [pivot]; wadah box(.6,.2,.6)@(.1,.35,0) goldD; saringan box(.5,.06,.5)@(.1,.5,0) steel
G: drum.rotation.z=θ*3.0; teeth ikut; kelapa.rotation.z=-θ*1.2; parutan keluar dari kelapa, jatuh ke wadah
S: BASE → MOTOR → DRUM → TEETH → COCONUT → TRAY
K: ROTATE → GRATE → FALL → COLLECT
V: kelapa menempel di drum (jarak ≈ .6); parutan y∈[.35,.55]; drum.rotation.z=θ*3

### K-10 · Oil expeller
cam r14·el.20·ty1.4 | bbox 3.4×1.4×1.4
P: base box(2.8,.22,1.0)@(0,.11,0) steelD; barrel cylX(.34,2.0)@(0,.9,0) steel; heater 3×box(.4,.3,.5)@(-1.0/-.5/0,.9,0) red; screw cylX(.22,2.2)@(0,.9,0) goldD [pivot]; flight 9×tor(.28,.05)@0,0,0 gold [pivot]; hopper cone(.34,.14,.6)@(-1.2,1.3,0) gold; nozzle cone(.2,.08,.3)@(1.3,.9,0) steelD; cake 6×box(.2,.14,.2)@0,0,0 woodD [pivot]; tray box(1.8,.14,.9)@(0,.5,0) dark; oil 12×sph(.05)@0,0,0 gold [pivot]; motor box(.5,.5,.5)@(-1.6,.6,0) blue
G: screw.rotation.x=θ*1.2; flight ikut; oil jatuh dari barrel ke tray (y .8→.5) lalu mengalir kiri; cake keluar nozzle (+x) lalu jatuh; heater glow (emissive)
S: BASE → BARREL → HEATER → SCREW → FLIGHTS → HOPPER → NOZZLE
K: FEED → HEAT → PRESS → OIL & CAKE OUT
V: cake x∈[1.3,2.0]; oil y∈[.5,.55]; screw sinkron motor

### K-11 · Kopi pulper
cam r14·el.20·ty1.5 | bbox 3.2×1.6×1.6
P: base box(2.6,.22,1.0)@(0,.11,0) steelD; drum cylX(.5,1.4)@(0,1.1,0) gold [pivot]; drumHole 10×box(.1,.1,.05)@r.3 di drum goldD; beater cylX(.16,1.5)@(0,1.1,0) steelD [pivot]; beaterArm 5×box(.1,.24,.1)@r.22 di beater steel [dari:beater]; cherry 10×sph(.08)@0,0,0 red [pivot]; pulp 12×sph(.05)@0,0,0 woodD [pivot]; biji 12×sph(.06)@0,0,0 goldD [pivot]; screen box(1.4,.06,.8)@(0,.7,0) steel; air 12×sph(.04)@0,1.4,0 blue [pivot]; motor box(.4,.4,.4)@(-1.5,.6,0) blue
G: drum.rotation.x=θ*1.2; beater.rotation.x=θ*2.0; beaterArm ikut; cherry masuk drum lalu ditekan → pulp keluar lewat lubang, biji jatuh ke screen; air menyemprot dari atas
S: BASE → DRUM → BEATER → SCREEN → MOTOR
K: FEED → SQUEEZE → PULP OUT → BEAN OUT
V: pulp keluar di bawah drum (y≈.7); biji di screen; beater & drum sinkron (rasio 1.67)

### K-12 · Kopi huller
cam r13·el.20·ty1.5 | bbox 2.8×1.4×1.4
P: base box(2.2,.22,1.0)@(0,.11,0) steelD; rollerL cylX(.32,.7)@(-.2,1.0,±.17) goldD [pivot]; rollerR cylX(.32,.7)@(-.2,1.0,∓.17) blue [pivot]; huskChute box(.5,.4,.9)@(.5,1.2,-.3) steelD rz-20; biji 10×sph(.07)@0,0,0 gold [pivot]; sekam 12×sph(.03)@0,0,0 woodD [pivot]; sieve box(1.4,.06,.8)@(.2,.65,0) goldD [pivot]; blower cylX(.24,.6)@(.9,.8,-.3) dark [pivot]; paddy cone(.3,.1,.5)@(-1.0,1.5,0) steelD
G: rollerL.rotation.x=θ*2.4; rollerR.rotation.x=-θ*2.4; biji turun antar rol lalu ke sieve; sekam ditiup blower ke -x; sieve.rotation.x=.06*Math.sin(θ*3); blower.rotation.x=θ*3.2
S: BASE → ROLLERS → SIEVE → BLOWER → CHUTE
K: FEED → HULL → SEPARATE → CLEAN
V: biji y turun ke .65; sekam x<-1.2; rol berlawanan arah

### K-13 · Kopi roaster
cam r14·el.20·ty1.6 | bbox 3.0×2.0×1.6
P: base box(2.4,.22,1.0)@(0,.11,0) steelD; drum cylX(.5,1.4)@(0,1.2,0) goldD [pivot]; vanes 6×box(.08,.3,.08)@r.4 di drum goldD [dari:drum]; biji 14×sph(.06)@0,1.1,0 woodD [pivot]; burner 6×cone(.08,.02,.3)@(.3,.7,0) orange [pivot]; burnerBody box(.5,.3,.5)@(.3,.5,0) steelD; tray box(.7,.14,.6)@(-1.0,.55,0) steel; dukung 2×box(.3,1.3,.3)@(±.8,1.2,0) steelD; thermostat box(.2,.2,.2)@(.9,1.4,0) red; asap 10×sph(.05)@(.2,1.8,0) dark [pivot]; penampung box(.6,.4,.6)@(1.2,.6,0) steelD
G: drum.rotation.x=θ*1.6; vanes ikut; biji ikut drum (berputar dalam drum, y 1.05+.1*Math.sin(i)); warna biji berubah: pakai `biji.material.color.lerp(0x6b3a1a, ram(θ*.2))`; asap naik; burner kedip
S: BASE → DRUM → VANES → BURNER → TRAY → THERMOSTAT
K: CHARGE → ROAST → COLOR CHANGE → COOL → DISCHARGE
V: biji tetap dalam drum (r≤.42); drum.rotation.x=θ*1.6; tidak ada part y<0

### K-14 · Kakao fermenter + dryer
cam r15·el.20·ty1.6 | bbox 4.0×1.4×1.8
P: base box(3.4,.22,1.2)@(0,.11,0) steelD; boxL box(1.4,.8,1.2)@(-1.2,.65,0) woodD; bijiL 12×sph(.07)@-1.2,.85,0 woodD [pivot]; boxR box(1.4,.8,1.2)@(.4,.65,0) woodD; bijiR 12×sph(.07)@.4,.85,0 woodD [pivot]; penudung box(1.5,.08,1.3)@(-1.2,1.1,0) dark [pivot]; rak 4×box(1.6,.05,1.2)@(1.9,.5+.3i,0) wood; bijiRak 16×sph(.06)@1.9,.6+.3i,0 woodD [pivot]; kipas 2×cylY(.16,.1)@2.9,.9,±.4 dark [pivot]; uap 12×sph(.05)@0,1.4,0 white [pivot]; api 4×cone(.06,.02,.24)@(2.6,.4,0) orange [pivot]
G: bijiL/ bijiR berputar oleh sendok (simulasi: posisi x ditukar tiap periode); rak naik-turun (pengadukan); kipas.rotation.y=θ*3; uap naik; api berkedip
S: FERMENTER → LID → DRYER RACKS → FAN → HEATER
K: FERMENT → TURN → DRY → COOL
V: biji berpindah dari boxL ke rak dryer (fase); kipas.rotation.y=θ*3; tidak ada part y<0

### K-15 · Kakao winnower + conch
cam r14·el.20·ty1.6 | bbox 3.6×1.6×1.4
P: base box(3.0,.22,1.0)@(0,.11,0) steelD; crusher 2×cylX(.24,.6)@(-1.4,1.0,±.14) steel [pivot]; sieve box(1.0,.06,.7)@(-.6,.7,0) steel; blower cylX(.24,.6)@(-.4,1.1,0) dark [pivot]; cyclone cylY(.36,.7)@(-.9,1.5,0) steel transparent .3; shell 10×sph(.05)@0,0,0 woodD [pivot]; nib 10×sph(.06)@0,0,0 woodD [pivot]; conch cylX(.5,1.4)@(1.2,1.0,0) steel transparent .3 [pivot]; roller 3×cylX(.22,.5)@(1.2,1.0,0) goldD [pivot]; coklat 12×sph(.06)@(1.2,.9,0) woodD [pivot]; motor box(.4,.4,.4)@(-1.7,.6,0) blue
G: crusher.rotation.x=θ*2.0; blower.rotation.x=θ*3.0; shell ikut spiral cyclone lalu keluar atas; nib jatuh ke conch; conch.rotation.x=θ*1.4; roller.rotation.x=-θ*2.8; coklat berputar dalam conch
S: BASE → CRUSHER → SIEVE → BLOWER → CYCLONE → CONCH → ROLLER
K: CRACK → WINNOW → SEPARATE → CONCH → REFINE
V: shell keluar atas cyclone; nib di conch; conch & roller berlawanan

### K-16 · Pabrik gula — cane crusher (roll mill)
cam r16·el.20·ty1.6 | bbox 4.4×1.6×1.6
P: base box(3.8,.22,1.2)@(0,.11,0) steelD; rollTop cylZ(.42,1.2)@(0,1.4,0) steel [pivot]; rollMid cylZ(.42,1.2)@(0,.85,0) goldD [pivot]; rollBot cylZ(.42,1.2)@(-.2,.3,0) steel [pivot]; groove 8×box(1.2,.06,.06)@0,0,0 steelD; cane box(1.4,.16,.5)@(-2.0,1.2,0) #7fbf4a [pivot]; ampas 8×box(.14,.12,.4)@0,0,0 woodD [pivot]; nira 14×sph(.05)@0,0,0 gold [pivot]; trough box(2.4,.16,.9)@(0,.15,0) dark; conveyor box(1.4,.1,.6)@(2.0,.8,0) dark [pivot]; motor box(.6,.6,.6)@(-1.8,.6,.6) blue
G: rollTop.rotation.z=-θ*1.2; rollMid.rotation.z=θ*1.2; rollBot.rotation.z=-θ*1.2; cane masuk kiri → ke roll → ampas conveyor kanan; nira menetes ke trough (y 1.0→.2) lalu mengalir -x; conveyor belt bergerak
S: BASE → ROLLS → GROOVES → CANE CARRIER → TROUGH → CONVEYOR
K: FEED → CRUSH → JUICE OUT → BAGASSE OUT
V: cane & ampas bergerak ke +x; nira turun ke trough; rol selang-seling arah

### K-17 · Pabrik gula — clarifier + evaporator
cam r16·el.20·ty1.8 | bbox 4.2×1.8×1.6
P: base box(3.6,.22,1.2)@(0,.11,0) steelD; tangki cylY(.8,1.0)@(-1.0,.75,0) steel; nira box(1.4,.7,.6)@(-1.0,.75,0) gold transparent .5; lumpur 12×box(.12,.06,.12)@-1.0,.3,0 woodD [pivot]; rake box(1.2,.06,.1)@(-1.0,.35,0) dark [pivot]; pipa cylX(.1,1.4)@(0,1.2,0) steelD; evap 3×cylY(.36,.9)@(.5/1.0/1.5,1.0,0) steel; uap 14×sph(.05)@0,1.6,0 white [pivot]; pan cylY(.3,.8)@(.5,.9,0) gold transparent .4 [pivot]; pipe2 box(.1,.1,1.6)@(.5,1.6,0) steelD; motor box(.4,.4,.4)@(-1.8,.6,0) blue
G: rake.rotation.y=θ*.6; lumpur mengendap (y .7→.3) dan terkumpul; uap bergerak dari evap 1→2→3 (x .5→1.5); pan level `scale.y=.5+.5*ram(θ*.5)`
S: CLARIFIER → RAKE → PIPES → EVAPORATOR → CONDENSER
K: CLARIFY → SETTLE → EVAPORATE → CONCENTRATE
V: lumpur di dasar tangki (y≈.3); uap -x→+x; rake.rotation.y=θ*.6

### K-18 · Pabrik gula — centrifuge
cam r13·el.20·ty1.5 | bbox 2.8×1.6×1.6
P: base box(2.2,.22,1.0)@(0,.11,0) steelD; casing cylY(.7,.8)@(0,.9,0) steel transparent .3; basket cylY(.55,.6)@(0,.95,0) goldD [pivot]; basketHole 12×box(.06,.4,.06)@r.55 di basket steel; kristal 10×sph(.06)@r.5,.95,0 gold; cairan 14×sph(.05)@0,0,0 gold [pivot]; motor box(.45,.45,.45)@(0,1.7,0) blue [pivot]; pipa cylX(.12,.6)@(-.8,1.6,0) steelD; katup tor(.12,.04)@(0,1.45,0) red [pivot]; outlet cylY(.1,.5)@(.7,.55,0) steelD
G: basket.rotation.y=θ*2.6; motor.rotation.y=θ*2.6; kristal ikut basket (menempel dinding r .5); cairan keluar lewat lubang (r .55→.7, y 1.0→.5) lalu ke outlet; katup.rotation.x=θ*2
S: BASE → CASING → BASKET → MOTOR → INLET → OUTLET
K: LOAD → SPIN → LIQUID OUT → CRYSTALS → UNLOAD
V: kristal tetap di r .5; cairan keluar; basket.rotation.y=θ*2.6

### K-19 · Rotary dryer
cam r16·el.20·ty1.6 | bbox 4.4×1.6×1.6
P: base box(3.8,.22,1.2)@(0,.11,0) steelD; dryer cylX(.6,3.2)@(0,1.1,0) steel transparent .35 [pivot]; roller 4×cylX(.14,3.2)@(0,.5,±.4) gold; burner box(.6,.6,.6)@(-1.9,1.1,0) steelD; api 6×cone(.08,.02,.3)@(-1.6,1.1,0) orange [pivot]; bahan 14×sph(.07)@0,0,0 woodD [pivot]; uap 12×sph(.05)@0,1.5,0 white [pivot]; fan cylX(.24,.6)@(1.9,1.5,0) dark [pivot]; siklon cylY(.4,.8)@(1.6,1.9,0) steel transparent .3; keluar box(.6,.4,.6)@(2.2,.5,0) steelD
G: dryer.rotation.x=θ*.8; bahan: bergerak dari -x ke +x (u=(t*.3+i/14)%1), y=1.1-.5*Math.cos(u*Math.PI); dryer tilt (rotation.z=-.05); uap naik; fan.rotation.x=θ*3
S: BASE → DRYER → BURNER → FLAME → SCREEN → FAN → CYCLONE
K: FEED → DRY → CONVEY → DUST COLLECT
V: bahan masuk x=-1.4 keluar x=2.2; bahan y∈[.6,1.6]; dryer.rotation.x=θ*.8

### K-20 · Tembakau curing barn
cam r15·el.20·ty1.8 | bbox 3.6×2.2×1.8
P: base box(3.0,.22,1.2)@(0,.11,0) steelD; rak 4×box(1.8,.06,1.2)@(0,.7+.35i,0) wood; daun 16×box(.16,.01,.12)@(.4,1.0,0) #8a9a4a [pivot]; kipas cylY(.3,.16)@(-1.2,1.8,0) dark [pivot]; kipasBilah 4×box(.3,.06,.06)@r.2 di kipas steel; heater box(1.6,.2,.8)@(0,.4,0) steelD; api 8×cone(.07,.02,.24)@(0,.45,0) orange [pivot]; pipa cylX(.12,1.4)@(-1.2,1.4,0) steelD; uap 12×sph(.05)@0,1.5,0 white [pivot]; atap box(2.4,.08,1.4)@(0,2.4,0) woodD
G: kipas.rotation.y=θ*2.6; kipasBilah ikut; daun warna berubah (kunig → coklat): `daun.material.color.lerp(new THREE.Color(0x5a3a1a), ram(θ*.15))`; uap naik; api berkedip; pipa angin: partikel mengalir dari kipas ke rak
S: BARN → RACKS → LEAVES → FAN → HEATER → PIPES
K: LOAD → HEAT → CURE → COLOR → DRY
V: daun tetap di rak (y .7–1.75); kipas.rotation.y=θ*2.6; warna berubah

### K-21 · Pengolahan teh (withering → rolling → drying)
cam r15·el.20·ty1.6 | bbox 4.0×1.4×1.6
P: base box(3.4,.22,1.2)@(0,.11,0) steelD; trough box(1.6,.4,.9)@(-1.2,.85,0) steelD; daun 16×box(.08,.02,.06)@-1.2,1.05,0 #6a9a4a [pivot]; kipas cylY(.2,.12)@(-1.2,.55,0) dark [pivot]; rolling cylX(.4,1.2)@(.3,.9,0) goldD [pivot]; roller 3×cylX(.2,1.0)@(.3,.9,0) steel; dryer box(1.2,.5,1.0)@(1.6,1.0,0) steelD; heater 4×box(.1,.4,.8)@(1.1,1.0,0) orange [pivot]; uap 10×sph(.05)@1.6,1.6,0 white [pivot]; daunGulung 8×sph(.05)@.3,.6,0 #3f5a2a [pivot]
G: kipas.rotation.y=θ*2.4; rolling.rotation.x=θ*1.6; daun warna menguning selama withering; daun bergulir (memutar) di roller; dikeringkan di dryer (y naik); uap naik
S: TROUGH → FAN → ROLLING → DRYER → HEATER
K: WITHER → ROLL → FERMENT → DRY
V: daun berpindah -x→+x; uap y∈[1.4,2.2]; tidak ada part y<0

### K-22 · Pengolahan karet — creping
cam r14·el.20·ty1.4 | bbox 3.4×1.4×1.6
P: base box(2.8,.22,1.2)@(0,.11,0) steelD; mangle cylX(.3,1.2)@(0,.95,0) steel [pivot]; grooved 6×box(.2,.06,1.2)@0,0,0 goldD [pivot]; koagulum box(1.2,.2,.8)@(-1.4,.95,0) woodD transparent .8 [pivot]; lembar box(2.4,.02,.8)@(.4,.9,0) woodD [pivot]; air 16×sph(.05)@0,1.2,0 blue [pivot]; roller 4×cylX(.14,1.2)@(.8,.6,0) steel; wadah box(1.4,.4,.9)@(1.4,.4,0) steelD; motor box(.5,.5,.5)@(-1.5,.6,0) blue
G: mangle.rotation.x=θ*1.4; grooved ikut; koagulum maju ke mangle lalu menjadi lembar; lembar bergerak +x (tekstur bergeser); air disemprot dari atas
S: BASE → MANGLE → DRIPPING → ROLLERS → CUTTER
K: FEED → CREPE → WASH → SHEET
V: lembar terus mengalir +x; mangle.rotation.x=θ*1.4; tidak ada part y<0

### K-23 · Karet — shredder
cam r14·el.20·ty1.4 | bbox 3.0×1.4×1.4
P: base box(2.4,.22,1.0)@(0,.11,0) steelD; hopper box(1.0,.6,1.0)@(-.8,1.3,0) steelD; rotorL cylX(.3,.8)@(0,.95,±.24) goldD [pivot]; rotorR cylX(.3,.8)@(0,.95,∓.24) steel [pivot]; blade 8×box(.14,.16,.1)@r.3 di rotor steelL; koagulum 6×box(.3,.24,.4)@-1.4,1.3,0 woodD [pivot]; serpih 12×box(.1,.06,.12)@0,0,0 woodD [pivot]; conveyor box(1.4,.1,.6)@(1.2,.6,0) dark [pivot]; gigi 6×box(.08,.16,.08)@0,0,0 steel
G: rotorL.rotation.x=θ*1.6; rotorR.rotation.x=-θ*1.6; koagulum masuk ke hopper lalu dicacah; serpih jatuh ke conveyor lalu bergerak +x
S: BASE → HOPPER → ROTORS → BLADES → CONVEYOR
K: FEED → SHRED → DROP → CONVEY
V: koagulum habis jadi serpih (fase); serpih bergerak +x; rotor berlawanan arah

### K-24 · Pemanen sawit (motor sawit)
cam r16·el.20·ty2.4 | bbox 4.2×3.4×2.0
P: base box(2.0,.3,1.2)@(-1.2,.15,0) steelD; roda 2×cylZ(.5,.4)@(-1.4,.5,±.7) dark; body box(1.2,.7,.9)@(-1.2,.9,0) gold; boom cylX(.12,2.2)@(.1,1.8,0) steelD [pivot]; boom2 cylX(.1,1.8)@(1.6,2.6,0) steel rz-25 [pivot]; head box(.4,.4,.5)@(2.6,2.2,0) goldD [pivot]; dodos box(.06,.5,.3)@(2.9,2.0,0) steelL [dari:head]; tandan 4×box(.38,.34,.38)@(3.2,1.7,0) orange [pivot]; pokok cylY(.2,4.0)@(3.0,2.0,-1.2) woodD; daun 6×box(.06,1.4,.4)@(3.0,3.6,-1.2) #3f7a3a; hidrolik cylX(.1,1.2)@(.4,1.5,0) steel [pivot]
G: boom.rotation.z=.25*Math.sin(θ*.5); boom2.rotation.z=-.45+.3*Math.sin(θ*.5); head mengikuti boom2; dodos.rotation.x=θ*2.0 (memotong); tandan jatuh saat dodos lewat (y 2.0→.4, sudut); hidrolik teleskopik
S: BASE → WHEELS → BODY → BOOM → HYDRAULIC → HEAD → DODOS → FRUIT
K: POSITION → EXTEND → CUT → HARVEST → DROP
V: dodos x≈2.9, y≈2.0 (di pangkal tandan); tandan jatuh y→.4; boom & boom2 tidak menembus pokok

### K-25 · Brondolan collector (perambut buah)
cam r14·el.20·ty1.2 | bbox 3.2×1.2×1.8
P: base box(2.6,.22,1.4)@(0,.11,0) steelD; pan box(2.2,.14,1.2)@(0,.55,0) goldD; teeth 8×cone(.06,.02,.3)@(0,.42,0) steelD [pivot]; brondolan 12×sph(.09)@0,.3,0 orange [pivot]; wheel 2×cylZ(.3,.24)@(-1.0,.3,±.7) dark; handle 2×box(.06,1.0,.06)@(-1.4,1.0,±.4) steelD rz20; conveyor box(1.2,.08,.6)@(.9,.7,0) dark [pivot]; wadah box(.6,.4,.6)@(1.6,.6,0) steelD
G: teeth menggaruk (position.x=-.2+.3*Math.sin(θ*1.6)); brondolan ikut tersapu masuk ke pan lalu ke conveyor (x -.8→1.4); conveyor belt bergerak
S: BASE → PAN → TEETH → WHEELS → CONVEYOR → BIN
K: SWEEP → COLLECT → CARRY → BIN
V: brondolan bermula y≈.3 lalu naik ke pan y≈.6; bergerak ke +x; tidak ada part y<0

### K-26 · Irigasi tetes
cam r14·el.20·ty1.4 | bbox 3.6×1.4×2.0
P: base box(3.0,.22,1.4)@(0,.11,0) woodD; pompa box(.5,.5,.5)@(-1.5,.6,0) blue; motor box(.4,.4,.4)@(-1.5,1.1,0) steelD; pipaUtama cylX(.12,2.8)@(-.1,.65,0) steelD; emitter 8×cylY(.05,.1)@(-1.0..1.2,.5,0) dark; tetes 12×sph(.04)@0,0,0 blue [pivot]; tanaman 6×box(.2,.4,.2)@(-1.0..1.2,.35,0) #3f8a3a; pipaCabang 2×cylZ(.06,.9)@(-.4/.8,.6,0) steelD; filter cylY(.14,.3)@(-1.0,.8,0) steelD; pressure box(.2,.2,.1)@(-1.2,1.0,0) red [pivot]
G: tetes i: keluar dari emitter (y .5→.25) berulang tiap .8 dtk; tekanan gauge (`scale.y=.4+.6*Math.abs(Math.sin(θ*3))`); pompa getar; pipa tidak bergerak
S: PUMP → FILTER → MAIN PIPE → EMITTERS → PLANTS
K: PRESSURIZE → FILTER → DRIP → ROOT UPTAKE
V: tetes y∈[.25,.5]; 8 emitter; tanaman y≈.35

### K-27 · Fogging / termal
cam r14·el.20·ty1.6 | bbox 3.2×1.6×1.6
P: base box(2.6,.22,1.0)@(0,.11,0) steelD; tank cylY(.3,.6)@(-1.0,.75,0) red; mesin box(.5,.5,.5)@(-.2,.65,0) goldD; silinder cylX(.16,.7)@(.3,.85,0) steel [pivot]; nozzle cone(.12,.04,.3)@(.8,.85,0) goldD; asap 30×sph(.14)@0,0,0 white [pivot]; kipas cylX(.28,.16)@(1.0,.85,0) dark [pivot]; api 3×cone(.05,.02,.14)@(.4,.72,0) orange; tanaman 4×box(.2,.5,.2)@(1.4,.35,-1) #3f8a3a; roda 2×cylZ(.3,.2)@(-.9,.3,±.5) dark
G: silinder getar (position.x=.3+.02*Math.sin(θ*10)); kipas.rotation.x=θ*3.2; asap: u=(t*.5+i/30)%1; x=.9+2.0*u; y=.85+.6*Math.sin(u*π)+.1*Math.sin(i); scale membesar dengan u; opacity .6*(1-u)
S: TANK → ENGINE → CYLINDER → NOZZLE → BLOWER
K: PRESSURE → IGNITE → FOG → SPREAD
V: asap x∈[.9,2.9]; asap y∈[.7,1.6]; partikel mengembang

### K-28 · Pengolah lahan gambut
cam r16·el.20·ty1.8 | bbox 4.6×1.8×2.4
P: base box(3.8,.3,1.8)@(0,.15,0) #2a2018; tanah box(2.0,.3,1.4)@(1.2,.3,0) #3a2a1c [pivot]; track 2×box(2.6,.4,.5)@(-.6,.4,±.8) dark; house box(1.2,.8,1.2)@(-.6,1.1,0) gold; cab box(.8,.8,.9)@(-1.0,1.8,0) blue; boom box(2.0,.26,.3)@(.9,1.6,0) gold rz-20 [pivot]; stick box(1.4,.24,.28)@(2.0,1.4,0) steel rz-50 [dari:boom]; bucket box(.7,.6,.8)@(2.8,.8,0) red [dari:stick]; saluran box(2.4,.4,.8)@(1.2,.1,0) #0a0a12; air 10×sph(.05)@1.2,.15,0 blue [pivot]; hidrolik cylX(.1,1.2)@(.4,1.5,0) steel [pivot]
G: boom.rotation.z=-.35+.25*Math.sin(θ*.4); stick.rotation.z=-.87+.3*Math.sin(θ*.4); bucket.rotation.z=.4*Math.sin(θ*.4); saluran scallop (scale.y= .6+.4*ram(θ*.4)); air mengalir di saluran (x -1.2→2.4)
S: TRACKS → HOUSE → CAB → BOOM → STICK → BUCKET → DRAIN
K: DIG → LIFT → DUMP → DRAIN → MOVE
V: bucket y∈[.4,1.2]; bucket tidak menembus boom; saluran y≈.1
