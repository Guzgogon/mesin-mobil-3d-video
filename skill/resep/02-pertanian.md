# Resep Angka — Mesin Pertanian (18 mesin)

Konvensi: [00-KERANGKA.md](00-KERANGKA.md). Mesin berjalan di tanah `y=0`; tambahkan bidang tanah `plane(14,10)@(0,0,0) woodD` sebagai alas bila perlu.

---

### A-01 · Traktor roda 4
cam r15·el.20·ty1.8 | bbox 4.6×2.8×2.4
P: hood box(1.9,.9,1.1)@(1.1,1.6,0) red; engine box(1.5,.6,.9)@(1.1,1.35,0) steelD; grille box(.12,.7,.95)@(2.08,1.55,0) steelL; cab box(1.5,1.4,1.4)@(-.5,2.15,0) blue; wheelRear 2×cylZ(.95,.55)@(-1.3,.95,±1.0) dark; rimRear 2×cylZ(.52,.58)@(-1.3,.95,±1.0) gold; wheelFront 2×cylZ(.55,.4)@(1.6,.55,±.85) dark; rimFront 2×cylZ(.28,.42)@(1.6,.55,±.85) gold; axle box(.3,.25,1.9)@(1.6,.6,0) steelD; pto cylX(.1,.6)@(-1.9,1.1,0) goldD [pivot]; exhaust cylY(.07,.9)@(1.6,2.3,.35) steelD; hitch box(.25,.25,.6)@(-2.1,.9,0) steelD
G: wheelRear.rotation.z=-θ*.85; wheelFront.rotation.z=-θ*.85*1.95; pto.rotation.x=θ*1.6; hood sedikit vibrasi (`position.y=1.6+.012*Math.sin(θ*6)`)
S: WHEELS → AXLE → ENGINE → HOOD → GRILLE → CAB → PTO → HITCH
K: ENGINE → DRIVE → PTO → TURN → WORK
V: wheelRear sudut = -θ*.85; pto.x tetap -1.9; tidak ada part y<0

### A-02 · Traktor tangan (power tiller)
cam r12·el.20·ty1.4 | bbox 2.8×1.8×1.6
P: body box(1.1,.5,.6)@(0,.9,0) red; engine box(.9,.7,.85)@(0,1.35,0) steelD; tank cylX(.25,.5)@(0,1.8,0) gold; handle 2×box(.08,1.3,.08)@(-.7,1.9,±.35) rz35 dark; grip 2×cylZ(.07,.28)@(-1.15,2.4,±.35) dark; rotor cylZ(.55,.9)@(0,.55,0) steel [pivot]; tine 8×box(.12,.42,.1)@lingkaran .5 di rotor goldD [dari:rotor]; fender 2×box(.9,.08,.5)@(-.25,.95,±.6) red; exhaust cylY(.05,.5)@(.5,1.85,-.3) steelD
G: rotor.rotation.z=θ*1.4; tine berputar; body.position.y=.9+.02*Math.sin(θ*2); handle ikut body
S: ENGINE → TANK → ROTOR → TINES → FENDERS → HANDLE → GRIPS
K: START → ROTATE → TILL → TURN → MOVE
V: rotor y=.55; tine terendah y≈0.08; rotor.rotation.z=θ*1.4

### A-03 · Bajak singkal
cam r11·el.22·ty1.0 | bbox 2.4×1.4×1.6
P: beam box(1.8,.14,.14)@(0,.95,0) steel; hitch box(.25,.3,.4)@(-.95,.95,0) steelD; standard box(.14,.8,.14)@(.45,.6,0) steelD; mouldboard box(.9,.5,.9)@(.65,.45,0) gold [pivot] rz-20; share cone(.22,.05,.9)@(.55,.2,0) steelL; furrow box(2.0,.3,.8)@(.4,.1,.5) woodD; soil box(2.0,.3,.7)@(.4,.1,-.4) woodD
G: mouldboard.rotation.z=-.4+.10*Math.sin(θ*.8); share ikut (child); soil.position.z=-.4+.35*ram(θ*.8); furrow.scale.z=.8+.2*ram(θ*.8)
S: BEAM → HITCH → STANDARD → MOULDBOARD → SHARE → SOIL
K: ENTER → CUT → TURN SOIL → COVER
V: mouldboard sudut ∈[-.5,-.3]; soil bergeser z; tidak ada part y<0

### A-04 · Rotavator
cam r12·el.22·ty1.2 | bbox 2.6×1.4×2.0
P: frame box(1.8,.16,2.0)@(0,.9,0) gold; gearbox box(.5,.5,.5)@(0,1.2,0) steelD; rotor cylX(.42,1.7)@(0,.55,0) steel [pivot]; blade 12×box(.1,.42,.16)@r.42 di rotor goldD [dari:rotor]; hitch box(.25,.3,.5)@(-.95,.95,0) steelD; guard box(1.9,.08,1.9)@(0,.95,0) red transparent .4; soil 8×box(.3,.14,.3)@(0,.1,0) woodD [pivot]; moisture 10×sph(.05)@(0,.3,0) blue [pivot]
G: rotor.rotation.x=θ*1.6; blade ikut; soil i: x=-.9+((i%4)*.6), z=-.6+((i//4)*.6), y=.1+.06*Math.abs(Math.sin(θ*1.6+i)); moisture naik lalu hilang
S: FRAME → GEARBOX → ROTOR → BLADES → GUARD → HITCH
K: ENTER → CUT → CRUMBLE → LEVEL
V: blade tidak menembus tanah (terendah y≈.05); rotor.rotation.x=θ*1.6

### A-05 · Garu (harrow)
cam r13·el.22·ty1.1 | bbox 2.8×1.2×2.2
P: frame box(2.4,.12,.12)@(0,.8,0) steel [pivot]; frame2 box(2.4,.12,.12)@(0,.8,1.0) steel; cross 3×box(.12,.12,1.0)@(-.9,0,.5) steel; tooth 12×cone(.07,.02,.5)@(±.9,±.35,.55) steelD [dari:frame]; hitch box(.3,.2,.4)@(-1.3,.85,0) steelD; soil 6×box(1.6,.25,.25)@(0,.15,±.6) woodD [pivot]
G: frame.position.y=.8+.06*Math.sin(θ*2.5); tooth ikut; soil i: z=.6*Math.sin(θ*1.2+i); scale.y=.8+.2*Math.abs(Math.sin(θ*2.5))
S: FRAME → CROSS → TEETH → HITCH → SOIL
K: ENTER → DRAG → LEVEL → EXIT
V: tooth terendah y≈.3-.25=.05; frame amplitude .06

### A-06 · Seeder / penanam biji
cam r12·el.22·ty1.3 | bbox 3.0×1.4×1.8
P: frame box(2.4,.12,1.6)@(0,.95,0) red; hopper cone(0.55,0.25,0.7)@(0,1.35,0) gold; seedPlate cylY(.35,.08)@(0,.7,0) steel [pivot]; seedHole 6×sph(.05)@.25 di plate goldD [dari:plate]; tube cylY(.09,.6)@(0,.45,0) steelD; opener cone(.14,.02,.55)@(0,.3,.5) steel; wheel 2×cylZ(.45,.3)@(±1.0,.45,0) dark [pivot]; closingWheel 2×cylZ(.3,.2)@(±.7,.3,-.7) goldD; seed 6×sph(.06)@(0,0,0) goldD [pivot]
G: wheel.rotation.z=-θ*1.6; seedPlate.rotation.y=θ*1.2; seed i: jatuh tiap plate berputar 1/6 putaran → u=((θ*1.2/TAU*6)+i)%1, pos: y=.65-u*.5, z=-u*.3; reset saat u>1
S: FRAME → HOPPER → SEED PLATE → TUBE → OPENER → WHEELS
K: FILL → SINGULATE → DROP → COVER
V: seed jatuh satu per satu (fase 60°); seed y∈[.1,.65]; plate.rotation.y=θ*1.2

### A-07 · Transplanter padi
cam r12·el.22·ty1.4 | bbox 2.8×2.0×2.0
P: float box(1.8,.16,1.6)@(0,.25,-.4) gold; frame box(1.6,.14,.14)@(0,.85,0) steel; seedlingTray 2×box(.7,.5,.5)@(0,1.15,±.45) red rz20; arm cylX(.08,1.2)@(0,.9,.2) steel [pivot]; pad 4×box(.16,.08,.16)@lingkaran .35 goldD [dari:arm]; crank cylZ(.15,.5)@(0,.95,-.5) steelD [pivot]; wheel 2×cylZ(.42,.28)@(±.9,.42,0) dark; seedling 4×box(.06,.3,.06)@(0,0,0) blue [pivot]; puddle box(2.2,.1,2.0)@(0,.05,0) woodDeep
G: wheel.rotation.z=-θ*1.5; crank.rotation.z=θ*1.5; arm.rotation.x=θ*.75; pad i pos: sudut=(i/4)*TAU+θ*.75, r=.35, z=.2+... ; seedling i: turun ke lumpur saat arm melewati bawah (u=(t*.8+i/4)%1 → y=.3-...); puddle ripple (scale.x=.98+.02*Math.sin(θ*3))
S: FLOAT → FRAME → TRAYS → CRANK → ARM → PADS → WHEELS
K: ENTER → TAKE → PLANT → RELEASE
V: pad tidak menembus float (y≥.2); seedling tertanam y≈.02; wheel.rotation.z=-θ*1.5

### A-08 · Sprayer boom
cam r15·el.20·ty1.6 | bbox 4.6×2.6×2.6
P: tank cylY(.65,.9)@(-1.0,1.05,0) gold; frame box(2.0,.14,.9)@(0,.65,0) dark; wheel 2×cylZ(.42,.3)@(-1.2,.42,±.7) dark; pump cylY(.24,.5)@(.2,.8,0) steel [pivot]; boom box(.14,.14,4.0)@(1.4,1.5,0) steel [pivot]; boom2 2×box(1.4,.12,.12)@(1.4,1.3,±1.6) steel; nozzle 8×cone(.08,.04,.14)@(1.4,1.32,-1.75..1.75) goldD; droplet 40×sph(.045)@(0,0,0) blue [pivot]; crop 6×cone(.2,.1,.6)@(1.4,.3,-1.5..1.5) #5fbf5a
G: pump.rotation.y=θ*2.5; droplet i: u=(t*.8+i/40)%1; nozzle j=i%8; z=-1.75+j*.5; y=1.25-u*1.1; x=1.4+.15*Math.sin(θ*2+i); boom y=1.5+.04*Math.sin(θ*1.5)
S: TANK → FRAME → WHEELS → PUMP → BOOM → NOZZLES
K: PUMP → PRESSURIZE → SPRAY → RETURN
V: droplet y∈[.15,1.25]; 8 nozzle aktif; boom tetap horizontal

### A-09 · Combine harvester
cam r18·el.20·ty2.2 | bbox 6.2×3.0×2.8
P: frame box(3.4,1.0,1.8)@(-.2,1.5,0) gold; wheelFront 2×cylZ(.85,.6)@(.9,.85,±1.05) dark; wheelRear 2×cylZ(.5,.35)@(-1.9,.5,±.85) dark; header box(1.6,.5,2.6)@(2.3,.85,0) red; reel cylZ(.5,.35)@(2.5,1.15,0) gold [pivot]; reelBar 6×box(.7,.07,.07)@.5 di reel steelD [dari:reel]; cutterBar box(.14,.1,2.6)@(2.95,.6,0) steelL; threshDrum cylX(.55,1.5)@(.4,1.75,0) steel [pivot]; concave box(1.6,.18,1.2)@(.4,1.15,0) steelD; sieve 2×box(1.4,.1,1.2)@(-.6,.95,±.15) goldD [pivot]; blower cylX(.3,.9)@(-1.5,1.1,0) dark [pivot]; tank box(1.4,.9,1.2)@(-1.1,2.1,0) gold; grain 10×sph(.08)@(0,0,0) goldD [pivot]; straw 12×box(.25,.1,.25)@(0,0,0) woodD [pivot]; cab box(1.0,1.1,1.1)@(1.4,2.25,.45) blue; pipe cylY(.16,1.2)@(-1.6,2.9,.3) gold rz30; auger cylX(.1,1.4)@(-1.6,3.1,.3) steel
G: reel.rotation.z=θ*1.3; threshDrum.rotation.x=θ*2.2; sieve.rotation.x=.06*Math.sin(θ*3); blower.rotation.x=θ*3; grain i: turun drum → sieve → tank (u=(t*.8+i/10)%1; path z: 0→-.6→-1.1); straw i: keluar belakang (x -2→-3.2, y 1.4→.6); wheel.rotation.z=-θ*.8
S: FRAME → WHEELS → HEADER → REEL → CUTTER → THRESHING DRUM → SIEVE → BLOWER → TANK
K: CUT → FEED → THRESH → SEPARATE → CLEAN → UNLOAD
V: grain masuk tank (x≈-1.1); straw keluar x≈-3.2; drum.rotation.x=θ*2.2

### A-10 · Thresher (perontok)
cam r13·el.20·ty1.7 | bbox 3.0×2.2×2.2
P: frame box(2.2,1.0,1.6)@(0,1.2,0) gold; drum cylX(.5,1.2)@(.3,1.55,0) steel [pivot]; tine 12×box(.1,.14,.1)@.5 di drum steelD [dari:drum]; concave box(1.3,.2,1.2)@(.3,1.05,0) steelD; sieve box(1.4,.1,1.2)@(.1,.7,0) goldD [pivot]; blower cylX(.28,.7)@(-1.0,.8,0) dark [pivot]; paddy box(1.2,.5,1.0)@(1.0,1.85,0) woodD; grain 12×sph(.07)@(0,0,0) goldD [pivot]; chaff 14×sph(.04)@(0,0,0) woodD [pivot]; hopper cone(.9,.4,.7)@(1.0,2.0,0) steelD; sack box(.7,.6,.5)@(-.8,.4,.6) wood; straw box(1.0,.5,.9)@(-1.1,1.3,0) woodD [pivot]
G: drum.rotation.x=θ*2.6; sieve.rotation.x=.07*Math.sin(θ*3); blower.rotation.x=θ*3.2; grain: jatuh drum→sieve→sack (x .9→-.8, y 1.8→.75→.4); chaff: tertiup blower (x -.9 → -1.9, naik .8→1.6); straw keluar belakang
S: FRAME → DRUM → TINES → CONCAVE → SIEVE → BLOWER → HOPPER
K: FEED → THRESH → SEPARATE → CLEAN → DISCHARGE
V: grain berakhir di sack; chaff terbang x<-1.2; drum.rotation.x=θ*2.6

### A-11 · Corn sheller
cam r13·el.20·ty1.5 | bbox 2.6×1.8×1.8
P: frame box(2.0,.8,1.4)@(0,.9,0) gold; drum cylX(.42,1.2)@(.2,1.35,0) steel [pivot]; spike 12×cone(.07,.02,.16) di drum steelD [dari:drum]; concave box(1.2,.16,1.0)@(.2,.95,0) steelD; corn 5×cylZ(.12,.5)@(0,1.7,0) goldD [pivot]; kernel 16×sph(.05)@(0,0,0) gold [pivot]; cob 5×cylZ(.08,.45)@(0,0,0) woodD [pivot]; sieve box(1.2,.1,1.0)@(-.4,.6,0) goldD [pivot]; blower cylX(.25,.6)@(-.9,.8,0) dark [pivot]; pulley cylX(.3,.14)@(-.8,1.35,0) goldD [pivot]
G: drum.rotation.x=θ*2.4; pulley.rotation.x=θ*2.4; corn i: maju z (-.7→.7) lalu turun; kernel i: lepas di u=.4 lalu jatuh ke sieve, bergerak ke -x; cob i: keluar +z; chaff ditiup blower
S: FRAME → DRUM → SPIKES → CONCAVE → SIEVE → BLOWER → PULLEY
K: FEED → SHELL → SEPARATE → CLEAN → DISCHARGE
V: kernel tidak ada di x<-1.1; cob keluar z=1.0; drum.rotation.x=θ*2.4

### A-12 · Baler
cam r14·el.20·ty1.7 | bbox 3.6×1.8×1.8
P: chamber box(1.8,.8,.9)@(-.2,.85,0) gold; piston box(.3,.7,.8)@(-1.0,.85,0) steel [pivot]; plunger cylX(.08,1.4)@(-1.3,.85,0) steelD [pivot]; crank cylZ(.28,.3)@(-1.5,.85,.6) goldD [pivot]; flywheel cylZ(.6,.2)@(-1.5,.85,-.6) goldD [pivot]; pickup cylZ(.4,1.4)@(1.5,.5,0) gold [pivot]; pickupTine 8×box(.02,.3,.3)@.4 di pickup steelD [dari:pickup]; hay 6×box(.5,.4,.5)@(0,0,0) woodD [pivot]; bale box(.9,.6,.7)@(-1.4,.75,0) wood [pivot]; needle 2×box(.05,.8,.05)@(-1.1,1.2,±.2) steelD [pivot]; twine 2×box(.6,.02,.02)@(-1.1,.9,±.2) gold
G: flywheel.rotation.z=θ*1.2; crank.rotation.z=θ*1.2; piston.position.x=-1.0+.45*Math.sin(θ*1.2); plunger ikut; pickup.rotation.z=θ*2.2; hay masuk pickup→chamber lalu ditekan piston → bale ; needle.position.y=1.2+.3*Math.sin(θ*1.2+.5); bale.scale.x=.7+.3*Math.abs(Math.sin(θ*1.2))
S: CHAMBER → PISTON → CRANK → FLYWHEEL → PICKUP → NEEDLE → TWINE
K: PICKUP → FEED → COMPRESS → TIE → EJECT
V: piston.x∈[-1.45,-.55]; bale keluar saat piston mundur; needle pas dengan twine

### A-13 · Chopper (perajang rumput)
cam r13·el.20·ty1.5 | bbox 3.0×1.8×1.8
P: frame box(1.8,.12,1.4)@(0,.9,0) gold; housing cylX(.55,1.2)@(0,1.35,0) steel transparent .3; drum cylX(.48,1.1)@(0,1.35,0) steel [pivot]; knife 8×box(.3,.06,.14)@.48 di drum goldD [dari:drum]; chute box(.6,.5,.6)@(.9,1.7,0) red rz-30; hopper box(1.0,.6,.9)@(-1.0,1.15,0) steelD rz20; blower cylX(.3,.6)@(1.4,1.45,0) dark [pivot]; grass 10×box(.2,.05,.2)@(0,0,0) #5fbf5a [pivot]; cut 12×box(.08,.05,.08)@(0,0,0) #7fd46a [pivot]
G: drum.rotation.x=θ*2.4; knife ikut; blower.rotation.x=θ*3.2; grass masuk dari hopper ke drum (x -1.4→0); cut keluar chute lalu melengkung ke +x+y; y=1.6+1.1*Math.sin(u*π); x=.9+1.4*u
S: FRAME → HOUSING → DRUM → KNIVES → HOPPER → CHUTE → BLOWER
K: FEED → CUT → THROW → BLOW
V: grass terpotong saat x≈0; cut terbang lewat chute (x .9→2.3, y 1.6→1.0); drum.rotation.x=θ*2.4

### A-14 · Pompa air irigasi
cam r12·el.20·ty1.3 | bbox 2.4×1.8×2.0
P: base box(1.4,.14,1.4)@(0,.07,0) dark; body box(1.2,.6,1.0)@(.1,.85,0) red; engine cylX(.32,.9)@(-.2,1.25,0) steelD [pivot]; tank cylX(.2,.5)@(-.1,1.65,0) gold; casing tor(.42,.18)@(.5,.85,0) steel [pivot]; impeller cylX(.3,.16)@(.55,.85,0) goldD [pivot]; suction cylX(.16,.6)@(.95,.85,0) steelD; discharge cylY(.16,1.0)@(.65,1.55,0) steelD; pipe box(.12,.12,2.4)@(0,.14,1.4) steelD; water 24×sph(.06)@(0,0,0) blue [pivot]; paddy box(3.0,.15,2.0)@(0,.06,2.6) woodD
G: impeller.rotation.x=θ*2.6; engine.rotation.x=θ*1.3; water: masuk suction (x 1.2→.55) → spiral (r .25) → naik discharge (y .9→2.1) → menyebar di paddy (x 0±1.2, z 2.6, y .12+u*.15); u=(t*.7+i/24)%1
S: BASE → BODY → ENGINE → CASING → IMPELLER → PIPES
K: ENGINE → SUCTION → PRESSURIZE → IRRIGATE
V: water y∈[.1,2.1]; impeller.rotation.x=θ*2.6; discharge y tetap 1.55

### A-15 · Rice mill / huller
cam r14·el.20·ty1.7 | bbox 3.2×2.4×2.2
P: frame box(2.4,1.6,1.6)@(0,1.2,0) gold; hopper cone(.7,.3,.7)@(-.2,2.35,0) steelD; rollerL cylX(.34,.7)@(-.2,1.6,±.16) goldD [pivot]; rollerR cylX(.34,.7)@(-.2,1.6,∓.16) blue [pivot]; huskChute box(.5,.5,1.0)@(.7,1.6,-.4) steelD rz-25; blower cylX(.3,.7)@(.9,1.1,-.4) dark [pivot]; sieve box(1.4,.1,1.0)@(.2,.65,0) goldD [pivot]; paddy box(.9,.4,.8)@(-1.2,2.1,0) woodD; grain 12×sph(.06)@(0,0,0) goldD [pivot]; husk 14×sph(.035)@(0,0,0) woodD [pivot]
G: rollerL.rotation.x=θ*2.4; rollerR.rotation.x=-θ*2.4; blower.rotation.x=θ*3.2; grain i: turun → celah rol → sieve → keluar bawah (y 2.0→1.6→.65→.2); husk i: ditiup keluar (x .7→2.0, y 1.6→1.0, melengkung); sieve.rotation.x=.07*Math.sin(θ*3)
S: FRAME → HOPPER → ROLLERS → HUSK CHUTE → BLOWER → SIEVE
K: FEED → HULL → SEPARATE → CLEAN → DISCHARGE
V: rollerL dan rollerR berlawanan arah; grain y turun monoton; husk keluar x>1.5

### A-16 · Power weeder
cam r11·el.20·ty1.2 | bbox 2.4×1.2×1.6
P: frame box(1.2,.12,.9)@(0,.85,0) gold; engine box(.6,.55,.6)@(-.2,1.15,0) steelD; handle 2×box(.06,1.2,.06)@(-.9,1.5,±.25) rz40 dark; disc cylZ(.45,.12)@(.5,.45,±.35) steel [pivot]; blade 8×box(.3,.06,.1)@lingkaran .45 goldD [dari:disc]; guard 2×box(.7,.05,.5)@(.5,.75,±.35) red; weed 6×sph(.07)@(0,0,0) #5fbf5a [pivot]; soil box(1.6,.15,.9)@(0,.08,0) woodD
G: disc.rotation.z=θ*1.6; blade ikut; weed i: tercabut saat u=.5 lalu terlempar ke samping (x .5→1.2, y .3→.9) dengan sudut i; soil scale.x=1+.03*Math.sin(θ*3.2)
S: FRAME → ENGINE → HANDLE → DISCS → BLADES → GUARD
K: ENTER → ROTATE → WEED → THROW
V: blade terendah y≈.0; weed tidak tertinggal di medan; disc.rotation.z=θ*1.6

### A-17 · Sugarcane harvester
cam r17·el.20·ty2.2 | bbox 6.0×3.4×2.4
P: frame box(3.2,1.0,1.6)@(0,1.5,0) gold; wheel 2×cylZ(.8,.55)@(.9,.8,±1.0) dark; wheelRear 2×cylZ(.55,.4)@(-1.8,.55,±.8) dark; topper cylX(.28,1.4)@(1.4,3.0,0) steel [pivot]; topperBlade 6×box(.05,.5,.14) di topper steelD; cropDivider 2×cone(.3,.05,1.6)@(2.6,1.0,±.8) red; basecutter cylX(.45,1.8)@(2.3,.5,0) steel [pivot]; baseBlade 8×box(.05,.5,.1) di basecutter goldD; chopper drum cylX(.4,1.4)@(.8,1.6,0) goldD [pivot]; chopperKnife 6×box(.2,.08,.1) di chopper steelD; elevator box(.5,2.2,.9)@(-.6,2.6,0) gold rz-25; cane 10×cylZ(.06,.9)@(0,0,0) #7fbf4a [pivot]; chip 12×box(.1,.1,.1)@(0,0,0) goldD [pivot]; cab box(.9,.9,.9)@(-1.0,2.2,.5) blue
G: topper.rotation.x=θ*2.6; basecutter.rotation.x=θ*2.8; chopper.rotation.x=θ*2.8; cane i: berdiri di x=3.2 lalu jatuh ke basecutter (x→2.3, rot.x), lalu masuk chopper (x→.8) → chip keluar elevator ke x=-1.2 y sampai 3.6 lalu jatuh ke trailer; elevator belt: link u=linkU(i,18,5,1,θ)
S: FRAME → WHEELS → TOPPER → DIVIDERS → BASECUTTER → CHOPPER → ELEVATOR
K: TOP → CUT → CHOP → LIFT → LOAD
V: cane terpotong di x≈2.3; chip keluar x≈-1.4 y≈3.4; basecutter.rotation.x=θ*2.8

### A-18 · Potato digger
cam r13·el.20·ty1.4 | bbox 3.0×1.6×1.8
P: frame box(1.8,.14,.9)@(0,.9,0) gold; hitch box(.25,.25,.4)@(-1.0,.95,0) steelD; share box(.7,.12,1.0)@(.9,.25,0) steel rz-12 [pivot]; chainBelt box(1.8,.08,.8)@(-.1,.55,0) dark [pivot]; rod 10×cylZ(.04,.9)@(-.8..,.55) steel; sprocket 2×cylZ(.2,.9)@(-.9,.55,∓?) steelD [pivot]; tuber 8×sph(.13)@(0,0,0) goldD [pivot]; soil 8×sph(.11)@(0,0,0) woodD [pivot]; wheel 2×cylZ(.42,.28)@(-1.0,.42,±.6) dark
G: sprocket.rotation.z=θ*1.6; chainBelt: rod bergerak naik (y=.55+.06*Math.sin(θ*1.6+i)); tuber i: naik dari share ke belt ke belakang (x 1.2→-.9, y .3→.75); bersih: soil menempel lalu lepas (alpha turun)
S: FRAME → HITCH → SHARE → BELT → SPROCKETS → WHEELS
K: DIG → LIFT → SEPARATE → DROP
V: tuber keluar x≈-.9 y≈.7; tanah tidak ikut setelah belt; sprocket.rotation.z=θ*1.6
