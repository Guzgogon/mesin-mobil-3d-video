# Resep Angka — Mesin Produksi Manufaktur (35 mesin)

Konvensi: [00-KERANGKA.md](00-KERANGKA.md). Untuk lini produksi, umumnya ada 1 mesin utama + `produk` dan `material` yang bergerak; pakai `u=(t*kecepatan+i/n)%1` untuk siklus.

---

### F-01 · Injection molding
cam r14·el.20·ty1.6 | bbox 3.6×1.8×1.4
P: base box(3.0,.25,1.0)@(0,.12,0) steelD; barrel cylX(.26,1.6)@(-.4,.9,0) steel; heater 3×cylX(.3,.22)@(-.2,.9,0)-(-.8,.9,0) red; hopper cone(.3,.12,.6)@(-.9,1.4,0) gold; screw cylX(.12,1.5)@(-.4,.9,0) steelD [pivot]; nozzle cone(.14,.05,.3)@(.45,.9,0) goldD; moldL box(.5,.8,.9)@(.85,.9,0) gold [pivot]; moldR box(.5,.8,.9)@(1.4,.9,0) goldD [pivot]; cavity box(.3,.4,.25)@(.7,.9,0) #0a0a12; clamp cylX(.2,.8)@(1.9,.9,0) steel [pivot]; produk box(.28,.36,.22)@(.7,.9,0) red [pivot]; sprue cylX(.05,.2)@(.5,.9,0) goldD
G: screw.rotation.x=θ*1.6; screw.position.x=-.4-.1*Math.sin(θ*.5); moldR.position.x=1.4+.5*ram(θ*.5); cavity menyusut saat mold menutup; produk: muncul saat moldR<1.45, lalu jatuh saat mold buka (y .9→.2); clamp ikut moldR
S: BASE → BARREL → SCREW → HEATER → HOPPER → NOZZLE → MOLD → CLAMP
K: CLOSE → INJECT → COOL → OPEN → EJECT
V: moldR.x∈[1.4,1.9]; produk keluar saat mold buka; produk tidak menembus mold

### F-02 · Blow molding
cam r14·el.20·ty1.8 | bbox 3.4×2.2×1.4
P: base box(2.8,.25,1.0)@(0,.12,0) steelD; extruder cylX(.22,1.2)@(-.9,.9,0) steel; hopper cone(.28,.1,.5)@(-1.2,1.4,0) gold; parisonHead box(.3,.3,.3)@(-.3,1.3,0) goldD; parison cylY(.09,.8)@(-.3,.85,0) red [pivot]; moldL box(.4,1.0,.7)@(-.05,1.1,±.45) gold [pivot]; moldR box(.4,1.0,.7)@(.35,1.1,±.45) goldD [pivot]; rod cylY(.03,1.2)@(.35,1.6,0) steel [pivot]; nozzle cylY(.05,.2)@(.35,1.0,0) steelD; botol cylY(.22,.7)@(.35,1.1,0) red [pivot]; meja box(.8,.2,.8)@(.35,.35,0) steelD
G: parison.scale.y=1-ram(θ*.4)*.8; moldL.position.z=-.45+.3*ram(θ*.4); moldR.position.z=.45-.3*ram(θ*.4); rod.position.y=1.6-.3*ram(θ*.4); botol.scale.set(.4+.6*ram(θ*.4), .7, .4+.6*ram(θ*.4)); botol y=.8+.3*ram(θ*.4)
S: BASE → EXTRUDER → PARISON HEAD → PARISON → MOLDS → BLOW ROD
K: EXTRUDE → CLOSE → BLOW → COOL → EJECT
V: moldL/R bertemu di z=±.15; botol mengembang dari .4 ke 1.0; botol y∈[.8,1.1]

### F-03 · Extrusion
cam r14·el.20·ty1.4 | bbox 3.8×1.4×1.2
P: base box(3.2,.25,.9)@(0,.12,0) steelD; barrel cylX(.26,1.8)@(-.6,.85,0) steel; heater 3×cylX(.3,.2)@(-.2/-.7/-1.2,.85,0) red; hopper cone(.3,.12,.6)@(-1.2,1.35,0) gold; screw cylX(.12,1.7)@(-.6,.85,0) steelD [pivot]; die box(.24,.4,.5)@(.45,.85,0) goldD; profil box(.5,0) → cylX(.1,2.4)@(1.8,.85,0) orange [pivot]; bath box(1.0,.35,.6)@(1.3,.55,0) blue transparent .3; puller 2×cylZ(.16,.3)@(2.9,.85,±.25) steelD [pivot]; cutter box(.1,.3,.5)@(2.4,.85,0) steel [pivot]; potong 3×box(.08,.22,.5)@(2.2,0,0) orange [pivot]
G: screw.rotation.x=θ*1.8; puller.rotation.z=θ*2.4; cutter.position.y=.85+.28*Math.abs(Math.sin(θ*.4)); potong i bergerak +x lalu reset; profil: tekstur bergerak (profil.position.x=1.8+.2*Math.sin(θ*2))
S: BASE → BARREL → SCREW → DIE → WATER BATH → PULLER → CUTTER
K: HEAT → EXTRUDE → COOL → PULL → CUT
V: screw.rotation.x=θ*1.8; potong bergerak +x; profil kontinu di y=.85

### F-04 · Blow film (plastic bag)
cam r15·el.20·ty2.2 | bbox 3.0×3.6×1.6
P: base box(2.2,.25,1.2)@(0,.12,0) steelD; extruder cylX(.22,1.0)@(-.8,.8,0) steel; screw cylX(.1,.9)@(-.8,.8,0) steelD [pivot]; die cylY(.35,.3)@(0,1.1,0) goldD [pivot]; bubble cylY(0) → `cone(.32,.55,2.2)@(0,2.3,0)` white transparent .35 [pivot]; nip 2×cylZ(.18,1.0)@(0,3.5,±.12) steelD [pivot]; film box(1.0,1.4,.04)@(0,4.2,0) white transparent .5 [pivot]; roll cylZ(.42,.6)@(0,4.9,0) goldD [pivot]; air cylY(.04,.6)@(0,1.6,0) blue
G: screw.rotation.x=θ*2.0; die.rotation.y=θ*.3; bubble.scale.x=.8+.1*Math.sin(θ*2); nip.rotation.z=θ*2.4; roll.rotation.z=θ*1.6; roll.scale.x=1+.15*Math.sin(θ*.4); film.position.y=4.2-.06*Math.sin(θ*2.4); film.scale.y=.9+.1*Math.sin(θ*2)
S: BASE → EXTRUDER → DIE → BUBBLE → NIP ROLLS → FILM → WINDER
K: MELT → EXTRUDE → INFLATE → COOL → WIND
V: bubble y∈[1.2,3.4]; nip y=3.5; roll membesar membesar perlahan

### F-05 · Thermoforming
cam r14·el.20·ty1.6 | bbox 3.4×1.8×1.6
P: base box(2.8,.25,1.2)@(0,.12,0) steelD; oven box(1.0,.3,.9)@(-.6,1.6,0) steelD; heater 4×cylX(.05,1.2)@(-.6,1.62,±.3) orange [pivot]; sheet box(1.6,.03,1.0)@(-.1,1.3,0) white [pivot]; mold box(.7,.5,.7)@(.8,.9,0) goldD; moldCav cone(.3,.18,.4)@(.8,1.15,0) #0a0a12; frame box(1.0,.1,1.0)@(.8,1.28,0) steel [pivot]; produk cone(.3,.1,.35)@(.8,1.15,0) white [pivot]; cutter box(.8,.1,.1)@(.8,1.45,0) steel [pivot]; vac box(.3,.3,.3)@(1.4,.5,0) blue
G: sheet.position.y=1.3-.22*ram(θ*.4); sheet.scale.x=1-.1*ram(θ*.4); frame.position.y=1.28-.18*ram(θ*.4); produk.scale.y=.2+.8*ram(θ*.4); produk.position.y=1.0+.15*ram(θ*.4); heater glow (emissive .5+.5*Math.sin(θ*3))
S: BASE → OVEN → SHEET → MOLD → FRAME → VACUUM
K: HEAT → SOFTEN → FORM → COOL → TRIM
V: sheet.y∈[1.08,1.3]; produk tinggi maks .35; tidak ada part y<0

### F-06 · Die casting
cam r14·el.20·ty1.6 | bbox 3.6×1.8×1.4
P: base box(3.0,.25,1.0)@(0,.12,0) steelD; furnace box(.7,.7,.7)@(-1.5,.6,0) steelD; ladle cylY(.16,.2)@(-1.1,.9,0) gold [pivot]; chamber cylX(.2,.8)@(-.6,.8,0) steel; plunger cylX(.14,.6)@(-.9,.8,0) steelD [pivot]; moldFix box(.5,.8,.9)@(.25,.8,0) gold; moldMove box(.5,.8,.9)@(.85,.8,0) goldD [pivot]; cavity box(.28,.44,.26)@(.72,.8,0) #0a0a12; produk box(.26,.42,.24)@(.72,.8,0) steelL [pivot]; clamp cylX(.18,.7)@(1.5,.8,0) steel [pivot]; pipa 2×cylZ(.06,.9)@(-.3,1.2,±.5) steelD
G: plunger.position.x=-.9+.55*ram(θ*.4); moldMove.position.x=.85+.45*ram(θ*.5); produk muncul saat ram(θ*.4)>.7, jatuh saat mold buka; clamp ikut moldMove; ladle.rotation.z=.6*ram(θ*.4)
S: BASE → FURNACE → LADLE → CHAMBER → PLUNGER → MOLDS → CLAMP
K: LADLE → INJECT → SOLIDIFY → OPEN → EJECT
V: moldMove.x∈[.85,1.3]; plunger.x∈[-.9,-.35]; produk keluar setelah mold buka

### F-07 · Stamping press
cam r14·el.20·ty1.6 | bbox 3.2×2.0×1.4
P: base box(2.4,.3,1.0)@(0,.15,0) steelD; bed box(1.6,.3,1.0)@(0,.55,0) goldD; die box(.8,.2,.7)@(0,.8,0) steelD; ram box(1.4,.4,.8)@(0,1.75,0) gold [pivot]; punch box(.5,.3,.5)@(0,1.45,0) steel [dari:ram]; strip box(2.6,.04,.6)@(0,.92,0) steelL [pivot]; feeder 2×cylZ(.14,.3)@(-1.0,.8,±.4) steelD [pivot]; part box(.4,.08,.4)@(0,1.02,0) steelL [pivot]; scrap box(.18,.06,.18)@(.5,.9,0) steelD; crank cylZ(.2,.4)@(0,2.1,0) goldD [pivot]; flywheel cylZ(.55,.2)@(-.8,2.1,0) goldD [pivot]
G: flywheel.rotation.z=θ*1.6; crank.rotation.z=θ*1.6; ram.position.y=1.75-.68*Math.max(0,Math.sin(θ*1.6)); punch ikut; feeder.rotation.z=θ*1.6; strip.position.x=.4*(ram(θ*1.6)<.1?1:0) → pakai `strip.position.x=(θ*.4%1.2)-.6`; part terpotong tiap siklus: `part.scale.y=Math.max(.2,1-Math.max(0,Math.sin(θ*1.6)))`
S: BASE → BED → DIE → STRIP → FEEDER → RAM → PUNCH → CRANK
K: FEED → STROKE → CUT → RETURN
V: ram.y∈[1.07,1.75]; punch y=ram.y-.3; strip berada di antara die & punch saat ram atas

### F-08 · CNC press brake
cam r14·el.20·ty1.6 | bbox 3.2×2.0×1.4
P: base box(2.4,.3,1.0)@(0,.15,0) steelD; frame 2×box(.2,1.8,.5)@(±.95,1.2,-.2) goldD; dieV box(.5,.3,.4)@(0,.7,0) steelD; punch box(.4,.5,.3)@(0,1.4,0) steel [pivot]; ram box(1.8,.35,.4)@(0,1.8,0) gold [pivot]; cyl 2×cylY(.13,.8)@(±.7,2.3,0) steel; plateL box(.8,.04,.8)@(-.42,.92,0) steelL [pivot]; plateR box(.8,.04,.8)@(.42,.92,0) steelL [pivot]; backgauge box(1.6,.06,.06)@(0,.9,-.45) goldD; angle box(.3,.3,.05)@(1.15,1.2,-.2) green
G: ram.position.y=1.8-.48*ram(θ*.5); punch ikut; plateL.rotation.z=-.55*ram(θ*.5); plateR.rotation.z=.55*ram(θ*.5); plateL.position.x=-.42+.05*ram(θ*.5); plateR.position.x=.42-.05*ram(θ*.5); angle.scale.y=.3+.7*ram(θ*.5)
S: BASE → FRAME → DIE → PLATES → BACKGAUGE → RAM → PUNCH → CYLINDERS
K: POSITION → CYCLE → PRESS → BEND → RELEASE
V: ram.y∈[1.32,1.8]; kedua pelat sudut ≤.55; pelat tidak menembus die

### F-09 · Las robot
cam r15·el.20·ty1.8 | bbox 3.6×2.2×2.0
P: base box(1.2,.3,1.0)@(-1.1,.15,0) steelD; turret cylY(.35,.3)@(-1.1,.45,0) gold [pivot]; arm1 box(.6,.9,.4)@(-1.05,1.0,0) goldD rz10 [pivot]; arm2 box(1.2,.26,.3)@(-.3,1.55,0) gold rz20 [pivot]; wrist box(.25,.25,.25)@(.4,1.35,0) steel [pivot]; torch cylY(.07,.5)@(.4,1.05,0) steelD [pivot]; busur sph(.12)@(.4,.75,0) #bfe8ff [pivot]; table box(1.4,.2,1.2)@(.9,.55,0) goldD; jig 2×box(.16,.2,.8)@(.4/1.4,.7,±.3) steel; pelat box(1.2,.1,.9)@(.9,.72,0) steelL; seam box(1.1,.02,.04)@(.9,.78,0) steelD; spark 10×sph(.03)@(.4,.75,0) orange [pivot]
G: turret.rotation.y=.3*Math.sin(θ*.4); arm1.rotation.x=.2*Math.sin(θ*.5); arm2.rotation.y=.35*Math.sin(θ*.45); arm2.rotation.z=.2*Math.sin(θ*.6); wrist.position.x=.4+.6*Math.sin(θ*.35); wrist.position.y=1.35+.05*Math.sin(θ*.7); busur opacity .4+.6*Math.abs(Math.sin(θ*9)); spark melompat
S: BASE → TURRET → ARM 1 → ARM 2 → WRIST → TORCH → TABLE → WORK
K: HOME → ARC ON → WELD SEAM → ARC OFF → RETURN
V: wrist.x∈[-.2,1.0]; torch selalu di bawah wrist; busur di y≈.75 (di atas pelat)

### F-10 · Robot pick & place
cam r14·el.20·ty1.6 | bbox 3.2×1.8×1.6
P: base box(.9,.3,.9)@(-1.2,.15,0) steelD; turret cylY(.3,.25)@(-1.2,.45,0) gold [pivot]; arm1 box(1.2,.26,.32)@(-.7,.8,0) gold rz-25 [pivot]; arm2 box(1.0,.22,.28)@(.15,.9,0) goldD rz15 [pivot]; wrist box(.2,.2,.2)@(.62,.7,0) steel [pivot]; grip 2×box(.08,.24,.06)@(.62,.55,±.07) steelD [dari:wrist]; conveyIn box(1.0,.1,.5)@(-.9,.5,0) dark; kotakA box(.2,.18,.2)@(-.9,.64,0) #c98b4a [pivot]; tabel box(1.0,.1,.6)@(.9,.5,0) dark; kotakB 4×box(.2,.16,.2)@(.75/1.05,.6,±.12) #8fb04a [pivot]; sensor box(.1,.08,.05)@(.62,.62,0) red
G: urutan siklik 3 dtk: ambil (x -.9) → angkat → pindah (x .9) → turun → lepas → balik. `cyc=(t/1.2)%1`; wrist.x = -0.9+1.8*ease(cyc<.5?cyc*2:(1-cyc)*2); wrist.y = .7+.25*Math.sin(cyc*TAU); grip.rotation.x = ±.3*(cyc<.2?1:(cyc>.8?1:0)); kotakA mengikuti wrist sampai cyc>.8, lalu jadi kotakB
S: BASE → TURRET → ARM 1 → ARM 2 → WRIST → GRIP → CONVEYOR → TABLE
K: PICK → LIFT → MOVE → PLACE → RETURN
V: wrist.x∈[-.9,.9]; grip membuka-tutup; kotak berpindah (A→B)

### F-11 · Conveyor + packing (sealer)
cam r14·el.20·ty1.4 | bbox 4.4×1.6×1.4
P: frame box(3.6,.14,.8)@(0,.7,0) steelD; belt box(3.6,.06,.6)@(0,.78,0) dark; roller 6×cylZ(.1,.66)@(-1.5..1.5,.7,0) steel; box 6×box(.28,.24,.28)@(-1.8,.94,0) wood [pivot]; sealer box(.5,.4,.7)@(.9,1.3,0) gold [pivot]; sealHead box(.4,.1,.6)@(.9,1.1,0) steel [dari:sealer]; seal box(.3,.03,.3)@(.9,1.52,0) goldD [pivot]; tape cylZ(.12,.3)@(.9,1.6,0) steelD [pivot]; sensor box(.06,.1,.1)@(.3,1.0,.35) red; light box(.06,.06,.06)@(.3,1.0,.45) green [pivot]
G: belt: Texture/Rollers `roller.rotation.z=θ*2.4`; box i: x=-1.8+((t*.5+i*.7)%3.8), y=.94; sealer.position.y=1.3-.12*Math.abs(Math.sin(θ*.6)); tape.rotation.z=θ*1.6; light opacity .3+.7*Math.abs(Math.sin(θ*4))
S: FRAME → ROLLERS → BELT → BOXES → SEALER → TAPE
K: CARRY → SENSE → SEAL → DISCHARGE
V: box.x∈[-1.8,2.0]; seal turun hanya saat box di x=.9; tidak ada box menumpuk

### F-12 · Mesin filling botol
cam r13·el.20·ty1.5 | bbox 3.6×1.6×1.4
P: frame box(3.0,.14,.8)@(0,.7,0) steelD; belt box(3.0,.05,.5)@(0,.78,0) dark; botol 5×cylY(.13,.5)@(-1.4..1.4,.9,0) #9fd8f0 transparent .6 [pivot]; nozzle 2×cylY(.06,.3)@(-.5/.5,1.55,0) steelD; valve 2×box(.14,.14,.14)@(-.5/.5,1.42,0) goldD [pivot]; tank box(.8,.8,.6)@(0,2.0,0) steel transparent .35; pipa 2×cylZ(.05,.6)@(-.5/.5,1.9,0) steelD; filler 2×cylY(.09,.35)@(-.5/.5,1.15,0) blue [pivot]; capRoll cylZ(.2,.3)@(1.3,1.2,0) goldD [pivot]
G: botol i: x=-1.4+((t*.4+i*.65)%3.2); penuh: saat dekat nozzle (x≈-.5/.5) `filler.scale.y=...`; valve.position.y=1.42+.1*Math.abs(Math.sin(θ*.8)); filler tampil saat |botol.x - nozzle|=0; capRoll.rotation.z=θ*2.4
S: FRAME → BELT → BOTTLES → TANK → PIPES → NOZZLES → CAP ROLL
K: INFEED → FILL → CAP → OUTFEED
V: botol.x∈[-1.4,1.8]; isi botol tampak naik (filler y); tidak ada nozzle menembus botol

### F-13 · Mesin cuci botol (rotary)
cam r13·el.20·ty1.6 | bbox 2.8×1.8×1.6
P: base box(2.0,.25,1.2)@(0,.12,0) steelD; drum cylY(1.0,.18)@(0,1.1,0) goldD [pivot]; peg 8×cylY(.05,.3)@r.7 di drum steel [dari:drum]; botol 8×cylY(.1,.42)@r.7,1.35 di drum #9fd8f0 [dari:drum]; nozzle 6×cone(.05,.02,.12)@r.55,1.05 di drum [pivot]; air 20×sph(.04)@0,0,0 blue [pivot]; shaft cylY(.12,.8)@(0,.7,0) steel [pivot]; cover cylY(1.1,.08)@(0,1.7,0) steel transparent .25
G: drum.rotation.y=θ*.6; shaft.rotation.y=θ*.6; botol ikut drum; nozzle ikut; air i: dari nozzle ke botol (r .55→.7, y 1.05→1.35) berulang; air opacity .3+.6*ram(θ*2)
S: BASE → SHAFT → DRUM → PEGS → BOTTLES → NOZZLES → COVER
K: LOAD → ROTATE → SPRAY → DRAIN → UNLOAD
V: botol menempel di r=.7; botol y≈1.35; drum.rotation.y=θ*.6

### F-14 · Mesin label / labeling
cam r13·el.20·ty1.4 | bbox 3.4×1.4×1.2
P: frame box(3.0,.14,.7)@(0,.7,0) steelD; belt box(3.0,.05,.5)@(0,.78,0) dark; botol 5×cylY(.14,.5)@(-1.4..1.4,.9,0) #9fd8f0 [pivot]; rollLabel cylZ(.26,.22)@(.6,1.5,0) goldD [pivot]; labelPita box(.02,.7,.25)@(.6,1.2,0) white; pad box(.2,.14,.3)@(.6,1.0,0) gold [pivot]; bottleLabel 5×box(.2,.18,.02)@0,0,0 red [pivot]; rollWaste cylZ(.18,.2)@(1.0,1.35,0) steelD [pivot]; sensor box(.05,.08,.1)@(.2,1.0,.32) red
G: rollLabel.rotation.z=-θ*1.2; rollWaste.rotation.z=-θ*1.2; botol i: x=-1.4+((t*.4+i*.65)%3.2); label menyentuh botol saat x≈.6 → `bottleLabel[i].visible` & mengikuti botol; pad.position.y=1.0+.1*Math.abs(Math.sin(θ*.8))
S: FRAME → BELT → BOTTLES → LABEL ROLL → PAD → WASTE ROLL
K: INFEED → APPLY → PRESS → OUTFEED
V: label menempel di botol (bukan melayang); rollLabel & rollWaste sinkron; botol.x∈[-1.4,1.8]

### F-15 · Mesin carton sealer
cam r14·el.20·ty1.5 | bbox 3.8×1.6×1.4
P: frame box(3.2,.14,.9)@(0,.7,0) steelD; belt box(3.2,.05,.6)@(0,.78,0) dark; carton 4×box(.5,.4,.5)@(-1.2..1.2,1.0,0) wood [pivot]; flapL flapR box(.5,.06,.25)@(-1.2,1.22,±.33) woodD [pivot]; tapeRoll cylZ(.2,.25)@(.8,1.6,0) goldD [pivot]; tape box(.05,.02,.5)@(.8,1.3,0) white; presser cylZ(.12,.7)@(1.4,1.25,0) steelD [pivot]; beltSide 2×box(3.0,.14,.1)@(0,1.0,±.42) steel; cutter box(.05,.1,.5)@(1.9,1.3,0) steel [pivot]; tapeOn 4×box(.5,.02,.08)@0,1.23,0 goldD [pivot]
G: carton i: x=-1.2+((t*.45+i*1.0)%4.2); flap: saat x<-0.6 menutup (`rotation.x=±.9*(1-ram(x+1))`); tapeRoll.rotation.z=-θ*1.4; cutter.position.y=1.3-.1*Math.abs(Math.sin(θ*.5)); tapeOn[i] muncul untuk carton yang sudah lewat x>.8 dan mengikuti carton
S: FRAME → BELT → CARTONS → FLAPS → TAPE ROLL → PRESSER → CUTTER
K: INFEED → FOLD → TAPE → CUT → OUTFEED
V: carton.x∈[-1.2,3.0]; flap menutup sebelum tape; tidak ada tape menempel di luar carton

### F-16 · SMT pick and place
cam r13·el.20·ty1.5 | bbox 2.8×1.6×1.4
P: base box(2.4,.25,1.0)@(0,.12,0) steelD; gantry 2×box(.2,1.2,.2)@(±1.0,0.9,0) steel; beam box(2.4,.16,.16)@(0,1.5,0) gold [pivot]; head box(.3,.3,.3)@(0,1.3,0) goldD [pivot]; nozzle cylY(.05,.25)@(0,1.1,0) steelD [dari:head]; komponen 4×box(.08,.04,.08)@0,0,0 dark [pivot]; reel 4×cylZ(.18,.12)@(-1.2,0.9,±.25)(-1.2,1.15,±.25) goldD [pivot]; pcb box(1.2,.04,.8)@(.2,.62,0) #1f6d3f; pad 8×box(.05,.01,.05)@0,.645,0 goldD [pivot]; feeder strip 2×box(.9,.05,.2)@(-.6,.7,±.25) steelD
G: head.position.x=.7*Math.sin(θ*.6); head.position.z=.3*Math.sin(θ*.6+.9); head.position.y=1.3-.18*Math.abs(Math.sin(θ*.6)); komponen: terpasang di pad saat head turun (muncul di pcb); reel.rotation.z=θ*2; beam.position.x=head.position.x; nozzle ikut
S: BASE → GANTRY → REELS → BEAM → HEAD → NOZZLE → PCB → PADS
K: FEED → PICK → MOVE → PLACE → REFLOW
V: head.x∈[-.7,.7]; head.z∈[-.3,.3]; komponen berakhir di pcb (y .66) tidak melayang

### F-17 · Wave soldering
cam r14·el.20·ty1.4 | bbox 3.8×1.4×1.2
P: frame box(3.2,.3,1.0)@(0,.55,0) steelD; solderPot box(1.2,.35,.8)@(.2,.45,0) steel; heater box(1.0,.1,.6)@(-.4,.45,0) red; wave cylZ(.22,1.0)@(.3,.68,0) gold [pivot]; pallet box(1.4,.06,.8)@(0,.86,0) dark [pivot]; pcb box(1.1,.03,.6)@(0,.9,0) #1f6d3f [pivot]; komponen 6×box(.08,.05,.08)@0,.94,0 dark [pivot]; nozzle 2×box(.2,.1,.6)@(.3,.72,±.2) goldD; heaterHot 4×cylX(.04,.8)@(-1.2,.8,±.2) orange [pivot]
G: pallet.position.x=1.2*Math.sin(θ*.4); pcb & komponen ikut; wave.scale.y=1+.35*Math.sin(θ*3.2); wave.position.y=.68+.05*Math.sin(θ*3.2); heaterHot emissive .6+.4*Math.sin(θ*4); solder menempel saat pcb di atas wave (x≈0): `wave.scale.x=1+.2*ram(θ*3)`
S: FRAME → POT → HEATER → WAVE NOZZLE → PALLET → PCB → PREHEATER
K: LOAD → PREHEAT → WAVE → COOL → OUTFEED
V: pallet.x∈[-1.2,1.2]; gelombang tidak di atas pcb lebih dari .1; pcb y tetap .9

### F-18 · 3D printer FDM
cam r13·el.20·ty1.5 | bbox 2.4×2.2×2.0
P: base box(1.6,.22,1.4)@(0,.11,0) steelD; bed box(1.1,.06,1.0)@(0,.55,0) goldD [pivot]; objek box(.4,.4,.4)@(0,.78,0) orange [pivot]; gantry 2×box(.1,1.6,.1)@(±.6,1.3,0) steel; beam box(1.3,.1,.1)@(0,1.9,0) gold [pivot]; head box(.24,.24,.24)@(0,1.75,0) goldD [pivot]; nozzle cone(.06,.02,.12)@(0,1.6,0) steel [dari:head]; fan 2×cylZ(.07,.12)@(±.14,1.68,0) dark [pivot]; spool cylZ(.28,.16)@(-.9,1.9,0) goldD [pivot]; filament box(.02,.02,0) → cylX(.012,1.4)@(-.2,1.95,0) white [pivot]; layer box(.42,.01,.42)@(0,.6,0) orange [pivot]
G: head.position.x=.28*Math.sin(θ*1.6); head.position.z=.28*Math.cos(θ*1.6); beam.position.x=head.x; nozzle ikut; spool.rotation.z=θ*1.2; objek.scale.y=.2+.8*ram(θ*.3); bed.position.y=.55-.0; layer.position.y=.56+objek.scale.y*.4; fan.rotation.z=θ*4
S: BASE → BED → GANTRY → BEAM → HEAD → NOZZLE → SPOOL → FILAMENT
K: HOME → HEAT → PRINT LAYER → PRINT → FINISH
V: head.x∈[-.28,.28]; objek tumbuh (scale.y); nozzle selalu di atas objek (y≈.78+.2*ram)

### F-19 · Resin printer SLA
cam r13·el.20·ty1.5 | bbox 2.4×2.4×1.6
P: base box(1.6,.22,1.2)@(0,.11,0) steelD; vat box(1.0,.3,.9)@(0,.6,0) dark; resin box(.9,.2,.8)@(0,.7,0) #4a9fc0 transparent .45; platform box(.9,.08,.8)@(0,1.9,0) steel [pivot]; objek box(.36,.5,.36)@(0,1.6,0) #c9a06a [pivot]; column box(.2,2.0,.2)@(-.7,1.2,0) steel; laser box(.24,.14,.24)@(.72,.62,0) steelD; mirror box(.32,.02,.32)@(.5,.66,0) goldD [pivot]; beam box(.02,.02,.02) → `cylX(.02,1.0)` [pivot]; uv box(1.0,.02,.9)@(.0,.6,0) #b48cff [pivot]; layer box(.38,.01,.38)@(0,1.34,0) #c9a06a [pivot]
G: platform.position.y=1.9-.5*ram(θ*.25); objek ikut; layer ikut objek bawah; laser: sinar menembak mirror lalu ke vat; mirror.rotation.y=θ*2.0; beam.rotation.y=θ*2.0; beam.position=(x, y) = (.5*Math.cos(θ*2), .66, .5*Math.sin(θ*2)); uv opacity .4+.6*Math.abs(Math.sin(θ*6))
S: BASE → VAT → RESIN → COLUMN → PLATFORM → OBJECT → LASER → MIRROR
K: LEVEL → EXPOSE → LIFT → RECOAT → FINISH
V: platform.y∈[1.4,1.9]; objek y = platform.y-.3; mirror & sinar bergerak sinkron

### F-20 · Laser cutter
cam r14·el.20·ty1.4 | bbox 3.6×1.4×1.6
P: base box(3.0,.22,1.2)@(0,.11,0) steelD; bed box(2.4,.1,1.0)@(0,.55,0) steel; pelat box(2.0,.04,.8)@(0,.62,0) steelL; gantry box(.16,.5,0) → beam box(1.2,.14,.14)@(0,1.2,0) gold [pivot]; head box(.26,.26,.26)@(0,1.05,0) goldD [pivot]; nozzle cone(.07,.02,.14)@(0,.9,0) steel [dari:head]; sinar cylY(.02,.3)@(0,.78,0) #ff6baa [pivot]; potongan box(0) → mesh `.4×.02×.3` @(0,.62,0) #0a0a12 [pivot]; spot sph(.1)@(0,.64,0) #ff6baa [pivot]; chiller box(.4,.4,.4)@(-1.5,.4,.7) blue; gas 2×cylY(.1,.7)@(1.5,.55,±.3) red
G: head.position.x=.8*Math.sin(θ*.5); head.position.z=.3*Math.cos(θ*.5); beam.position.x=head.x; nozzle ikut; sinar ikut head (x,z); spot ikut head; muncul saat sinar aktif; potongan: tumbuh sesuai jalur (mis. scale.x=ram(θ*.5))
S: BASE → BED → SHEET → GANTRY → BEAM → HEAD → NOZZLE → LASER
K: HOME → ALIGN → CUT → CONTOUR → EXHAUST
V: head.x∈[-.8,.8]; head.z∈[-.3,.3]; sinar selalu di bawah nozzle (y .62-.78)

### F-21 · Waterjet cutting
cam r14·el.20·ty1.4 | bbox 3.6×1.4×1.6
P: base box(3.0,.22,1.2)@(0,.11,0) steelD; bed box(2.4,.1,1.0)@(0,.55,0) steelD; pelat box(2.0,.04,.8)@(0,.62,0) steelL; gantry box(1.2,.14,.14)@(0,1.2,0) gold [pivot]; head box(.28,.28,.28)@(0,1.05,0) goldD [pivot]; nozzle cone(.07,.02,.16)@(0,.9,0) steel [dari:head]; jet cylY(.02,.35)@(0,.75,0) #6bd8ff [pivot]; air 14×sph(.03)@(0,.6,0) #bfe8ff [pivot]; pump box(.7,.6,.6)@(-1.5,.4,0) blue; pipe 2×box(.06,.06,1.4)@(-1.0,1.0,±.4) steelD; catch box(1.0,.3,.8)@(0,.35,0) dark
G: head.position.x=.8*Math.sin(θ*.5); head.position.z=.25*Math.cos(θ*.5); gantry.position.x=head.x; jet ikut (x,z); air: semprot keluar dari titik potong ke bawah (y .62→.3) menyebar; pump vibration .02
S: BASE → BED → SHEET → PUMP → GANTRY → HEAD → NOZZLE → CATCH TANK
K: PUMP ON → POSITION → PIERCE → CUT
V: head.x∈[-.8,.8]; jet y∈[.58,.75]; air di bawah pelat

### F-22 · Mesin tenun (loom)
cam r16·el.20·ty1.8 | bbox 4.4×2.2×1.8
P: frame 2×box(.24,1.8,.24)@(±1.6,.9,±.7) goldD; warpBeam cylZ(.34,.9)@(-1.7,.9,0) gold [pivot]; roller cylZ(.3,.9)@(1.7,.75,0) steelD [pivot]; warp 12×cylX(.012,0) → benang box(3.2,.008,.01)@(0,1.2,±.3) white [pivot]; heddle 2×box(1.6,.06,.4)@(0,1.45,±.25) steel [pivot]; weft cylX(.02,1.5)@(0,1.35,0) blue [pivot]; reed box(.1,.9,.8)@(.8,1.2,0) steelD [pivot]; cloth box(1.2,.02,.7)@(1.2,.9,0) red [pivot]; shuttle box(.2,.08,.08)@0,1.35,0 goldD [pivot]; heddleBar 2×box(.1,.06,1.2)@0,1.45,±.25 goldD
G: heddleL.position.y=1.45+.18*Math.sin(θ*2.4); heddleR.position.y=1.45-.18*Math.sin(θ*2.4); warp benang berubah celah; shuttle.position.z=.8*Math.sin(θ*1.2); weft terbentuk di belakang reed; reed.position.x=.8+.1*Math.sin(θ*1.2+.5); cloth.position.x=1.2+.05*Math.sin(θ*1.2); warpBeam.rotation.z=-θ*.4; roller.rotation.z=θ*.5
S: FRAME → WARP BEAM → WARP THREADS → HEDDLES → REED → SHUTTLE → CLOTH ROLLER
K: SHED → PICK → BEAT → SHED CLOSE → TAKE UP
V: heddle berlawanan (selisih 2×); shuttle z∈[-.8,.8]; cloth y≈.9

### F-23 · Mesin jahit (produksi)
cam r13·el.20·ty1.4 | bbox 2.6×1.6×1.6
P: base box(2.0,.22,.9)@(0,.11,0) goldD; arm box(1.6,.3,.5)@(0,.95,0) gold; head box(.4,.7,.5)@(.8,.8,0) goldD; needleBar cylY(.04,.6)@(.8,.85,0) steel [pivot]; needle cone(.03,.01,.2)@(.8,.5,0) steelD [pivot]; presser box(.1,.2,.1)@(.8,.6,0) steel [pivot]; hook cylZ(.14,.2)@(.8,.42,-.35) steelD [pivot]; spool cylY(.12,.2)@(-.6,1.2,0) goldD [pivot]; kain box(1.6,.02,.6)@(.3,.4,0) red [pivot]; stitch 8×box(.03,.01,.06)@0,.42,0 white [pivot]; motor box(.4,.4,.4)@(-.9,.4,0) blue
G: needleBar.position.y=.85-.18*Math.abs(Math.sin(θ*3.0)); needle ikut; presser.position.y=.6-.02*Math.sin(θ*3); hook.rotation.z=θ*3.0; spool.rotation.y=θ*.6; kain.position.z=.5*Math.sin(θ*.3); stitch[j] muncul saat kain lewat (fase j)
S: BASE → ARM → MOTOR → HEAD → NEEDLE BAR → PRESSER → HOOK → SPOOL
K: THREAD → STITCH → FEED → CUT
V: needle.y∈[.5,.67]; kain.y=.4 (di bawah presser); tidak ada needle menembus base

### F-24 · Mesin rajut (knitting)
cam r14·el.20·ty1.6 | bbox 2.8×2.0×1.6
P: base box(2.0,.22,1.0)@(0,.11,0) steelD; bed box(1.6,.2,.8)@(0,.75,0) steelD; needle 12×cylY(.035,.6)@(-.7..,.85) steel [pivot]; cam box(.6,.3,.5)@(.2,1.1,0) gold [pivot]; camTrack 2×box(.5,.06,.1)@(.2,1.15,±.2) goldD; yarn 12×cylX(.008,0) → benang box(.02,.5,.02)@0,0,0 blue [pivot]; fabric box(1.0,.02,.5)@(.2,.65,0) red [pivot]; spool cylY(.14,.3)@(-.9,1.2,0) goldD [pivot]; cylinder cylY(.7,.2)@(.2,.5,0) steel
G: needle i: y=.85+.18*Math.sin(θ*1.6+i*.5); cam.position.x=.2+.5*Math.sin(θ*.8); camTrack ikut; fabric.scale.x=.8+.2*ram(θ*.4); spool.rotation.y=θ*.8; yarn bergerak
S: BASE → BED → NEEDLES → CAM → CYLINDER → SPOOL → FABRIC
K: LOAD → CAM RUNS → LOOPS → FABRIC FORMS
V: needle y∈[.67,1.03]; fabric tumbuh; benang menempel di needle

### F-25 · Mesin pintal (spinning frame)
cam r14·el.20·ty1.9 | bbox 3.6×2.0×1.6
P: base box(3.0,.22,1.0)@(0,.11,0) goldD; draftRoll 3×cylZ(.14,.9)@(-1.0/-.7/-.4,.85,0) steel [pivot]; roving box(.4,.4,.5)@(-1.4,1.1,0) red; spindle 8×cylY(.06,.7)@(.9..,0) goldD [pivot]; bobbin 8×cylY(.1,.4)@(.9..,1.2,0) gold [pivot]; thread 8×cylY(.01,.9)@(.9..,1.6,0) white [pivot]; ringRail box(2.4,.08,.5)@(.6,1.65,0) steel; traveler 8×torus(.06,.01)@(.6..,1.65,0) steelD [pivot]; yarn 8×cylX(.008,0)@0,1.0,0 white [pivot]; motor box(.5,.5,.5)@(1.8,.5,0) blue
G: draftRoll.rotation.z=θ*2.0; spindle.rotation.y=θ*2.6; bobbin.rotation.y=θ*2.6; traveler.rotation.y=θ*2.6; ringRail.position.y=1.65+.15*Math.sin(θ*.4); bobbin.scale.y=1+.4*ram(θ*.2)
S: BASE → DRAFT ROLLS → ROVING → SPINDLES → BOBBINS → RING RAIL → TRAVELERS
K: DRAFT → TWIST → WIND → DOFF
V: draftRoll & spindle sinkron; bobbin tumbuh (scale.y); traveler di ring (r=.6? r=.12)

### F-26 · Mesin kertas (paper machine)
cam r16·el.20·ty1.8 | bbox 4.6×1.8×1.6
P: base box(4.0,.22,1.2)@(0,.11,0) steelD; headbox box(.7,.5,.9)@(-1.7,1.2,0) steel; wire box(2.0,.03,.9)@(-.6,1.05,0) steelL [pivot]; couch cylZ(.22,.9)@(-1.5,1.0,0) steelD [pivot]; press 2×cylZ(.3,.9)@(-.3,.95,±.16) steel [pivot]; dryer 3×cylZ(.42,.9)@(.5/1.1/1.7,1.4,0) goldD [pivot]; kertas box(3.4,.02,.8)@(.2,1.1,0) white [pivot]; reel cylZ(.5,.9)@(2.1,.9,0) gold [pivot]; air 10×sph(.03)@(0,0,0) blue [pivot]; steam 8×sph(.05)@(0,1.8,0) white [pivot]
G: dryer.rotation.z=θ*1.6; press.rotation.z=-θ*1.2; couch.rotation.z=θ*1.6; reel.rotation.z=θ*.8; reel.scale.x=1+.12*Math.sin(θ*.2); kertas bergerak: tekstur/`kertas.position.y=1.1-.15*ram(θ*.5)`; air: menetes dari wire ke bawah (y 1.0→.4); steam: naik dari dryer (y 1.8→2.6)
S: HEADBOX → WIRE → COUCH → PRESS → DRYERS → KALENDER → REEL
K: STOCK → DRAIN → PRESS → DRY → WIND
V: kertas kontinu dari wire ke reel; reel membesar; tidak ada part y<0

### F-27 · Cetak offset
cam r14·el.20·ty1.5 | bbox 3.6×1.6×1.4
P: base box(3.0,.22,1.0)@(0,.11,0) steelD; frame 2×box(.2,1.3,.7)@(±1.3,.8,0) goldD; plateCyl cylZ(.3,.8)@(-.6,.9,0) steel [pivot]; blanketCyl cylZ(.3,.8)@(.1,.9,0) goldD [pivot]; impressionCyl cylZ(.3,.8)@(.8,.9,0) steelD [pivot]; inkRoll 2×cylZ(.12,.8)@(-.9,1.25,±.25) dark [pivot]; dampRoll cylZ(.12,.8)@(-.9,1.6,0) blue [pivot]; pelat box(.7,.02,.8)@(-.6,.9,0) steelL; kertas box(2.6,.02,.6)@(.6,.6,0) white [pivot]; hasil 4×box(.3,.02,.4)@(.8,.62,0) #2a5a8a [pivot]
G: plateCyl.rotation.z=θ*1.6; blanketCyl.rotation.z=-θ*1.6; impressionCyl.rotation.z=-θ*1.6; inkRoll.rotation.z=θ*2.4; dampRoll.rotation.z=θ*2.0; kertas.position.x=.3*Math.sin(θ*.5); hasil terbentuk bergantian (muncul saat kertas lewat impression)
S: FRAME → PLATE CYLINDER → BLANKET → IMPRESSION → INK ROLLS → DAMP → PAPER
K: INKING → DAMPENING → TRANSFER → PRINT → OUTFEED
V: blanket & impression berlawanan arah; kertas y=.6; hasil tidak menembus silinder

### F-28 · Cetak flekso / rotogravure
cam r14·el.20·ty1.5 | bbox 3.6×1.6×1.4
P: base box(3.0,.22,1.0)@(0,.11,0) steelD; frame 2×box(.2,1.3,.7)@(±1.3,.8,0) goldD; printCyl cylZ(.32,.8)@(0,.9,0) goldD [pivot]; docBlade box(.04,.2,.8)@(.32,.85,0) steel; inkPan box(.6,.25,.7)@(.1,.55,0) dark; anilox cylZ(.24,.8)@(-.6,.9,0) steel [pivot]; impression cylZ(.28,.8)@(.65,.9,0) steelD [pivot]; kertas box(2.8,.02,.6)@(.2,.62,0) white [pivot]; hasil 4×box(.3,.02,.4)@(.65,.64,0) #8a2a5a [pivot]; ink 8×sph(.03)@(0,.6,0) #8a2a5a [pivot]
G: printCyl.rotation.z=θ*1.8; anilox.rotation.z=-θ*2.4; impression.rotation.z=-θ*1.8; kertas.position.x=.2+.3*Math.sin(θ*.5); ink menempel dari pan ke anilox lalu ke printCyl
S: FRAME → INK PAN → ANILOX → DOCTOR BLADE → PRINT CYLINDER → IMPRESSION → PAPER
K: INK → DOCTOR → TRANSFER → PRINT
V: printCyl & impression berlawanan; kertas y=.62; tidak ada ink melayang

### F-29 · Mesin rolling baja
cam r16·el.20·ty1.6 | bbox 5.0×1.6×1.4
P: base box(4.4,.22,1.0)@(0,.11,0) steelD; stand 3×box(.4,1.4,.8)@(-1.6/0/1.6,.8,0) goldD; rollTop 3×cylZ(.34,.9)@(-1.6/0/1.6,1.15,0) steel [pivot]; rollBot 3×cylZ(.32,.9)@(-1.6/0/1.6,.5,0) steelD [pivot]; billet box(4.0,.24,.5)@(0,.82,0) orange [pivot]; rollTooth 2×cylZ(.1,.7)@(-1.6/0/1.6,.3,0) gold; coolant 12×sph(.04)@(-.6/0/.6,1.3,0) blue [pivot]; steam 8×sph(.05)@(.8,1.5,0) white [pivot]; desk box(1.0,.2,.6)@(-2.2,.3,0) steelD
G: rollTop.rotation.z=-θ*1.2; rollBot.rotation.z=θ*1.2; billet.scale.z=1-.3*ram(θ*.2); billet.position.y=.82-.12*ram(θ*.2); billet.scale.x=1+.06*ram(θ*.2); coolant menyemprot turun; steam naik
S: BASE → STANDS → ROLL BOTTOM → ROLL TOP → BILLET → COOLANT
K: ENTER → ROLL → THIN → EXIT
V: kedua rol berlawanan; billet terlihat menipis & memanjang; tidak ada part y<0

### F-30 · Continuous casting
cam r16·el.20·ty2.2 | bbox 4.0×3.0×1.6
P: base box(3.4,.22,1.0)@(0,.11,0) steelD; ladle cylY(.5,.6)@(-1.4,2.6,0) steelD [pivot]; tundish box(1.0,.4,.7)@(-.8,2.0,0) goldD; mold box(.4,.8,.6)@(-.1,1.7,0) gold; billet box(2.0,.2,.3)@(1.0,1.2,0) orange [pivot]; guideRoll 6×cylZ(.2,.7)@(.5/1.0/1.5,1.5/1.1/.6,0) steel [pivot]; spray 10×sph(.04)@(.6,1.3,0) blue [pivot]; straightener 2×cylZ(.24,.7)@(1.9,.5,0) steelD [pivot]; drive 2×cylZ(.24,.6)@(2.3,.3,0) steel; cut box(.08,.8,.8)@(2.6,.6,0) steel
G: ladle.rotation.z=.25*Math.sin(θ*.6); aliran logam dari ladle ke tundish; mold vibration (position.x=.01*Math.sin(θ*12)); billet.position.y=1.2-.2*ram(θ*.4); billet.scale.x=1+.15*ram(θ*.4); guideRoll.rotation.z=θ*1.6; spray mengikuti billet; cut.position.y=.6+.2*Math.sin(θ*.4)
S: LADLE → TUNDISH → MOLD → GUIDE ROLLS → SPRAY → STRAIGHTENER → CUTTER
K: POUR → SOLIDIFY → GUIDE → STRAIGHTEN → CUT
V: billet mengalir kontinu ke bawah (sampai y≈.3); rol berputar searah; tidak ada part melayang

### F-31 · Injection PET (preform)
cam r14·el.20·ty1.6 | bbox 3.4×1.6×1.4
P: base box(2.8,.22,1.0)@(0,.11,0) steelD; barrel cylX(.22,1.2)@(-.9,.85,0) steel; heater 2×cylX(.26,.2)@(-1.1/-.7,.85,0) red; screw cylX(.1,1.1)@(-.9,.85,0) steelD [pivot]; hopper cone(.24,.1,.5)@(-1.2,1.35,0) gold; mold 2×box(.4,.7,.8)@(-.1/.25,.85,±.2) gold [pivot]; core rod 4×cylX(.05,.5)@0,.85,0 steel [pivot]; preform 4×cylY(.1,.34)@0,.85,0 #bfe0f0 [pivot]; ejector box(.4,.2,.5)@(.6,.7,0) steel [pivot]; arm box(.5,.06,.3)@(1.0,1.0,0) steelD
G: screw.rotation.x=θ*1.8; moldL/R membuka-menutup (`position.z=±(.2+.18*ram(θ*.4))`); core rod bergeser; preform muncul saat mold menutup lalu didorong keluar (x .25→.55) saat buka
S: BASE → BARREL → SCREW → HOPPER → MOLDS → CORE → PREFORM → EJECTOR
K: INJECT → COOL → OPEN → EJECT
V: moldL/R z∈[±.2,±.38]; preform keluar x≈.55; tidak ada part y<0

### F-32 · Mesin pasta / mie
cam r13·el.20·ty1.5 | bbox 3.4×1.6×1.6
P: base box(2.8,.22,1.0)@(0,.11,0) steelD; hopper cone(.4,.15,.6)@(-1.2,1.3,0) gold; roller 2×cylZ(.3,.8)@(-.8,.85,±.18) steel [pivot]; belt box(1.4,.04,.5)@(-.1,.7,0) dark [pivot]; auger cylX(.12,1.0)@(.9,.85,0) steelD [pivot]; augerFlight 8×box(.1,.18,.1)@r.12 di auger steel; die box(.2,.5,.5)@(1.45,.85,0) goldD; mie 8×cylX(.025,.4)@(1.7,.85,±.18) gold [pivot]; air 6×sph(.03)@0,1.2,0 white [pivot]; cutter box(.06,.5,.5)@(1.85,.85,0) steel [pivot]
G: roller.rotation.z=θ*1.6; auger.rotation.x=θ*1.8; augerFlight ikut; belt links u=linkU(i,20,6,1,θ); mie i: keluar +x lalu jatuh (y .85→.2) berulang; cutter.position.y=.85+.25*Math.sin(θ*.6)
S: HOPPER → ROLLERS → BELT → AUGER → DIE → CUTTER
K: MIX → SHEET → EXTRUDE → CUT
V: mie keluar dari die y=.85; mie tidak menembus roller; belt bergerak

### F-33 · Palletizer
cam r16·el.20·ty2.2 | bbox 3.6×2.8×2.4
P: base box(1.4,.3,1.4)@(-1.3,.15,0) steelD; column box(.4,2.4,.4)@(-1.3,1.4,0) goldD; arm box(1.6,.24,.4)@(-.6,2.4,0) gold [pivot]; gripper box(.6,.2,.6)@(.2,2.2,0) steel [pivot]; suction 4×cylY(.06,.06)@(.2,2.08,±.2) dark [pivot]; saklar box(.4,.34,.4)@(-.9,2.2,0) goldD [pivot]; palet box(1.4,.1,1.2)@(.9,.3,0) wood; kotak 6×box(.34,.3,.34)@(.9,.45,0) woodD [pivot]; conveyor box(1.6,.1,.5)@(-.9,.8,.9) dark; kotakIn 3×box(.34,.3,.34)@(-1.4,-.4,0) woodD [pivot]
G: siklus 3 dtk: `c=(t/3)%1`; arm.rotation.y = -.6+1.2*(c<.5?c*2: (1-c)*2) ... gunakan ease; gripper.position.y = 2.2-.5*Math.abs(Math.sin(c*TAU)); kotak: pindah dari conveyor ke palet lalu bertumpuk (indeks i, y=.45+ row*.32); kotakIn bergerak di conveyor
S: BASE → COLUMN → ARM → GRIPPER → SUCTION → CONVEYOR → PALLET
K: PICK → MOVE → LOWER → PLACE → RETURN
V: arm.rotation.y∈[-.6,.6]; tumpukan tidak melebihi 3 lapis (y≈1.4); kotak tidak melayang

### F-34 · Filament winding
cam r14·el.20·ty1.6 | bbox 3.2×1.6×1.6
P: base box(2.6,.22,1.0)@(0,.11,0) steelD; motor box(.5,.5,.5)@(-1.5,.5,0) blue; mandrel cylX(.35,2.0)@(0,1.0,0) steel [pivot]; resinBath box(.6,.3,.6)@(0,.55,.8) dark; resin box(.5,.2,.5)@(0,.62,.8) goldD; fiber 6×cylX(.01,.2)@0,0,0 → box(.02,.5,.02) blue [pivot]; carriage box(.3,.2,.6)@(0,1.2,-.6) gold [pivot]; roving 4×cylX(.12,.1)@(-1.6,1.6,±.2) white; wound 3×torus(.4,.05)@(-1.0/0/.8,1.0,0) blue [pivot]; mandrelHole = mandrel
G: mandrel.rotation.x=θ*1.4; carriage.position.x=.8*Math.sin(θ*.7); fiber i: dari roving ke carriage lalu ke mandrel; wound bergeser mengikuti carriage; wound.rotation.x=θ*1.4
S: BASE → MOTOR → MANDREL → RESIN BATH → CARRIAGE → ROVING → FIBER
K: WET → WIND → CROSS → CURE
V: mandrel.rotation.x=θ*1.4; carriage.x∈[-.8,.8]; fiber tersambung mandrel↔carriage

### F-35 · Spot welding
cam r13·el.20·ty1.5 | bbox 2.8×1.6×1.4
P: base box(2.0,.25,1.0)@(0,.12,0) steelD; frame box(.3,1.4,.4)@(-.8,1.0,0) goldD; armTop box(1.2,.3,.3)@(-.1,1.6,0) gold [pivot]; armBot box(1.2,.3,.3)@(-.1,.6,0) steel [pivot]; elecTop cylY(.1,.3)@(.4,1.35,0) steelD [dari:armTop]; elecBot cylY(.1,.3)@(.4,.85,0) steelD [dari:armBot]; pelatL box(1.2,.04,.7)@(.4,1.1,0) steelL [pivot]; pelatR box(1.2,.04,.7)@(.4,1.02,0) steelL [pivot]; spot sph(.09)@(.4,1.06,0) orange [pivot]; spark 8×sph(.03)@(.4,1.06,0) orange [pivot]; trafo box(.4,.5,.4)@(-1.0,.5,.4) blue; pedal box(.3,.15,.3)@(-1.1,.2,0) dark [pivot]
G: armTop.position.y=1.6-.18*ram(θ*.6); armBot.position.y=.6+.18*ram(θ*.6); elec ikut; spot.scale=ram(θ*.6); spark opacity .2+.8*Math.abs(Math.sin(θ*14)); pedal.rotation.x=.3*ram(θ*.6)
S: BASE → FRAME → ARMS → ELECTRODES → PLATES → TRANSFORMER
K: OPEN → CLAMP → WELD → RELEASE
V: elecTop y∈[1.17,1.35]; elecBot y∈[.85,1.03]; keduanya bertemu di pelat (1.06)
