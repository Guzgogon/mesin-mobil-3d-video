# Resep Angka — Mesin Rumah Tangga (30 mesin)

Konvensi: [00-KERANGKA.md](00-KERANGKA.md). Banyak mesin di sini berdiri di lantai `y=0`; mesin kecil (blender, hair dryer, shaver) letakkan di meja `y=1.0` bila mau.

---

### R-01 · Mesin cuci bukaan depan
cam r14·el.20·ty1.4 | bbox 2.2×2.2×2.0
P: base box(1.6,.2,1.4)@(0,.1,0) steelD; body box(1.7,1.8,1.5)@(0,1.1,0) white; doorRing tor(.5,.08)@(0,1.25,0.78) steel; doorGlass cylZ(.44,.06)@(0,1.25,.74) #8fd8f0 transparent .25; drum cylZ(.62,.9)@(0,1.25,0) steelL [pivot]; drumHole 12×box(.1,.1,.06)@r.6 di drum steelD; paddle 3×box(.5,.12,.1)@r.5,0 di drum steel; pakaian 8×sph(.16)@0,1.25,0 blue [pivot]; motor box(.5,.5,.5)@(-.9,.6,0) blue; pulley cylZ(.2,.14)@(-.9,.6,.6) goldD [pivot]; belt box(.03,.9,.16)@(-.45,.95,.6) dark rz-30; water 16×sph(.07)@0,1.0,0 #6fb8e8 transparent .6 [pivot]; panel box(.6,.5,.06)@(0,1.75,.76) dark; knob cylZ(.1,.06)@(.3,1.9,.78) goldD [pivot]
G: drum.rotation.z=θ*1.2*(Math.sin(θ*.4)>0?1:-1); paddle & drumHole ikut; pakaian ikut drum (menempel r .4); pulley.rotation.z=θ*1.2; water naik-turun (`y=1.0+.25*Math.sin(θ*.6)`); knob.rotation.z=θ*.2
S: BASE → BODY → DRUM → PADDLES → DOOR → MOTOR → BELT → PANEL
K: FILL → WASH → RINSE → SPIN
V: drum.rotation.z ∈ ±θ*1.2; pakaian tetap dalam drum (r≤.5); air tidak melewati pintu

### R-02 · Mesin cuci bukaan atas
cam r14·el.20·ty1.5 | bbox 1.8×1.8×1.8
P: base box(1.4,.2,1.4)@(0,.1,0) steelD; body box(1.5,1.5,1.5)@(0,.95,0) white; lid box(1.5,.08,1.4)@(0,1.95,0) steelL [pivot]; tub cylY(.65,1.2)@(0,1.05,0) steelL; agitator cylY(.2,.35)@(0,.62,0) goldD [pivot]; vane 3×box(.32,.3,.06)@r.2 di agitator gold; pulsator cylY(.55,.06)@(0,.5,0) goldD [pivot]; pakaian 8×sph(.16)@0,.85,0 blue [pivot]; water 16×sph(.07)@0,.9,0 #6fb8e8 transparent .6 [pivot]; motor box(.5,.4,.5)@(0,.35,0) blue; knob 2×cylZ(.1,.06)@(±.4,1.7,0) goldD [pivot]
G: agitator.rotation.y=θ*1.6*Math.sign(Math.sin(θ*.5)); pulsator.rotation.y=-θ*1.6*Math.sign(Math.sin(θ*.5)); vane ikut; pakaian berputar (sudut θ*.8+i); water berputar spiral; lid.rotation.x=-.25*ram(θ*.2)
S: BASE → BODY → TUB → AGITATOR → PULSATOR → MOTOR → LID
K: FILL → AGITATE → RINSE → SPIN
V: pakaian dalam tub (r≤.55); agitator & pulsator berlawanan; air tidak meluap

### R-03 · Pengering pakaian
cam r14·el.20·ty1.4 | bbox 2.2×2.2×2.0
P: base box(1.6,.2,1.4)@(0,.1,0) steelD; body box(1.7,1.8,1.5)@(0,1.1,0) white; door cylZ(.5,.06)@(0,1.25,.76) #8fd8f0 transparent .25; drum cylZ(.62,.9)@(0,1.25,0) steelL [pivot]; pakaian 8×sph(.16)@0,1.25,0 blue [pivot]; heater 4×box(.8,.06,.06)@(0,.7,±.2) orange [pivot]; fan cylZ(.26,.14)@(0,.5,.5) dark [pivot]; fanBlade 4×box(.24,.08,.04)@r.16 di fan steel; filter box(.6,.5,.06)@(0,.45,-.55) steelD; air 14×sph(.06)@0,0,0 #8fd8f0 transparent .5 [pivot]
G: drum.rotation.z=θ*1.1; pakaian ikut; fan.rotation.z=θ*3.2; heater emissive .6+.4*Math.sin(θ*4); air naik dari bawah melalui pakaian ke atas (y .5→1.8) lalu keluar filter
S: BASE → BODY → DRUM → DOOR → HEATER → FAN → FILTER
K: HEAT → TUMBLE → VENT → DRY
V: pakaian r≤.5; air bergerak naik; fan.rotation.z=θ*3.2

### R-04 · Kulkas
cam r15·el.20·ty1.6 | bbox 1.8×2.6×1.6
P: base box(1.4,.2,1.2)@(0,.1,0) steelD; body box(1.5,2.2,1.4)@(0,1.3,0) white; door box(1.5,1.25,.08)@(0,1.85,.74) white [pivot]; doorBawah box(1.5,.8,.08)@(0,.8,.74) white [pivot]; handle 2×box(.05,.5,.05)@(.6,1.8,.8)(.6,.85,.8) steel; kompresor cylY(.3,.5)@(0,.45,-.85) steel [pivot]; piston cylY(.12,.3)@(0,.75,-.85) steelD [pivot]; kondensor 6×cylX(.06,1.4)@(0,1.2,-.78) steelD; evaporator cylX(.16,1.0)@(0,1.9,-.55) goldD; freon 14×sph(.05)@0,0,0 blue [pivot]; isi 4×box(.3,.25,.3)@(±.3,1.2,.3) #c98b4a
G: kompresor.rotation.y=θ*2.0; piston.position.y=.75-.08*Math.abs(Math.sin(θ*2)); freon: siklus tertutup: kompresor→kondensor (naik)→kapiler→evaporator (dingin, biru makin terang)→kembali; u=(t*.4+i/14)%1; door.rotation.y=-.3*ram(θ*.15)
S: BASE → BODY → EVAPORATOR → CONDENSER → COMPRESSOR → PISTON → DOORS
K: COMPRESS → CONDENSE → EXPAND → COOL
V: freon siklus lengkap; piston bergerak ±.08; pintu tidak membuka lebar (≤.3)

### R-05 · AC split
cam r16·el.20·ty1.8 | bbox 4.4×2.4×1.6
P: base box(3.8,.2,1.4)@(0,.1,0) woodD; unitLuar box(1.4,1.2,0.8)@(-1.4,.8,-.3) steelL; kipasLuar cylZ(.45,.16)@(-1.4,.8,.12) dark [pivot]; bladeLuar 4×box(.4,.1,.04)@r.3 di kipasLuar steel; kondensorLuar 6×box(.06,.9,.06)@(-.9,.8,-.3) steelD; kompresor cylY(.3,.5)@(-1.9,.45,-.3) steel [pivot]; unitDalam box(1.6,.4,.5)@(1.0,2.2,0) white; kipasDalam cylX(.16,.8)@(1.0,2.2,.1) dark [pivot]; evaporator cylX(.12,.9)@(1.0,2.15,-.1) goldD; pipa 2×cylY(.05,1.2)@(-.8/-.6,.9,-.3) steelD [pivot]; freon 14×sph(.05)@0,0,0 blue [pivot]; udaraDingin 16×sph(.06)@0,0,0 #8fd8f0 [pivot]; katup tor(.1,.03)@(-.9,1.5,-.3) goldD
G: kipasLuar.rotation.z=θ*3.0; bladeLuar ikut; kipasDalam.rotation.x=θ*2.4; kompresor.rotation.y=θ*1.6; freon: luar→pipa (naik)→evaporator→kembali; udaraDingin keluar dari unit dalam ke bawah menyebar (x .4→1.8, y 2.0→.6)
S: UNIT OUTDOOR → FAN → CONDENSER → COMPRESSOR → PIPES → INDOOR UNIT → EVAPORATOR
K: COMPRESS → CONDENSE → PUMP → EVAPORATE → BLOW
V: udara dingin keluar dari unit dalam (x≈1.0); freon siklus tertutup; pipa tersambung

### R-06 · Vacuum cleaner
cam r14·el.20·ty1.4 | bbox 3.6×1.8×1.6
P: base box(3.0,.2,1.2)@(0,.1,0) steelD; body cylY(.36,.8)@(.6,.6,0) red; motor cylY(.24,.5)@(.6,.95,0) steel [pivot]; impeller 6×box(.28,.08,.08)@r.2 di motor gold [dari:motor]; filter cylY(.18,.3)@(.6,1.35,0) steelD; pipa cylX(.06,1.8)@(-.6,.6,0) steelD; nozzle box(.5,.12,.9)@(-1.7,.25,0) dark; debu 16×sph(.05)@0,0,0 woodD [pivot]; tank cylY(.3,.5)@(.6,.35,0) steelL; handle cylX(.06,.8)@(.6,1.1,0) dark [pivot]; exhaust 10×sph(.05)@0,0,0 #cfe4ff [pivot]
G: motor.rotation.y=θ*4.0; impeller ikut; debu: dari nozzle (x -1.7, y .2) menyusuri pipa ke body (x .6) lalu berputar di tank (r .2); exhaust keluar belakang (+x); handle.rotation.z=.2*Math.sin(θ*.5)
S: BASE → NOZZLE → PIPE → BODY → MOTOR → IMPELLER → FILTER → TANK
K: SUCTION → CARRY → FILTER → EXHAUST
V: debu berakhir di tank (r≤.25); motor.rotation.y=θ*4; tidak ada debu di luar nozzle/pipa

### R-07 · Blender
cam r12·el.20·ty1.4 | bbox 1.6×2.0×1.4
P: base box(1.0,.12,.9)@(0,.06,0) dark; body cylY(.42,.8)@(0,.5,0) steelL; motor cylY(.24,.4)@(0,.5,0) steel [pivot]; kopling cylY(.14,.1)@(0,.94,0) goldD [pivot]; jar cylY(.4,1.1)@(0,1.55,0) #cfe8f0 transparent .28; mata 4×box(.5,.1,.08)@0,1.06,0 steelL [pivot]; buah 12×box(.1,.08,.1)@0,1.3,0 red [pivot]; cairan cylY(.36,.8)@(0,1.45,0) #ffb06a transparent .35 [pivot]; tutup cylY(.4,.1)@(0,2.15,0) dark; tombol 3×cylY(.06,.04)@(.2/.35/.5,.2,.42) goldD
G: mata.rotation.y=θ*4.0; kopling.rotation.y=θ*4.0; motor.rotation.y=θ*4.0; buah i: berputar di sekitar mata (r .1-.28, y 1.1+.4*ram(i*.1+θ*.3)); cairan y=1.45+.08*Math.sin(θ*4); vorteks (cairan.scale.x=.98+.02*Math.sin(θ*6))
S: BASE → BODY → MOTOR → COUPLING → BLADES → JAR → LID
K: LOAD → BLEND → VORTEX → SERVE
V: mata selalu di bawah cairan (y 1.06 < 1.45); buah r≤.3; tidak ada part keluar jar

### R-08 · Mixer / hand mixer
cam r12·el.20·ty1.4 | bbox 1.8×1.6×1.4
P: base box(1.4,.12,1.0)@(0,.06,0) dark; body box(1.0,.5,.5)@(0,.6,.3) gold; motor cylX(.2,.4)@(0,.6,.3) steel [pivot]; pengaduk 2×cylY(.4,0) → `box(.08,.8,.06)`@(±.18,1.0,0) steelL [pivot]; mangkuk cylY(.5,.6)@(0,1.2,0) steelL; adonan sph(.4)@(0,1.1,0) #f0e0b0 [pivot]; tepung 8×sph(.05)@0,0,0 white [pivot]; tombol 4×box(.1,.06,.06)@(.2,0,.7) dark
G: pengaduk.rotation.y=θ*3.2; motor.rotation.x=θ*3.2; adonan berputar (rotation.y=θ*1.5) dan permukaan beriak (`scale.y=.95+.05*Math.sin(θ*3.2)`); tepung melayang di sekitar
S: BOWL → DOUGH → MIXER BODY → MOTOR → BEATERS
K: ADD → MIX → FOLD → READY
V: pengaduk masuk ke adonan (y 1.0 < 1.1+.4); mangkuk y=1.2; tidak ada adonan keluar

### R-09 · Food processor
cam r12·el.20·ty1.4 | bbox 1.6×1.8×1.4
P: base box(1.0,.6,.9)@(0,.3,0) goldD; motor cylY(.2,.4)@(0,.3,0) steel [pivot]; mangkuk cylY(.42,.6)@(0,1.0,0) #cfe8f0 transparent .28; poros cylY(.08,.7)@(0,1.0,0) steel [pivot]; cakram cylY(.36,.04)@(0,1.15,0) steelL [pivot]; pisau 2×box(.34,.02,.1)@r.18 di cakram steel; bahan 10×box(.08,.08,.08)@0,1.2,0 red [pivot]; hasil 10×box(.05,.05,.05)@0,.9,0 red [pivot]; tutup cylY(.42,.12)@(0,1.4,0) dark; pengumpan cylY(.1,.3)@(.2,1.6,0) dark
G: cakram.rotation.y=θ*3.6; poros.rotation.y=θ*3.6; motor.rotation.y=θ*3.6; bahan turun dari pengumpan ke cakram lalu teriris → hasil jatuh ke dalam mangkuk (y 1.2→.9)
S: BASE → MOTOR → BOWL → SHAFT → DISC → BLADE → LID
K: LOAD → SLICE → DROP → COLLECT
V: hasil y≈.85 (dalam mangkuk); cakram y=1.15; tidak ada bahan keluar mangkuk

### R-10 · Juicer
cam r12·el.20·ty1.4 | bbox 1.8×1.6×1.4
P: base box(1.2,.12,.9)@(0,.06,0) dark; body cylY(.34,.8)@(0,.5,0) steelL; motor cylY(.2,.4)@(0,.45,0) steel [pivot]; auger cylY(.14,.9)@(0,1.1,0) goldD [pivot]; helix 8×box(.1,.14,.06)@r.14 di auger gold [dari:auger]; saringan cylY(.3,.9)@(0,1.1,0) steelL transparent .35; buah 8×sph(.1)@0,1.6,0 orange [pivot]; jus 12×sph(.04)@0,0,0 gold [pivot]; ampas 10×sph(.03)@0,0,0 woodD [pivot]; corong cylY(.12,.4)@(0,1.6,0) steelD; wadah box(.4,.4,.4)@(.45,.3,0) #cfe8f0 transparent .4; wadahAmpas box(.4,.3,.4)@(-.45,.25,0) dark
G: auger.rotation.y=θ*1.2; helix ikut; motor.rotation.y=θ*1.2; buah masuk corong (y 1.6→1.3) lalu terperas; jus menetes ke wadah (x 0→.45, y 1.0→.35); ampas keluar ke wadah ampas (x 0→-.45)
S: BASE → BODY → MOTOR → AUGER → HELIX → FILTER → TRAY
K: FEED → SQUEEZE → JUICE OUT → PULP OUT
V: jus di wadah (x≈.45); ampas x≈-.45; auger.rotation.y=θ*1.2

### R-11 · Rice cooker
cam r12·el.20·ty1.3 | bbox 1.6×1.4×1.4
P: base box(1.2,.2,1.2)@(0,.1,0) steelD; body cylY(.5,.7)@(0,.55,0) white; pot cylY(.42,.6)@(0,.6,0) steelL; nasi sph(.36)@(0,.55,0) white [pivot]; air cylY(.4,.3)@(0,.55,0) #cfe8f0 transparent .4 [pivot]; elemen tor(.45,.05)@(0,.35,0) red [pivot]; tutup cylY(.5,.16)@(0,1.0,0) goldD [pivot]; uap 12×sph(.05)@0,1.2,0 white [pivot]; panel box(.3,.16,.04)@(.3,.25,.55) dark; tombol box(.14,.06,.06)@(.3,.32,.58) green
G: nasi.scale.y=.4+.6*ram(θ*.3); air.scale.y=.4-.3*ram(θ*.3); elemen emissive .4+.6*Math.abs(Math.sin(θ*2)); uap keluar dari celah tutup (y 1.2→2.0) berulang; tombol turun (position.y .32-.02*ram(θ*.3))
S: BASE → BODY → POT → RICE → HEATER → LID → STEAM VENT
K: WASH → COOK → STEAM → KEEP WARM
V: nasi tumbuh, air menyusut; uap y∈[1.2,2.0]; tutup y=1.0

### R-12 · Microwave oven
cam r13·el.20·ty1.4 | bbox 2.2×1.4×1.4
P: base box(1.8,.2,1.0)@(0,.1,0) steelD; body box(1.8,1.0,1.0)@(0,.7,0) white; pintu box(1.2,.9,.06)@(-.3,.7,.53) #8fd8f0 transparent .35 [pivot]; grid 6×box(.02,.9,.02)@(-.9..,.7,.56) steelD; magnetron box(.3,.24,.24)@(.6,1.15,.1) steelD; waveguide box(.14,.1,.9)@(.6,1.15,-.3) steelD; gelombang 10×sph(.05)@0,0,0 #bf8cff [pivot]; turntable cylY(.45,.04)@(0,.32,0) steelL [pivot]; mangkuk cylY(.22,.2)@(0,.45,0) #cfe8f0 transparent .4; uap 10×sph(.05)@0,.6,0 white [pivot]; panel box(.4,.8,.05)@(.75,.7,.53) dark; tombol 4×box(.1,.1,.04)@(.75,.4.., .56) steel
G: turntable.rotation.y=θ*1.2; mangkuk ikut; gelombang: dari magnetron melalui waveguide ke dalam ruang (x .6→-.4, y 1.0→.5) memantul; uap naik; grid tetap
S: BODY → TURNTABLE → BOWL → MAGNETRON → WAVEGUIDE → DOOR → PANEL
K: LOAD → SET → HEAT → DONE
V: turntable.rotation.y=θ*1.2; gelombang berada di dalam ruang; pintu tidak membuka saat θ berjalan

### R-13 · Oven listrik
cam r13·el.20·ty1.5 | bbox 2.0×1.6×1.4
P: base box(1.6,.2,1.2)@(0,.1,0) steelD; body box(1.6,1.2,1.2)@(0,.8,0) steelL; pintu box(1.5,1.0,.06)@(0,.8,.63) #8fd8f0 transparent .3 [pivot]; rak 2×box(1.3,.04,1.0)@(0,.6/.95,0) steel; elemenAtas 4×tor(.16,.03)@(0,1.35,±.2) orange [pivot]; elemenBawah 3×tor(.14,.03)@(0,.25,0) orange [pivot]; kue box(.4,.2,.4)@(0,.99,0) goldD [pivot]; kipas cylZ(.18,.1)@(.6,1.1,-.5) dark [pivot]; panas 12×sph(.05)@0,0,0 #ffb06a [pivot]; panel 3×cylZ(.08,.04)@(-.5/-.3/-.1,1.5,.6) goldD [pivot]
G: elemen emissive .5+.5*Math.abs(Math.sin(θ*3)); kipas.rotation.z=θ*3.0; panas: sirkulasi (naik di belakang, turun di depan) berulang; kue.scale.y=.6+.4*ram(θ*.3); pintu.rotation.x=-.2*ram(θ*.15)
S: BODY → RACKS → HEATERS → CAKE → FAN → DOOR
K: PREHEAT → BAKE → BROWN → DONE
V: kue tumbuh; panas di dalam ruang (|z|<.55); elemen berkedip

### R-14 · Toaster
cam r11·el.20·ty1.3 | bbox 1.4×1.2×1.2
P: base box(1.0,.14,.8)@(0,.07,0) steelD; body box(1.0,.6,.6)@(0,.45,0) steelL; slot 2×box(.8,.1,.18)@(0,.76,0) dark; roti 2×box(.7,.5,.14)@(0,.75,±.22) wood [pivot]; kawat 2×box(.8,.06,.02)@(0,.6,±.22) orange [pivot]; lift 2×box(.06,.5,.06)@(.52,.7,±.22) steelD [pivot]; tuas box(.1,.16,.08)@(.58,1.0,0) dark [pivot]; timer cylZ(.1,.06)@(.55,.5,-.3) goldD [pivot]
G: roti i: turun saat tuas ditekan (y .75-.36*ram(θ*.3)); lift ikut; kawat emissive .4+.6*Math.abs(Math.sin(θ*3)); roti warna berubah (`color.lerp(0x8a5a2a, ram(θ*.3))`); timer.rotation.z=θ*.6
S: BASE → BODY → SLOTS → BREAD → HEATER → LIFT → LEVER
K: INSERT → PRESS → TOAST → POP
V: roti y∈[.39,.75]; tidak ada roti keluar slot; wadah tidak menembus base

### R-15 · Dispenser air
cam r13·el.20·ty1.5 | bbox 1.6×2.2×1.4
P: base box(1.2,.2,1.0)@(0,.1,0) steelD; body box(1.2,1.4,1.0)@(0,.9,0) steelL; galon cylY(.34,.9)@(0,2.0,0) #8fd8f0 transparent .35 [pivot]; airGalon cylY(.3,.7)@(0,1.9,0) blue transparent .5 [pivot]; tangki (di dalam body) box(.8,.6,.6)@(0,.9,0) steel transparent .3; keran 2×box(.06,.2,.06)@(-.2/.2,.7,.55) blue/red [pivot]; gelas cylY(.14,.26)@(-.2,.45,.55) #cfe8f0 transparent .4; isi cylY(.12,.18)@(-.2,.42,.55) blue [pivot]; elemen box(.6,.2,.4)@(0,.35,0) red; tetes 8×sph(.03)@0,0,0 blue [pivot]
G: keran.rotation.x=.4*ram(θ*.5); air turun dari galon ke tangki lalu keluar keran (y .7→.45); isi tumbuh (scale.y=ram(θ*.5)); tetes jatuh berulang
S: BASE → BODY → TANK → BOTTLE → TAPS → CUP
K: BOTTLE IN → FILL → DISPENSE → DONE
V: air bergerak dari galon ke keran (tidak terbalik); isi gelas ≤ batas; y tidak <0

### R-16 · Jet pump / pompa air rumah
cam r13·el.20·ty1.4 | bbox 3.6×1.6×1.4
P: base box(3.0,.2,1.0)@(0,.1,0) steelD; motor box(.9,.8,.8)@(-1.2,.7,0) blue; shaft cylX(.1,1.2)@(-.3,.7,0) steel [pivot]; impeller cylX(.3,.16)@(.3,.7,0) goldD [pivot]; impellerBlade 6×box(.26,.08,.08)@r.16 di impeller gold; casing tor(.4,.18)@(.4,.7,0) steel; tabung cylY(.36,1.1)@(1.3,1.2,0) steel [pivot]; pipaHisap cylX(.14,.8)@(-1.8,.7,0) steelD; pipaTekan cylX(.14,.8)@(1.9,.7,0) steelD; air 18×sph(.06)@0,0,0 blue [pivot]; pressure box(.22,.22,.08)@(.9,1.3,.3) red [pivot]; kaki 2×box(.4,.3,.8)@(±1.2,.25,0) steelD
G: shaft.rotation.x=θ*2.4; impeller.rotation.x=θ*2.4; air: pipa hisap (x -2.2→.3) → impeller spiral → naik ke tabung (y .7→1.7) → turun ke pipa tekan (x .9→2.4); pressure scale.y=.3+.7*Math.abs(Math.sin(θ*4))
S: BASE → MOTOR → SHAFT → CASING → IMPELLER → PRESSURE TANK → PIPES
K: PRIME → SUCTION → PRESSURIZE → DISTRIBUTE
V: air berurutan dari hisap ke tekan; impeller.rotation.x=θ*2.4; tabung y tetap 1.2

### R-17 · Pompa submersible kolam
cam r12·el.20·ty1.4 | bbox 2.0×2.4×1.6
P: base box(1.6,.2,1.2)@(0,.1,0) steelD; kolam box(1.4,.5,1.2)@(0,.35,0) #3a8ac0 transparent .35 [pivot]; airKolam box(1.3,.45,1.1)@(0,.32,0) blue transparent .4; pompa cylY(.32,.8)@(0,.7,0) steelD; strainer cylY(.36,.2)@(0,.35,0) dark; impeller cylY(.18,.14)@(0,.85,0) goldD [pivot]; pipa cylY(.12,1.4)@(.2,1.5,0) steelD; aliran 14×sph(.05)@0,0,0 blue [pivot]; permukaan box(1.3,.04,1.1)@(0,.5,0) #6fb8e8 transparent .45 [pivot]; riak 3×tor(.2,.02)@(0,.52,0) white [pivot]
G: impeller.rotation.y=θ*4.0; aliran: dari strainer → pompa → pipa → keluar atas (y 2.2) lalu melengkung jatuh kembali ke kolam; riak membesar (`scale=1+ram(θ*2)`) opacity turun; permukaan bergoyang (.01*Math.sin(θ*4))
S: POND → PUMP → STRAINER → IMPELLER → PIPE → OUTLET
K: SUBMERGE → SUCTION → PUMP → RETURN
V: aliran keluar pipa (y≈2.2) lalu kembali; impeller.rotation.y=θ*4; pompa di dalam kolam

### R-18 · Electric fan
cam r12·el.20·ty1.4 | bbox 1.6×1.8×1.6
P: base cylY(.4,.12)@(0,.06,0) steelD; stand cylY(.1,.8)@(0,.5,0) steelL; motor box(.4,.4,.5)@(0,1.0,-.1) steel [pivot]; baling 4×box(.6,.1,.06)@r.3 di motor steelL [pivot]; guard tor(.6,.03)@(0,1.0,.2) steel [pivot]; guardBar 6×box(.04,.04,1.2)@0,1.0,.2 steelD; tombol 3×cylY(.06,.04)@(±.15,0,.3) goldD; angin 14×sph(.05)@0,0,0 #cfe4ff [pivot]
G: baling.rotation.z=θ*3.2; motor.rotation.z=θ*3.2; angin: dari depan baling (z .2→1.8), y 1.0+.2*Math.sin(i), menyebar
S: BASE → STAND → MOTOR → BLADES → GUARD → BUTTONS
K: PLUG → LOW → HIGH → OSCILLATE
V: baling.rotation.z=θ*3.2; angin z∈[.2,1.8]; guard tidak berputar

### R-19 · Air purifier
cam r13·el.20·ty1.4 | bbox 1.6×1.8×1.4
P: base box(1.2,.2,1.0)@(0,.1,0) steelD; body cylY(.55,1.2)@(0,.8,0) steelL transparent .35; preFilter tor(.55,.05)@(0,.3,0) steel; hepa tor(.5,.05)@(0,.45,0) white; karbon tor(.48,.05)@(0,.6,0) dark; fan cylY(.3,.2)@(0,1.4,0) dark [pivot]; fanBlade 6×box(.28,.06,.08)@r.18 di fan steel; udaraKotor 16×sph(.05)@0,0,0 #8a8a9a [pivot]; udaraBersih 12×sph(.05)@0,0,0 #8fd8f0 [pivot]; panel cylY(.2,.04)@(0,1.52,0) dark; led tor(.06,.02)@(0,1.55,0) green
G: fan.rotation.y=θ*3.2; fanBlade ikut; udaraKotor: masuk dari bawah/samping ke filter (r .6→.5, y .2→.5), tersaring (menghilang); udaraBersih keluar atas (y 1.45→2.2)
S: BASE → PRE-FILTER → HEPA → CARBON → FAN → OUTLET
K: INTAKE → PRE-FILTER → HEPA → BLOW CLEAN
V: udaraKotor tidak melewati HEPA (menghilang di filter); udaraBersih keluar atas; fan.rotation.y=θ*3.2

### R-20 · Kompor gas
cam r12·el.20·ty1.2 | bbox 1.6×1.0×1.4
P: base box(1.4,.14,1.0)@(0,.07,0) steelD; burner cylY(.2,.1)@(0,.2,0) dark; cap cylY(.16,.05)@(0,.27,0) goldD; injektor cylX(.05,.3)@(-.3,.2,0) goldD; api 8×cone(.05,.01,.2)@r.18,.3,0 blue [pivot]; katup box(.16,.16,.16)@(.6,.2,.3) goldD [pivot]; selang cylX(.04,.7)@(-.7,.2,0) dark; panci cylY(.34,.26)@(0,.55,0) steelL; uap 8×sph(.05)@0,.7,0 white [pivot]; lid cylY(.34,.06)@(0,.72,0) steel [pivot]
G: api.scale.y=.7+.3*Math.abs(Math.sin(θ*6)); katup.rotation.y=θ*.4; uap keluar dari celah panci (y .75→1.3); api berkedip warna biru
S: BASE → BURNER → CAP → INJECTOR → VALVE → HOSE → POT
K: OPEN VALVE → IGNITE → SIMMER → OFF
V: api y≈.3; api tidak melewati dasar panci (y .42); uap y∈[.7,1.3]

### R-21 · Range hood
cam r13·el.20·ty1.5 | bbox 1.8×1.4×1.6
P: base box(1.4,.16,1.0)@(0,.08,0) steelD; kompor box(1.0,.16,.8)@(0,.24,0) dark; api 4×cone(.04,.01,.14)@r.14,.34,0 blue; hood box(1.4,.3,1.1)@(0,1.1,0) steelL; canopy box(1.6,.06,1.3)@(0,.94,0) steel; filter box(1.0,.05,.9)@(0,.98,0) steelD; impeller cylY(.3,.24)@(0,1.34,0) dark [pivot]; impellerBlade 8×box(.26,.06,.08)@r.18 di impeller steel; duct cylY(.18,.8)@(0,1.8,0) steelD; asap 20×sph(.08)@0,0,0 #8a8a9a [pivot]; lampu 2×sph(.07)@(±.4,1.02,.2) #fff2c0; panel box(.5,.1,.06)@(0,1.1,.56) dark
G: impeller.rotation.y=θ*4.0; impellerBlade ikut; asap: naik dari kompor (y .35→.9), masuk hood menyempit ke tengah, naik ke duct (y 1.3→2.2)
S: STOVE → CANOPY → FILTER → IMPELLER → DUCT → LAMP
K: COOK → CAPTURE → FILTER → EXHAUST
V: asap naik melalui hood (tidak bocor ke samping); impeller.rotation.y=θ*4; asap keluar lewat duct atas (y≈2.2)

### R-22 · Mesin jahit rumah tangga
cam r12·el.20·ty1.4 | bbox 1.8×1.6×1.4
P: base box(1.4,.14,.9)@(0,.07,0) goldD; arm box(1.2,.26,.4)@(0,.85,0) gold; head box(.34,.5,.4)@(.6,.75,0) goldD; jarum cylY(.03,.5)@(.6,.55,0) steel [pivot]; jarumTip cone(.02,.005,.14)@(.6,.24,0) steelL; presser box(.08,.16,.08)@(.6,.36,0) steel; hook cylZ(.12,.16)@(.6,.24,-.25) steelD [pivot]; kain box(1.2,.02,.5)@(.2,.26,0) red [pivot]; jahitan 8×box(.03,.01,.05)@0,.28,0 white [pivot]; spool cylY(.1,.16)@(-.4,1.1,0) goldD [pivot]; roda cylZ(.24,.1)@(-.7,.7,.3) goldD [pivot]; motor box(.3,.3,.3)@(-.6,.35,0) blue
G: jarum.position.y=.55-.16*Math.abs(Math.sin(θ*3.2)); jarumTip ikut; hook.rotation.z=θ*3.2; spool.rotation.y=θ*.5; roda.rotation.z=θ*3.2; kain.position.z=.3*Math.sin(θ*.25); jahitan muncul bertahap
S: BASE → ARM → MOTOR → HEAD → NEEDLE → PRESSER → HOOK → SPOOL
K: THREAD → STITCH → FEED → FINISH
V: jarum y∈[.39,.55]; kain y=.26 (di bawah presser); jarum tidak menembus base (y>.1)

### R-23 · Setrika uap
cam r12·el.20·ty1.2 | bbox 1.6×1.0×1.2
P: base box(1.0,.06,1.0)@(0,.03,0) steelD; alas box(.9,.05,.5)@(0,.18,0) steelL; body box(.7,.3,.45)@(0,.35,0) blue; tangki box(.5,.2,.3)@(0,.48,-.05) #cfe8f0 transparent .4 [pivot]; air cylY(.02,0) → box(.46,.14,.25)@(0,.44,-.05) #8fd8f0 transparent .5 [pivot]; elemen box(.6,.04,.35)@(0,.22,0) red [pivot]; uap 16×sph(.06)@0,0,0 white [pivot]; kabel cylZ(.03,.6)@(-.6,.4,0) dark; tombol box(.14,.06,.1)@(0,.62,.1) dark
G: elemen emissive .5+.5*Math.abs(Math.sin(θ*3)); uap: keluar dari alas (y .15) menyembur ke samping & naik (x ±.3, y .3→.9); air.scale.y menurun
S: ALAS → BODY → WATER TANK → HEATER → STEAM VENT → HANDLE
K: HEAT → STEAM → PRESS → FINISH
V: uap keluar dari alas (y≈.15) lalu naik; alas y=.18; tidak ada part y<0

### R-24 · Hair dryer
cam r11·el.20·ty1.3 | bbox 1.8×1.2×1.2
P: base box(1.4,.14,.8)@(0,.07,0) steelD; nozzle cylX(.24,1.0)@(0,.8,0) steelL; inlet tor(.24,.05)@(-.5,.8,0) dark; kipas cylX(.14,.16)@(-.35,.8,0) dark [pivot]; blade 6×box(.2,.05,.06)@r.1 di kipas steel; elemen 3×tor(.1,.02)@(0..,.8,0) orange [pivot]; udarah 16×sph(.05)@0,0,0 #cfe4ff [pivot]; pegangan cylY(.14,.7)@(-.2,.4,0) blue; tombol 2×box(.08,.06,.06)@(-.2,.5,.18) dark; kabel cylY(.03,.5)@(-.2,.05,0) dark
G: kipas.rotation.x=θ*4.0; blade ikut; elemen emissive .4+.6*Math.abs(Math.sin(θ*3)); udarah: masuk inlet (-.6) lalu keluar nozzle (+.9) menyebar dengan suhu (warna oranye di ujung); u=(t*1.2+i/16)%1
S: BASE → BODY → INLET → FAN → HEATER → NOZZLE
K: INTAKE → HEAT → BLOW → DRY
V: udara mengalir dari inlet ke nozzle; kipas.rotation.x=θ*4; y tidak <0

### R-25 · Electric shaver
cam r11·el.20·ty1.3 | bbox 1.2×1.2×1.2
P: base box(.8,.1,.8)@(0,.05,0) steelD; body cylY(.24,.6)@(0,.45,0) steelL; motor cylY(.1,.3)@(0,.5,0) steel [pivot]; kepala cylY(.26,.14)@(0,.85,0) dark; foil 3×tor(.09,.03)@(-.14/0/.14,.94,0) steelL [pivot]; pisau 3×box(.16,.04,.2)@0,.9,0 steel; jenggot 12×sph(.03)@0,.96,0 dark [pivot]; rambut 10×sph(.02)@0,0,0 dark [pivot]; tombol box(.1,.06,.06)@(0,.5,.24) dark
G: pisau.rotation.y=θ*4.0; motor.rotation.y=θ*4.0; jenggot di foil, terpotong saat pisau berputar (partikel kecil jatuh); rambut: jatuh dari kepala (y .96→.6) berulang
S: BASE → BODY → MOTOR → HEAD → FOIL → CUTTERS
K: ON → SHAVE → CUT → COLLECT
V: pisau di bawah foil (y .9 < .94); rambut jatuh turun; y tidak <0

### R-26 · Bor listrik
cam r12·el.20·ty1.3 | bbox 1.8×1.2×1.2
P: base box(1.4,.14,.8)@(0,.07,0) steelD; body cylX(.24,.9)@(-.2,.8,0) gold; motor cylX(.14,.6)@(-.2,.8,0) steel [pivot]; gear 2×cylX(.18,.1)@(.3,.8,0) steelD [pivot]; chuck cylX(.2,.3)@(.55,.8,0) steelL [pivot]; bit cylX(.05,.6)@(.95,.8,0) steelL [pivot]; handle cylY(.14,.7)@(-.3,.4,0) goldD; trigger box(.08,.12,.08)@(-.1,.55,.2) dark; benda box(.6,.3,.4)@(1.5,.6,0) steelL; serbuk 8×sph(.03)@1.15,.65,0 goldD [pivot]; ls 2×box(.1,.3,.2)@(-.3,.45,±.2) dark
G: motor.rotation.x=θ*4.0; gear ikut; chuck.rotation.x=θ*4.0; bit.rotation.x=θ*4.0; bit memotong benda (bit.x .95-.1*ram(θ*.4)); serbuk keluar dari lubang
S: BASE → BODY → MOTOR → GEARS → CHUCK → BIT → WORK
K: ON → APPROACH → DRILL → RETRACT
V: bit.rotation.x=θ*4; bit y=.8 (sejajar lug); bit tidak melewati benda lebih dari .15; y tidak <0

### R-27 · Air fryer
cam r12·el.20·ty1.3 | bbox 1.6×1.4×1.4
P: base box(1.2,.14,1.0)@(0,.07,0) steelD; body cylY(.5,.7)@(0,.55,0) dark; basket box(.8,.4,.8)@(0,.5,0) steelL [pivot]; makanan 8×box(.12,.08,.12)@0,.7,0 goldD [pivot]; elemen tor(.34,.04)@(0,1.0,0) orange [pivot]; kipas cylY(.26,.12)@(0,1.2,0) dark [pivot]; kipasBlade 6×box(.22,.05,.08)@r.16 di kipas steel; udaraPanas 16×sph(.05)@0,0,0 #ffb06a [pivot]; panel box(.2,.16,.04)@(.3,.25,.52) dark
G: kipas.rotation.y=θ*3.4; kipasBlade ikut; elemen emissive .5+.5*Math.abs(Math.sin(θ*3)); udaraPanas: sirkulasi dari elemen turun melewati basket lalu naik kembali di sisi; makanan berputar (rotation.y=θ*.8) dan warna cokelat
S: BODY → BASKET → FOOD → HEATER → FAN → VENT
K: PREHEAT → BLOW → CRISP → DONE
V: udara panas menembus basket (y .7→.4) lalu naik; makanan tidak keluar basket; y tidak <0

### R-28 · Water heater
cam r13·el.20·ty1.5 | bbox 1.6×2.0×1.4
P: base box(1.2,.2,1.0)@(0,.1,0) steelD; tangki cylY(.45,1.4)@(0,1.0,0) steelL; elemen tor(.36,.04)@(0,.7,0) red [pivot]; pipaMasuk cylX(.1,.5)@(-.6,.4,0) steelD; pipaKeluar cylX(.1,.5)@(.6,1.5,0) steelD; air 16×sph(.06)@0,0,0 blue [pivot]; gelembung 10×sph(.04)@0,.8,0 white [pivot]; uap 8×sph(.05)@0,1.7,0 white [pivot]; termostat box(.2,.2,.1)@(.4,.9,.42) goldD [pivot]; api 4×cone(.05,.02,.16)@(0,.4,0) orange
G: elemen emissive .4+.6*Math.abs(Math.sin(θ*2)); air: dingin masuk bawah (x -.6→0, naik perlahan karena panas) lalu keluar panas atas (x 0→.6, y 1.5); gelembung naik dari elemen; uap keluar atas; termostat.rotation.z=.2*Math.sin(θ*.4)
S: BASE → TANK → HEATER → INLET → OUTLET → THERMOSTAT
K: COLD IN → HEAT → HOT OUT → READY
V: air dingin masuk bawah (y≈.4), keluar atas (y≈1.5); y tidak <0; tangki y=1.0

### R-29 · Dispenser sabun otomatis
cam r11·el.20·ty1.3 | bbox 1.2×1.6×1.2
P: base box(.8,.12,.8)@(0,.06,0) steelD; body box(.7,1.0,.6)@(0,.6,0) steelL; tangki box(.5,.5,.4)@(0,.65,0) #cfe8f0 transparent .4 [pivot]; sabun box(.44,.3,.34)@(0,.55,0) #8fd8f0 transparent .6 [pivot]; sensor box(.14,.08,.04)@(0,.5,.32) red [pivot]; pompa cylY(.08,.2)@(0,.28,0) steel [pivot]; nozzle cone(.08,.03,.14)@(0,.16,0) dark; tetes 4×sph(.05)@0,.05,0 #8fd8f0 [pivot]; tangan box(.5,.1,.3)@(0,.05,0) #e8c0a0 [pivot]
G: sensor emissive `.3+.7*Math.abs(Math.sin(θ*2))`; pompa piston (position.y=.28+.03*Math.sin(θ*2)); tetes keluar nozzle lalu jatuh (y .12→0) berulang; sabun.scale.y menurun pelan
S: BASE → BODY → TANK → PUMP → NOZZLE → SENSOR
K: SENSE → PUMP → DISPENSE → RETRACT
V: tetes y∈[0,.14]; tidak ada tetes keluar selain dari nozzle; y tidak <0

### R-30 · Mesin cuci piring (dishwasher)
cam r13·el.20·ty1.4 | bbox 2.2×1.8×1.6
P: base box(1.8,.2,1.2)@(0,.1,0) steelD; body box(1.8,1.6,1.4)@(0,1.0,0) steelL; pintu box(1.8,1.4,.06)@(0,1.0,.73) #8fd8f0 transparent .3 [pivot]; rak 2×box(1.4,.04,1.1)@(0,.9/1.3,0) steel; piring 6×cylY(.22,.04)@(±.4,.95/1.35,±.3) white [pivot]; lenganBawah cylY(.08,.3)@(0,.5,0) goldD [pivot]; lenganAtas cylY(.08,.3)@(0,1.05,0) goldD [pivot]; semprotL 3×cone(.04,.01,.14)@r.3 di lenganAtas #8fd8f0 [pivot]; semprotB 3×cone(.04,.01,.14)@r.3 di lenganBawah #8fd8f0 [pivot]; pompa cylY(.16,.3)@(0,.35,0) steel; air 14×sph(.05)@0,.3,0 blue [pivot]
G: lenganBawah.rotation.y=θ*2.0; lenganAtas.rotation.y=-θ*2.0; semprot ikut; piring (jadi bersih, opacity bertambah); air bergerak di dasar (y≈.3) berputar
S: BODY → RACKS → DISHES → LOWER ARM → UPPER ARM → PUMP → DOOR
K: FILL → WASH → RINSE → DRY
V: kedua lengan berlawanan arah; piring tetap di rak; air di dasar (y≈.3)

Catatan tambahan: mesin kecil (R-07, R-09, R-10, R-14, R-24, R-25, R-29) sebaiknya diperbesar `skala 1.4` agar tampak jelas di 9:16; kamera `r` dikali skala tersebut.
