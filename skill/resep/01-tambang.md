# Resep Angka — Alat Berat Pertambangan (20 mesin)

Konvensi dan notasi: baca [00-KERANGKA.md](00-KERANGKA.md). Semua mesin di bawah memakai kerangka waktu 40 detik SKILL.md; `S:`/`K:` ditulis per mesin.

---

### T-01 · Excavator hidrolik
cam r16·el.22·ty2.1 | bbox 5.6×4.8×2.6
P: trackL trackR box(3.4,.5,.7)@(0,.25,±1.0) dark; frame box(2.4,.35,1.6)@(-.2,.72,0) steel; slew cylY(.85,.2)@(-.2,.95,0) gold
   house box(2.2,1.0,1.5)@(-.3,1.52,0) gold [pivot]
   cab box(1.0,.95,.9)@(-1.05,1.75,.45) blue [dari:house]; counterweight box(.8,1.0,1.4)@(-1.75,1.5,0) woodDeep [dari:house]
   boom box(2.6,.32,.34)@(1.615,2.695,0) gold rz35 [dari:house] [pivot:-1.3,0,0]
   stick box(1.8,.28,.3)@(3.06,2.625,0) gold rz-100 [dari:boom] [pivot:-.9,0,0]
   bucket box(.95,.85,.85)@(3.79,1.6,0) red [dari:stick] [pivot:-.45,.25,0]
   cylBoom cylY(.13,1)@(0,0,0) white [hyd]      // A (0.15,1.05,0) frame → B (1.73,2.53,0) boom
   cylStick cylY(.11,1)@(0,0,0) white [hyd]     // A (1.85,3.06,0) boom  → B (2.98,3.14,0) stick
   cylBucket cylY(.09,1)@(0,0,0) white [hyd]    // A (3.36,2.32,0) stick → B (3.49,1.85,0) bucket
   pile box(3.0,.6,2.2)@(4.2,.3,0) woodD
G: slew = θ*.5; house.rotation.y = slew
   boom.rotation.z   =  0.611 + 0.20*(Math.sin(slew+0.4) - Math.sin(0.4))
   stick.rotation.z  = -1.745 + 0.35*(Math.sin(slew-0.5) - Math.sin(-0.5))
   bucket.rotation.z =  1.134 + 0.70*(Math.sin(slew-1.2) - Math.sin(-1.2))
   // hidrolik: attachPoint(induk, wx,wy,wz) → applyMatrix4(induk.matrixWorld) → hydraulic() (helper 9–10)
   // track: 14 link box(.22,.12,.7) per sisi, u = linkU(i,14,7,1.0,θ)
S: TRACK & FRAME → SLEW RING → HOUSE & CAB → BOOM → STICK → BUCKET → HYDRAULIC CYLINDERS
K: TRACK DRIVE → SLEW → LIFT → DIG → DUMP
V: θ=0 pusat boom ≈ (1.62,2.70), stick ≈ (3.06,2.63), bucket ≈ (3.79,1.60) (tol .05); bucket.y ≥ .9; tidak ada part y<0

### T-02 · Bulldozer
cam r15·el.20·ty1.4 | bbox 4.8×2.4×2.7
P: trackL trackR box(3.8,.72,.85)@(0,.36,±1.0) dark; sprocket cylZ(.42,.55)@(-1.7,.42,±1.0) steel; idler cylZ(.36,.5)@(1.7,.4,±1.0) steel; roller 4×cylZ(.16,.32)@(±1.2,±.4,.32,±1.0) steelD; chassis box(2.2,.5,1.6)@(-.2,.95,0) dark; engine box(1.5,.75,1.2)@(-.5,1.5,0) gold; cab box(1.15,1.05,1.25)@(-1.05,1.95,0) gold; exhaust cylY(.06,.6)@(-.9,2.2,.35) steelD
  armL armR box(.9,.28,.2)@(1.45,1.2,±.95) gold; blade box(.28,1.35,2.7)@(2.05,.85,0) steel [pivot]; bladeEdge box(.34,.18,2.75)@(2.15,.22,0) white; ripper box(.3,.9,.5)@(-2.4,.7,0) red; soilL box(1.6,.45,2.3)@(3.0,.22,0) woodD
G: blade.rotation.x=.10*Math.sin(θ*.5); blade.position.x=2.05+.28*Math.abs(Math.sin(θ*.5)); arm mengikuti (blade.x-1.45)/cos; track link 16×box(.24,.13,.85), u=linkU(i,16,7.6,1,θ) di ±1.0; sprocket.rotation.z=-θ; idler.rotation.z=θ*.9; soilL.position.x=3.0+.3*Math.sin(θ*.5), scale.y=1-.35*Math.abs(Math.sin(θ*.5))
S: TRACKS & ROLLERS → CHASSIS → ENGINE → CAB → ARMS → BLADE → RIPPER
K: ENGINE → TRACK DRIVE → DOZING → RIPPER
V: blade.position.x∈[2.0,2.35]; track link u∈[0,1); tidak ada y<0

### T-03 · Wheel loader
cam r16·el.22·ty1.8 | bbox 5.2×3.4×2.5
P: wheel 4×cylZ(.78,.62)@(±1.65,.78,±1.05) dark; rim 4×cylZ(.45,.64)@(±1.65,.78,±1.05) gold; body box(2.7,1.0,1.7)@(-.25,1.55,0) gold; cab box(1.05,1.05,.95)@(-1.0,2.25,.35) blue; engine box(1.1,.7,1.3)@(-1.5,1.5,0) goldD; boomL boomR box(2.5,.26,.28)@(.9,2.15,±.62) gold rz-10 [pivot]; bucket box(1.15,1.05,2.0)@(2.55,1.05,0) red [dari:boom]; cylL cylR cylY(.11,1.3)@(.55,1.55,±.55) white [pivot]; pile box(2.4,.7,2.2)@(3.2,.35,0) woodD
G: boom.rotation.z=-.12+.42*Math.sin(θ*.5); bucket.rotation.z=-.55+.75*Math.sin(θ*.5-1.0); wheel.rotation.z=-θ*.9; pile z=3.2, scale.y=1-.3*Math.max(0,Math.sin(θ*.5-1.0))
S: WHEELS → FRAME → ENGINE → CAB → BOOM → BUCKET → HYDRAULICS
K: TRAVEL → RAISE BOOM → FILL BUCKET → LIFT → DUMP
V: bucket.y∈[.3,1.5]; boom.rotation.z∈[-.12,.30]

### T-04 · Dump truck (haul truck)
cam r18·el.20·ty2.2 | bbox 6.0×3.2×3.0
P: wheel 6×cylZ(.92,.68)@(2.0,.92,±1.25)(.2,.92,±1.25)(-1.7,.92,±1.25) dark; hub 6×cylZ(.5,.7) steel; chassis box(4.8,.45,1.7)@(-.1,1.15,0) dark; cab box(1.35,1.2,1.45)@(1.75,2.0,0) gold; bed box(3.7,1.25,2.4)@(-.65,2.1,0) steel [pivot]; bedRib 5×box(.12,1.2,2.42)@(-2.2..1.0,2.1,0) steelD; front board box(.14,1.4,2.4)@(1.2,2.15,0) steelD [dari:bed]; lamp 2×sph(.12)@(2.35,1.9,±.55) white; pile box(3.2,.7,2.0)@(-.65,2.85,0) woodD [dari:bed]
G: bed.rotation.z= (θ*.5 % TAU < 3.14) ? .95*ram(θ*.5) : .95*(1-ram(θ*.5)); wheel.rotation.z=-θ*.8; pile mengikuti bed (anak)
S: WHEELS → HUB → CHASSIS → CAB → DUMP BED → HOIST CYLINDERS → LAMPS
K: LOADED → HOIST → DUMP → LOWER → HAUL
V: bed.rotation.z∈[0,.95]; bed sudut puncak saat θ*.5=π/2; pile.y≥2.2

### T-05 · Dragline / rope shovel
cam r18·el.22·ty2.4 | bbox 6.4×4.4×2.8
P: base box(3.2,.5,1.9)@(0,.25,0) dark; track 2×box(3.2,.6,.7)@(0,.3,±.95) dark; house box(2.4,1.1,1.7)@(-1.0,1.15,0) gold [pivot]; cab box(.9,.9,.9)@(-1.8,1.7,.5) blue; boom box(4.6,.28,.3)@(1.5,2.9,0) gold rz-30 [pivot]; point sheave cylZ(.32,.4)@(3.5,4.3,0) steel; hoistRope cylY(.05,2.2)@(3.0,3.0,±.25) dark [pivot]; dragRope cylY(.05,2.6)@(2.0,2.2,±.25) dark [pivot]; bucket box(.95,.85,.85)@(3.0,1.2,0) goldD [pivot]; bucketTeeth 4×cone(.08,.02,.25)@(3.4,1.0,±.3) steel; soil box(2.8,.7,2.2)@(3.6,.35,0) woodD
G: house.rotation.y=θ*.35; boom.rotation.z=-.52+.06*Math.sin(θ*.35); bucket.position.x=2.2+1.2*Math.cos(θ*.35); bucket.position.y=1.4+1.5*Math.abs(Math.sin(θ*.35)); bucket.rotation.z=.5*Math.sin(θ*.35); rope: arah dari ujung boom ke bucket, panjang=cylLen; soil.scale.y=1-.25*Math.abs(Math.sin(θ*.35))
S: BASE & TRACKS → HOUSE → CAB → BOOM → SHEAVE → ROPES → BUCKET → TEETH
K: SWING → CAST → DRAG → HOIST → DUMP
V: bucket.x∈[1.0,3.4]; bucket.y∈[1.2,3.0]; rope selalu menyambung ujung boom↔bucket

### T-06 · Bucket wheel excavator
cam r19·el.22·ty2.6 | bbox 7.0×3.6×3.0
P: crawler 2×box(3.0,.6,.8)@(0,.3,±1.1) dark; chassis box(2.2,.5,2.0)@(-1.4,.8,0) dark; house box(2.0,1.2,1.8)@(-1.6,1.6,0) gold; counterweight box(1.4,1.3,2.0)@(-3.0,1.6,0) woodDeep; boom box(4.0,.35,.4)@(1.2,2.2,0) gold rz-22 [pivot]; wheel cylZ(1.15,.7)@(3.2,1.0,0) steel [pivot]; bucket 8×box(.55,.5,.65)@lingkaran r1.15 di wheel red [dari:wheel]; conveyor box(3.2,.18,.9)@(.2,2.0,0) dark rz-22 [dari:boom]; belt box(3.1,.06,.8)@(.2,2.1,0) steelD [dari:conveyor]; soil box(3.0,.8,2.2)@(3.6,.4,0) woodD
G: wheel.rotation.z=θ*.6; bucket i: pos sudut (i/8)*TAU + θ*.6; boom.rotation.z=-.38+.10*Math.sin(θ*.25); conveyor links u=linkU(i,20,6.4,1,θ); soil dipotong saat bucket di bawah (scale.y=1-.2*Math.max(0,Math.sin(θ*.6)))
S: CRAWLER → CHASSIS → HOUSE → COUNTERWEIGHT → BOOM → WHEEL → BUCKETS → CONVEYOR
K: CUT → LIFT → HAUL → DUMP → CONVEY
V: bucket terendah y≈0.15; wheel.rotation.z=θ*.6; conveyor belt bergerak

### T-07 · Longwall shearer
cam r17·el.20·ty1.9 | bbox 6.6×2.6×2.4
P: body box(3.2,1.1,1.6)@(0,1.1,0) gold; armL armR box(1.6,.5,.5)@(±1.9,1.5,0) steel rz±30 [pivot]; drumL drumR cylZ(.75,.55)@(±2.7,1.9,0) steel [dari:arm]; pick 8×cone(.07,.02,.22) di tiap drum red [dari:drum]; motor box(1.0,.9,1.2)@(0,1.1,±.9) goldD; haulage 2×sprocket cylY(.4,.3)@(±1.2,.4,±.9) dark; track 2×box(5.4,.25,.4)@(0,.18,±.9) dark; face box(6.0,2.4,1.2)@(0,1.2,-1.6) dark; coal box(6.0,.6,1.0)@(0,.3,-1.1) woodDeep
G: drumL.rotation.z=θ*1.2; drumR.rotation.z=-θ*1.2; armL.rotation.z=.5+.15*Math.sin(θ*.4); armR.rotation.z=-.5-.15*Math.sin(θ*.4); body.position.x=1.2*Math.sin(θ*.4); coal.scale.x=1-.05*Math.sin(θ*.8)
S: BODY → MOTORS → ARMS → DRUMS → PICKS → HAULAGE → CONVEYOR PAN
K: POSITION → CUT LEFT → CUT RIGHT → TRAM → CONVEY
V: drum y∈[1.6,2.2]; body.x∈[-1.3,1.3]; picks menempel di drum

### T-08 · Jumbo drill (underground)
cam r16·el.20·ty1.9 | bbox 5.4×3.0×2.6
P: chassis box(3.4,.7,1.6)@(0,.9,0) gold; crawler 2×box(3.2,.5,.7)@(0,.3,±1.0) dark; cab box(1.0,1.1,1.0)@(-1.3,1.75,0) blue; boomL boomR box(2.2,.28,.28)@(1.0,2.0,±.6) gold rz0 [pivot]; feedL feedR box(1.6,.22,.22)@(2.3,2.0,±.6) steel [dari:boom]; drillL drillR cylZ(.14,1.2)@(2.4,2.0,±.75) steelD [dari:feed]; bitL bitR cone(.1,.03,.32)@(3.05,2.0,±.75) gold [dari:drill]; face box(5.0,3.0,.8)@(1.0,1.5,-.8) dark; hole 2×cylZ(.09,.5)@(3.0,2.0,±.75) #0a0a12
G: boom.rotation.x=±.12+.10*Math.sin(θ*.5); boom.rotation.y=±.15; feed.position.z=.15*Math.sin(θ*.9); drill.rotation.z=θ*2.0; drill.position.z=.18*Math.abs(Math.sin(θ*.9)); bit ikut drill; hole.scale.z=.4+.6*Math.abs(Math.sin(θ*.9))
S: CRAWLER → CHASSIS → CAB → BOOMS → FEEDS → DRILLS → BITS
K: TRAM → SPOT → DRILL LEFT → DRILL RIGHT → RETRACT
V: drill.z∈[.15,.35]; bit berputar; boom tidak menembus face (z<-.8)

### T-09 · Rock drill / jackhammer
cam r11·el.18·ty1.4 | bbox 2.0×3.2×1.4
P: body cylY(.32,1.6)@(0,1.6,0) steel; handle 2×box(.12,.5,.12)@(±.3,2.0,±.2) gold; impactor cylY(.2,1.2)@(0,2.4,0) steelD [pivot]; shank cylY(.12,.7)@(0,.55,0) steelD; bit cone(.14,.04,.9)@(0,-.1,0) gold [pivot]; hose cylY(.07,1.2)@(.35,2.2,0) dark rz20; rock box(1.6,.8,1.4)@(0,-.5,0) dark; dust 12×sph(.05)@(0,-.25,0) white
G: impactor.position.y=2.4+.18*Math.sign(Math.sin(θ*10)); bit.position.y=-.1-.1*Math.abs(Math.sin(θ*10)); bit.rotation.y=θ*1.5; rock.position.y=-.5-.04*Math.abs(Math.sin(θ*10)); dust partikel naik 0.2/s lalu hilang (alpha 1-u)
S: BODY → HANDLE → IMPACTOR → SHANK → BIT → ROCK
K: AIR IN → IMPACT → RETURN → DUST
V: bit.y∈[-.65,-.2]; impactor puncak 2.58; frekuensi 10×θ

### T-10 · Jaw crusher
cam r14·el.20·ty1.5 | bbox 3.4×2.6×2.4
P: frame box(2.6,1.8,1.8)@(0,1.2,0) steel; jawFix box(.35,1.5,1.6)@(-.7,1.3,0) steelD; jawSwing box(.32,1.4,1.6)@(.55,1.3,0) gold [pivot]; pitman box(.3,1.6,.45)@(.15,1.4,0) steel; eccentric cylZ(.28,.55)@(.15,2.35,0) steel [pivot]; flywheel 2×cylZ(.72,.22)@(.15,2.35,±1.0) goldD [dari:eccentric]; toggle box(.5,.16,.35)@(-.2,.55,0) dark; hopper 2×box(1.0,.5,.8)@(-.6,2.4,0) steelD; rock 5×sph(.22)@(-.4,2.2,±.3) woodD [pivot]; product box(1.2,.5,1.4)@(.1,.3,0) woodD
G: eccentric.rotation.z=θ*1.5; jawSwing.rotation.z=.06*Math.sin(θ*1.5+.6); pitman.position.y=1.4+.05*Math.sin(θ*1.5); toggle.rotation.z=.15*Math.sin(θ*1.5+1.2); rock i jatuh (y: 2.2→1.4→.4) lalu reset; product.scale.y=.4+.2*Math.abs(Math.sin(θ*1.5))
S: FRAME → FIXED JAW → PITMAN → ECCENTRIC → FLYWHEEL → SWING JAW → TOGGLE → HOPPER
K: FEED → CRUSH → DISCHARGE → CRUSH
V: jawSwing sudut ±.06; rock y≤2.2; flywheel berputar dengan eccentric

### T-11 · Cone crusher
cam r14·el.22·ty1.6 | bbox 3.0×2.8×3.0
P: base box(2.4,.4,2.4)@(0,.2,0) dark; bowl cylY(1.3,1.3)@(0,1.5,0) steel; bowlLiner cone(1.2,1.05,1.0)@(0,1.35,0) goldD; mantle cone(.95,.4,1.4)@(0,1.25,0) red [pivot]; shaft cylY(.18,2.4)@(0,1.2,0) steel [dari:mantle]; eccentric cylY(.5,1.0)@(0,.5,0) steelD; gear cylY(1.1,.18)@(0,.35,0) goldD [pivot]; hopper cone(1.25,1.5,.8)@(0,2.6,0) steelD; rock 6×sph(.18)@(0,2.6,0) woodD [pivot]; product box(1.4,.5,1.4)@(0,.25,0) woodD
G: gear.rotation.y=θ*1.5; mantle.rotation.y=θ*1.5; mantle.position.x=.12*Math.cos(θ*1.5); mantle.position.z=.12*Math.sin(θ*1.5); shaft ikut; rock i spiral turun (y 2.6→1.3, sudut=θ*1.5+i); product.scale.y=.4+.25*Math.abs(Math.sin(θ*1.5))
S: BASE → ECCENTRIC → GEAR → SHAFT → MANTLE → BOWL → LINER → HOPPER
K: FEED → CRUSH → DISCHARGE → CRUSH
V: mantle orbit radius .12; rock memasuki celah saat mantle menjauh

### T-12 · Ball mill
cam r17·el.20·ty2.0 | bbox 4.6×2.6×2.6
P: cradleL cradleR box(.5,.7,2.2)@(±1.7,.35,0) dark; drum cylX(1.05,2.8)@(0,1.55,0) steel [pivot]; liner 8×box(2.6,.1,.28)@(0,1.55,±.9) steelD [dari:drum]; gearRing cylX(1.22,.22)@(-1.3,1.55,0) gold [pivot]; pinion cylZ(.36,.3)@(-1.3,.75,.9) goldD [pivot]; motor box(.7,.6,.6)@(-1.3,.65,1.3) blue; ball 18×sph(.13)@(0,1.0,0) piston [pivot]; feed cone(.35,.2,.6)@(1.6,1.55,0) orange; product box(1.2,.5,1.4)@(.4,.4,0) woodD
G: drum.rotation.x=θ*.7; gearRing.rotation.x=θ*.7; pinion.rotation.z=θ*.7*1.22/.36; ball i: sudut=(i%6)/6*TAU+θ*.7; r=0.9+(i%3)*.12; y=1.55+Math.sin(sudut)*r; jatuh saat sudut∈[.6π,1.1π] → y=1.0+.25*((i*7%5)/5); x=-1.1+((i//6)+.5)*.88; product.scale.y=.4+.2*Math.abs(Math.sin(θ*.7))
S: CRADLES → DRUM → LINERS → GEAR RING → PINION → MOTOR → BALLS
K: CHARGE → ROTATE → GRIND → DISCHARGE
V: ball tidak menembus drum (r≤1.05-.13); gear ring & drum sudut sama

### T-13 · Hydrocyclone
cam r12·el.18·ty1.5 | bbox 1.6×3.2×1.6
P: cylPart cylY(.7,1.2)@(0,2.1,0) steel; conePart cone(.7,.18,1.5)@(0,.75,0) steel; vortex cylY(.28,1.5)@(0,2.6,0) gold; inlet cylZ(.2,.8)@(0,2.4,-.8) steelD; under cylY(.16,.5)@(0,-.15,0) dark; overflow cylY(.28,1.2)@(0,3.2,0) orange; particles 30×sph(.05)@(0,0,0) blue [pivot]; coarse 12×sph(.05)@(0,-.2,0) woodD [pivot]; feedPipe cylX(.22,1.4)@(-1.0,2.4,0) steel
G: particle i: u=(t*.5+i/30)%1; y=2.6-u*3.0; r=.12+.5*Math.min(1,u*1.6); sudut=u*4*TAU+i; pos=(r*cos, y, r*sin); coarse partikel jatuh ke bawah saat y<.9; vortex tidak berubah
S: CYLINDER → CONE → INLET → VORTEX FINDER → OVERFLOW → UNDERFLOW
K: FEED → SWIRL → SEPARATE → UNDERFLOW → OVERFLOW
V: partikel halus keluar lewat vortex (atas), kasar lewat bawah; r tidak > .68

### T-14 · Thickener / clarifier
cam r18·el.18·ty1.6 | bbox 6.0×2.0×6.0
P: tank cylY(2.9,1.6)@(0,1.0,0) steel; wall cylY(3.0,1.0)@(0,1.5,0) steelD transparent .25; shaft cylY(.14,2.2)@(0,1.4,0) gold [pivot]; bridge box(5.8,.3,.7)@(0,2.6,0) steel; drive box(.9,.7,.9)@(0,2.9,0) blue; rakeArm 4×box(2.7,.14,.16)@(1.3,1.2,0) gold [pivot]; blade 4×box(.25,.3,.1)@(2.6,1.15,0) steelD [dari:rakeArm]; feed cylY(.2,1.0)@(0,2.9,0) orange; launder box(6.4,.3,.4)@(0,2.2,2.9) steelD; flok 20×sph(.09)@(0,.9,0) woodD [pivot]
G: shaft.rotation.y=θ*.35; rakeArm.rotation.y=θ*.35 (child); flok: turun y 1.8→.6, r 1.2→2.6, sudut θ*.1+i; blade menyapu (flok menumpuk di dasar)
S: TANK → SHAFT → BRIDGE → DRIVE → RAKE ARMS → BLADES → LAUNDER
K: FEED → SETTLE → RAKE → OVERFLOW → SLUDGE
V: rake arm tetap di dalam tank (r≤2.8); flok tidak terangkat di luar tank

### T-15 · Slurry pump
cam r12·el.18·ty1.4 | bbox 2.4×2.0×2.0
P: base box(2.0,.2,1.6)@(0,.1,0) dark; casing tor(.55,.22)@(0,1.0,0) steel [pivot]; backplate cylZ(.6,.12)@(0,1.0,-.28) steelD; impeller cylZ(.42,.2)@(0,1.0,.05) gold [pivot]; vane 6×box(.38,.1,.06)@(.22,0,0) gold [dari:impeller]; shaft cylZ(.12,1.4)@(0,1.0,-.85) steel; motor box(1.0,.9,1.0)@(0,1.0,-1.5) blue; suction cylX(.24,1.0)@(1.0,1.0,0) steelD; discharge cylY(.24,1.2)@(0,1.75,0) steelD; slurry 24×sph(.06)@(0,0,0) woodD [pivot]
G: impeller.rotation.z=θ*1.2; vane ikut; slurry: keluar dari suction → impeller spiral r .25→.55 → discharge naik; u=(t*.7+i/24)%1; pos: u<.3 suction (x 1.5-2u*?); .3-.6 spiral; .6-1 naik y
S: BASE → CASING → IMPELLER → VANES → SHAFT → MOTOR → PIPES
K: SUCTION → SWIRL → PRESSURIZE → DISCHARGE
V: impeller.rotation.z=θ*1.2; slurry tidak keluar casing; y slurry∈[.3,2.3]

### T-16 · Belt conveyor tambang
cam r18·el.20·ty1.6 | bbox 8.0×1.8×2.6
P: pulleyDrive cylZ(.42,.9)@(3.4,.75,0) gold [pivot]; pulleyTail cylZ(.38,.9)@(-3.4,.72,0) steelD [pivot]; belt box(7.0,.12,.9)@(0,.75,0) dark; upper box(7.0,.1,.9)@(0,.82,0) steelD; idler 8×cylZ(.12,.95)@(-3.0..3.0,.66,0) steel; frame 2×box(7.0,.14,.16)@(0,.55,±.5) steelD; leg 4×box(.14,1.1,.14)@(±2.4,.55,±.5) dark; rock 14×sph(.13)@(-3.4,.95,0) woodD [pivot]; hopper box(1.2,.9,.9)@(-3.6,1.2,0) steel transparent .3; motor box(.7,.6,.7)@(3.4,.35,1.0) blue
G: pulleyDrive.rotation.z=-θ*.9/.42*? = -θ*2.1; pulleyTail.rotation.z=-θ*2.1; idler.rotation.z=-θ*2.1; rock i: x=-3.4+((t*.9+i*.5)%7.2), y=.95; sampai x>3.4 → jatuh; upper belt link u=linkU(i,30,7,1,θ)
S: FRAME → LEGS → PULLEYS → BELT → IDLERS → HOPPER → MOTOR
K: LOAD → CARRY → DISCHARGE → RETURN
V: rock.x∈[-3.4,3.4]; rock y=.95±.02; pulley rotation sinkron

### T-17 · Mine hoist (shaft)
cam r16·el.20·ty3.4 | bbox 3.4×6.0×2.6
P: frame 2×box(.25,6.0,.25)@(±1.0,3.0,0) steelD; headSheave cylZ(.9,.35)@(0,5.6,0) gold [pivot]; drum cylZ(.85,.8)@(0,2.2,-1.0) goldD [pivot]; cable cylY(.05,3.4)@(0,3.9,0) dark [pivot]; cable2 cylY(.05,3.4)@(0,3.9,0) dark [pivot]; cage box(1.0,1.4,1.0)@(0,1.0,0) orange [pivot]; skip box(.9,1.2,.9)@(0,1.0,0) steelD [pivot]; shaftLiner 2×box(.18,6.0,.3)@(±.7,3.0,0) steel transparent .2; motor box(.8,.8,.8)@(-1.4,2.2,-1.0) blue
G: drum.rotation.z=θ*.6; headSheave.rotation.z=-θ*.6; cage.position.y=1.0+2.6*ram(θ*.35); skip.position.y=1.0+2.6*(1-ram(θ*.35)); cable dari drum atas ke cage (quaternion+len); cable2 ke skip
S: SHAFT → FRAME → HEAD SHEAVE → DRUM → CABLES → CAGE → SKIP
K: HOIST → CAGE UP → SKIP DOWN → LOWER → CYCLE
V: cage.y∈[1.0,3.6]; skip berlawanan; kabel selalu tersambung; drum & sheave sinkron terbalik

### T-18 · LHD loader (underground)
cam r15·el.20·ty1.7 | bbox 5.0×2.0×2.2
P: wheel 4×cylZ(.55,.45)@(±1.5,.55,±.85) dark; frame box(2.8,.7,1.3)@(-.3,1.0,0) gold; cabin box(.8,.8,.9)@(-1.3,1.65,0) blue; bucket box(1.3,.9,1.6)@(2.0,.75,0) red [pivot]; arm 2×box(1.2,.24,.22)@(1.2,1.25,±.6) steel [pivot]; tiltCyl 2×cylY(.1,.9)@(.9,1.2,±.45) white [pivot]; ore box(2.0,.6,1.6)@(2.4,.4,0) woodD [pivot]; roof box(3.2,.3,1.8)@(0,2.6,0) steel translucent .2
G: wheel.rotation.z=-θ*.9; arm.rotation.z=-.15+.25*Math.sin(θ*.5); bucket.rotation.z=-.35+.9*Math.sin(θ*.5-.9); ore ikut bucket (anak); ore.scale.y=.8+.2*Math.sin(θ*.5)
S: WHEELS → FRAME → CABIN → ARMS → TILT CYLINDERS → BUCKET
K: LOAD → LIFT → TRAM → DUMP → RETURN
V: bucket.y∈[.5,1.3]; tidak ada part menembus wheel

### T-19 · Dredge (ember rantai)
cam r18·el.20·ty2.0 | bbox 7.0×2.6×3.0
P: pontoon box(5.6,.9,2.6)@(0,.45,0) woodDeep; house box(1.6,1.1,1.6)@(-2.0,1.4,0) gold; cabin box(.9,.9,.9)@(-2.1,2.1,.4) blue; ladder 2×box(4.4,.22,.22)@(1.4,1.2,±.6) steel rz28 [pivot]; chain 14×box(.32,.28,.5)@(0,0,0) goldD [pivot]; bucket 7×box(.42,.4,.6)@(0,0,0) gold [pivot]; topWheel cylZ(.45,.7)@(2.9,2.5,0) steel [pivot]; bottomWheel cylZ(.42,.7)@(-.2,-.2,0) steel [pivot]; sluice box(3.0,.18,1.2)@(.6,1.0,0) wood; sand 10×sph(.08)@(0,0,0) woodD [pivot]; water box(8.0,.1,4.0)@(0,.12,0) blue transparent .25
G: ladder.rotation.z=-.48+.02*Math.sin(θ*.2); topWheel.rotation.z=θ*1.1; bottomWheel.rotation.z=θ*1.1; chain link i: sepanjang lintasan lurus+2 busur (u=(i/14+θ*.12)%1); bucket j menempel link (7 dari 14); sand: terciduk di bawah lalu tumpah ke sluice lalu mengalir ke belakang
S: PONTOON → HOUSE → LOOM → LADDER → WHEELS → CHAIN → BUCKETS → SLUICE
K: DIG → LIFT → DUMP → SLUICE → TAILING
V: chain u∈[0,1); topWheel & bottomWheel sinkron; bucket terendah y≈-.3

### T-20 · Motor grader
cam r17·el.22·ty1.8 | bbox 6.0×2.2×2.4
P: frame box(5.4,.35,.6)@(0,1.2,0) gold; cab box(1.0,1.1,1.1)@(-1.6,1.95,0) blue; engine box(1.2,.8,1.2)@(-2.2,1.35,0) goldD; wheelFront 2×cylZ(.6,.45)@(1.6,.6,±.9) dark; wheelRear 4×cylZ(.62,.5)@(-1.4,.62,±.95)(-2.3,.62,±.95) dark; blade box(.28,.6,3.0)@(.4,.55,0) steel [pivot]; circle cylY(1.0,.16)@(.4,1.05,0) goldD [pivot]; scarifier 5×cone(.08,.02,.4)@(-2.6,.55,±.4) steelD; soil box(3.0,.35,2.6)@(-.6,.2,0) woodD; mouldboardArm 2×box(.5,.2,.2)@(.4,1.1,±.5) steel
G: circle.rotation.y=θ*.35; blade.rotation.y=θ*.35 (child); blade.rotation.x=.25 (miring); wheel.rotation.z=-θ*.8; scarifier.position.x=-2.6-.1*Math.abs(Math.sin(θ*.35)); soil.position.x=-.6-.3*Math.sin(θ*.35)
S: FRAME → ENGINE → CAB → WHEELS → CIRCLE → BLADE → SCARIFIER
K: TRAVEL → CUT → CROWN → SCARIFY → FINISH
V: blade.rotation.y sinkron circle; blade y=.55; wheel.rotation.z=-θ*.8

---

**Catatan penerapan bersama**: semua entri memakai `cam` di entri untuk `updateCamera()`: `radius = cam.r`, `el = cam.el`, `ty = cam.ty`, `az = 0.6 + 0.1*Math.sin(t*0.22)`. Ganti `px` di SKILL.md (22.2→cam.r) dengan angka di entri. Semua `S:` maksimal 7 langkah agar muat 0.6–16.4 dtk (jarak ≈ 2.25 dtk); kalau 8 langkah, jarak 1.95 dtk.
