import * as THREE from 'three';

/* ============================================================
   BUILD A CAR ENGINE FROM SCRATCH
   Adegan 3D prosedural (Three.js, cel-shaded) + overlay 2D yang
   dirender ke satu kanvas 720x1280, jadi bisa direkam langsung.
   ============================================================ */

const W = 720;
const H = 1280;

const view = document.getElementById('view');
view.width = W;
view.height = H;
const ctx = view.getContext('2d', { alpha: false });

const statusEl = document.getElementById('status');

/* ---------- renderer & scene ---------- */

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x130d26);
scene.fog = new THREE.Fog(0x130d26, 38, 80);

const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 200);

/* ---------- cahaya ---------- */

scene.add(new THREE.HemisphereLight(0xbcd0ff, 0x2a1c3e, 1.05));

const key = new THREE.DirectionalLight(0xfff2df, 1.9);
key.position.set(7, 14, 9);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -9;
key.shadow.camera.right = 9;
key.shadow.camera.top = 11;
key.shadow.camera.bottom = -6;
key.shadow.camera.near = 1;
key.shadow.camera.far = 44;
key.shadow.bias = -0.0008;
scene.add(key);

const rimL = new THREE.DirectionalLight(0x8aa6ff, 0.85);
rimL.position.set(-8, 8, -9);
scene.add(rimL);

const fillL = new THREE.DirectionalLight(0xffb27a, 0.45);
fillL.position.set(2, 3, 10);
scene.add(fillL);

/* ---------- bahan (cel-shaded) ---------- */

function gradientMap(steps) {
  const data = new Uint8Array(steps);
  for (let i = 0; i < steps; i++) data[i] = Math.round(255 * (i / (steps - 1)));
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}
const GRAD = gradientMap(4);

function toon(color, opts = {}) {
  return new THREE.MeshToonMaterial({ color, gradientMap: GRAD, ...opts });
}

const C = {
  floor: 0x1a1230,
  wood: 0xc4713c, woodDark: 0x9c552c, woodDeep: 0x6d3a20,
  gold: 0xe2b24a, goldDark: 0xb98632,
  steel: 0x93a3bd, steelDark: 0x6f7e97, steelLight: 0xc6d0e0,
  piston: 0xcbd4e2,
  red: 0xd6503e, blue: 0x3f78d8, orange: 0xc9762f,
  white: 0xeef2f8, dark: 0x3f4a5e,
  line: 0x0d0a1a,
};

const M = {
  wood: toon(C.wood), woodDark: toon(C.woodDark), woodDeep: toon(C.woodDeep),
  gold: toon(C.gold), goldDark: toon(C.goldDark),
  steel: toon(C.steel), steelDark: toon(C.steelDark), steelLight: toon(C.steelLight),
  piston: toon(C.piston),
  red: toon(C.red), blue: toon(C.blue), orange: toon(C.orange),
  white: toon(C.white), dark: toon(C.dark),
  block: toon(C.steel, { transparent: true, opacity: 0.3, depthWrite: false }),
  head: toon(C.steelLight, { transparent: true, opacity: 0.36, depthWrite: false }),
  liner: toon(C.red, { transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }),
};

const LINE = new THREE.LineBasicMaterial({ color: C.line });
const LINE_SOFT = new THREE.LineBasicMaterial({ color: C.line, transparent: true, opacity: 0.55 });
const LINE_HI = new THREE.LineBasicMaterial({ color: 0xbcd2ff, transparent: true, opacity: 0.55 });

/* ---------- helper ---------- */

function mesh(geo, mat, cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

function outline(m, mat = LINE, thresh = 35) {
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, thresh), mat);
  m.add(e);
  return m;
}

function cylX(r, len, mat, seg = 22) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.rotateZ(Math.PI / 2);
  return mesh(g, mat);
}

function cylY(r, len, mat, seg = 22) {
  return mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
}

function box(w, h, d, mat) {
  return mesh(new THREE.BoxGeometry(w, h, d), mat);
}

/* bodi putar (lathe) dari profil [r, y] */
function lathe(profile, mat, seg = 28) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y));
  return mesh(new THREE.LatheGeometry(pts, seg), mat);
}

/* bentuk sayap (sektor lingkaran) di bidang XY, diekstrusi sepanjang X */
function fan(shape, depth, mat) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  g.translate(0, 0, -depth / 2);
  g.rotateY(Math.PI / 2);
  return mesh(g, mat);
}

/* pegas koil */
function spring(r, y0, y1, turns, mat) {
  const pts = [];
  const n = Math.max(8, Math.round(turns * 10));
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const a = u * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, y0 + (y1 - y0) * u, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const m = mesh(new THREE.TubeGeometry(curve, Math.round(turns * 14), 0.028, 6, false), mat);
  return m;
}

/* pipa tekuk */
function pipe(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const m = mesh(new THREE.TubeGeometry(curve, 40, radius, 12, false), mat);
  outline(m, LINE_SOFT, 45);
  return m;
}

/* ============================================================
   LATAR: lantai ungu, grid, dial jam di lantai
   ============================================================ */

const floor = mesh(new THREE.PlaneGeometry(140, 140), toon(C.floor), false, true);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

const grid = new THREE.GridHelper(90, 90, 0x7a63b8, 0x3b2d64);
grid.position.y = 0.004;
grid.material.transparent = true;
grid.material.opacity = 0.5;
grid.material.depthWrite = false;
scene.add(grid);

/* dial besar (cincin & garis skala) di lantai */
{
  const dialMat = new THREE.MeshBasicMaterial({
    color: 0x9a6238, transparent: true, opacity: 0.85, side: THREE.DoubleSide,
  });
  for (const [r0, r1, o] of [[4.72, 4.78, 0.75], [6.15, 6.19, 0.4], [7.9, 7.93, 0.22]]) {
    const ring = mesh(new THREE.RingGeometry(r0, r1, 128), dialMat.clone(), false, false);
    ring.material.opacity = o;
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.006;
    scene.add(ring);
  }
  const tickMat = new THREE.MeshBasicMaterial({ color: 0x9a6238, transparent: true, opacity: 0.72 });
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const big = i % 6 === 0;
    const len = big ? 0.52 : 0.3;
    const t = mesh(new THREE.BoxGeometry(0.055, 0.004, len), tickMat, false, false);
    const r = 5.14 + len / 2;
    t.position.set(Math.cos(a) * r, 0.008, Math.sin(a) * r);
    t.rotation.y = Math.PI / 2 - a;
    scene.add(t);
  }
}

/* ============================================================
   GEOMETRI MESIN
   ============================================================ */

const R = 0.55;        // radius engkol
const L = 1.85;        // panjang batang piston
const CRANK_Y = 1.75;
const PIN_Y = 2.75;
const XS = [-1.8, -0.6, 0.6, 1.8];
const PHASE = [0, 1.5 * Math.PI, Math.PI, 0.5 * Math.PI]; // urutan bakar 1-3-4-2
const CYCLE0 = [0, 0.75, 0.5, 0.25];

const BLOCK_BOT = 2.55;
const BLOCK_TOP = 4.45;
const HEAD_TOP = 5.15;
const CAM_Y = 5.45;

const entrances = [];
function register(obj, start, from = [0, 3, 0], driven = false) {
  obj.userData.base = obj.position.clone();
  obj.userData.start = start;
  obj.userData.from = new THREE.Vector3(from[0], from[1], from[2]);
  obj.userData.off = new THREE.Vector3();
  obj.userData.driven = driven;
  obj.position.add(obj.userData.from);
  obj.scale.setScalar(0.9);
  entrances.push(obj);
  return obj;
}

/* --- pelat dasar kayu oranye + kaki --- */

const basePlate = new THREE.Group();
{
  const slab = box(7.6, 0.38, 3.5, M.woodDark);
  slab.position.y = 0.35;
  outline(slab);
  basePlate.add(slab);

  const top = box(7.3, 0.1, 3.2, M.wood);
  top.position.y = 0.57;
  outline(top);
  basePlate.add(top);

  const trim = box(7.72, 0.07, 3.62, M.gold);
  trim.position.y = 0.15;
  outline(trim);
  basePlate.add(trim);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = cylY(0.2, 0.16, M.goldDark, 12);
      foot.position.set(sx * 3.3, 0.08, sz * 1.35);
      outline(foot, LINE, 45);
      basePlate.add(foot);
    }
  }
}
register(basePlate, 0.6, [0, 2.5, 0]);
scene.add(basePlate);

/* --- dudukan bantalan utama --- */

const bearings = [];
const BEARING_X = [-2.7, -1.2, 0, 1.2, 2.7];
for (let i = 0; i < BEARING_X.length; i++) {
  const s = new THREE.Shape();
  s.moveTo(-0.5, 0);
  s.lineTo(0.5, 0);
  s.lineTo(0.5, 1.15);
  s.lineTo(0.22, 1.15);
  s.absarc(0, 1.15, 0.22, 0, Math.PI, true);
  s.lineTo(-0.5, 1.15);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.3, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 1,
  });
  g.translate(0, 0, -0.15);
  g.rotateY(Math.PI / 2);
  const b = mesh(g, M.steelDark);
  outline(b, LINE, 30);
  b.position.set(BEARING_X[i], 0.58, 0);
  for (const bx of [-1, 1]) {
    for (const bz of [-1, 1]) {
      const bolt = cylY(0.075, 0.09, M.steel, 6);
      bolt.position.set(bx * 0.08, 1.16, bz * 0.34);
      outline(bolt, LINE, 45);
      b.add(bolt);
    }
  }
  register(b, 2.6 + i * 0.25, [0, 3.2, 0]);
  scene.add(b);
  bearings.push(b);
}

/* --- poros engkol --- */

const crank = new THREE.Group();
crank.position.set(0, CRANK_Y, 0);
{
  const shaft = cylX(0.16, 6.9, M.steel, 24);
  outline(shaft, LINE, 50);
  crank.add(shaft);

  for (let i = 0; i < 4; i++) {
    const throwG = new THREE.Group();
    throwG.rotation.x = PHASE[i];

    const pin = cylX(0.14, 0.34, M.gold, 18);
    pin.position.set(XS[i], R, 0);
    outline(pin, LINE, 45);
    throwG.add(pin);

    for (const s of [-1, 1]) {
      const web = box(0.15, 1.45, 0.34, M.steel);
      web.position.set(XS[i] + s * 0.25, R / 2, 0);
      outline(web);
      throwG.add(web);

      // sayap counterweight setengah lingkaran di bawah pin
      const sh = new THREE.Shape();
      const a0 = Math.PI * 1.08;
      const a1 = Math.PI * 1.92;
      sh.moveTo(Math.cos(a0) * 0.62, Math.sin(a0) * 0.62 - 0.12);
      sh.absarc(0, -0.12, 0.62, a0, a1, false);
      sh.lineTo(Math.cos(a1) * 0.18, Math.sin(a1) * 0.18 - 0.12);
      sh.absarc(0, -0.12, 0.18, a1, a0, true);
      sh.closePath();
      const cw = fan(sh, 0.15, M.steelDark);
      cw.position.set(XS[i] + s * 0.25, 0, 0);
      outline(cw, LINE, 45);
      throwG.add(cw);

      // baut penyeimbang kecil
      const bolt = cylX(0.06, 0.06, M.dark, 6);
      bolt.position.set(XS[i] + s * 0.25, -0.52, 0.3);
      throwG.add(bolt);
      const bolt2 = bolt.clone();
      bolt2.position.z = -0.3;
      throwG.add(bolt2);
    }
    crank.add(throwG);
  }
}
register(crank, 3.9, [0, 4.5, 0]);
scene.add(crank);

/* --- batang piston --- */

const rods = [];
for (let i = 0; i < 4; i++) {
  const g = new THREE.Group();

  // batang I-beam: web tipis + dua sayap
  const web = box(0.075, L - 0.1, 0.11, M.orange);
  web.position.y = L / 2;
  g.add(web);
  for (const s of [-1, 1]) {
    const flange = box(0.2, L - 0.15, 0.05, M.orange);
    flange.position.set(0, L / 2, s * 0.085);
    outline(flange);
    g.add(flange);
  }
  const neck = box(0.16, 0.3, 0.16, M.orange);
  neck.position.y = 0.25;
  outline(neck);
  g.add(neck);

  // ujung besar: dua setengah lingkaran + baut
  const big = cylX(0.22, 0.28, M.steel, 20);
  outline(big, LINE, 45);
  g.add(big);
  const capLine = cylX(0.225, 0.02, M.dark, 20);
  capLine.position.y = -0.09;
  g.add(capLine);
  for (const s of [-1, 1]) {
    const bolt = cylY(0.05, 0.2, M.dark, 6);
    bolt.position.set(0, -0.16, s * 0.13);
    g.add(bolt);
  }

  // ujung kecil
  const small = cylX(0.13, 0.26, M.steel, 18);
  small.position.y = L;
  outline(small, LINE, 45);
  g.add(small);
  const bush = cylX(0.07, 0.3, M.gold, 14);
  bush.position.y = L;
  outline(bush, LINE, 45);
  g.add(bush);

  g.position.set(XS[i], CRANK_Y, 0);
  register(g, 5.4 + i * 0.3, [0, 3.5, 0], true);
  scene.add(g);
  rods.push(g);
}

/* --- piston --- */

const pistons = [];
for (let i = 0; i < 4; i++) {
  const g = new THREE.Group();

  // badan piston: skirt bawah, alur ring, dan mahkota cekung
  const body = lathe([
    [0.001, -0.25], [0.3, -0.25], [0.34, -0.21], [0.34, 0.25],
    [0.3, 0.25], [0.26, 0.2], [0.001, 0.19],
  ], M.piston, 32);
  outline(body, LINE, 55);
  g.add(body);

  // dua alur ring gelap
  for (const y of [0.2, 0.08]) {
    const groove = mesh(new THREE.TorusGeometry(0.336, 0.012, 6, 32), M.dark);
    groove.rotation.x = Math.PI / 2;
    groove.position.y = y;
    g.add(groove);
  }

  // tiga ring emas membulat
  for (const y of [0.185, 0.065, -0.055]) {
    const ring = mesh(new THREE.TorusGeometry(0.345, 0.026, 8, 32), M.gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    g.add(ring);
  }

  // pen piston dengan cincin pengunci
  const pin = cylX(0.1, 0.42, M.dark, 16);
  outline(pin, LINE, 45);
  g.add(pin);
  for (const s of [-1, 1]) {
    const clip = mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 20), M.gold);
    clip.rotation.y = Math.PI / 2;
    clip.position.x = s * 0.15;
    g.add(clip);
  }

  g.position.set(XS[i], PIN_Y, 0);
  register(g, 6.6 + i * 0.25, [0, 3, 0], true);
  scene.add(g);
  pistons.push(g);
}

/* --- blok silinder (transparan) + liner merah --- */

const block = box(4.6, BLOCK_TOP - BLOCK_BOT, 1.5, M.block);
block.position.set(0, (BLOCK_TOP + BLOCK_BOT) / 2, 0);
block.castShadow = false;
block.receiveShadow = false;
outline(block, LINE_HI, 20);
register(block, 7.9, [0, 3.5, 0]);
scene.add(block);

for (let i = 0; i < 4; i++) {
  const l = mesh(new THREE.CylinderGeometry(0.41, 0.41, BLOCK_TOP - BLOCK_BOT, 28, 1, true), M.liner);
  l.position.set(XS[i], (BLOCK_TOP + BLOCK_BOT) / 2, 0);
  l.castShadow = false;
  l.receiveShadow = false;
  register(l, 7.9 + i * 0.07, [0, 3.5, 0]);
  scene.add(l);
}

/* --- kepala silinder (transparan) --- */

const head = box(4.6, HEAD_TOP - BLOCK_TOP, 1.5, M.head);
head.position.set(0, (HEAD_TOP + BLOCK_TOP) / 2, 0);
head.castShadow = false;
head.receiveShadow = false;
outline(head, LINE_HI, 20);
register(head, 9.2, [0, 3.5, 0]);
scene.add(head);

/* --- klep + pegas --- */

const valves = [];
for (let i = 0; i < 4; i++) {
  for (const side of [-1, 1]) {
    const col = side < 0 ? M.blue : M.red; // masuk biru, buang merah
    const g = new THREE.Group();

    // klep poppet: payung mekar, pinggang, batang
    const v = lathe([
      [0.001, -0.1], [0.15, -0.1], [0.19, -0.06], [0.18, -0.01],
      [0.13, 0.05], [0.07, 0.1], [0.05, 0.16], [0.05, 0.95], [0.001, 0.95],
    ], col, 24);
    outline(v, LINE, 55);
    g.add(v);

    // alur pengunci (keeper) di ujung atas batang
    const keeper = cylY(0.085, 0.05, M.steelDark, 12);
    keeper.position.y = 0.72;
    outline(keeper, LINE, 45);
    g.add(keeper);

    const spr = spring(0.125, 0.18, 0.6, 4.4, M.gold);
    g.add(spr);

    const cap = cylY(0.13, 0.1, M.steelDark, 16);
    cap.position.y = 0.66;
    outline(cap, LINE, 45);
    g.add(cap);

    g.position.set(XS[i], 4.42, side * 0.3);
    register(g, 10.4 + i * 0.2 + (side > 0 ? 0.1 : 0), [0, 2.5, 0], true);
    scene.add(g);
    valves.push({ g, cyl: i, side, base: g.userData.base.clone() });
  }
}

/* --- camshaft + cuping merah/biru --- */

const cams = [];
for (const side of [-1, 1]) {
  const col = side < 0 ? M.blue : M.red;
  const center = side < 0 ? 0.16 : 0.84;
  const g = new THREE.Group();

  const shaftC = cylX(0.11, 6.6, M.steel, 16);
  outline(shaftC, LINE, 50);
  g.add(shaftC);

  for (const x of [-2.95, 2.95]) {
    const c = cylX(0.15, 0.1, M.gold, 16);
    c.position.x = x;
    outline(c, LINE, 45);
    g.add(c);
  }

  for (let i = 0; i < 4; i++) {
    const lobe = new THREE.Group();
    lobe.rotation.x = (CYCLE0[i] - center) * Math.PI * 2;

    // cuping cam bentuk telur: gabungan lingkaran dasar + cuping
    const sh = new THREE.Shape();
    const R0 = 0.19, RL = 0.15, D = 0.21, N = 56;
    for (let k = 0; k < N; k++) {
      const phi = (k / N) * Math.PI * 2;
      const dx = Math.cos(phi), dy = Math.sin(phi);
      let r = R0;
      const b = -D * dy;
      const disc = b * b - D * D + RL * RL;
      if (disc > 0) {
        const t1 = b + Math.sqrt(disc);
        if (t1 > r) r = t1;
      }
      if (k === 0) sh.moveTo(dx * r, dy * r);
      else sh.lineTo(dx * r, dy * r);
    }
    sh.closePath();
    const lg = new THREE.ExtrudeGeometry(sh, { depth: 0.24, bevelEnabled: false });
    lg.translate(0, 0, -0.12);
    lg.rotateY(Math.PI / 2);
    const lobeMesh = mesh(lg, col);
    outline(lobeMesh, LINE, 60);
    lobe.add(lobeMesh);

    // alur pengunci cuping ke poros
    const key = box(0.26, 0.05, 0.06, M.steelDark);
    key.position.y = 0.2;
    lobe.add(key);

    lobe.position.set(XS[i], 0, 0);
    g.add(lobe);
    cams.push({ g, lobe, cyl: i, side });
  }

  g.position.set(0, CAM_Y, side * 0.3);
  register(g, 11.6 + (side > 0 ? 0.3 : 0), [0, 2.5, 0], true);
  scene.add(g);
}

/* --- gear & rantai timing --- */

function makeSprocket(radius, teeth, spoked) {
  const g = new THREE.Group();
  const hub = cylX(radius * 0.32, 0.28, M.steel, 16);
  outline(hub, LINE, 45);
  g.add(hub);

  if (spoked) {
    const rim = mesh(new THREE.TorusGeometry(radius * 0.84, radius * 0.085, 8, 30), M.gold);
    rim.rotation.y = Math.PI / 2;
    outline(rim, LINE, 45);
    g.add(rim);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      const spoke = box(0.16, radius * 1.55, radius * 0.16, M.gold);
      spoke.rotation.x = a;
      outline(spoke, LINE, 45);
      g.add(spoke);
    }
  } else {
    const disc = cylX(radius * 0.82, 0.22, M.gold, 24);
    outline(disc, LINE, 45);
    g.add(disc);
  }

  const tw = (2 * Math.PI * radius / teeth) * 0.55;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const tooth = box(0.19, 0.16, tw, M.gold);
    tooth.position.set(0, Math.cos(a) * (radius + 0.03), Math.sin(a) * (radius + 0.03));
    tooth.rotation.x = a;
    outline(tooth, LINE, 45);
    g.add(tooth);
  }
  return g;
}

const R_CAM_SPR = 0.66;
const R_CRANK_SPR = 0.33;
const SPR_X = 3.15;

const camSprocket = makeSprocket(R_CAM_SPR, 26, true);
camSprocket.position.set(SPR_X, CAM_Y, 0);
register(camSprocket, 13.0, [2.5, 0, 0], true);
scene.add(camSprocket);

const crankSprocket = makeSprocket(R_CRANK_SPR, 13, false);
crankSprocket.position.set(SPR_X, CRANK_Y, 0);
register(crankSprocket, 12.8, [2.5, 0, 0], true);
scene.add(crankSprocket);

/* jalur rantai: dua busur + dua garis singgung */
const chainCurveObj = (() => {
  const yTop = CAM_Y;
  const yBot = CRANK_Y;
  const d = yTop - yBot;
  const a = (R_CAM_SPR - R_CRANK_SPR) / d;
  const b = Math.sqrt(1 - a * a);
  const tA = Math.atan2(b, -a);
  const pts = [];
  for (let th = 2 * Math.PI - tA; th <= 2 * Math.PI + tA + 1e-6; th += 0.11) {
    pts.push(new THREE.Vector3(SPR_X, yTop + R_CAM_SPR * Math.cos(th), R_CAM_SPR * Math.sin(th)));
  }
  pts.push(new THREE.Vector3(SPR_X, yBot - a * R_CRANK_SPR, b * R_CRANK_SPR));
  for (let th = tA + 0.11; th <= 2 * Math.PI - tA + 1e-6; th += 0.11) {
    pts.push(new THREE.Vector3(SPR_X, yBot + R_CRANK_SPR * Math.cos(th), R_CRANK_SPR * Math.sin(th)));
  }
  return new THREE.CatmullRomCurve3(pts, true, 'centripetal');
})();
const chainLen = chainCurveObj.getLength();
const N_LINKS = 72;
const chain = new THREE.InstancedMesh(
  new THREE.BoxGeometry(0.15, 0.13, 0.155),
  toon(0xffffff),
  N_LINKS,
);
chain.castShadow = true;
chain.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
{
  const cols = [new THREE.Color(0xcdd6e4), new THREE.Color(0x8b98ad)];
  for (let i = 0; i < N_LINKS; i++) chain.setColorAt(i, cols[i % 2]);
  if (chain.instanceColor) chain.instanceColor.needsUpdate = true;
}
chain.visible = false;
scene.add(chain);

const chainDummy = new THREE.Object3D();

/* --- busi --- */

const plugs = [];
for (let i = 0; i < 4; i++) {
  const g = new THREE.Group();

  // ulir & badan logam
  const metal = lathe([
    [0.001, -0.34], [0.055, -0.34], [0.055, -0.24], [0.085, -0.22],
    [0.085, -0.06], [0.001, -0.06],
  ], M.steel, 20);
  outline(metal, LINE, 55);
  g.add(metal);
  for (const y of [-0.31, -0.28]) {
    const thread = mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 18), M.dark);
    thread.rotation.x = Math.PI / 2;
    thread.position.y = y;
    g.add(thread);
  }

  // mur segi enam emas
  const nut = cylY(0.115, 0.13, M.gold, 6);
  nut.position.y = 0.025;
  outline(nut, LINE, 45);
  g.add(nut);

  // isolator keramik berusuk
  const ins = lathe([
    [0.001, 0.09], [0.075, 0.09], [0.095, 0.15], [0.08, 0.19],
    [0.095, 0.24], [0.08, 0.29], [0.095, 0.34], [0.075, 0.42],
    [0.06, 0.5], [0.06, 0.62], [0.001, 0.62],
  ], M.white, 24);
  outline(ins, LINE, 55);
  g.add(ins);

  // terminal atas
  const tip = cylY(0.045, 0.16, M.steel, 12);
  tip.position.y = 0.68;
  outline(tip, LINE, 45);
  g.add(tip);

  g.position.set(XS[i], 4.6, 0);
  register(g, 14.0 + i * 0.15, [0, 3, 0]);
  scene.add(g);
  plugs.push(g);
}

/* --- flywheel (gear besar di kiri) --- */

const flywheel = new THREE.Group();
{
  const hub = cylX(0.24, 0.36, M.steelDark, 20);
  outline(hub, LINE, 45);
  flywheel.add(hub);

  const rim = mesh(new THREE.TorusGeometry(0.95, 0.09, 8, 44), M.steel);
  rim.rotation.y = Math.PI / 2;
  outline(rim, LINE, 45);
  flywheel.add(rim);

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.2;
    const spoke = box(0.2, 1.9, 0.2, M.steel);
    spoke.rotation.x = a;
    outline(spoke, LINE, 45);
    flywheel.add(spoke);
  }

  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const tooth = box(0.28, 0.22, 0.15, M.steelDark);
    tooth.position.set(0, Math.cos(a) * 1.13, Math.sin(a) * 1.13);
    tooth.rotation.x = a;
    outline(tooth, LINE, 50);
    flywheel.add(tooth);
  }
}
flywheel.position.set(-3.02, CRANK_Y, 0);
register(flywheel, 15.2, [-3, 0, 0], true);
scene.add(flywheel);

/* --- pipa masuk (biru) & pipa buang (oranye) --- */

const pipes = new THREE.Group();
{
  const intake = pipe([
    [1.5, 4.9, -0.66], [1.95, 5.05, -0.92], [2.15, 5.7, -1.0], [2.05, 6.3, -1.0],
  ], 0.22, M.blue);
  pipes.add(intake);
  const f1 = mesh(new THREE.TorusGeometry(0.24, 0.05, 8, 24), M.blue);
  f1.rotation.x = Math.PI / 2;
  f1.position.set(2.05, 6.32, -1.0);
  pipes.add(f1);

  const exhaust = pipe([
    [1.45, 4.5, 0.72], [2.05, 4.35, 0.96], [2.32, 3.5, 1.02], [2.36, 2.7, 1.02],
  ], 0.22, M.orange);
  pipes.add(exhaust);
  const f2 = mesh(new THREE.TorusGeometry(0.24, 0.05, 8, 24), M.orange);
  f2.rotation.x = Math.PI / 2;
  f2.position.set(2.36, 2.68, 1.02);
  pipes.add(f2);
}
register(pipes, 16.4, [0, 2.5, 0]);
scene.add(pipes);

/* --- ruang bakar + percikan + partikel campuran --- */

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,235,1)');
  grad.addColorStop(0.25, 'rgba(255,190,90,0.9)');
  grad.addColorStop(0.6, 'rgba(255,110,30,0.35)');
  grad.addColorStop(1, 'rgba(255,80,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const GLOW = glowTexture();

const chambers = [];
const sparks = [];
const charge = [];
for (let i = 0; i < 4; i++) {
  const cm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.33, 0.33, 1, 24, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xff8a2b, transparent: true, opacity: 0, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }),
  );
  cm.position.set(XS[i], 4.2, 0);
  scene.add(cm);
  chambers.push(cm);

  const sp = new THREE.Sprite(new THREE.SpriteMaterial({
    map: GLOW, color: 0xffc477, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  sp.position.set(XS[i], 4.45, 0);
  sp.scale.setScalar(1.2);
  scene.add(sp);
  sparks.push(sp);

  // partikel campuran udara-bensin
  const n = 26;
  const pos = new Float32Array(n * 3);
  const info = [];
  for (let k = 0; k < n; k++) {
    info.push({
      u: Math.random(), ang: Math.random() * Math.PI * 2,
      r: 0.06 + Math.random() * 0.26, w: 0.6 + Math.random() * 1.6,
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xcfe4ff, size: 0.09, transparent: true, opacity: 0,
    depthWrite: false, sizeAttenuation: true,
  });
  const pts = new THREE.Points(geo, mat);
  pts.position.set(XS[i], 0, 0);
  pts.frustumCulled = false;
  scene.add(pts);
  charge.push({ pts, info, n });
}

/* ============================================================
   TIMELINE
   ============================================================ */

const STEPS = [
  { t: 0.6, label: 'BASE PLATE', sub: 'Semua dimulai dari dudukan kayu: tempat mesin berdiri.', anchor: new THREE.Vector3(2.8, 0.6, 1.2) },
  { t: 2.6, label: 'MAIN BEARINGS', sub: 'Bantalan utama memegang poros engkol. Ada lima, biar putarannya stabil.', anchor: new THREE.Vector3(XS[1], 1.5, 0.5) },
  { t: 3.9, label: 'CRANKSHAFT', sub: 'Poros engkol mengubah gerak naik-turun piston jadi putaran.', anchor: new THREE.Vector3(-1.8, 2.2, 0.5) },
  { t: 5.4, label: 'CONNECTING RODS', sub: 'Batang piston menyambung engkol ke piston. Ini penerjemah geraknya.', anchor: new THREE.Vector3(XS[0], 3.2, 0.3) },
  { t: 6.6, label: 'PISTONS', sub: 'Piston naik-turun di dalam silinder, menghisap dan memampatkan campuran.', anchor: new THREE.Vector3(XS[1], 3.0, 0.4) },
  { t: 7.9, label: 'CYLINDER BLOCK', sub: 'Blok silinder: rumah tempat piston bekerja. Dibuat transparan biar kelihatan.', anchor: new THREE.Vector3(2.3, 3.6, 0.8) },
  { t: 9.2, label: 'CYLINDER HEAD', sub: 'Kepala silinder menutup ruang bakar dari atas.', anchor: new THREE.Vector3(2.3, 4.9, 0.8) },
  { t: 10.4, label: 'VALVES & SPRINGS', sub: 'Klep masuk dan klep buang mengatur kapan gas boleh lewat. Pegas mengembalikannya.', anchor: new THREE.Vector3(XS[2] + 0.2, 5.0, 0.3) },
  { t: 11.6, label: 'CAMSHAFT', sub: 'Camshaft menekan klep sesuai urutan. Putarannya setengah putaran engkol.', anchor: new THREE.Vector3(-1.2, 5.6, 0.4) },
  { t: 12.8, label: 'TIMING CHAIN', sub: 'Rantai timing mengikat engkol dan camshaft, supaya klep selalu tepat waktu.', anchor: new THREE.Vector3(3.15, 4.4, 0.45) },
  { t: 14.0, label: 'SPARK PLUGS', sub: 'Busi menyulut campuran bahan bakar di akhir langkah kompresi.', anchor: new THREE.Vector3(XS[3], 5.3, 0.2) },
  { t: 15.2, label: 'FLYWHEEL', sub: 'Flywheel menyimpan tenaga putar, biar mesin tidak tersendat.', anchor: new THREE.Vector3(-3.02, 2.0, 0.6) },
  { t: 16.4, label: 'INTAKE & EXHAUST', sub: 'Pipa biru mengantar campuran, pipa oranye membuang gas sisa.', anchor: new THREE.Vector3(2.0, 5.2, 0.95) },
];

const CUE_IGNITION = 17.6;
const RUN_START = 20.5;
const STROKES = [
  { t: 21.0, name: 'LANGKAH HISAP', sub: 'Piston turun, klep masuk terbuka, campuran udara-bensin terhisap.' },
  { t: 24.0, name: 'LANGKAH KOMPRESI', sub: 'Klep tertutup, piston naik, campuran dimampatkan sampai panas.' },
  { t: 27.0, name: 'LANGKAH BAKAR', sub: 'Busi menyulut. Ledakan mendorong piston turun. Inilah tenaganya.' },
  { t: 30.0, name: 'LANGKAH BUANG', sub: 'Piston naik lagi, klep buang terbuka, gas sisa keluar.' },
  { t: 33.0, name: 'URUTAN BAKAR 1-3-4-2', sub: 'Empat silinder menyala bergiliran, jadi putarannya halus.' },
  { t: 36.0, name: 'MESIN HIDUP', sub: 'Empat langkah, satu putaran, berulang terus-menerus.' },
];
const END_T = 40;
const CTA_T = 37.2;

/* ============================================================
   STATE
   ============================================================ */

let t = 0;
let paused = false;
let last = performance.now();
let recording = false;
let uiHidden = false;
let recorder = null;
let chunks = [];
let theta = 0;

/* ---------- kamera ---------- */

const camTarget = new THREE.Vector3(0, 3.0, 0);
function updateCamera() {
  const build = Math.min(1, t / 18);
  let radius = 22.2 - 1.4 * build;
  let az = 0.9 + 0.1 * Math.sin(t * 0.22);
  let el = 0.3;
  let ty = 3.0 + 0.15 * build;

  if (t > RUN_START) {
    const k = Math.min(1, (t - RUN_START) / 2.0);
    radius = THREE.MathUtils.lerp(radius, 20.4, k);
    az = THREE.MathUtils.lerp(az, 0.58, k);
    el = THREE.MathUtils.lerp(el, 0.27, k);
    ty = THREE.MathUtils.lerp(ty, 3.2, k);
  }
  if (t > 30) {
    const k = Math.min(1, (t - 30) / 6);
    radius = THREE.MathUtils.lerp(radius, 21.4, k);
    az = THREE.MathUtils.lerp(az, 0.95, k);
    el = THREE.MathUtils.lerp(el, 0.3, k);
    ty = THREE.MathUtils.lerp(ty, 3.05, k);
  }

  camTarget.set(0, ty, 0);
  camera.position.set(
    camTarget.x + radius * Math.cos(el) * Math.sin(az),
    camTarget.y + radius * Math.sin(el),
    camTarget.z + radius * Math.cos(el) * Math.cos(az),
  );
  camera.lookAt(camTarget);
}

/* ---------- kecepatan engkol ---------- */

const OMEGA_SLOW = Math.PI / 3;          // 1 siklus 4 langkah = 12 detik
const OMEGA_FAST = (Math.PI * 2) / 0.9;   // mesin hidup: ~1,1 putaran per detik

function speedAt(time) {
  if (time < 21) return 0;
  if (time < 33) return OMEGA_SLOW;
  if (time < 36) return THREE.MathUtils.lerp(OMEGA_SLOW, OMEGA_FAST, (time - 33) / 3);
  return OMEGA_FAST;
}

/* ---------- update ---------- */

function easeOutBack(x) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

// bump halus 0..1 di sekitar center (dalam satuan siklus 0..1)
function windowLift(cycle, center, width) {
  let d = cycle - center;
  if (d > 0.5) d -= 1;
  if (d < -0.5) d += 1;
  const x = Math.abs(d) / width;
  return x >= 1 ? 0 : Math.pow(Math.cos(x * Math.PI / 2), 2);
}

function update(dt) {
  // engkol
  if (!paused) {
    const steps = 4;
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const tt = t + h * i;
      theta += speedAt(tt) * h;
    }
  }
  const thetaDeg = theta;

  // animasi masuk (offset dipakai oleh bagian yang posisinya digerakkan)
  for (const o of entrances) {
    const p = THREE.MathUtils.clamp((t - o.userData.start) / 0.8, 0, 1);
    if (p <= 0) {
      o.visible = false;
      o.userData.off.set(0, 0, 0);
      continue;
    }
    o.visible = true;
    const e = easeOutBack(p);
    o.userData.off.copy(o.userData.from).multiplyScalar(1 - e);
    o.scale.setScalar(0.9 + 0.1 * Math.min(1, p * 2));
    o.position.copy(o.userData.base).add(o.userData.off);
  }

  // piston + batang + klep + ruang bakar
  for (let i = 0; i < 4; i++) {
    const a = thetaDeg + PHASE[i];
    const s = Math.sin(a);
    const pinY = CRANK_Y + R * Math.cos(a) + Math.sqrt(L * L - R * R * s * s);
    const crankPinY = CRANK_Y + R * Math.cos(a);
    const crankPinZ = R * Math.sin(a);
    const dy = pinY - crankPinY;
    const dz = -crankPinZ;

    pistons[i].position.set(XS[i], pinY, 0).add(pistons[i].userData.off);
    rods[i].position.set(XS[i], crankPinY, crankPinZ).add(rods[i].userData.off);
    rods[i].rotation.x = Math.atan2(dz, dy);

    // ruang bakar
    const pistonTop = pinY + 0.25;
    const hgt = Math.max(0.02, BLOCK_TOP - pistonTop);
    chambers[i].scale.y = hgt;
    chambers[i].position.y = pistonTop + hgt / 2;

    // siklus
    const cycle = ((thetaDeg / (Math.PI * 4) + CYCLE0[i]) % 1 + 1) % 1;
    const firing = cycle > 0.5 && cycle < 0.56;
    const glow = firing ? 1 : 0;
    chambers[i].material.opacity = 0.05 + glow * 0.5;
    sparks[i].material.opacity = glow;
    sparks[i].scale.setScalar(1.0 + glow * 0.9);

    // partikel campuran
    const ch = charge[i];
    let vis = 0;
    let hot = 0;
    if (cycle < 0.5) vis = 1;
    else if (cycle < 0.6) { vis = 0.9; hot = 1; }
    const running = t > 21;
    ch.pts.material.opacity = running ? vis * 0.95 : 0;
    ch.pts.material.color.setHex(hot ? 0xffa64d : 0xcfe4ff);
    if (running && vis > 0) {
      const arr = ch.pts.geometry.attributes.position.array;
      const top = pistonTop + 0.1;
      const range = 4.36 - top;
      for (let k = 0; k < ch.n; k++) {
        const q = ch.info[k];
        const ang = q.ang + t * q.w * (hot ? 4.2 : 1.3);
        arr[k * 3] = Math.cos(ang) * q.r;
        arr[k * 3 + 1] = top + q.u * range;
        arr[k * 3 + 2] = Math.sin(ang) * q.r;
      }
      ch.pts.geometry.attributes.position.needsUpdate = true;
    }

    // klep: masuk buka di awal siklus, buang di akhir
    const intakeLift = 0.17 * windowLift(cycle, 0.16, 0.34);
    const exhaustLift = 0.17 * windowLift(cycle, 0.84, 0.34);
    for (const v of valves) {
      if (v.cyl !== i) continue;
      const lift = v.side < 0 ? intakeLift : exhaustLift;
      v.g.position.y = v.base.y - lift + v.g.userData.off.y;
    }
  }

  for (const c of cams) c.g.rotation.x = thetaDeg / 2;
  crank.rotation.x = thetaDeg;
  crankSprocket.rotation.x = thetaDeg;
  camSprocket.rotation.x = thetaDeg / 2;
  flywheel.rotation.x = thetaDeg;

  // rantai
  chain.visible = t >= 13.0;
  if (chain.visible) {
    const phase = (thetaDeg * R_CRANK_SPR) / chainLen;
    for (let i = 0; i < N_LINKS; i++) {
      let u = (i / N_LINKS + phase) % 1;
      if (u < 0) u += 1;
      const p = chainCurveObj.getPointAt(u);
      const tan = chainCurveObj.getTangentAt(u);
      chainDummy.position.copy(p);
      chainDummy.rotation.set(Math.atan2(-tan.y, tan.z), 0, 0);
      chainDummy.scale.setScalar(1);
      chainDummy.updateMatrix();
      chain.setMatrixAt(i, chainDummy.matrix);
    }
    chain.instanceMatrix.needsUpdate = true;
  }
}

/* ============================================================
   OVERLAY 2D
   ============================================================ */

const PIXEL = '"Press Start 2P", monospace';
const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const TITLE_LINES = ['BUILD A', 'CAR ENGINE', 'FROM SCRATCH'];
const TITLE_TOTAL = TITLE_LINES.join('').length;

const tmpV = new THREE.Vector3();
function project(p) {
  tmpV.copy(p).project(camera);
  return {
    x: (tmpV.x * 0.5 + 0.5) * W,
    y: (-tmpV.y * 0.5 + 0.5) * H,
    ok: tmpV.z < 1,
  };
}

function drawTitle() {
  const cardX = 66;
  const cardY = 96;
  const cardW = 588;
  const cardH = 256;

  const collapse = THREE.MathUtils.clamp((t - 3.4) / 0.9, 0, 1);
  const scale = 1 - 0.45 * collapse;
  const alpha = 1 - collapse;

  if (t < 0.15 || alpha <= 0.01) return;

  const shiftY = -46 * collapse;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cardX, cardY + shiftY);
  ctx.scale(scale, scale);
  ctx.translate(-cardX, -cardY);

  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 5;
  ctx.strokeRect(cardX + 5, cardY + 5, cardW - 10, cardH - 10);
  ctx.strokeStyle = 'rgba(90,74,122,0.9)';
  ctx.lineWidth = 2;
  ctx.strokeRect(cardX + 15, cardY + 15, cardW - 30, cardH - 30);

  const shown = Math.max(0, Math.min(TITLE_TOTAL, Math.floor((t - 0.15) * 16)));
  if (shown <= 0) {
    ctx.restore();
    return;
  }
  let used = 0;
  const rows = [
    { size: 38, color: '#f2ead8', y: cardY + 92 },
    { size: 52, color: '#ff9a3c', y: cardY + 164 },
    { size: 22, color: '#b9aed6', y: cardY + 222 },
  ];
  ctx.textBaseline = 'alphabetic';
  for (let i = 0; i < TITLE_LINES.length; i++) {
    const line = TITLE_LINES[i];
    const take = Math.max(0, Math.min(line.length, shown - used));
    used += line.length;
    const r = rows[i];
    ctx.font = `${r.size}px ${PIXEL}`;
    ctx.fillStyle = r.color;
    const text = line.slice(0, take);
    ctx.fillText(text, cardX + 44, r.y);
    if (take < line.length && take > 0) {
      const w = ctx.measureText(text).width;
      ctx.fillRect(cardX + 44 + w + 4, r.y - r.size * 0.75, r.size * 0.5, r.size * 0.85);
    }
  }
  ctx.restore();
}

function drawLabel(text, anchor, alpha) {
  if (alpha <= 0) return;
  const p = project(anchor);
  if (!p.ok) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `16px ${PIXEL}`;
  const tw = ctx.measureText(text).width;
  const padX = 14;
  const boxW = tw + padX * 2;
  const boxH = 44;

  let bx = p.x + 70;
  let by = p.y - 96;
  if (bx + boxW > W - 22) bx = p.x - 70 - boxW;
  bx = Math.max(18, Math.min(W - 18 - boxW, bx));
  by = Math.max(t < 4.4 ? 430 : 170, Math.min(H - 360, by));

  // garis penunjuk
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(bx + (bx > p.x ? 0 : boxW), by + boxH / 2);
  ctx.stroke();

  ctx.fillStyle = '#ff9a3c';
  ctx.beginPath();
  ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a1e14';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(bx, by, boxW, boxH);
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 3;
  ctx.strokeRect(bx, by, boxW, boxH);
  ctx.strokeStyle = 'rgba(90,74,122,0.85)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx + 5, by + 5, boxW - 10, boxH - 10);

  ctx.fillStyle = '#fff6e8';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, by + boxH / 2 + 1);
  ctx.restore();
}

function wrap(text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawSubtitle(text, alpha) {
  if (alpha <= 0 || !text) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `700 31px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = wrap(text, W - 96);
  const lh = 40;
  const baseY = H - 150 - (lines.length - 1) * lh;   // di bawah mesin, tidak menutupi komponen
  ctx.lineWidth = 9;
  ctx.strokeStyle = 'rgba(0,0,0,0.9)';
  ctx.lineJoin = 'round';
  for (let i = 0; i < lines.length; i++) {
    ctx.strokeText(lines[i], W / 2, baseY + i * lh);
  }
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], W / 2, baseY + i * lh);
  }
  ctx.restore();
}

const CHAPTER_TAGS = [
  { t: 21.0, label: 'HISAP' },
  { t: 24.0, label: 'KOMPRESI' },
  { t: 27.0, label: 'BAKAR' },
  { t: 30.0, label: 'BUANG' },
  { t: 33.0, label: 'URUTAN' },
  { t: 36.0, label: 'HIDUP' },
];

function activeChapter() {
  let idx = -1;
  for (let i = 0; i < CHAPTER_TAGS.length; i++) {
    if (t >= CHAPTER_TAGS[i].t) idx = i;
  }
  return idx;
}

function drawChapterChip() {
  const idx = activeChapter();
  if (idx < 0 || t > 36.6) return;
  const gap = 8;
  ctx.save();
  ctx.font = `11px ${PIXEL}`;
  const padX = 10;
  const widths = CHAPTER_TAGS.map((c) => ctx.measureText(c.label).width + padX * 2);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (CHAPTER_TAGS.length - 1);
  const h = 32;
  let x = (W - total) / 2;
  const y = 96;

  for (let i = 0; i < CHAPTER_TAGS.length; i++) {
    const on = i === idx;
    ctx.fillStyle = on ? '#ff9a3c' : 'rgba(13,10,28,0.78)';
    ctx.fillRect(x, y, widths[i], h);
    ctx.strokeStyle = on ? '#ffe0a8' : 'rgba(224,160,64,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, widths[i], h);
    ctx.fillStyle = on ? '#1a1225' : 'rgba(244,239,226,0.7)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(CHAPTER_TAGS[i].label, x + padX, y + h / 2 + 1);
    x += widths[i] + gap;
  }
  ctx.restore();
}

function drawProgress() {
  const p = THREE.MathUtils.clamp(t / END_T, 0, 1);
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(0, H - 5, W, 5);
  ctx.fillStyle = '#ff9a3c';
  ctx.fillRect(0, H - 5, W * p, 5);
  ctx.restore();
}

let vignette = null;
function drawVignette() {
  if (!vignette) {
    vignette = document.createElement('canvas');
    vignette.width = W;
    vignette.height = H;
    const g = vignette.getContext('2d');
    const grad = g.createRadialGradient(W / 2, H * 0.45, H * 0.22, W / 2, H * 0.45, H * 0.78);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(8,5,18,0.55)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
  }
  ctx.drawImage(vignette, 0, 0);
}

function drawOverlay() {
  drawVignette();
  drawTitle();
  drawChapterChip();
  drawProgress();

  // label + subtitle per langkah
  for (let i = 0; i < STEPS.length; i++) {
    const s = STEPS[i];
    const next = i + 1 < STEPS.length ? STEPS[i + 1].t : CUE_IGNITION;
    if (t < s.t) continue;
    const a = Math.min(1, (t - s.t) / 0.35) * Math.min(1, Math.max(0, (next - t) / 0.3));
    drawLabel(s.label, s.anchor, a);
    drawSubtitle(s.sub, a);
  }

  // narasi per langkah kerja mesin
  for (let i = 0; i < STROKES.length; i++) {
    const s = STROKES[i];
    const next = i + 1 < STROKES.length ? STROKES[i + 1].t : CTA_T - 0.1;
    if (t < s.t) continue;
    const a = Math.min(1, (t - s.t) / 0.35) * Math.min(1, Math.max(0, (next - t) / 0.3));
    drawSubtitle(s.sub, a);
  }

  // percikan "IGNITION"
  if (t > CUE_IGNITION && t < CUE_IGNITION + 2.4) {
    const a = Math.min(1, (t - CUE_IGNITION) / 0.2) * Math.min(1, (CUE_IGNITION + 2.4 - t) / 0.4);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.font = `34px ${PIXEL}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = 'IGNITION';
    const tw = ctx.measureText(label).width;
    const bx = W / 2 - tw / 2 - 26;
    const by = H - 300 - 34;
    ctx.fillStyle = '#0d0a1c';
    ctx.fillRect(bx, by, tw + 52, 68);
    ctx.strokeStyle = '#e0a040';
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, tw + 52, 68);
    ctx.fillStyle = '#ffb347';
    ctx.shadowColor = '#ff5a1f';
    ctx.shadowBlur = 24;
    ctx.fillText(label, W / 2, H - 300);
    ctx.restore();
  }

  drawCta();

  // fade akhir
  if (t > END_T - 1.2) {
    const a = Math.min(1, (t - (END_T - 1.2)) / 1.2);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}

function drawCta() {
  const start = 37.2;
  if (t < start) return;
  const a = Math.min(1, (t - start) / 0.8) * Math.min(1, Math.max(0, (END_T + 0.1 - t) / 0.6));
  if (a <= 0) return;

  ctx.save();
  ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(6,4,14,0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = a;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const y = H * 0.46;
  const l1 = 'BUILD YOURS';
  const l2 = 'satu file HTML, tanpa Blender';
  ctx.font = `28px ${PIXEL}`;
  const w1 = ctx.measureText(l1).width;
  ctx.font = `600 24px ${SANS}`;
  const w2 = ctx.measureText(l2).width;
  const boxW = Math.max(w1, w2) + 56;
  const boxH = 124;
  const bx = W / 2 - boxW / 2;
  const by = y - 46;

  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(bx, by, boxW, boxH);
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 3;
  ctx.strokeRect(bx, by, boxW, boxH);
  ctx.strokeStyle = 'rgba(90,74,122,0.85)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx + 6, by + 6, boxW - 12, boxH - 12);

  ctx.font = `28px ${PIXEL}`;
  ctx.fillStyle = '#f2ead8';
  ctx.shadowColor = '#ff5a1f';
  ctx.shadowBlur = 16;
  ctx.fillText(l1, W / 2, y);
  ctx.shadowBlur = 0;
  ctx.font = `600 24px ${SANS}`;
  ctx.fillStyle = 'rgba(244,239,226,0.82)';
  ctx.fillText(l2, W / 2, y + 46);
  ctx.restore();
}

/* ============================================================
   LOOP
   ============================================================ */

function renderOnce() {
  update(0);
  updateCamera();
  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  drawOverlay();
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  if (!paused) {
    t += dt;
  }

  update(dt);
  updateCamera();

  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  drawOverlay();

  if (t >= END_T) {
    if (recording) stopRecording();
    paused = true;
  }

  requestAnimationFrame(frame);
}

/* ============================================================
   KONTROL
   ============================================================ */

const btnRestart = document.getElementById('btnRestart');
const btnPause = document.getElementById('btnPause');
const btnRec = document.getElementById('btnRec');
const resultEl = document.getElementById('result');
const resultVideo = document.getElementById('resultVideo');
const dlEl = document.getElementById('dl');
const openVideoEl = document.getElementById('openVideo');
const shareBtn = document.getElementById('shareBtn');
const copyLinkBtn = document.getElementById('copyLink');
const linkNote = document.getElementById('linkNote');
const closeResult = document.getElementById('closeResult');

function restart() {
  t = 0;
  theta = 0;
  paused = false;
  btnPause.textContent = 'Jeda';
  for (const o of entrances) {
    o.visible = false;
    o.userData.off.set(0, 0, 0);
    o.position.copy(o.userData.base).add(o.userData.from);
  }
  chain.visible = false;
}

btnRestart.addEventListener('click', () => {
  if (recording) return;
  restart();
});

btnPause.addEventListener('click', () => {
  paused = !paused;
  btnPause.textContent = paused ? 'Lanjut' : 'Jeda';
});

function pickMime() {
  const list = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
  ];
  for (const m of list) {
    if (window.MediaRecorder && MediaRecorder.isTypeSupported(m)) return m;
  }
  return '';
}

function startRecording() {
  if (!view.captureStream || !window.MediaRecorder) {
    statusEl.textContent = 'Browser ini tidak mendukung perekaman. Pakai Rekam Layar iPhone.';
    setTimeout(() => { statusEl.textContent = ''; }, 4000);
    return;
  }
  const mime = pickMime();
  if (!mime) {
    statusEl.textContent = 'Format rekaman tidak didukung di sini.';
    setTimeout(() => { statusEl.textContent = ''; }, 4000);
    return;
  }
  chunks = [];
  uiHidden = true;
  document.getElementById('controls').style.visibility = 'hidden';
  const stream = view.captureStream(30);
  recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 });
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size) chunks.push(e.data);
  };
  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: mime.split(';')[0] });
    lastBlob = blob;
    const url = URL.createObjectURL(blob);
    const ext = mime.includes('mp4') ? 'mp4' : 'webm';
    resultVideo.src = url;
    dlEl.href = url;
    dlEl.download = `mesin-mobil.${ext}`;
    dlEl.textContent = 'Unduh video';
    openVideoEl.href = url;
    openVideoEl.removeAttribute('target');
    openVideoEl.hidden = false;
    shareBtn.hidden = false;
    copyLinkBtn.hidden = true;
    linkNote.textContent = 'Video siap. Tekan "Bagikan / Simpan" untuk menyimpan ke Foto atau Files. Kalau tombol Unduh tidak jalan, buka di tab baru lalu Bagikan → Simpan Video.';
    resultEl.hidden = false;
    recording = false;
    btnRec.classList.remove('on');
    btnRec.textContent = 'Rekam';
    statusEl.textContent = '';
    if (uiHidden) { document.getElementById('controls').style.visibility = ''; uiHidden = false; }
    uploadVideo(blob, ext);
  };
  restart();
  recorder.start();
  recording = true;
  btnRec.classList.add('on');
  btnRec.textContent = 'Stop';
  statusEl.textContent = 'Merekam…';
}

function stopRecording() {
  if (recorder && recorder.state !== 'inactive') recorder.stop();
}

/* unggah hasil rekaman ke server supaya dapat link unduh */
let uploadedUrl = '';
let lastBlob = null;

async function uploadVideo(blob, ext) {
  uploadedUrl = '';
  try {
    const res = await fetch('/api/video', {
      method: 'POST',
      headers: { 'content-type': blob.type || (ext === 'webm' ? 'video/webm' : 'video/mp4') },
      body: blob,
    });
    if (!res.ok) throw new Error('upload gagal');
    const type = res.headers.get('content-type') || '';
    if (!type.includes('json')) throw new Error('bukan server');
    const info = await res.json();
    uploadedUrl = location.origin + info.url;
    dlEl.href = info.dl;
    dlEl.removeAttribute('download');
    dlEl.textContent = 'Unduh video (link)';
    openVideoEl.href = info.url;
    openVideoEl.setAttribute('target', '_blank');
    copyLinkBtn.hidden = false;
    linkNote.textContent = 'Link unduh siap. Kalau tombol Unduh tidak menyimpan, pakai "Buka di tab baru" lalu Bagikan → Simpan Video, atau "Bagikan / Simpan". Link berlaku selama server belum restart.';
  } catch (e) {
    // server tidak aktif (mis. pratinjau statis): tetap pakai blob
    dlEl.href = URL.createObjectURL(blob);
    dlEl.download = `mesin-mobil.${ext}`;
    dlEl.textContent = 'Unduh video';
    openVideoEl.href = dlEl.href;
    openVideoEl.hidden = false;
    copyLinkBtn.hidden = true;
  }
}

shareBtn.addEventListener('click', async () => {
  if (!lastBlob) return;
  const ext = lastBlob.type.includes('webm') ? 'webm' : 'mp4';
  const file = new File([lastBlob], `mesin-mobil.${ext}`, { type: lastBlob.type || 'video/mp4' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Mesin Mobil 3D' });
      return;
    }
  } catch (e) {
    /* dibatalkan pengguna */
  }
  if (uploadedUrl) window.open(uploadedUrl, '_blank');
  else window.open(openVideoEl.href, '_blank');
});

copyLinkBtn.addEventListener('click', async () => {
  if (!uploadedUrl) return;
  try {
    await navigator.clipboard.writeText(uploadedUrl);
    copyLinkBtn.textContent = 'Tersalin';
    setTimeout(() => { copyLinkBtn.textContent = 'Salin link'; }, 1500);
  } catch (e) {
    linkNote.textContent = uploadedUrl;
  }
});

btnRec.addEventListener('click', () => {
  if (recording) {
    stopRecording();
    return;
  }
  startRecording();
});

closeResult.addEventListener('click', () => {
  resultEl.hidden = true;
  resultVideo.pause();
});

/* ============================================================
   MULAI
   ============================================================ */

// hook pemeriksaan: window.__engine(19) -> posisi tiap komponen pada detik itu
window.__engine = (time) => {
  const target = Math.min(Math.max(0, time ?? t), END_T - 0.2);
  t = 0;
  theta = 0;
  const step = 1 / 60;
  for (let s = 0; s < target; s += step) {
    t = s;
    const h = step / 4;
    for (let k = 0; k < 4; k++) theta += speedAt(s + h * k) * h;
    update(step);
  }
  t = target;
  update(0);
  renderOnce();
  const p = (o) => {
    const v = new THREE.Vector3();
    o.getWorldPosition(v);
    return [Math.round(v.x * 100) / 100, Math.round(v.y * 100) / 100, Math.round(v.z * 100) / 100];
  };
  return {
    t: Math.round(t * 100) / 100,
    basePlate: p(basePlate),
    bear0: p(bearings[0]),
    crank: p(crank),
    rod0: p(rods[0]),
    piston0: p(pistons[0]),
    block: p(block),
    head: p(head),
    valve0: p(valves[0].g),
    cam0: p(cams[0].g),
    camSprocket: p(camSprocket),
    crankSprocket: p(crankSprocket),
    chain: p(chain),
    plug0: p(plugs[0]),
    flywheel: p(flywheel),
    pipes: p(pipes),
  };
};

async function boot() {
  try {
    await document.fonts.load(`16px "Press Start 2P"`);
    await document.fonts.ready;
  } catch (e) {
    /* font gagal dimuat: tetap jalan dengan monospace */
  }
  statusEl.textContent = '';
  restart();

  // ?t=18 untuk melompat ke detik tertentu (berguna saat memeriksa hasil)
  const jump = parseFloat(new URLSearchParams(location.search).get('t'));
  if (Number.isFinite(jump) && jump > 0) {
    const target = Math.min(jump, END_T - 0.2);
    const step = 1 / 60;
    for (let s = 0; s < target; s += step) {
      t = s;
      const h = step / 4;
      for (let k = 0; k < 4; k++) theta += speedAt(s + h * k) * h;
      update(step);
    }
    t = target;
    renderOnce();
  }

  last = performance.now();
  requestAnimationFrame(frame);
}

boot();
