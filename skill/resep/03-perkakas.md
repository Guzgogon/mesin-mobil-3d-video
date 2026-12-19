# Resep Angka — Mesin Perkakas Konvensional (24 mesin)

Konvensi: [00-KERANGKA.md](00-KERANGKA.md). Semua mesin duduk di lantai `y=0`. Benda kerja & pahat: `benda` = work, `pahat` = tool, `chip` = geram.

---

### P-01 · Mesin bubut (lathe)
cam r13·el.20·ty1.5 | bbox 3.6×1.8×1.6
P: bed box(2.8,.35,.7)@(0,.75,0) goldD; legL legR box(.4,.9,.8)@(±1.2,.45,0) steelD; headstock box(.8,.8,.8)@(-1.3,1.35,0) gold; chuck cylX(.34,.3)@(-.72,1.35,0) steel [pivot]; jaw 3×box(.12,.16,.2)@r.26 di chuck steelD [dari:chuck]; werk cylX(.2,1.3)@(0,1.35,0) steelL; tailstock box(.5,.5,.5)@(1.35,1.35,0) goldD; tailQuill cylX(.1,.5)@(1.05,1.35,0) steel [pivot]; carriage box(.6,.3,.6)@(.2,1.05,0) gold [pivot]; crossSlide box(.4,.2,.5)@(.2,1.22,0) steelD [dari:carriage]; toolPost box(.16,.24,.16)@(.2,1.42,0) steel; pahat box(.12,.1,.5)@(.22,1.5,.2) steelL [pivot]; leadscrew cylX(.06,2.4)@(0,.66,.45) steelD [pivot]; chip 4×box(.12,.04,.06)@(0,1.55,.3) goldD [pivot]
G: chuck.rotation.x=θ*2.4; werk.rotation.x=θ*2.4; leadscrew.rotation.x=θ*2.4; carriage.position.x=.2+.7*Math.sin(θ*.35); crossSlide.position.z=.0-.15*Math.abs(Math.sin(θ*.35)); pahat ikut carriage; pahat memotong: werk radius berkurang `.02*ram(θ*.35)`; chip i terbang dari pahat (x+.5, y+.2, z+.4) berulang
S: BED → LEGS → HEADSTOCK → CHUCK → WORK → TAILSTOCK → CARRIAGE → TOOL POST → LEADSCREW
K: START → TURN → FEED → FACE → FINISH
V: chuck.rotation.x=θ*2.4; werk diameter mengecil setelah 1 siklus; carriage.x∈[-.5,.9]

### P-02 · Mesin frais vertikal
cam r13·el.20·ty1.6 | bbox 3.0×2.4×1.8
P: base box(1.8,.3,1.2)@(0,.15,0) steelD; column box(.6,1.8,.6)@(-.7,1.3,0) goldD; head box(.8,.6,.8)@(-.4,2.35,0) gold; spindle cylY(.14,.5)@(-.2,2.15,0) steel [pivot]; cutter cylY(.3,.4)@(-.2,1.75,0) gold [pivot]; cutterTooth 6×box(.08,.3,.08)@.3 di cutter steelL [dari:cutter]; meja box(1.5,.25,.8)@(.1,1.15,0) gold [pivot]; saddle box(1.0,.2,.9)@(.1,.95,0) steelD [pivot]; knee box(.8,.8,.7)@(.1,.55,0) goldD; benda box(.9,.3,.5)@(.1,1.4,0) steelL; vise 2×box(.12,.2,.6)@(±.4,1.3,±.3) steel; chip 5×box(.1,.04,.06)@(0,1.5,0) goldD [pivot]
G: spindle.rotation.y=θ*2.6; cutter ikut; meja.position.x=.1+.45*Math.sin(θ*.5); saddle.position.z=.25*Math.sin(θ*.5+.8); benda & vise ikut meja; chip terbang bolak-balik; alur di benda (scale.y turun bertahap)
S: BASE → COLUMN → KNEE → SADDLE → TABLE → VISE → WORK → HEAD → SPINDLE → CUTTER
K: CLAMP → SPINDLE ON → MILL X → MILL Y → FINISH
V: cutter.rotation.y=θ*2.6; meja.x∈[-.35,.55]; cutter tidak menembus benda lebih dari .06

### P-03 · Mesin frais horizontal
cam r13·el.20·ty1.6 | bbox 3.2×2.0×1.8
P: base box(2.0,.3,1.2)@(0,.15,0) steelD; column box(.7,1.8,.7)@(-.8,1.3,0) goldD; overarm box(2.4,.22,.4)@(.4,2.35,0) gold; arbor cylX(.1,2.2)@(.2,2.05,0) steel [pivot]; cutter cylX(.42,.14)@(.4,2.05,0) gold [pivot]; cutterTooth 8×box(.1,.14,.1)@.42 di cutter steelL [dari:cutter]; meja box(1.4,.24,.7)@(.1,1.15,0) gold [pivot]; knee box(.8,.7,.7)@(.1,.6,0) goldD; saddle box(1.0,.2,.9)@(.1,.95,0) steelD; benda box(.9,.26,.45)@(.1,1.4,0) steelL; vise 2×box(.12,.2,.6)@(±.4,1.3,0) steel
G: arbor.rotation.x=θ*2.6; cutter ikut; meja.position.x=.1+.4*Math.sin(θ*.5); saddle.position.z=.22*Math.sin(θ*.5+.8); benda ikut
S: BASE → COLUMN → KNEE → TABLE → VISE → OVERARM → ARBOR → CUTTER
K: CLAMP → SPINDLE ON → MILL X → MILL Z → FINISH
V: cutter.rotation.x=θ*2.6; meja.x∈[-.3,.5]; cutter y tetap 2.05

### P-04 · Mesin bor duduk
cam r12·el.20·ty1.6 | bbox 2.4×2.4×1.6
P: base box(1.4,.2,1.0)@(0,.1,0) steelD; column cylY(.14,2.2)@(-.6,1.3,0) steel; head box(.7,.6,.7)@(-.3,2.2,0) gold; pulleyTop cylY(.3,.12)@(-.3,2.62,0) goldD [pivot]; belt box(.04,.7,.3)@(-.05,2.2,.0) dark rz20; pulleyMotor cylY(.22,.12)@(-.3,1.75,.45) steelD [pivot]; motor box(.45,.5,.45)@(-.3,1.5,.55) goldD; spindle cylY(.1,.6)@(.15,1.95,0) steel [pivot]; chuck cylY(.14,.25)@(.15,1.6,0) steelD [dari:spindle]; bit cylY(.06,.7)@(.15,1.25,0) steelL [dari:spindle]; meja box(1.0,.12,.8)@(.15,1.0,0) goldD [pivot]; benda box(.6,.2,.4)@(.15,1.17,0) steel; hole cylY(.05,.3)@(.15,1.12,0) #0a0a12; chip 3×sph(.04)@(.15,1.25,0) goldD [pivot]
G: pulleyTop.rotation.y=θ*2.6; pulleyMotor.rotation.y=θ*2.6*1.36; spindle.rotation.y=θ*2.6; spindle.position.y=1.95-.25*ram(θ*.5); chuck & bit ikut; hole depth membesar (`scale.y=ram(θ*.5)`)
S: BASE → COLUMN → TABLE → WORK → HEAD → MOTOR → PULLEYS → SPINDLE → BIT
K: CLAMP → SPINDLE ON → FEED → RETRACT
V: bit.y∈[1.0,1.35]; spindle & pulley berputar sinkron (rasio 1.36); hole di benda

### P-05 · Mesin bor radial
cam r14·el.20·ty1.8 | bbox 3.4×2.6×2.2
P: base box(1.8,.25,1.4)@(0,.12,0) steelD; column cylY(.24,2.5)@(-1.2,1.4,0) steel; sleeve cylY(.34,.8)@(-1.2,1.0,0) gold [pivot]; arm box(2.8,.26,.5)@(.1,2.1,0) gold [pivot]; armHead box(.6,.7,.6)@(.6,1.9,0) steel [pivot]; spindle cylY(.1,.6)@(.6,1.5,0) steelD [pivot]; bit cylY(.06,.6)@(.6,1.15,0) steelL [dari:spindle]; motor box(.4,.4,.4)@(.9,2.0,0) blue; meja box(1.2,.2,1.0)@(0,.55,0) goldD; benda box(.8,.3,.6)@(0,.8,0) steel; hole cylY(.05,.3)@(0,.68,0) #0a0a12
G: sleeve.rotation.y=θ*.5; arm.rotation.y=θ*.5; armHead.position.x=.6+1.2*Math.sin(θ*.5+.6); spindle.rotation.y=θ*2.4; spindle.position.y=1.5-.3*ram(θ*.6); bit ikut; hole scale.z=ram(θ*.6)
S: BASE → COLUMN → SLEEVE → ARM → HEAD → MOTOR → SPINDLE → BIT → TABLE
K: RAISE → SWING → POSITION → FEED → RETRACT
V: armHead.x∈[-.6,1.8]; bit.y∈[.9,1.15]; arm y tetap 2.1

### P-06 · Mesin gerinda datar
cam r13·el.20·ty1.5 | bbox 3.4×1.8×1.6
P: bed box(2.8,.3,.8)@(0,.65,0) goldD; leg 2×box(.4,.5,.8)@(±1.1,.25,0) steelD; meja box(2.0,.22,.7)@(0,1.0,0) gold [pivot]; chuckMagnet box(1.0,.1,.6)@(0,1.16,0) steelD; benda box(.8,.16,.4)@(0,1.29,0) steelL; column box(.5,1.6,.6)@(1.1,1.5,0) goldD; wheelHead box(.6,.5,.6)@(.7,2.05,0) steel [pivot]; wheel cylZ(.42,.14)@(.35,1.95,0) goldD [pivot]; guard box(.7,.4,.2)@(.35,2.05,0) red; coolant 6×sph(.05)@(.15,1.6,0) blue [pivot]; spark 8×sph(.03)@(.2,1.35,0) orange [pivot]
G: wheel.rotation.z=θ*3.2; meja.position.x=.9*Math.sin(θ*.6); benda & chuck ikut; wheelHead.position.x=.7-.22*ram(θ*.6); wheel ikut; benda scale.y turun `.05*ram(θ*.6)`; spark terbang keluar (x-.4, y-.2) berulang
S: BED → LEGS → TABLE → CHUCK → WORK → COLUMN → WHEEL HEAD → WHEEL → GUARD
K: MAGNET ON → SPINDLE ON → CROSS FEED → LONGITUDINAL → FINISH
V: wheel.rotation.z=θ*3.2; meja.x∈[-.9,.9]; wheelHead.x∈[.48,.7]; wheel tidak menembus meja

### P-07 · Mesin gerinda silinder
cam r13·el.20·ty1.5 | bbox 3.6×1.8×1.6
P: bed box(3.0,.3,.9)@(0,.65,0) goldD; leg 2×box(.4,.5,.9)@(±1.2,.25,0) steelD; meja box(2.2,.2,.8)@(0,1.0,0) gold [pivot]; workHead box(.5,.5,.5)@(-1.0,1.35,0) gold; chuck cylX(.24,.2)@(-.7,1.35,0) steel [pivot]; benda cylX(.2,1.4)@(0,1.35,0) steelL [pivot]; tailstock box(.4,.45,.45)@(1.0,1.35,0) goldD; wheelHead box(.7,.6,.7)@(1.5,1.6,0) steel [pivot]; wheel cylX(.42,.14)@(1.15,1.6,0) goldD [pivot]; guard box(.2,.5,.7)@(1.2,1.6,0) red; coolant 6×sph(.05)@(.9,1.45,0) blue [pivot]
G: chuck.rotation.x=θ*1.8; benda.rotation.x=θ*1.8; wheel.rotation.x=θ*3.0; meja.position.x=.6*Math.sin(θ*.4); wheelHead.position.x=1.5-.3*ram(θ*.4); benda scale.y,z turun `.04*ram(θ*.4)`
S: BED → LEGS → TABLE → WORK HEAD → CHUCK → WORK → TAILSTOCK → WHEEL HEAD → WHEEL
K: CENTER → SPINDLE ON → INFEED → TRAVERSE → FINISH
V: benda & wheel berlawanan arah bila tanda sama (cek: chuck +, wheel + tapi posisi berlawanan sisi); meja.x∈[-.6,.6]

### P-08 · Mesin bubut CNC
cam r13·el.20·ty1.5 | bbox 3.6×1.8×1.8
P: bed box(2.6,.35,.8)@(0,.75,0) goldD; headstock box(.8,.8,.8)@(-1.2,1.35,0) gold; chuck cylX(.34,.28)@(-.65,1.35,0) steel [pivot]; jaw 3×box(.12,.16,.2) r.26 di chuck steelD; werk cylX(.22,1.0)@(-.1,1.35,0) steelL; turret cylX(.4,.35)@(.6,1.35,0) goldD [pivot]; tool 4×box(.14,.1,.16)@r.4 di turret steel; ballscrewX cylX(.06,2.2)@(0,.62,.45) steel [pivot]; ballscrewZ cylZ(.06,1.0)@(.7,1.0,0) steel [pivot]; panel box(.9,.9,.15)@(-1.4,1.7,-.9) blue; screen box(.6,.4,.02)@(-1.4,1.75,-.98) #0a2a3a; cover 2×box(.4,.7,.02)@(.2,1.35,±.6) steel; chip 4×box(.1,.04,.05)@(0,1.3,.25) goldD [pivot]
G: chuck.rotation.x=θ*3.0; werk.rotation.x=θ*3.0; ballscrewX.rotation.x=θ*3.0; ballscrewZ.rotation.z=θ*3.0; turret.position.x=.6+.45*Math.sin(θ*.4); turret.position.z=.2*Math.sin(θ*.4+.7); turret.rotation.x= -.4*Math.round(ram(θ*.4)*2); werk scale.y,z turun bertahap
S: BED → HEADSTOCK → CHUCK → WORK → TURRET → BALLSCREWS → PANEL → COVER
K: HOME → TURRET INDEX → TURN → FACE → PART
V: turret.x∈[.15,1.05]; turret.z∈[-.2,.4]; turret tidak menembus chuck; ballscrew searah chuck

### P-09 · Mesin ketam (shaper)
cam r13·el.20·ty1.5 | bbox 3.0×2.0×1.8
P: base box(1.8,.3,1.2)@(0,.15,0) steelD; column box(.7,1.7,.7)@(-.6,1.15,0) goldD; ram box(1.8,.36,.5)@(.2,1.85,0) gold [pivot]; toolPost box(.14,.2,.14)@(1.0,1.65,0) steel [dari:ram]; pahat box(.08,.08,.4)@(1.0,1.5,.1) steelL [dari:ram]; crossRail box(1.0,.2,.5)@(.6,1.05,0) steelD [pivot]; meja box(.9,.2,.7)@(.6,1.2,0) gold [pivot]; vise 2×box(.12,.2,.7)@(.6,1.35,±.25) steel; benda box(.7,.24,.5)@(.6,1.42,0) steelL; crank cylY(.16,.8)@(-.6,1.9,0) goldD [pivot]; connRod box(.1,1.6,.1)@(-.1,1.85,0) steelD rz90 [pivot]; chip 3×box(.1,.04,.05)@(1.0,1.5,0) goldD [pivot]
G: crank.rotation.x=θ*1.6; connRod: posisi dari crank pin ke ram; ram.position.x=.2+.6*Math.cos(θ*1.6); toolPost & pahat ikut; crossRail.position.z=.18*Math.sin(θ*.3); meja ikut; chip terbang saat ram maju
S: BASE → COLUMN → CRANK → CONNECTING ROD → RAM → TOOL POST → CROSS RAIL → TABLE → VISE
K: SETUP → STROKE → RETURN → AUTO FEED → FINISH
V: ram.x∈[-.4,.8]; pahat hanya memotong saat maju (ram.x naik); crossRail.z∈[-.18,.18]

### P-10 · Mesin serut (planer)
cam r15·el.20·ty1.8 | bbox 4.2×2.2×2.0
P: bed box(3.2,.3,1.0)@(0,.6,0) goldD; leg 2×box(.5,.5,1.0)@(±1.3,.25,0) steelD; meja box(3.0,.22,.9)@(0,.95,0) gold [pivot]; benda box(2.2,.3,.5)@(0,1.22,0) steelL; portal 2×box(.3,1.6,.3)@(±.9,1.5,±.5) steelD; crossRail box(2.4,.26,.4)@(0,2.3,0) goldD; toolHead box(.4,.3,.4)@(0,2.1,0) steel [pivot]; pahat box(.08,.08,.3)@(0,1.95,0) steelL [dari:toolHead]; vise 2×box(.12,.2,1.0)@(±1.2,1.15,0) steel; chip 3×box(.1,.04,.05)@(0,1.9,0) goldD [pivot]
G: meja.position.x=1.3*Math.sin(θ*.5); benda & vise ikut; toolHead.position.z=.4*Math.sin(θ*.5*4); toolHead.position.y=2.1-.12*Math.abs(Math.sin(θ*.5*2)); pahat ikut; chip terbang
S: BED → LEGS → TABLE → WORK → PORTAL → CROSS RAIL → TOOL HEAD
K: CLAMP → SET → STROKE OUT → CUT → RETURN
V: meja.x∈[-1.3,1.3]; pahat y∈[1.95,2.0]; toolHead.z∈[-.4,.4]

### P-11 · Mesin gergaji pita (bandsaw)
cam r13·el.20·ty1.6 | bbox 2.8×2.0×1.6
P: base box(1.8,.25,1.2)@(0,.12,0) steelD; column box(.4,1.9,.4)@(-.7,1.1,0) goldD; wheelTop cylZ(.5,.14)@(.2,2.1,0) goldD [pivot]; wheelBottom cylZ(.5,.14)@(.2,.45,0) goldD [pivot]; blade box(.03,1.9,.5)@(.65,1.3,0) steelL; bladeBack box(.03,1.9,.5)@(-.25,1.3,0) steelL; vise box(.5,.3,.5)@(.2,1.0,0) steel [pivot]; benda box(.6,.3,.4)@(.2,1.2,0) steelL; arm box(.7,.16,.5)@(.2,1.05,0) gold [pivot]; chip 3×box(.06,.03,.04)@(.65,1.1,0) goldD [pivot]
G: wheelTop.rotation.z=θ*2.4; wheelBottom.rotation.z=θ*2.4; blade: garis potong (mesh kecil) naik turun bersama arm; arm.position.y=1.05-.25*ram(θ*.4); vise ikut; chip jatuh
S: BASE → COLUMN → WHEELS → BLADE → VISE → WORK → ARM
K: CLAMP → START → CUT DOWN → RETRACT
V: wheelTop & wheelBottom sudut sama; arm.y∈[.8,1.05]; blade tidak menyentuh base

### P-12 · Mesin gergaji potong (chop saw)
cam r12·el.20·ty1.4 | bbox 2.4×1.8×1.4
P: base box(1.6,.2,1.0)@(0,.1,0) steelD; vise 2×box(.12,.2,.6)@(0,.35,±.3) steel; benda box(1.4,.1,.3)@(0,.36,0) steelL; hinge cylZ(.14,.4)@(-.7,.5,0) steelD; arm box(1.2,.2,.3)@(-.2,.7,0) gold rz-25 [pivot]; guard box(.5,.4,.2)@(.4,.75,0) red [dari:arm]; disc cylZ(.36,.1)@(.4,.7,0) steel [pivot]; motor box(.4,.4,.35)@(.9,.7,0) goldD [dari:arm]; handle cylY(.05,.3)@(-.8,.9,0) dark [dari:arm]; spark 8×sph(.03)@(.5,.45,0) orange [pivot]
G: disc.rotation.z=θ*3.0; arm.rotation.z=-.45+.35*ram(θ*.6); guard & motor ikut; disc memotong saat arm turun; spark keluar
S: BASE → VISE → WORK → HINGE → ARM → DISC → GUARD → MOTOR
K: CLAMP → START → CUT → RETRACT
V: arm.rotation.z∈[-.45,-.1]; disc y∈[.55,.75]; disc tidak menembus base

### P-13 · EDM (die-sinking)
cam r12·el.20·ty1.4 | bbox 2.4×1.8×1.4
P: base box(1.6,.2,1.0)@(0,.1,0) steelD; tank box(1.2,.5,.8)@(0,.45,0) goldD; diel box(1.1,.35,.7)@(0,.55,0) #1a4a5a transparent .4; benda box(.7,.1,.5)@(0,.7,0) steelL; electrode box(.28,.3,.22)@(0,1.05,0) gold [pivot]; spindle cylY(.1,.6)@(0,1.35,0) steel [pivot]; servo box(.5,.3,.5)@(0,1.7,0) blue; cavity cylY(.14,.3)@(0,.7,0) #0a0a12; spark 12×sph(.03)@(.1,.78,0) orange [pivot]; pulse 6×sph(.02)@(.05,.8,.05) #ffd27a [pivot]
G: electrode.position.y=1.05-.22*ram(θ*.3); spindle ikut; cavity.scale.y=ram(θ*.3); spark: i melompat di celah electrode-benda (radius .14, sudut acak deterministik i*2.4+θ*7); opacity .3+.7*Math.abs(Math.sin(θ*12))
S: BASE → TANK → DIELECTRIC → WORK → ELECTRODE → SPINDLE → SERVO
K: POSITION → PULSE → ERODE → FLUSH → RETRACT
V: electrode.y∈[.83,1.05]; spark selalu di celah; cavity tidak melebihi benda

### P-14 · Wire EDM
cam r12·el.20·ty1.4 | bbox 2.4×1.8×1.4
P: base box(1.6,.2,1.0)@(0,.1,0) steelD; table box(1.2,.2,.8)@(0,.35,0) goldD; benda box(.9,.12,.6)@(0,.6,0) steelL; spoolTop 2×cylZ(.22,.16)@(±.9,1.6,0) steel [pivot]; spoolBot 2×cylZ(.22,.16)@(±.9,1.0,0) steel [pivot]; wire cylY(.012,0)@(0,1.0,0) [pivot]; guideTop box(.16,.12,.16)@(0,1.3,0) gold; guideBot box(.16,.12,.16)@(0,.8,0) gold; slot box(.02,.3,.02)@(0,.6,0) #0a0a12; spark 8×sph(.02)@(0,.55,0) orange [pivot]; diel 4×sph(.04)@(0,.72,0) blue [pivot]
G: spoolTop.rotation.z=θ*2.0; spoolBot.rotation.z=θ*2.0; wire: 2 mesh tipis vertikal di x=(θ*.08)%0.4-.2; guideTop/Bot ikut wire; slot ikut wire; spark berkedip di titik potong
S: BASE → TABLE → WORK → SPOOLS → GUIDES → WIRE → DIELECTRIC
K: THREAD → POSITION → CUT → RETURN
V: wire selalu vertikal; guide y tetap 1.3/.8; spark di y≈.55 (tengah benda)

### P-15 · Mesin press hidrolik
cam r14·el.20·ty1.8 | bbox 2.8×2.6×1.8
P: base box(2.0,.4,1.4)@(0,.2,0) steelD; pillar 4×cylY(.08,2.2)@(±.8,1.4,±.55) steel; ram box(1.4,.4,1.0)@(0,2.1,0) gold [pivot]; diePlate box(.8,.2,.8)@(0,1.15,0) steelD; punch box(.4,.4,.4)@(0,1.75,0) steel [pivot]; benda box(.6,.3,.5)@(0,1.4,0) steelL; cylHid cylY(.2,1.0)@(0,2.6,0) steel [pivot]; pump box(.5,.5,.5)@(1.0,.7,0) blue; pipe 2×box(.1,.1,0)@(.9,1.2,±.2) steelD; pressure box(.3,.2,.06)@(1.0,1.4,-.5) red [pivot]
G: ram.position.y=2.1-.55*ram(θ*.5); punch ikut ram; cylHid: batang teleskopik; benda scale.y=1-.5*ram(θ*.5); benda scale.x=1+.15*ram(θ*.5); pressure scale.y=.4+.6*ram(θ*.5)
S: BASE → PILLARS → DIE → WORK → RAM → PUNCH → HYDRAULIC CYLINDER → PUMP
K: SETUP → CLOSE → PRESS → HOLD → OPEN
V: ram.y∈[1.55,2.1]; benda y tetap 1.4; punch selalu di bawah ram

### P-16 · Shearing machine
cam r13·el.20·ty1.5 | bbox 3.0×1.8×1.6
P: base box(2.4,.3,1.0)@(0,.15,0) steelD; table box(1.8,.2,1.2)@(0,.55,0) goldD; bilahBawah box(1.8,.1,.1)@(0,.68,.35) steelL; plate box(1.9,.04,1.0)@(0,.72,0) steelL [pivot]; ram box(1.9,.3,.4)@(0,1.5,.2) gold [pivot]; bilahAtas box(1.9,.1,.12)@(0,1.3,.35) steelL [dari:ram]; crank cylZ(.2,.4)@(-.9,1.9,0) goldD [pivot]; flywheel cylZ(.5,.2)@(-.9,1.9,-.6) goldD [pivot]; backgauge box(.4,.3,.1)@(.6,.85,-.3) goldD [pivot]; cut 3×box(.1,.03,.1)@(0,.6,0) steelD [pivot]
G: flywheel.rotation.z=θ*1.4; crank.rotation.z=θ*1.4; ram.position.y=1.5-.75*Math.max(0,Math.sin(θ*1.4)); bilahAtas ikut; plate scale.x=1-.001? → plate dipotong: `plate.scale.x=Math.max(.05,1-Math.max(0,Math.sin(θ*1.4)))`; cut terpotong jatuh saat ram naik
S: BASE → TABLE → BACKGAUGE → PLATE → BLADE LOWER → RAM → BLADE UPPER → CRANK
K: POSITION → CLAMP → SHEAR → RETURN
V: ram.y∈[.75,1.5]; plate.x tetap 1.9; bilah atas selalu di bawah ram

### P-17 · Press brake
cam r13·el.20·ty1.6 | bbox 3.0×1.8×1.6
P: base box(2.4,.35,1.0)@(0,.22,0) steelD; dieV box(.5,.3,.4)@(0,.7,0) steelD; punch box(.4,.5,.3)@(0,1.35,0) steel [pivot]; ram box(1.8,.4,.4)@(0,1.75,0) gold [pivot]; cyl 2×cylY(.14,.8)@(±.7,2.3,0) steel; plate box(1.6,.04,.9)@(0,.92,0) steelL [pivot]; backgauge box(1.6,.06,.06)@(0,.9,-.45) goldD; frame 2×box(.2,1.8,.5)@(±.95,1.2,-.2) goldD; bend box(.5,.04,.3)@(0,.86,0) steelL [pivot]; angle box(.3,.3,.06)@(1.1,1.2,.3) green
G: ram.position.y=1.75-.45*ram(θ*.5); punch ikut; plate.rotation.x=0; plate y turun .1 → membengkok: pakai 2 mesh setengah (kiri & kanan) masing-masing `rotation.x = ±.5*ram(θ*.5)`; bend ikut; angle scale.y=.3+.7*ram(θ*.5)
S: BASE → DIE → PLATE → BACKGAUGE → FRAME → RAM → PUNCH → CYLINDERS
K: POSITION → CYCLE → PRESS → BEND → RELEASE
V: ram.y∈[1.3,1.75]; kedua sisi pelat sudut ∈[0,.5]; tidak ada part y<0

### P-18 · Tapping / threading
cam r12·el.20·ty1.4 | bbox 2.4×1.8×1.4
P: base box(1.4,.2,.9)@(0,.1,0) steelD; column box(.35,1.4,.35)@(-.6,1.2,0) goldD; head box(.6,.5,.6)@(-.2,1.85,0) gold; spindle cylY(.1,.5)@(0,1.5,0) steel [pivot]; tap cylY(.1,.4)@(0,1.14,0) goldD [pivot]; collar box(.3,.12,.3)@(0,1.3,0) steelD [pivot]; benda box(.5,.3,.4)@(0,.85,0) steelL; hole cylY(.1,.3)@(0,.9,0) #0a0a12; coolant 6×sph(.04)@(0,1.0,0) blue [pivot]; chip 4×box(.06,.02,.03)@(0,1.0,0) goldD [pivot]
G: spindle.rotation.y=θ*1.6; tap.rotation.y=θ*1.6; collar.rotation.y=θ*1.6; tap.position.y=1.14-.18*ram(θ*.4); spindle y ikut; collar y=1.3-.18*ram(θ*.4); hole.scale.y=ram(θ*.4); alur ulir pada hole (tekstur garis)
S: BASE → COLUMN → WORK → HOLE → HEAD → SPINDLE → TAP
K: POSITION → FORWARD → REVERSE → RETRACT
V: tap.y∈[.96,1.14]; tap selalu di atas hole; tidak menembus benda

### P-19 · Gear hobbing
cam r13·el.20·ty1.5 | bbox 2.8×1.8×1.6
P: base box(2.0,.25,1.2)@(0,.12,0) steelD; column box(.5,1.5,.5)@(-.8,1.2,0) goldD; arbor cylX(.08,1.4)@(-.1,1.7,0) steel [pivot]; hob cylX(.28,.5)@(.1,1.7,0) goldD [pivot]; hobTooth 12×box(.08,.5,.1)@.28 di hob steelL [dari:hob]; blank cylY(.42,.3)@(.5,1.0,0) gold [pivot]; blankTooth 16×box(.05,.3,.08)@r.42 di blank steel [dari:blank]; arborBlank cylY(.1,.9)@(.5,.7,0) steel [pivot]; table box(.8,.2,.8)@(.5,.5,0) goldD; chip 4×box(.05,.02,.03)@(.5,1.2,0) goldD [pivot]
G: arbor.rotation.x=θ*2.6; hob ikut; hob.rotation.x=θ*2.6; blank.rotation.y=-θ*2.6*(12/16)*(1/1); arborBlank.rotation.y=sama; table.position.z=.12*Math.sin(θ*.4); blank ikut table; chip jatuh
S: BASE → COLUMN → ARBOR → HOB → BLANK → ARBOR → TABLE
K: SETUP → INFEED → ROTATE → CUT → RETRACT
V: blank.rotation.y / θ = -1.95; tooth hob & blank berputar sinkron; chip di titik kontak

### P-20 · Gear shaper
cam r13·el.20·ty1.5 | bbox 2.8×1.8×1.6
P: base box(2.0,.25,1.2)@(0,.12,0) steelD; column box(.5,1.6,.5)@(-.7,1.2,0) goldD; ram box(.4,.8,.4)@(-.2,1.8,0) gold [pivot]; cutter cylY(.26,.3)@(-.2,1.35,0) goldD [pivot]; cutterTooth 20×box(.05,.3,.07)@r.26 di cutter steelL [dari:cutter]; blank cylY(.36,.26)@(.25,1.3,0) gold [pivot]; blankTooth 24×box(.04,.26,.06)@r.36 di blank steel [dari:blank]; arbor cylY(.08,.8)@(.25,1.0,0) steel; table box(.6,.2,.7)@(.25,.85,0) goldD
G: ram.position.y=1.8-.13*Math.sin(θ*3.0); cutter.position.y=1.35-.13*Math.sin(θ*3.0); cutter.rotation.y=-θ*.8; blank.rotation.y=θ*.8*(20/24); blank ikut; chip saat cutter turun
S: BASE → COLUMN → RAM → CUTTER → BLANK → ARBOR → TABLE
K: SETUP → STROKE → INDEX → CUT → FINISH
V: cutter y∈[1.22,1.48]; blank berputar berlawanan cutter; gigi tidak menembus

### P-21 · Broaching machine
cam r13·el.20·ty1.5 | bbox 3.0×1.6×1.6
P: base box(2.2,.25,1.0)@(0,.12,0) steelD; column 2×box(.3,1.4,.4)@(-.8,1.0,±.35) goldD; ram box(.6,.3,.7)@(-.7,1.5,0) gold [pivot]; broach box(1.8,.22,.3)@(.1,1.5,0) steel [pivot]; broachTooth 18×box(.06,.06,.3) sepanjang broach makin tinggi steelL [dari:broach]; fixture box(.5,.4,.7)@(.3,1.2,0) goldD; benda box(.4,.3,.5)@(.3,1.32,0) steelL; slot box(.1,.26,.3)@(.3,1.32,0) #0a0a12; pull box(.4,.2,.4)@(1.2,1.5,0) steelD [pivot]; chip 4×box(.04,.02,.03)@(.3,1.5,0) goldD [pivot]
G: ram.position.x=-.7+1.5*ram(θ*.4); broach.position.x=.1+1.5*ram(θ*.4); broachTooth ikut; pull.position.x=1.2+1.5*ram(θ*.4); chip jatuh; slot membentuk saat broach lewat
S: BASE → COLUMN → FIXTURE → WORK → RAM → BROACH → PULL
K: LOAD → PUSH → CUT → PULL → UNLOAD
V: broach.x∈[-.4,1.4]; broach tidak menembus column; tooth bergerak dengan broach

### P-22 · Power hammer / forging
cam r12·el.20·ty1.6 | bbox 2.4×2.0×1.4
P: base box(1.6,.3,1.0)@(0,.15,0) steelD; anvil box(.5,.5,.7)@(0,.55,0) steelD; dieBawah box(.4,.12,.4)@(0,.86,0) steel; ram box(.34,.5,.34)@(0,1.7,0) gold [pivot]; dieAtas box(.4,.12,.4)@(0,1.42,0) steelD [dari:ram]; crank cylZ(.22,.4)@(0,2.3,0) goldD [pivot]; connRod box(.08,.7,.08)@(0,2.0,0) steel [pivot]; benda box(.4,.18,.3)@(0,.98,0) gold [pivot]; scale 6×box(.05,.02,.05)@(0,1.05,0) orange [pivot]; flywheel cylZ(.45,.18)@(-.5,2.3,0) goldD [pivot]; frame 2×box(.2,1.8,.4)@(±.6,1.2,0) goldD
G: flywheel.rotation.z=θ*1.6; crank.rotation.z=θ*1.6; connRod.posisi dari crank pin ke ram; ram.position.y=1.7-.5*Math.abs(Math.sin(θ*1.6)); dieAtas ikut; benda scale.y=1-.25*ram(θ*1.6), scale.x=1+.25*ram(θ*1.6); scale terbang saat ram naik
S: BASE → ANVIL → DIE LOWER → WORK → RAM → DIE UPPER → CRANK → FLYWHEEL
K: HEAT → POSITION → STRIKE → RETURN → SHAPE
V: ram.y∈[1.2,1.7]; dieAtas selalu di bawah ram (y=ram.y-.28); benda tidak menembus anvil

### P-23 · Thread rolling
cam r12·el.20·ty1.4 | bbox 2.4×1.4×1.4
P: base box(1.6,.22,.9)@(0,.1,0) steelD; rail box(1.4,.12,.8)@(0,.35,0) goldD; rollFix cylX(.34,.3)@(-.4,.85,0) goldD [pivot]; rollMove cylX(.34,.3)@(.4,.85,0) goldD [pivot]; rollTooth 20×box(.03,.3,.05)@r.34 di kedua rol steelL; blank cylY(.16,.6)@(0,.85,0) steel [pivot]; thread 10×box(.02,.5,.02)@r.16 di blank steelD [dari:blank]; bracket 2×box(.2,.5,.6)@(±.75,.7,0) steel; chip 4×box(.03,.02,.03)@(0,.75,0) goldD [pivot]
G: rollFix.rotation.x=θ*2.2; rollMove.rotation.x=-θ*2.2; rollMove.position.x=.4-.08*ram(θ*.4)+.0? (tetap .32); blank.rotation.y=θ*2.2*(.34/.16)=θ*4.6; blank.position.y=.85+.02*Math.sin(θ*2.2); thread ikut; chip jatuh
S: BASE → RAIL → ROLL FIXED → ROLL MOVING → BLANK → BRACKETS
K: LOAD → CLOSE → ROLL → RETRACT → UNLOAD
V: kedua rol berlawanan arah; blank berputar searah rollFix; rollMove.x∈[.32,.4]

### P-24 · Jig borer
cam r13·el.20·ty1.5 | bbox 2.6×2.0×1.6
P: base box(1.8,.25,1.2)@(0,.12,0) steelD; column box(.5,1.8,.5)@(-.5,1.2,0) goldD; head box(.7,.5,.6)@(0,2.1,0) gold; spindle cylY(.1,.6)@(0,1.75,0) steel [pivot]; chuck cylY(.14,.22)@(0,1.42,0) steelD [pivot]; bit cylY(.06,.5)@(0,1.15,0) steelL [dari:chuck]; meja box(1.0,.18,.8)@(0,1.0,0) gold [pivot]; saddle box(.7,.14,.9)@(0,.88,0) steelD [pivot]; benda box(.6,.16,.4)@(0,1.17,0) steelL; wheelX cylX(.2,.1)@(.8,.75,0) steelD [pivot]; wheelZ cylZ(.2,.1)@(.8,.75,-.5) steelD [pivot]; hole 3×cylY(.03,.2)@(0,1.2,0) #0a0a12; scaleX box(.3,.06,.02)@(.9,1.0,-.4) white
G: spindle.rotation.y=θ*2.8; bit ikut; meja.position.x=.22*Math.sin(θ*.5); saddle.position.z=.22*Math.sin(θ*.5+1.2); benda & hole ikut; wheelX.rotation.z=θ*.5; wheelZ.rotation.x=θ*.5; spindle.position.y=1.75-.15*ram(θ*.6)
S: BASE → COLUMN → SADDLE → TABLE → WORK → HEAD → SPINDLE → BIT
K: ALIGN → DRILL → RETRACT → MOVE → DRILL
V: meja.x∈[-.22,.22]; saddle.z∈[-.22,.22]; bit y∈[.85,1.15]
