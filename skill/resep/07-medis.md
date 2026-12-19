# Resep Angka — Mesin Medis & Kesehatan (28 mesin)

Konvensi: [00-KERANGKA.md](00-KERANGKA.md). Untuk mesin medis, gunakan **palet lebih terang/bersih** (bila gaya cel-shaded tetap sama, tapi putih lebih dominan) dan **jangan mengklaim dosis/angka klinis** di teks — pakai istilah mekanis. Pasien/organ cukup siluet sederhana (`sph`/`box`, warna `#e8c0a0`).

---

### M-01 · X-ray radiografi
cam r14·el.20·ty1.6 | bbox 3.2×2.4×2.0
P: base box(2.6,.2,1.6)@(0,.1,0) steelD; tabung cylX(.3,.8)@(-1.0,1.7,0) steelL; housing box(.5,.5,.5)@(-1.0,1.7,0) steel; katoda cylX(.1,.16)@(-1.3,1.7,0) goldD [pivot]; anoda cylX(.28,.1)@(-.75,1.7,0) goldD [pivot]; kolimator box(.36,.2,.36)@(-.6,1.45,0) steelD; sinar 1×box(.02,.02,.02) → `cone(.06,1.0,1.6)`@(-.1,1.0,0) #8fd8ff transparent .25 [pivot]; detektor box(1.0,1.4,.08)@(1.6,.9,0) steelL [pivot]; pasien sph(.22)@(1.4,1.2,0) #e8c0a0 [pivot]; tulang 6×box(.3,.08,.06)@(1.4,1.0..,0) white; meja box(1.8,.08,.8)@(1.4,.45,0) steel; elektron 10×sph(.03)@0,0,0 blue [pivot]
G: anoda.rotation.x=θ*6.0; elektron: dari katoda ke anoda (x -1.25→-.85) berulang; sinar: dari anoda ke detektor (x -.6→1.4), kerucut membesar; detektor glow (emissive); tulang tampak sebagai bayangan (opacity turun)
S: BASE → TABLE → X-RAY TUBE → CATHODE → ANODE → COLLIMATOR → DETECTOR
K: PREPARE → EXPOSE → ATTENUATE → IMAGE
V: elektron selalu katoda→anoda; sinar selalu anoda→detektor; detektor y≈.9

### M-02 · CT scanner
cam r15·el.20·ty1.8 | bbox 3.0×2.6×2.6
P: base box(2.4,.2,2.2)@(0,.1,0) steelD; gantry tor(1.15,.22)@(0,1.4,0) steelL; bore tor(.7,.12)@(0,1.4,0) dark; tabungX box(.36,.3,.3)@(0,1.4,0) gold [pivot]; detektor 2×box(.7,.12,.1)@(0,1.4,0) steelD [pivot]; meja box(1.6,.1,.6)@(0,.7,0) steelL [pivot]; pasien sph(.22)@(0,.95,0) #e8c0a0 [pivot]; sinar `cone(.08,.6,1.4)`@(0,1.4,0) #8fd8ff transparent .25 [pivot]; slice 2×tor(.36,.03)@(0,.95,0) #8fd8ff [pivot]; kontrol box(.4,.4,.2)@(-1.4,.8,1.0) dark
G: tabungX.rotation.z=θ*1.6; detektor.rotation.z=θ*1.6; sinar ikut tabungX (dari tabung ke detektor lawan); meja.position.z=.5*Math.sin(θ*.3); pasien & slice ikut meja; slice muncul berurutan (z)
S: BASE → GANTRY → BORE → X-RAY TUBE → DETECTORS → TABLE → PATIENT
K: POSITION → SCAN → ROTATE → RECONSTRUCT
V: tabung & detektor selalu berseberangan (sudut beda π); sinar di antara keduanya; meja hanya bergeser z

### M-03 · MRI
cam r15·el.20·ty1.8 | bbox 2.8×2.6×2.8
P: base box(2.2,.2,2.4)@(0,.1,0) steelD; magnet tor(1.2,.3)@(0,1.4,0) steelL; coil 6×tor(1.1,.08)@(0,1.4,0) goldD; bore tor(.65,.14)@(0,1.4,0) dark; gradien 3×tor(1.15,.05)@(0,1.4,0) blue; rf coil 2×tor(.5,.05)@(0,1.4,±.4) orange [pivot]; meja box(1.8,.1,.6)@(0,.7,0) steelL [pivot]; pasien sph(.22)@(0,.95,0) #e8c0a0 [pivot]; spin 12×sph(.04)@0,0,0 #8fd8ff [pivot]; pulsa 2×tor(.55,.02)@(0,1.4,0) orange [pivot]
G: spin i: berputar (posisi pada pasien, sudut θ*2) lalu sejajar saat pulsa; pulsa.scale=1+.2*ram(θ*1.5); meja.position.z=.5*Math.sin(θ*.3); pasien ikut; gradien berdenyut (opacity .3+.7*|sin θ*2|)
S: BASE → MAGNET → COILS → GRADIENT COILS → RF COIL → TABLE → PATIENT
K: ALIGN → EXCITE → RELAX → RECONSTRUCT
V: spin selalu dalam pasien (r≤.25); meja hanya z; magnet y=1.4

### M-04 · Ultrasound / USG
cam r13·el.20·ty1.4 | bbox 2.4×1.8×1.4
P: base box(2.0,.2,1.0)@(0,.1,0) steelD; monitor box(.9,.7,.08)@(-.5,1.3,0) dark; layar box(.7,.5,.02)@(-.5,1.3,.06) #0a2a3a; probe box(.3,.12,.5)@(.7,.9,0) steelL [pivot]; kabel cylX(.04,.8)@(.1,.9,0) dark; pasien sph(.3)@(.7,.55,0) #e8c0a0; gel 4×sph(.05)@(.7,.72,0) #8fd8ff; gelombang 3×tor(.1,.02)@(.7,.7,0) #8fd8ff [pivot]; echo 12×sph(.04)@0,0,0 #bfe8ff [pivot]; echoImg 3×tor(.12,.02)@(-.5,1.3,.08) #8fd8ff [pivot]; stand cylY(.1,.8)@(-.5,.5,0) steel
G: gelombang: turun dari probe ke pasien (y .85→.6) memancar; echo: berbalik ke atas (y .6→.85) berulang; probe.rotation.z=.15*Math.sin(θ*.6); echoImg tampil di layar (y bergerak)
S: BASE → MONITOR → STAND → PROBE → GEL → PATIENT
K: PREP → EMIT → REFLECT → IMAGE
V: gelombang turun, echo naik; probe di atas pasien (y .9 vs .55+.3=.85); layar di monitor

### M-05 · Ventilator
cam r14·el.20·ty1.5 | bbox 3.2×1.8×1.4
P: base box(2.6,.2,1.0)@(0,.1,0) steelD; body box(1.4,1.0,.8)@(-.6,.9,0) steelL; layar box(.8,.5,.03)@(-.6,1.05,.42) #0a2a3a; kurva 2×box(.6,.03,.01)@(-.6,1.1/.95,.45) #4de9ff [pivot]; bellows cylY(.3,.5)@(.5,.9,0) #cfe8f0 transparent .4 [pivot]; tabung cylX(.1,1.0)@(1.2,.9,0) #8fd8f0 transparent .5; pasien sph(.3)@(1.9,.75,0) #e8c0a0; paru 2×sph(.14)@(1.9,.75,±.1) #f0a0b0 transparent .6 [pivot]; udara 14×sph(.05)@0,0,0 #8fd8ff [pivot]; katup 2×cylY(.1,.14)@(.5,1.3,±.2) goldD [pivot]; panel box(.3,.2,.06)@(-1.2,1.2,.42) dark
G: siklus napas 3 dtk: `u=(t/3)%1`; bellows.scale.y=.4+.8*(u<.5?ram(u*2):1-ram((u-.5)*2)); udara: masuk bellows saat mengembang, keluar ke pasien saat mengempis; paru.scale=1+.35*bellows.scale.y; layar kurva bergerak (x)
S: BASE → BODY → SCREEN → BELLOWS → VALVES → TUBE → PATIENT
K: INSPIRE → PLATEAU → EXPIRE → PAUSE
V: bellows & paru sefase (naik bersama); udara bolak-balik; tidak ada part y<0

### M-06 · Anesthesia machine
cam r14·el.20·ty1.6 | bbox 3.2×2.0×1.4
P: base box(2.6,.2,1.0)@(0,.1,0) steelD; body box(1.2,1.2,.8)@(-.8,1.0,0) steelL; vaporizer 2×cylY(.18,.4)@(-1.1,1.1,±.28) gold [pivot]; rotameter 2×cylY(.1,.7)@(-.5,1.5,±.16) #cfe8f0 transparent .4; gelembung 8×sph(.04)@0,0,0 #8fd8ff [pivot]; tabungSoda cylY(.3,.6)@(.3,.9,0) steel; bag cylY(.3,.5)@(.9,1.3,0) #8fd8f0 transparent .5 [pivot]; pasien sph(.3)@(2.0,.75,0) #e8c0a0; masker box(.24,.16,.2)@(1.7,.85,0) steelL; udara 14×sph(.05)@0,0,0 #8fd8ff [pivot]; layar box(.6,.4,.03)@(-.9,1.35,.42) #0a2a3a; knob 4×cylZ(.08,.06)@(-1.2..,1.2,.44) dark [pivot]
G: gelembung naik di rotameter (y 1.2→1.8) tiap aliran; bag.scale=1+.3*Math.sin(θ*1.6); udara: rotameter→soda lime→bag/pasien berulang; knob.rotation.z=θ*.3
S: BASE → BODY → VAPORIZER → ROTAMETERS → SODA LIME → BAG → TUBE → PATIENT
K: GAS IN → MIX → CIRCULATE → VENTILATE
V: gelembung di dalam rotameter; bag mengembang-mengempis; gas mengalir ke pasien (x naik)

### M-07 · Infusion pump / syringe pump
cam r13·el.20·ty1.5 | bbox 3.0×1.8×1.2
P: base box(2.4,.2,.9)@(0,.1,0) steelD; tiang cylY(.08,2.4)@(-1.3,1.3,0) steel; pompa box(.8,.6,.5)@(-.8,1.6,0) steelL; layar box(.4,.24,.02)@(-.8,1.7,.28) #0a2a3a; syringe cylX(.14,.7)@(-.2,1.6,0) #cfe8f0 transparent .45 [pivot]; plunger cylX(.1,.3)@(-.62,1.6,0) steelD [pivot]; cairan cylX(.11,.5)@(-.2,1.6,0) #8fd8f0 transparent .6 [pivot]; tabung cylX(.06,1.7)@(1.1,1.6,0) #cfe8f0 transparent .5; pasien sph(.28)@(2.1,.75,0) #e8c0a0; tetes 8×sph(.05)@(0,0,0) #8fd8f0 [pivot]; dripChamber cylY(.12,.3)@(1.4,1.2,0) #cfe8f0 transparent .5; motor box(.3,.24,.24)@(-1.1,1.4,0) gold [pivot]
G: plunger.position.x=-.62+.15*ram(θ*.3); motor.rotation.x=θ*2; cairan berkurang (scale.x); tetes: jatuh di drip chamber (y 1.3→1.05) berulang; aliran ke pasien
S: BASE → POLE → PUMP → SYRINGE → PLUNGER → TUBING → PATIENT
K: LOAD → SET RATE → INFUSE → COMPLETE
V: plunger bergerak +x (menekan); cairan berkurang; tetes di drip chamber; tidak ada aliran balik

### M-08 · Dialysis machine
cam r15·el.20·ty1.5 | bbox 3.6×1.8×1.4
P: base box(3.0,.2,1.0)@(0,.1,0) steelD; body box(1.2,1.2,.8)@(-1.0,1.0,0) steelL; layar box(.7,.5,.03)@(-1.0,1.15,.42) #0a2a3a; filter cylY(.18,1.0)@(.2,1.3,0) #cfe8f0 transparent .4 [pivot]; fiber 6×cylY(.04,.9)@r.1 di filter white; pompaDarah tor(.2,.08)@(.8,1.1,0) goldD [pivot]; roller 2×cylZ(.08,.2)@(.8,1.1,±.12) steel [pivot]; pompaDialisat tor(.16,.06)@(.4,.5,0) blue [pivot]; pipa 3×cylY(.05,1.0)@(-.3/.2/.6,1.0,±.2) dark; darah 16×sph(.05)@0,0,0 red [pivot]; dialisat 12×sph(.05)@0,0,0 blue [pivot]; pasien sph(.28)@(2.0,.75,0) #e8c0a0; buangan 10×sph(.04)@0,0,0 #c9a06a [pivot]
G: pompaDarah.rotation.z=θ*2.4; roller ikut; darah: dari pasien → pompa → filter (naik) → kembali ke pasien; dialisat berlawanan arah di filter; buangan keluar bawah; tidak ada campuran darah buangan (warna beda)
S: BASE → BODY → PUMP → FILTER → DIALYSATE PUMP → TUBING → PATIENT
K: PRIME → CIRCULATE → CLEAR → RETURN
V: darah masuk atas filter, keluar bawah (atau sebaliknya) — konsisten; dialisat berlawanan; pompa.rotation.z=θ*2.4

### M-09 · Defibrillator
cam r13·el.20·ty1.4 | bbox 2.6×1.6×1.4
P: base box(2.0,.2,1.0)@(0,.1,0) steelD; body box(1.0,.8,.8)@(-.7,.7,0) steelL; kapasitor cylY(.2,.5)@(-.7,.8,0) goldD [pivot]; layar box(.5,.3,.03)@(-.7,.95,.42) #0a2a3a; muatan box(.4,.08,.02)@(-.7,1.12,.42) #4de9ff [pivot]; paddleL box(.3,.08,.24)@(.2,.8,0) steel [pivot]; paddleR box(.3,.08,.24)@(.6,.8,0) steel [pivot]; kabel 2×cylX(.04,.6)@(-.2,.8,±.2) dark; pasien sph(.3)@(.9,.55,0) #e8c0a0; percikan 14×sph(.04)@(.4,.8,0) #bfe8ff [pivot]; tombol box(.2,.12,.12)@(-.4,1.2,.3) red [pivot]
G: muatan.scale.x=ram(θ*.4); tombol.position.y=1.2-.04*ram(θ*.4); percikan: muncul saat ram(θ*.4)>.9 lalu menyebar (sudut acak, r 0→.4) dan hilang; paddle menempel (y .8-.06*ram)
S: BASE → BODY → CAPACITOR → CHARGE → PADDLES → PATIENT
K: CHARGE → ARM → DISCHARGE → RECOVER
V: percikan hanya muncul saat muatan penuh (ram>.9); paddle y∈[.74,.8]; tidak ada part y<0

### M-10 · ECG / monitor pasien
cam r13·el.20·ty1.4 | bbox 2.4×1.6×1.2
P: base box(1.8,.2,.9)@(0,.1,0) steelD; monitor box(.9,.7,.1)@(-.5,1.3,0) dark; layar box(.7,.5,.02)@(-.5,1.3,.06) #0a2a3a; gelombang 2×box(.6,.02,.01)@(-.5,1.4/1.25,.08) #4de9ff [pivot]; pasien sph(.3)@(.8,.7,0) #e8c0a0; elektroda 3×sph(.05)@(.8,.72,±.12) gold; kabel 3×cylX(.03,.9)@(.1,.9,±.12) dark; stand cylY(.08,.8)@(-.5,.5,0) steel; angka box(.24,.12,.02)@(-.3,1.1,.08) #4de9ff [pivot]
G: gelombang: bentuk QRS bergerak ke kiri (offset x `(t*1.2)%0.6`); angka berubah tiap denyut (skala)
S: BASE → STAND → MONITOR → LEADS → PATIENT
K: ATTACH → ACQUIRE → DISPLAY → MONITOR
V: gelombang bergerak ke kiri; elektroda di badan (r≤.3 dari pasien); tidak ada kabel putus

### M-11 · Hematology analyzer / lab analyzer
cam r13·el.20·ty1.4 | bbox 3.0×1.4×1.2
P: base box(2.4,.2,.9)@(0,.1,0) steelD; body box(2.0,.7,.7)@(0,.6,0) steelL; layar box(.6,.4,.03)@(-.6,.95,.36) #0a2a3a; jarumHisap cylY(.04,.6)@(.9,.95,0) steel [pivot]; sampel cylY(.08,.24)@(.9,.45,0) #c9a06a transparent .6; kuvet 4×box(.1,.3,.1)@(-.2..,.75,.2) #cfe8f0 transparent .4 [pivot]; reagen 3×box(.14,.24,.14)@(-1.0..,.85,-.2) blue; lampu sph(.08)@(.6,.8,.2) #fff2c0; detector box(.14,.14,.1)@(.2,.8,.2) steelD; berkas cylX(.02,.4)@(.4,.8,.2) #8fd8ff transparent .5 [pivot]; cairan 12×sph(.04)@0,0,0 #8fd8f0 [pivot]
G: jarumHisap.position.y=.95-.3*ram(θ*.4); cairan: sampel→jarum→kuvet→berkas (lampu ke detector); kuvet berubah warna (hasil); berkas opacity .4+.6*|sin θ*4|
S: BASE → BODY → SAMPLE → PROBE → CUVETTES → LAMP → DETECTOR
K: ASPIRATE → MIX → READ → RESULT
V: jarum y∈[.65,.95]; cairan mengalir ke kuvet; berkas antara lampu (x .6) dan detector (x .2) melalui kuvet

### M-12 · Lab centrifuge
cam r13·el.20·ty1.4 | bbox 2.2×1.4×1.4
P: base box(1.6,.2,1.0)@(0,.1,0) steelD; body box(1.6,.9,1.2)@(0,.7,0) steelL; tutup box(1.6,.1,1.2)@(0,1.25,0) steel [pivot]; rotor cylY(.5,.12)@(0,.9,0) goldD [pivot]; tabung 8×cylY(.1,.4)@r.42,.9,0 #cfe8f0 transparent .5 [pivot]; sel 8×sph(.06)@r.42,.85,0 red [pivot]; poros cylY(.08,.6)@(0,.9,0) steel [pivot]; motor box(.3,.3,.3)@(0,.45,0) blue [pivot]; panel box(.4,.16,.04)@(.4,.35,.58) dark
G: rotor.rotation.y=θ*3.0; tabung & sel ikut; tutup y=1.25+.15*ram(θ*.5) (terbuka saat diam); motor.rotation.y=θ*3.0; sel: mengendap ke bawah tabung saat berputar (y .85→.78), lalu tepung terpisah (warna lebih gelap di dasar)
S: BASE → BODY → MOTOR → ROTOR → TUBES → LID
K: BALANCE → CLOSE → SPIN → SEPARATE
V: tabung menempel di rotor (r .42); tidak ada tabung terbang; sel tetap dalam tabung; tutup tertutup saat berputar

### M-13 · Mikroskop
cam r12·el.20·ty1.5 | bbox 1.6×2.0×1.4
P: base box(1.2,.2,.9)@(0,.1,0) steelD; stand box(.2,1.4,.2)@(-.4,.8,0) steelD; revolver cylY(.26,.12)@(0,1.5,0) goldD [pivot]; objektif 4×cylY(.06,.36)@r.18 di revolver steelL [dari:revolver]; lensa 4×sph(.05)@r.18,.15 di objektif #cfe8f0 [pivot]; okuler cylY(.08,.4)@(-.4,1.9,0) steelD; meja box(.8,.06,.7)@(0,1.2,0) dark [pivot]; preparat box(.3,.02,.16)@(0,1.25,0) #cfe8f0 transparent .5; lampu cylY(.14,.1)@(0,.5,0) gold [pivot]; sinar cone(.06,.16,.5)@(0,.95,0) #fff2c0 transparent .35 [pivot]; fokus 2×cylZ(.12,.1)@(-.4,.5/0.7,.4) goldD [pivot]
G: revolver.rotation.y=θ*.3; objektif & lensa ikut; meja.position.y=1.2+.06*Math.sin(θ*.6); fokus.rotation.z=θ*.6; sinar: dari lampu ke meja lalu ke objektif
S: BASE → STAND → LAMP → STAGE → SPECIMEN → REVOLVER → OBJECTIVES → EYEPIECE
K: ILLUMINATE → FOCUS → REVOLVE → OBSERVE
V: objektif tidak menembus meja (ujung y≈1.5-.18-.18=1.14 > meja 1.2? → pakai y=1.5, panjang .36, ujung 1.32, meja 1.2+.06≤1.26; ok); sinar di tengah (x=0)

### M-14 · Autoclave
cam r13·el.20·ty1.6 | bbox 2.6×1.8×1.6
P: base box(2.0,.2,1.2)@(0,.1,0) steelD; ruang cylX(.55,1.4)@(0,1.0,0) steelL transparent .35; tutup cylX(.6,.16)@(.8,1.0,0) goldD [pivot]; rak 2×box(1.2,.04,.8)@(0,.75/1.2,0) steel; instrumen 6×box(.1,.04,.3)@(±.3,.8/1.25,0) steelL [pivot]; uap 16×sph(.05)@0,0,0 white [pivot]; seal tor(.6,.04)@(.7,1.0,0) dark; katup tor(.12,.04)@(0,1.6,0) red [pivot]; gauge box(.2,.2,.06)@(-.2,1.6,0) dark; jarum cylZ(.14,.04)@(-.2,1.6,.06) steel [pivot]; pipa cylY(.06,.6)@(-.7,1.4,0) steelD
G: uap: mengisi ruang (dari kiri, r .5, y 1.0) berulang; jarum.rotation.z=.5*Math.sin(θ*.4); katup.rotation.y=θ*1.2; tutup.position.x=.8+.15*ram(θ*.2); instrumen tetap di rak
S: BASE → CHAMBER → RACKS → INSTRUMENTS → SEAL → DOOR → VALVE
K: LOAD → SEAL → STEAM → STERILIZE → DRY
V: uap di dalam ruang (|x|<.7, r<.5); jarum bergerak dengan tekanan; tutup tidak membuka saat uap ada

### M-15 · Inkubator bayi
cam r13·el.20·ty1.5 | bbox 2.4×1.6×1.6
P: base box(1.8,.2,1.2)@(0,.1,0) steelD; dinding box(1.6,0.9,1.0)@(0,.85,0) #cfe8f0 transparent .25; bayi sph(.22)@(0,.6,0) #e8c0a0; selimut box(.6,.06,.5)@(0,.45,0) #bfe0ff; matras box(1.0,.1,.7)@(0,.32,0) #e8f4ff; lampu 2×box(.1,.06,.3)@(±.4,1.25,0) #fff2c0 [pivot]; kipas cylX(.12,.6)@(0,1.3,-.4) dark [pivot]; humidifier cylY(.14,.3)@(.6,.35,0) #cfe8f0 transparent .4; uap 10×sph(.04)@0,0,0 #cfe8f0 [pivot]; airHangat 10×sph(.05)@0,0,0 #ffb06a [pivot]; panel box(.3,.2,.06)@(0,1.3,.55) dark; sensor sph(.05)@(0,1.2,0) red
G: lampu emissive .5+.5*|sin θ*2|; kipas.rotation.x=θ*2.4; airHangat: sirkulasi (naik dari lampu, turun di sisi); uap keluar dari humidifier; bayi tenang (scale .98+.02*sin θ*2)
S: BASE → MATTRESS → BABY → HOOD → LAMP → FAN → HUMIDIFIER
K: PREWARM → PLACE → WARM → OBSERVE
V: air hangat di dalam dinding (|x|<.8, |z|<.5); uap di dekat humidifier; tidak ada part menembus bayi

### M-16 · Nebulizer
cam r12·el.20·ty1.3 | bbox 2.4×1.4×1.0
P: base box(1.8,.2,.9)@(0,.1,0) steelD; kompresor box(.8,.6,.6)@(-.5,.6,0) steelL; piston cylY(.14,.3)@(-.5,.75,0) steelD [pivot]; selang cylX(.04,.9)@(.3,.8,0) #8fd8f0 transparent .5; tabungObat cylY(.14,.24)@(.9,.9,0) #cfe8f0 transparent .45; nozzle cylY(.04,.1)@(.9,1.06,0) goldD; kabut 24×sph(.06)@0,0,0 #e8f4ff transparent .5 [pivot]; masker cone(.2,.12,.24)@(1.2,1.15,0) #cfe8f0 transparent .35; pasien sph(.28)@(1.7,.75,0) #e8c0a0; tombol box(.14,.08,.06)@(.4,.45,.32) dark
G: piston.position.y=.75-.06*Math.abs(Math.sin(θ*4)); kabut: keluar nozzle (y 1.1→1.5) menyebar dengan r makin besar, berulang; masker tetap
S: BASE → COMPRESSOR → PISTON → TUBE → MEDICINE → NOZZLE → MASK
K: FILL → COMPRESS → NEBULIZE → INHALE
V: kabut di atas nozzle (y≥1.1); piston bergerak ±.06; tidak ada kabut di dalam kompresor

### M-17 · Oxygen concentrator
cam r14·el.20·ty1.5 | bbox 3.0×1.6×1.2
P: base box(2.4,.2,.9)@(0,.1,0) steelD; body box(1.4,1.0,.8)@(-.5,.8,0) steelL; kompresor box(.4,.4,.4)@(-1.1,.5,0) gold [pivot]; zeolit 2×cylY(.2,.6)@(-.3,1.0,0)(.1,1.0,0) #cfe8f0 transparent .4 [pivot]; katup 2×cylY(.08,.1)@(-.3/.1,1.35,0) goldD [pivot]; pipa 2×cylX(.04,.5)@(-.1,1.35,0) dark; kanula cylX(.04,1.0)@(1.3,.9,0) #8fd8f0 transparent .5; pasien sph(.28)@(2.0,.75,0) #e8c0a0; oksigen 16×sph(.05)@0,0,0 #8fd8ff [pivot]; nitrogen 10×sph(.04)@0,0,0 #8a8a9a [pivot]; layar box(.4,.24,.03)@(-.5,1.05,.42) #0a2a3a
G: kompresor piston (y .5+.04*sin θ*4); zeolit A/B bergantian (tinggi opacity) tiap π; oksigen: dari zeolit → pipa → kanula → pasien; nitrogen dibuang; layar bergerak
S: BASE → BODY → COMPRESSOR → SIEVES → VALVES → CANNULA → PATIENT
K: COMPRESS → ADSORB → RELEASE → DELIVER
V: oksigen mengalir ke pasien (x naik); zeolit bergantian; nitrogen keluar dari sisi lain (tidak bercampur)

### M-18 · LINAC (radiotherapy)
cam r15·el.20·ty1.8 | bbox 3.0×2.6×2.4
P: base box(2.4,.2,2.0)@(0,.1,0) steelD; gantry tor(1.0,.22)@(0,1.4,0) steelL [pivot]; head box(.5,.5,.5)@(0,1.4,0) gold [pivot]; collimator 4×box(.2,.06,.2)@(0,1.4,0) steelD [pivot]; berkas cone(.08,.5,1.6)@(0,.9,0) #8fd8ff transparent .3 [pivot]; meja box(1.4,.1,.6)@(0,.95,0) steelL; pasien sph(.22)@(0,1.15,0) #e8c0a0; target sph(.12)@(0,1.15,0) #ff6b6b [pivot]
G: gantry.rotation.z=θ*.6; head.rotation.z=θ*.6; berkas ikut head (menunjuk ke isocenter (0,1.15)); target ~berkedip
S: BASE → GANTRY → HEAD → COLLIMATOR → TABLE → PATIENT
K: ALIGN → ROTATE → IRRADIATE → VERIFY
V: berkas selalu menunjuk ke target (garis head→target); gantry & head sudut sama; tidak ada part y<0

### M-19 · Robotic surgery
cam r15·el.20·ty1.8 | bbox 3.4×2.2×2.0
P: base box(2.8,.2,1.4)@(0,.1,0) steelD; kolom box(.3,1.6,.3)@(-1.2,1.0,0) steel; lengan1 box(.9,.24,.24)@(-.7,1.8,0) gold [pivot]; lengan2 box(.8,.2,.2)@(.05,1.75,.2) goldD [pivot]; lengan3 box(.7,.18,.18)@(.7,1.6,0) gold [pivot]; instrumen cylY(.04,.5)@(.9,1.35,0) steelL [pivot]; ujung box(.06,.1,.06)@(.9,1.1,0) steel; meja box(1.6,.1,.8)@(0,.75,0) steelL; pasien sph(.28)@(.6,.9,0) #e8c0a0; kamera cylY(.05,.3)@(.5,1.3,0) steelD; jahitan 3×box(.04,.01,.1)@(.6,.9,0) blue [pivot]; layar box(.5,.35,.03)@(-1.2,1.6,.4) #0a2a3a
G: lengan1.rotation.z=.2*Math.sin(θ*.5); lengan2.rotation.z=-.15+.2*Math.sin(θ*.5+.6); lengan3.rotation.z=.2*Math.sin(θ*.5+1.2); instrumen position.x=.9+.2*Math.sin(θ*.5+1.4); instrumen y=1.35+.05*Math.sin(θ*.5); ujung ikut; jahitan muncul bertahap
S: BASE → COLUMN → ARM 1 → ARM 2 → ARM 3 → INSTRUMENT → TABLE → PATIENT
K: POSITION → INSERT → DISSECT → SUTURE
V: ujung instrumen di sekitar pasien (r≤.35 dari (0.6,.9)); lengan tidak menembus pasien (y>1.0); jahitan di pasien

### M-20 · Heart-lung machine (CPB)
cam r15·el.20·ty1.5 | bbox 3.6×1.8×1.2
P: base box(3.0,.2,.9)@(0,.1,0) steelD; body box(.9,1.0,.7)@(-1.2,.8,0) steelL; pompa 2×tor(.22,.08)@(-1.2,.7,±.2) goldD [pivot]; roller 2×cylZ(.09,.2)@(-1.2,.7,±.2) steel [pivot]; oksigenator cylY(.16,.9)@(-.3,1.1,0) #cfe8f0 transparent .4 [pivot]; fiber 6×cylY(.03,.8)@r.08 di oksigenator white; gas 10×sph(.04)@0,0,0 #8fd8ff [pivot]; darah 18×sph(.05)@0,0,0 red [pivot]; ventil 10×sph(.04)@0,0,0 #bfe8ff [pivot]; tabung 2×cylX(.06,.8)@(.6,.9,±.2) #cfe8f0 transparent .5; pasien sph(.3)@(1.6,.75,0) #e8c0a0; reservoir cylY(.14,.4)@(-.8,.5,0) #cfe8f0 transparent .4
G: pompa.rotation.z=θ*2.4; roller ikut; darah: dari pasien (x 2.0) → reservoir → pompa → oksigenator (naik) → kembali ke pasien; gas: masuk oksigenator, keluar (ditampung); ventil bergerak berlawanan; tabung tetap
S: BASE → RESERVOIR → ROLLER PUMP → OXYGENATOR → TUBING → PATIENT
K: DRAIN → PUMP → OXYGENATE → RETURN
V: darah masuk oksigenator naik, keluar turun (atau sebaliknya konsisten); roller pompa.rotation.z=θ*2.4; tidak ada darah di luar jalur

### M-21 · Endoscope
cam r13·el.20·ty1.5 | bbox 3.0×1.6×1.4
P: base box(2.4,.2,1.0)@(0,.1,0) steelD; body box(1.0,.6,.7)@(-.9,.7,0) steelL; layar box(.6,.4,.03)@(-.9,.85,.38) #0a2a3a; sumberCahaya box(.4,.3,.3)@(-1.5,.8,0) gold [pivot]; tabung 8×box(.14,.14,.14)@0,0,0 → `cylZ(.1,.8)`@(.2,.8,0) dark [pivot]; lensa sph(.07)@1.0,.8,0 #bfe8ff; serat 6×cylX(.02,.9)@(-.6,.8,.1) #cfe8f0 [pivot]; pasien sph(.32)@(1.4,.7,0) #e8c0a0; organ sph(.16)@(1.4,.7,0) #d08080 [pivot]; cahaya cone(.08,.24,.7)@(1.4,.8,0) #fff2c0 transparent .28 [pivot]; ujung 4×box(.14,.14,.1)@0,0,0 dark [pivot]
G: ujung tabung menekuk (rotation.x=.3*Math.sin(θ*.6) per segmen berantai); tabung melengkung; cahaya menembus organ; serat menyala; layar menampilkan organ
S: BODY → LIGHT SOURCE → TUBE → TIP → LENS → PATIENT
K: INSERT → BEND → LIGHT → INSPECT
V: ujung di dekat organ (jarak ≤.3); cahaya dari ujung ke organ; tabung menyambung body→ujung

### M-22 · AED (defibrillator otomatis)
cam r12·el.20·ty1.3 | bbox 2.0×1.2×1.0
P: base box(1.4,.14,.8)@(0,.07,0) steelD; body box(.8,.3,.6)@(-.5,.29,0) gold; layar box(.3,.2,.03)@(-.5,.45,.32) #0a2a3a; tombol box(.2,.1,.1)@(-.5,.48,0) red [pivot]; elektroda 2×box(.3,.06,.24)@(.3/.7,.15,0) steelL [pivot]; kabel 2×cylX(.03,.5)@(0,.15,±.2) dark; pasien sph(.3)@(.8,.4,0) #e8c0a0; percikan 8×sph(.03)@(.5,.3,0) #bfe8ff [pivot]; suara 3×tor(.1,.02)@(-.5,.5,±?)@(-.5,.52,0) #4de9ff [pivot]; speaker 2×cylZ(.06,.04)@(-.7,.34,±.2) dark
G: suara membesar (scale=1+ram θ*2) opacity turun; percikan saat tombol ditekan (ram θ*.4 >.9); elektroda menempel (y .15); tombol turun
S: BASE → BODY → SCREEN → ELECTRODES → PATIENT
K: OPEN → PLACE PADS → ANALYZE → SHOCK
V: percikan hanya muncul saat tombol ditekan; elektroda di badan (r≤.3 dari pasien); tidak ada part y<0

### M-23 · Dental chair unit
cam r13·el.20·ty1.5 | bbox 2.6×1.8×1.4
P: base box(2.0,.2,1.0)@(0,.1,0) steelD; kursi box(1.2,.14,.6)@(0,.75,0) blue [pivot]; sandaran box(.5,.14,.6)@(-.8,.95,0) blue [pivot]; pasien sph(.26)@(0,.95,0) #e8c0a0; headrest sph(.14)@(-1.0,1.15,0) blue; lampuArm box(.9,.06,.06)@(.4,.5,1.0) steelD [pivot]; lampu sph(.2)@(1.0,.9,1.0) #fff2c0 [pivot]; cahaya cone(.2,.4,.8)@(.8,.55,0) #fff2c0 transparent .25 [pivot]; unit box(.5,.5,.4)@(1.1,.6,0) steelL; bor cylY(.06,.3)@(1.1,1.0,0) steel [pivot]; mataBor cylY(.03,.24)@(1.1,1.2,0) steelL [pivot]; air 6×sph(.03)@1.1,1.1,0 #8fd8ff [pivot]; wadah box(.4,.2,.4)@(.6,.3,0) #cfe8f0 transparent .4
G: bor.rotation.y=θ*3.0; mataBor.rotation.y=θ*3.0; air menyemprot dari bor; kursi.rotation.z=.12*Math.sin(θ*.3); sandaran.rotation.z=.15*Math.sin(θ*.3); pasien ikut kursi; lampuArm.rotation.y=.2*Math.sin(θ*.3)
S: BASE → CHAIR → BACKREST → PATIENT → LIGHT ARM → UNIT → DRILL
K: RECLINE → LIGHT → DRILL → RINSE
V: bor di dekat mulut (x≈1.1, y≈1.2, r≤.3 dari pasien); air dari bor; kursi berayun ±.12

### M-24 · Syringe pump (portable)
cam r11·el.20·ty1.3 | bbox 1.6×1.0×1.0
P: base box(1.2,.12,.8)@(0,.06,0) steelD; body box(.9,.4,.5)@(0,.32,0) steelL; layar box(.3,.14,.03)@(0,.38,.27) #0a2a3a; syringe cylX(.12,.6)@(0,.35,0) #cfe8f0 transparent .45 [pivot]; plunger cylX(.08,.24)@(-.42,.35,0) steelD [pivot]; cairan cylX(.09,.4)@(0,.35,0) #8fd8f0 transparent .6 [pivot]; motor box(.24,.2,.2)@(-.7,.32,0) gold [pivot]; tabung cylX(.04,.6)@(.5,.35,0) #cfe8f0 transparent .5; tombol 2×box(.08,.05,.05)@(.2,.2,.27) dark
G: plunger.position.x=-.42+.12*ram(θ*.3); motor.rotation.x=θ*2; cairan.scale.x=.6+.3*ram(θ*.3); aliran keluar tabung
S: BASE → BODY → MOTOR → SYRINGE → PLUNGER → TUBING
K: SET → START → INFUSE → DONE
V: plunger bergerak +x; cairan berkurang; tidak ada aliran balik

### M-25 · Blood pressure monitor
cam r12·el.20·ty1.3 | bbox 2.2×1.2×1.0
P: base box(1.6,.14,.8)@(0,.07,0) steelD; monitor box(.5,.36,.3)@(-.6,.4,0) steelL; layar box(.36,.24,.03)@(-.6,.42,.17) #0a2a3a; angka box(.2,.1,.02)@(-.6,.44,.19) #4de9ff [pivot]; pompa sph(.16)@(-.2,.25,0) steelL [pivot]; katup cylX(.06,.2)@(-.05,.3,0) goldD; manset tor(.28,.1)@(.8,.55,0) #3f78d8 transparent .6 [pivot]; lengan cylY(.16,.7)@(.8,.45,0) #e8c0a0; arteri cylY(.03,.7)@(.8,.45,0) red [pivot]; gelombang 2×box(.06,.04,.02)@0,0,0 red [pivot]; udara 12×sph(.05)@0,0,0 #8fd8ff [pivot]
G: pompa.scale=1-.2*ram(θ*.3) (diperas); manset.scale=1+.15*ram(θ*.3); gelombang berdenyut; udara mengalir pompa→manset lalu keluar katup pelan
S: BASE → MONITOR → PUMP → VALVE → CUFF → ARM
K: INFLATE → OCCLUDE → RELEASE → READ
V: manset mengembang lalu mengempis; gelombang di arteri; tidak ada udara di luar jalur

### M-26 · Infant warmer
cam r13·el.20·ty1.5 | bbox 2.4×1.8×1.6
P: base box(1.8,.2,1.2)@(0,.1,0) steelD; meja box(1.0,.1,.8)@(0,.75,0) #e8f4ff; bayi sph(.22)@(0,.92,0) #e8c0a0; selimut box(.6,.05,.5)@(0,.8,0) #bfe0ff; tiang 2×box(.14,1.6,.14)@(±.7,1.0,0) steel; panel box(1.6,.2,.4)@(0,2.0,0) steelL; lampu 5×box(.16,.06,.24)@(-.5..0.5,1.86,0) #ff9a3c [pivot]; sinar 5×cone(.12,.3,.9)@(0,1.3,0) #ffb06a transparent .18 [pivot]; sensor sph(.06)@(.5,1.0,0) red; layar box(.3,.16,.03)@(0,2.0,.22) #0a2a3a; kabel cylY(.03,.6)@(-.6,1.6,0) dark
G: lampu emissive .5+.5*|sin θ*2|; sinar: dari lampu ke bayi (y 1.86→.95), mengerucut; sensor berkedip; bayi tenang
S: BASE → TABLE → BABY → POLES → PANEL → HEATERS → SENSOR
K: PLACE → WARM → MONITOR → STABLE
V: sinar selalu dari lampu (y≈1.86) ke bayi (y≈1.0); bayi tidak tertutup; tidak ada part y<0

### M-27 · Washer disinfector (cuci instrumen)
cam r14·el.20·ty1.5 | bbox 2.6×1.8×1.6
P: base box(2.0,.2,1.2)@(0,.1,0) steelD; ruang box(1.6,1.2,1.2)@(0,0.9,0) steelL transparent .3; pintu box(1.6,.9,.06)@(0,.9,.64) #8fd8f0 transparent .3 [pivot]; rak 2×box(1.2,.04,1.0)@(0,.7/1.1,0) steel; instrumen 6×box(.1,.04,.3)@(±.3,.75/1.15,0) steelL [pivot]; nozzleBawah cylY(.08,.3)@(0,.45,0) goldD [pivot]; nozzleAtas cylY(.08,.3)@(0,1.25,0) goldD [pivot]; semprot 14×sph(.05)@0,0,0 #8fd8ff [pivot]; pompa cylY(.14,.3)@(0,.3,0) steel; air 10×sph(.05)@0,.35,0 blue [pivot]; deterjen box(.2,.2,.2)@(.6,.35,0) gold
G: nozzleBawah.rotation.y=θ*2.0; nozzleAtas.rotation.y=-θ*2.0; semprot: dari kedua nozzle berputar; air di dasar berputar; instrumen jadi bersih (opacity naik)
S: BASE → CHAMBER → RACKS → INSTRUMENTS → NOZZLES → PUMP → DOOR
K: FILL → WASH → RINSE → DRY
V: kedua nozzle berlawanan; semprot di dalam ruang (|x|<.8, |z|<.6); instrumen tetap di rak
