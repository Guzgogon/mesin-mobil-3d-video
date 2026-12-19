import * as THREE from 'three';

/* ============================================================
   BUILD AN EXCAVATOR FROM SCRATCH — 56 DETIK
   0–17.6 rakit mesin · 17.6–20.5 nyala · 20.5–30 jalan
   30–40 bodi excavator muncul, mesin masuk ke rumah mesin
   40–50 excavator bekerja · 50–56 CTA
   Mengikuti SKILL.md + INSTALASI.md.
   ============================================================ */

const W = 720;
const H = 1280;
const END_T = 56;

/* timeline */
const BUILD_END = 17.6;
const IGNITE = 17.6;
const RUN_START = 20.5;
const RUN_END = 30.0;
const BODY_IN = 30.0;
const MOVE_T = 34.0;
const MOVE_DUR = 4.0;
const LAND_T = 38.0;
const CLOSE_DUR = 2.0;
const WORK_T = 40.0;
const WORK_END = 50.0;
const CTA_T = 50.0;

const view = document.getElementById('view');
view.width = W;
view.height = H;
const ctx = view.getContext('2d', { alpha: false });
const statusEl = document.getElementById('status');

/* ---------- renderer ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x130d26);
scene.fog = new THREE.Fog(0x130d26, 38, 80);
const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 260);

/* ---------- cahaya ---------- */
scene.add(new THREE.HemisphereLight(0xbcd0ff, 0x2a1c3e, 1.05));
const key = new THREE.DirectionalLight(0xfff2df, 1.9);
key.position.set(10, 20, 14);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -18;
key.shadow.camera.right = 18;
key.shadow.camera.top = 22;
key.shadow.camera.bottom = -8;
key.shadow.camera.near = 1;
key.shadow.camera.far = 90;
key.shadow.bias = -0.001;
scene.add(key);
const rim = new THREE.DirectionalLight(0x8aa6ff, 0.85);
rim.position.set(-10, 12, -12);
scene.add(rim);
const fill = new THREE.DirectionalLight(0xffb27a, 0.45);
fill.position.set(4, 5, 14);
scene.add(fill);

/* ---------- bahan toon ---------- */
function gradientMap(steps) {
  const data = new Uint8Array(steps);
  for (let i = 0; i < steps; i++) data[i] = Math.round(255 * (i / (steps - 1)));
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RedFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}
const GRAD = gradientMap(4);
const toon = (color, opts = {}) => new THREE.MeshToonMaterial({ color, gradientMap: GRAD, ...opts });

const C = {
  floor: 0x1a1230,
  wood: 0xc4713c, woodD: 0x9c552c, woodDeep: 0x6d3a20,
  gold: 0xe2b24a, goldD: 0xb98632,
  steel: 0x93a3bd, steelD: 0x6f7e97, steelL: 0xc6d0e0,
  piston: 0xcbd4e2, red: 0xd6503e, blue: 0x3f78d8, orange: 0xc9762f,
  white: 0xeef2f8, dark: 0x3f4a5e, line: 0x0d0a1a,
};
const M = {
  wood: toon(C.wood), woodD: toon(C.woodD), woodDeep: toon(C.woodDeep),
  gold: toon(C.gold), goldD: toon(C.goldD),
  steel: toon(C.steel), steelD: toon(C.steelD), steelL: toon(C.steelL),
  piston: toon(C.piston), red: toon(C.red), blue: toon(C.blue), orange: toon(C.orange),
  white: toon(C.white), dark: toon(C.dark),
  glass: toon(0x9fd8f0, { transparent: true, opacity: 0.42, depthWrite: false }),
  block: toon(C.steel, { transparent: true, opacity: 0.28, depthWrite: false }),
  head: toon(C.steelL, { transparent: true, opacity: 0.34, depthWrite: false }),
  lamp: toon(0xfff2c0),
  lampHi: toon(0xffe8a0),
};
const LINE = new THREE.LineBasicMaterial({ color: C.line });
const LINE_HI = new THREE.LineBasicMaterial({ color: 0xbcd2ff, transparent: true, opacity: 0.55 });

function mesh(geo, mat, parent, cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  if (parent) parent.add(m);
  return m;
}
function outline(m, mat = LINE, thresh = 35) {
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, thresh), mat));
  return m;
}
function box(w, h, d, mat, parent, x = 0, y = 0, z = 0, edge = LINE) {
  const m = mesh(new THREE.BoxGeometry(w, h, d), mat, parent);
  if (edge) outline(m, edge, 30);
  m.position.set(x, y, z);
  return m;
}
function cylX(r, len, mat, parent, x = 0, y = 0, z = 0, seg = 24, edge = LINE) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.rotateZ(Math.PI / 2);
  const m = mesh(g, mat, parent);
  if (edge) outline(m, edge, 30);
  m.position.set(x, y, z);
  return m;
}
function cylY(r, h, mat, parent, x = 0, y = 0, z = 0, seg = 24, edge = LINE) {
  const m = mesh(new THREE.CylinderGeometry(r, r, h, seg), mat, parent);
  if (edge) outline(m, edge, 30);
  m.position.set(x, y, z);
  return m;
}
function cylZ(r, len, mat, parent, x = 0, y = 0, z = 0, seg = 24, edge = LINE) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.rotateX(Math.PI / 2);
  const m = mesh(g, mat, parent);
  if (edge) outline(m, edge, 30);
  m.position.set(x, y, z);
  return m;
}
function sph(r, mat, parent, x = 0, y = 0, z = 0, edge = LINE) {
  const m = mesh(new THREE.SphereGeometry(r, 18, 14), mat, parent);
  if (edge) outline(m, edge, 30);
  m.position.set(x, y, z);
  return m;
}

/* ---------- latar ---------- */
const floor = mesh(new THREE.PlaneGeometry(240, 240), toon(C.floor), scene, false, true);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.28;

const grid = new THREE.GridHelper(180, 90, 0x7a63b8, 0x3b2d64);
grid.position.y = -0.27;
grid.material.transparent = true;
grid.material.opacity = 0.45;
grid.material.depthWrite = false;
scene.add(grid);

{
  const ringMat = (op) => new THREE.MeshBasicMaterial({ color: 0x9a6238, transparent: true, opacity: op, side: THREE.DoubleSide });
  for (const [r, op] of [[6.4, 0.7], [8.2, 0.4], [10.4, 0.22]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.06, 128), ringMat(op));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.006;
    scene.add(ring);
  }
  const tickMat = new THREE.MeshBasicMaterial({ color: 0x9a6238, transparent: true, opacity: 0.7 });
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const len = i % 6 === 0 ? 0.55 : 0.28;
    const tk = new THREE.Mesh(new THREE.PlaneGeometry(0.06, len), tickMat);
    const r = 6.9 + len / 2;
    tk.position.set(Math.cos(a) * r, 0.007, Math.sin(a) * r);
    tk.rotation.x = -Math.PI / 2;
    tk.rotation.z = Math.PI / 2 - a;
    scene.add(tk);
  }
}

/* ============================================================
   MESIN (11 komponen, 4 silinder)
   ============================================================ */
const engineRoot = new THREE.Group();
scene.add(engineRoot);

const XS = [-1.35, -0.45, 0.45, 1.35];
const CRANK_Y = 1.4;
const R = 0.55;
const ROD_L = 0.78;
const BLOCK_TOP = 2.9;
const HEAD_TOP = 3.35;
const CAM_Y = 3.98;
const SPR_X = 2.35;

let theta = 0;
let t = 0;
let paused = false;
let last = performance.now();
let recording = false;
let recorder = null;
let chunks = [];
let lastBlob = null;
let lastUrl = '';
let landed = false;
let uiHidden = false;

const PHASE = [0, Math.PI, Math.PI, 0];
const CYCLE0 = [0.5, 0.75, 0.25, 0.0];

const entrances = [];
function reg(obj, start, from = [0, 3, 0], driven = false) {
  obj.userData.base = obj.position.clone();
  obj.userData.start = start;
  obj.userData.from = new THREE.Vector3(from[0], from[1], from[2]);
  obj.userData.off = new THREE.Vector3(0, 0, 0);
  obj.userData.driven = driven;
  obj.position.add(obj.userData.from);
  obj.scale.setScalar(0.9);
  obj.visible = false;
  entrances.push(obj);
  return obj;
}
function easeOutBack(x) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/* alas kayu + mesin */
const basePlate = new THREE.Group();
{
  box(4.2, 0.18, 2.5, M.wood, basePlate, 0, -0.09, 0);
  box(4.4, 0.06, 2.7, M.woodDeep, basePlate, 0, -0.21, 0);
  for (const x of [-1.95, 1.95]) {
    const trim = box(0.1, 0.2, 2.5, M.gold, basePlate, x, -0.09, 0);
    outline(trim, LINE, 30);
  }
}
reg(basePlate, 0.6, [0, 2.4, 0]);
engineRoot.add(basePlate);

/* engkol + flywheel */
const crank = new THREE.Group();
crank.position.set(0, CRANK_Y, 0);
{
  cylX(0.14, 3.5, M.steelD, crank, 0, 0, 0, 26);
  for (const x of [-0.9, -0.3, 0.3, 0.9]) {
    const w = cylX(0.82, 0.2, M.steel, crank, x, 0, 0, 26);
    box(0.34, 0.3, 0.3, M.steelD, crank, x, R, 0).rotation.x = Math.PI / 4;
  }
  const fly = cylX(0.95, 0.22, M.goldD, crank, -1.85, 0, 0, 48);
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2;
    const tooth = box(0.2, 0.16, 0.12, M.steelD, crank, -1.85, Math.cos(a) * 1.0, Math.sin(a) * 1.0);
    tooth.rotation.x = a;
    tooth.castShadow = false;
  }
  outline(fly, LINE, 30);
}
reg(crank, 2.2, [0, 4.2, 0], true);
engineRoot.add(crank);

/* satu silinder (mesin digambar 1 silinder agar pas masuk ke rumah excavator) */
const rod = new THREE.Group();
rod.position.set(0, CRANK_Y, 0);
box(0.18, ROD_L - 0.16, 0.2, M.steel, rod, 0, ROD_L / 2, 0);
const bigEnd = mesh(new THREE.TorusGeometry(0.26, 0.07, 8, 24), M.gold, rod);
bigEnd.rotation.y = Math.PI / 2;
const smallEnd = mesh(new THREE.TorusGeometry(0.16, 0.055, 8, 24), M.goldD, rod);
smallEnd.position.y = ROD_L;
smallEnd.rotation.y = Math.PI / 2;
reg(rod, 4.2, [0, 3.4, 0], true);
engineRoot.add(rod);

const piston = new THREE.Group();
piston.position.set(0, CRANK_Y + R + 0.4, 0);
cylY(0.44, 0.72, M.piston, piston, 0, 0.26, 0, 26);
cylY(0.46, 0.07, M.steelL, piston, 0, 0.64, 0, 26);
for (const y of [0.44, 0.32]) {
  const ring = mesh(new THREE.TorusGeometry(0.45, 0.03, 6, 26), M.goldD, piston);
  ring.position.y = y;
  ring.rotation.x = Math.PI / 2;
}
cylX(0.1, 0.85, M.steelD, piston, 0, 0.05, 0, 12);
reg(piston, 5.8, [0, 2.8, 0], true);
engineRoot.add(piston);

const PLIST = [rod];
const PISTON = [piston];

/* blok & kepala silinder transparan */
const block = box(1.65, 1.4, 1.25, M.block, engineRoot, 0, CRANK_Y + 0.7, 0, LINE_HI);
block.castShadow = false;
reg(block, 7.4, [0, 3.0, 0]);
engineRoot.add(block);
const liner = mesh(new THREE.CylinderGeometry(0.47, 0.47, 1.3, 24, 1, true), M.block, engineRoot);
liner.position.set(0, CRANK_Y + 0.75, 0);
liner.castShadow = false;
reg(liner, 7.4, [0, 3.0, 0]);
engineRoot.add(liner);

const head = box(1.72, 0.34, 1.28, M.head, engineRoot, 0, HEAD_TOP, 0, LINE_HI);
head.castShadow = false;
reg(head, 8.8, [0, 3.0, 0]);
engineRoot.add(head);

/* satu klep masuk (belakang) & satu klep buang (depan) + camshaft */
const valves = [];
const cams = [];
for (const side of [-1, 1]) {
  const cam = new THREE.Group();
  cam.position.set(0, CAM_Y, side * 0.32);
  cylX(0.09, 3.0, M.steelD, cam, 0, 0, 0, 20);
  const lobe = cylX(0.19, 0.14, M.goldD, cam, 0.12, 0.06, 0, 18);
  reg(cam, 10.2 + (side > 0 ? 0.2 : 0), [0, 2.6, 0], true);
  engineRoot.add(cam);
  cams.push(cam);

  const v = new THREE.Group();
  v.position.set(0.12, 3.68, side * 0.32);
  cylY(0.055, 0.56, M.steelD, v, 0, 0, 0, 12);
  cylY(0.15, 0.07, M.goldD, v, 0, -0.3, 0, 16);
  for (let s = 0; s < 3; s++) {
    const spring = mesh(new THREE.TorusGeometry(0.1, 0.024, 5, 16), M.steel, v);
    spring.position.y = 0.08 + s * 0.08;
    spring.rotation.x = Math.PI / 2;
  }
  reg(v, 9.4 + (side > 0 ? 0.2 : 0), [0, 2.4, 0], true);
  engineRoot.add(v);
  valves.push({ g: v, side });
}

/* timing chain: 2 sprocket + 24 link */
function makeSprocket(radius, teeth, mat) {
  const g = new THREE.Group();
  const disc = cylX(radius, 0.16, mat, g, 0, 0, 0, 28);
  outline(disc, LINE, 30);
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const tooth = box(0.16, 0.12, 0.1, mat, g, 0, Math.cos(a) * (radius + 0.05), Math.sin(a) * (radius + 0.05));
    tooth.rotation.x = a;
    tooth.castShadow = false;
  }
  return g;
}
/* Timing chain: loop 2 sprocket (cam atas, crank bawah). */
const camSprocket = makeSprocket(0.6, 24, M.gold);
camSprocket.position.set(SPR_X, CAM_Y, 0);
reg(camSprocket, 11.6, [2.4, 0, 0], true);
engineRoot.add(camSprocket);
const crankSprocket = makeSprocket(0.3, 12, M.goldD);
crankSprocket.position.set(SPR_X, CRANK_Y, 0);
reg(crankSprocket, 11.6, [2.4, 0, 0], true);
engineRoot.add(crankSprocket);

const chainCurve = (() => {
  const P = [];
  const top = CAM_Y;
  const bot = CRANK_Y;
  const rTop = 0.6;
  const rBot = 0.3;
  const segA = 10;
  const segS = 12;
  // busur atas: kiri → kanan (z -rTop → +rTop, lewat y maks)
  for (let i = 0; i <= segA; i++) {
    const a = Math.PI - (i / segA) * Math.PI;
    P.push(new THREE.Vector3(SPR_X, top + Math.sin(a) * rTop, Math.cos(a) * rTop));
  }
  // sisi kanan turun: z = +rTop → +rBot
  for (let i = 1; i < segS; i++) {
    const k = i / segS;
    P.push(new THREE.Vector3(SPR_X, top + (bot - top) * k, rTop + (rBot - rTop) * k));
  }
  // busur bawah: kanan → kiri (z +rBot → -rBot, lewat y min)
  for (let i = 0; i <= segA; i++) {
    const a = (i / segA) * Math.PI;
    P.push(new THREE.Vector3(SPR_X, bot - Math.sin(a) * rBot, Math.cos(a) * rBot));
  }
  // sisi kiri naik: z = -rBot → -rTop
  for (let i = 1; i < segS; i++) {
    const k = i / segS;
    P.push(new THREE.Vector3(SPR_X, bot + (top - bot) * k, -(rBot + (rTop - rBot) * k)));
  }
  return new THREE.CatmullRomCurve3(P, true, 'catmullrom', 0.2);
})();

const N_LINKS = 30;
const chain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.22, 0.18), M.steelD, N_LINKS);
chain.castShadow = false;
chain.visible = false;
engineRoot.add(chain);
const chainLen = chainCurve.getLength();
const chainDummy = new THREE.Object3D();

/* busi */
const plugs = [];
for (let i = 0; i < 1; i++) {
  const g = new THREE.Group();
  g.position.set(XS[i], HEAD_TOP + 0.35, 0);
  cylY(0.09, 0.34, M.steelL, g, 0, 0, 0, 16);
  cylY(0.15, 0.12, M.goldD, g, 0, 0.02, 0, 6);
  cylY(0.06, 0.22, M.steelD, g, 0, 0.26, 0, 10);
  reg(g, 12.6, [0, 2.4, 0]);
  engineRoot.add(g);
  plugs.push(g);
}

/* pipa masuk (biru) & buang (oranye) */
function pipeCurve(points, radius, mat, start) {
  const curve = new THREE.CatmullRomCurve3(points);
  const g = new THREE.TubeGeometry(curve, 40, radius, 10, false);
  const m = mesh(g, mat, engineRoot);
  outline(m, LINE, 35);
  reg(m, start, [0, 2.6, 0]);
  engineRoot.add(m);
  const flange = mesh(new THREE.TorusGeometry(radius * 1.35, radius * 0.3, 8, 20), M.goldD, engineRoot);
  flange.position.copy(curve.getPointAt(0));
  flange.rotation.y = Math.PI / 2;
  engineRoot.add(flange);
  return m;
}
pipeCurve([
  new THREE.Vector3(-2.1, 2.6, -0.55),
  new THREE.Vector3(-1.5, 2.7, -0.75),
  new THREE.Vector3(-0.6, 2.7, -0.7),
  new THREE.Vector3(0.4, 2.7, -0.7),
], 0.16, M.blue, 13.8);
pipeCurve([
  new THREE.Vector3(2.1, 2.9, 0.55),
  new THREE.Vector3(1.6, 3.0, 0.75),
  new THREE.Vector3(0.8, 3.0, 0.75),
  new THREE.Vector3(0.1, 2.9, 0.7),
], 0.16, M.orange, 14.4);

/* partikel pembakaran (1 silinder) */
const charge = [];
{
  const n = 12;
  const pos = new Float32Array(n * 3);
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    pos[k * 3] = Math.cos(a) * 0.3;
    pos[k * 3 + 1] = CRANK_Y + 1.85 + Math.sin(a * 2) * 0.2;
    pos[k * 3 + 2] = Math.sin(a) * 0.3;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0xcfe4ff, size: 0.14, transparent: true, opacity: 0, depthWrite: false });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.visible = false;
  engineRoot.add(pts);
  charge.push(pts);
}

/* ============================================================
   PART TAMBAHAN (detail perakitan, biar tidak monoton)
   ============================================================ */
{
  // baut dudukan alas (4)
  for (let i = 0; i < 4; i++) {
    const x = i < 2 ? -1.85 : 1.85;
    const z = i % 2 ? 1.0 : -1.0;
    const b = cylY(0.1, 0.14, M.gold, engineRoot, x, -0.15, z, 12);
    reg(b, 0.9 + i * 0.07, [0, 2.2, 0]);
  }
  // mur flywheel
  const nut = cylX(0.2, 0.14, M.goldD, engineRoot, -2.06, CRANK_Y, 0, 18);
  reg(nut, 2.9, [0, 3.6, 0]);
  // bantalan utama (cap + 2 baut)
  const cap = box(0.72, 0.22, 1.05, M.steelD, engineRoot, 0, CRANK_Y - 0.62, 0);
  reg(cap, 3.2, [0, 3.2, 0]);
  for (const sx of [-0.26, 0.26]) {
    const bb = cylY(0.08, 0.18, M.gold, engineRoot, sx, CRANK_Y - 0.42, 0.36, 10);
    reg(bb, 3.35, [0, 3.2, 0]);
  }
  // pin piston
  const pin = cylX(0.1, 0.95, M.steelD, engineRoot, 0, CRANK_Y + R + 0.35, 0, 14);
  reg(pin, 6.2, [0, 2.6, 0]);
  // bak oli + dipstick + filter oli
  const pan = box(1.5, 0.3, 1.1, M.steelD, engineRoot, 0, 0.92, 0);
  reg(pan, 6.8, [0, 2.4, 0]);
  const dip = cylY(0.03, 0.9, M.gold, engineRoot, 0.72, 1.3, 0.42, 8);
  reg(dip, 7.0, [0, 2.6, 0]);
  const filt = cylX(0.22, 0.35, M.white, engineRoot, 0.95, 1.25, -0.42, 16);
  reg(filt, 7.2, [0, 2.4, 0]);
  // baut blok (4)
  for (let i = 0; i < 4; i++) {
    const x = i < 2 ? -0.72 : 0.72;
    const z = i % 2 ? 0.5 : -0.5;
    const bb = cylY(0.07, 0.2, M.gold, engineRoot, x, 2.85, z, 10);
    reg(bb, 7.8 + i * 0.05, [0, 2.6, 0]);
  }
  // paking kepala silinder
  const gasket = box(1.72, 0.03, 1.28, M.steelL, engineRoot, 0, HEAD_TOP - 0.2, 0);
  reg(gasket, 8.4, [0, 2.6, 0]);
  // baut kepala silinder (4)
  for (let i = 0; i < 4; i++) {
    const x = i < 2 ? -0.78 : 0.78;
    const z = i % 2 ? 0.5 : -0.5;
    const hb = cylY(0.075, 0.16, M.goldD, engineRoot, x, HEAD_TOP + 0.14, z, 10);
    reg(hb, 9.05 + i * 0.05, [0, 2.6, 0]);
  }
  // tutup katup (valve cover)
  const cover = box(1.78, 0.14, 1.32, M.gold, engineRoot, 0, CAM_Y + 0.24, 0);
  reg(cover, 10.8, [0, 2.8, 0]);
  // pulley engkol
  const pulley = cylX(0.42, 0.28, M.goldD, engineRoot, -2.45, CRANK_Y, 0, 24);
  reg(pulley, 11.2, [2.2, 0, 0]);
  // tutup rantai timing
  const tcover = box(0.26, 2.6, 1.3, M.gold, engineRoot, SPR_X + 0.25, 2.65, 0);
  reg(tcover, 12.0, [2.2, 0, 0]);
  // alternator + braket + sabuk
  const alt = cylX(0.32, 0.62, M.steel, engineRoot, -2.3, 3.0, 0.75, 20);
  reg(alt, 12.4, [0, 2.8, 0]);
  const altBr = box(0.5, 0.2, 0.3, M.steelD, engineRoot, -2.0, 2.95, 0.6);
  reg(altBr, 12.5, [0, 2.8, 0]);
  const belt = box(0.07, 1.75, 0.34, M.dark, engineRoot, -2.38, 2.2, 0.3);
  belt.rotation.z = -0.09;
  reg(belt, 12.8, [0, 2.8, 0]);
  // sensor + kabel
  const sensor = cylX(0.07, 0.25, M.gold, engineRoot, 1.1, 1.9, 0.45, 12);
  reg(sensor, 14.8, [0, 2.4, 0]);
  const sensorWire = box(0.5, 0.04, 0.04, M.dark, engineRoot, 1.35, 1.9, 0.45);
  reg(sensorWire, 14.9, [0, 2.4, 0]);
  // starter + gear
  const starter = cylX(0.24, 0.7, M.steelD, engineRoot, -1.45, 1.05, -0.5, 18);
  reg(starter, 15.0, [0, 2.6, 0]);
  const starterGear = cylX(0.14, 0.2, M.gold, engineRoot, -1.02, 1.05, -0.5, 14);
  reg(starterGear, 15.1, [0, 2.6, 0]);
  // saringan udara
  const airFilter = cylY(0.34, 0.28, M.dark, engineRoot, -1.55, 3.05, -0.55, 20);
  reg(airFilter, 15.4, [0, 2.8, 0]);
  const airElbow = cylX(0.12, 0.5, M.steelD, engineRoot, -0.95, 3.0, -0.55, 12);
  reg(airElbow, 15.5, [0, 2.8, 0]);
  // baterai + 2 terminal
  const batt = box(0.95, 0.5, 0.62, M.dark, engineRoot, 1.65, 0.55, 0.95);
  reg(batt, 15.8, [0, 2.4, 0]);
  for (const sx of [-0.3, 0.3]) {
    const term = cylY(0.05, 0.12, M.red, engineRoot, 1.65 + sx, 0.86, 0.95, 8);
    reg(term, 15.9, [0, 2.4, 0]);
  }
  // papan nama mesin
  const plate = box(1.0, 0.28, 0.04, M.gold, engineRoot, 1.0, -0.02, 1.27);
  reg(plate, 16.2, [0, 2.2, 0]);

  /* --- gelombang 2: 20 part tambahan supaya > 50 langkah --- */
  // pompa oli
  const oilPump = box(0.5, 0.34, 0.45, M.steelD, engineRoot, 0.72, 1.0, 0);
  reg(oilPump, 3.6, [0, 2.6, 0]);
  // peredam getaran engkol (depan)
  const damper = cylX(0.46, 0.16, M.dark, engineRoot, -1.98, CRANK_Y, 0, 26);
  reg(damper, 4.8, [2.2, 0, 0]);
  // ring piston (3)
  for (let i = 0; i < 3; i++) {
    const ring = mesh(new THREE.TorusGeometry(0.45, 0.026, 6, 26), M.goldD, engineRoot);
    ring.position.set(0, CRANK_Y + 0.95 + i * 0.1, 0);
    ring.rotation.x = Math.PI / 2;
    reg(ring, 6.5 + i * 0.06, [0, 2.4, 0]);
  }
  // seal klep (2)
  for (const z of [-0.32, 0.32]) {
    const vs = cylY(0.09, 0.1, M.steelL, engineRoot, 0.12, 3.44, z, 12);
    reg(vs, 8.95, [0, 2.4, 0]);
  }
  // rocker arm (2)
  for (const z of [-0.32, 0.32]) {
    const ra = box(0.34, 0.1, 0.12, M.goldD, engineRoot, 0.12, 3.52, z);
    reg(ra, 9.8, [0, 2.6, 0]);
  }
  // pelat dorong cam
  const camPlate = box(0.1, 0.42, 0.42, M.steelD, engineRoot, 1.28, CAM_Y, 0);
  reg(camPlate, 10.5, [0, 2.6, 0]);
  // seal engkol depan
  const crankSeal = cylX(0.3, 0.08, M.dark, engineRoot, -1.62, CRANK_Y, 0, 24);
  reg(crankSeal, 11.3, [2.0, 0, 0]);
  // pemandu rantai
  const guide = box(0.12, 1.5, 0.16, M.steelD, engineRoot, SPR_X - 0.42, 2.7, 0);
  guide.rotation.z = 0.05;
  reg(guide, 11.8, [2.0, 0, 0]);
  // saklar tekanan oli
  const oilSw = cylX(0.09, 0.22, M.gold, engineRoot, 1.05, 1.5, -0.38, 12);
  reg(oilSw, 13.0, [0, 2.4, 0]);
  // sensor suhu
  const tempSw = cylX(0.08, 0.25, M.goldD, engineRoot, 1.05, 2.25, 0.36, 12);
  reg(tempSw, 13.3, [0, 2.4, 0]);
  // saringan bahan bakar
  const fuelFilt = cylY(0.16, 0.36, M.steelD, engineRoot, 1.55, 1.7, -0.55, 14);
  reg(fuelFilt, 13.5, [0, 2.6, 0]);
  // selang bahan bakar
  const fuelLine = box(0.94, 0.04, 0.04, M.dark, engineRoot, 1.05, 1.7, -0.55);
  reg(fuelLine, 14.0, [0, 2.4, 0]);
  // kabel gas
  const throttle = box(0.06, 0.9, 0.06, M.dark, engineRoot, 1.2, 2.1, -0.7);
  throttle.rotation.z = -0.12;
  reg(throttle, 14.2, [0, 2.6, 0]);
  // paking buang
  const exGasket = box(0.08, 0.44, 0.44, M.goldD, engineRoot, 0.02, 2.9, 0.66);
  reg(exGasket, 14.6, [0, 2.4, 0]);
  // solenoid starter
  const solenoid = cylX(0.12, 0.34, M.gold, engineRoot, -1.45, 1.35, -0.5, 14);
  reg(solenoid, 15.2, [0, 2.6, 0]);
  // kabel baterai
  const battCable = box(0.06, 0.06, 1.3, M.red, engineRoot, 1.55, 0.88, 0.35);
  reg(battCable, 15.6, [0, 2.4, 0]);
  // kabel massa
  const ground = box(0.5, 0.04, 0.05, M.dark, engineRoot, 1.4, 0.95, 1.15);
  reg(ground, 16.0, [0, 2.4, 0]);
  // termostat
  const thermo = cylX(0.16, 0.28, M.gold, engineRoot, -0.35, 3.15, -0.62, 14);
  reg(thermo, 16.4, [0, 2.6, 0]);
  // pompa air
  const waterPump = cylX(0.24, 0.34, M.steel, engineRoot, -1.55, 2.3, -0.72, 18);
  reg(waterPump, 16.6, [0, 2.4, 0]);
  // selang radiator
  const hose = box(0.07, 0.5, 0.07, M.blue, engineRoot, -1.55, 2.75, -0.72);
  reg(hose, 16.8, [0, 2.6, 0]);
  // radiator + kipas
  const rad = box(0.16, 1.1, 0.9, M.steelD, engineRoot, -2.75, 2.1, -0.3);
  reg(rad, 17.0, [0, 2.4, 0]);
  const fan = cylX(0.3, 0.1, M.dark, engineRoot, -2.62, 2.1, -0.3, 20);
  reg(fan, 17.15, [0, 2.4, 0]);
}

/* ============================================================
   BODI EXCAVATOR (resep T-01, skala 2.4)
   ============================================================ */
const BODY_SCALE = 2.4;
const ENGINE_SCALE = 0.42;
const ENGINE_CENTER = 2.6; // tinggi pusat mesin dalam satuan mesin

const bodyRoot = new THREE.Group();
bodyRoot.scale.setScalar(BODY_SCALE);
bodyRoot.visible = false;
scene.add(bodyRoot);

const bodyParts = [];

const house = new THREE.Group();
house.position.set(-0.3, 1.52, 0);
bodyRoot.add(house);

function regBody(obj, start, from = [0, 1.6, 0]) {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.material = o.material.clone();
      o.material.transparent = true;
      o.material.opacity = 0;
      o.material.depthWrite = false;
      o.castShadow = false;
      o.userData.maxOp = 0.94;
    } else if (o.isLineSegments) {
      o.material = o.material.clone();
      o.material.transparent = true;
      o.material.opacity = 0;
      o.material.depthWrite = false;
      o.userData.maxOp = 0.9;
    }
  });
  obj.userData.base = obj.position.clone();
  obj.userData.start = start;
  obj.userData.from = new THREE.Vector3(from[0], from[1], from[2]);
  obj.position.add(obj.userData.from);
  obj.visible = false;
  bodyParts.push(obj);
  return obj;
}

/* ---------- track & undercarriage ---------- */
const tracks = [];
for (const z of [-1.0, 1.0]) {
  const tr = new THREE.Group();
  tr.position.set(0, 0.25, z);
  // tapak: 2 alas miring + 2 busur ujung (belt bentuk oval)
  box(3.2, 0.12, 0.78, M.dark, tr, 0, 0.2, 0);
  box(3.2, 0.12, 0.78, M.dark, tr, 0, -0.2, 0);
  for (const x of [-1.6, 1.6]) cylZ(0.3, 0.78, M.dark, tr, x, 0, 0, 20);
  // link track (18 blok kecil) mengelilingi oval
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const t = box(0.22, 0.1, 0.82, M.steelD, tr, Math.cos(a) * 1.75, Math.sin(a) * 0.26, 0);
    t.rotation.z = a;
    t.castShadow = false;
  }
  // gear penggerak & idler
  const drive = cylZ(0.34, 0.6, M.steel, tr, -1.65, 0, 0, 22);
  const idler = cylZ(0.28, 0.6, M.steelD, tr, 1.65, 0, 0, 22);
  cylZ(0.12, 0.72, M.goldD, tr, -1.65, 0, 0, 12);
  cylZ(0.12, 0.72, M.goldD, tr, 1.65, 0, 0, 12);
  // roller bawah
  for (let i = 0; i < 5; i++) cylZ(0.13, 0.7, M.steel, tr, -1.2 + i * 0.6, -0.2, 0, 12);
  regBody(tr, 30.1, [0, 2.0, 0]);
  bodyRoot.add(tr);
  tracks.push({ tr, drive, idler });
}

const chassis = new THREE.Group();
chassis.position.set(-0.2, 0.72, 0);
box(2.3, 0.32, 1.5, M.steel, chassis, 0, 0, 0);
box(1.9, 0.12, 1.7, M.steelD, chassis, 0, 0.2, 0);
regBody(chassis, 30.4, [0, 2.2, 0]);
bodyRoot.add(chassis);

const slew = new THREE.Group();
slew.position.set(-0.2, 0.95, 0);
cylY(0.82, 0.18, M.goldD, slew, 0, 0, 0, 36);
const slewTop = cylY(0.86, 0.06, M.steelD, slew, 0, 0.12, 0, 36);
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2;
  box(0.16, 0.1, 0.12, M.gold, slew, Math.cos(a) * 0.76, 0.08, Math.sin(a) * 0.76);
}
regBody(slew, 30.7, [0, 2.2, 0]);
bodyRoot.add(slew);

/* rumah + kabin + counterweight */
const houseMesh = new THREE.Group();
house.add(houseMesh);
// badan rumah: bentuk miring di depan (bukan kotak polos)
box(2.1, 0.82, 1.5, M.gold, houseMesh, -0.05, -0.06, 0);
box(1.65, 0.3, 1.42, M.goldD, houseMesh, 0.12, 0.44, 0);
box(0.6, 0.2, 1.46, M.gold, houseMesh, 0.85, 0.36, 0).rotation.z = -0.35;
// dek atas + tangga samping
box(1.2, 0.07, 0.5, M.steelD, houseMesh, -0.35, 0.5, 0.45);
box(0.5, 0.05, 0.18, M.steel, houseMesh, -0.1, 0.3, 0.72).rotation.z = 0.25;
// rel pengaman di dek
for (const z of [0.28, 0.62]) {
  box(1.1, 0.04, 0.04, M.steelL, houseMesh, -0.35, 0.86, z);
}
for (const x of [-0.86, 0.16]) {
  box(0.04, 0.36, 0.04, M.steelL, houseMesh, x, 0.68, 0.45);
}
regBody(houseMesh, 31.0, [0, 2.0, 0]);

/* kabin: bentuk miring + kaca depan & samping */
const cab = new THREE.Group();
house.add(cab);
const cabBody = box(0.92, 0.9, 0.86, M.blue, cab, -0.72, 0.32, 0.42);
cabBody.rotation.z = -0.04;
const cabRoof = box(1.0, 0.1, 0.92, M.blue, cab, -0.74, 0.8, 0.42);
// kaca depan (miring), samping, atas
box(0.08, 0.62, 0.74, M.glass, cab, -0.2, 0.45, 0.42).rotation.z = -0.22;
box(0.62, 0.45, 0.06, M.glass, cab, -0.68, 0.5, 0.86);
box(0.06, 0.5, 0.66, M.glass, cab, -1.15, 0.42, 0.42);
box(0.5, 0.05, 0.6, M.glass, cab, -0.68, 0.83, 0.42);
// pintu & pegangan
box(0.06, 0.66, 0.5, M.blue, cab, -1.17, 0.36, 0.42);
box(0.04, 0.3, 0.06, M.steelL, cab, -1.2, 0.45, 0.18);
// spion
box(0.04, 0.3, 0.04, M.steelD, cab, -0.22, 0.6, 0.9);
box(0.16, 0.2, 0.04, M.steelD, cab, -0.22, 0.78, 0.94);
regBody(cab, 31.3, [0, 2.0, 0]);

const cw = new THREE.Group();
house.add(cw);
box(0.72, 0.95, 1.46, M.woodDeep, cw, -1.42, -0.05, 0);
box(0.78, 0.16, 1.5, M.dark, cw, -1.42, 0.46, 0);
box(0.2, 0.7, 0.1, M.red, cw, -1.78, -0.05, 0.5);
box(0.2, 0.7, 0.1, M.red, cw, -1.78, -0.05, -0.5);
regBody(cw, 31.6, [0, 2.0, 0]);

/* lampu kerja & knalpot */
const lamps = new THREE.Group();
house.add(lamps);
sph(0.07, M.lamp, lamps, 0.35, 0.55, 0.7);
sph(0.07, M.lamp, lamps, 0.35, 0.55, -0.7);
sph(0.09, M.lampHi, lamps, 0.98, 0.62, 0.45);
cylY(0.06, 0.5, M.steelD, lamps, -1.05, 0.7, -0.45, 10);
box(0.3, 0.06, 0.12, M.steelD, lamps, -1.05, 0.95, -0.45);
regBody(lamps, 31.8, [0, 2.0, 0]);

/* boom → stick → bucket (pivot berantai) */
const boomPivot = new THREE.Group();
boomPivot.position.set(0.0, 0.22, 0);
house.add(boomPivot);
const boomMesh = new THREE.Group();
boomPivot.add(boomMesh);
// boom: 2 pelat paralel + pin
for (const z of [-0.17, 0.17]) {
  box(2.6, 0.3, 0.08, M.gold, boomMesh, 1.3, 0, z);
}
box(2.4, 0.1, 0.36, M.goldD, boomMesh, 1.3, 0.12, 0);
box(2.4, 0.1, 0.36, M.goldD, boomMesh, 1.3, -0.12, 0);
cylZ(0.09, 0.46, M.steelD, boomMesh, 0.05, 0, 0, 12);
cylZ(0.07, 0.44, M.steelD, boomMesh, 2.55, 0, 0, 12);
// dudukan silinder boom
box(0.24, 0.18, 0.5, M.steelD, boomMesh, 0.7, 0.2, 0);
// selang hidrolik (garis tipis)
box(2.2, 0.03, 0.03, M.dark, boomMesh, 1.3, 0.24, 0.2);
box(2.2, 0.03, 0.03, M.dark, boomMesh, 1.3, -0.24, -0.2);
regBody(boomMesh, 32.0, [0, 1.8, 0]);

const boomCyl = new THREE.Group();
boomPivot.add(boomCyl);
cylX(0.1, 0.9, M.steelL, boomCyl, 0.55, 0.42, 0, 14);
cylX(0.055, 0.6, M.steelD, boomCyl, 0.95, 0.42, 0, 10);
regBody(boomCyl, 32.0, [0, 1.8, 0]);

const stickPivot = new THREE.Group();
stickPivot.position.set(2.6, 0, 0);
boomPivot.add(stickPivot);
const stickMesh = new THREE.Group();
stickPivot.add(stickMesh);
for (const z of [-0.15, 0.15]) box(1.8, 0.26, 0.07, M.gold, stickMesh, 0.9, 0, z);
box(1.6, 0.09, 0.32, M.goldD, stickMesh, 0.9, 0.1, 0);
box(1.6, 0.09, 0.32, M.goldD, stickMesh, 0.9, -0.1, 0);
cylZ(0.08, 0.42, M.steelD, stickMesh, 0.04, 0, 0, 12);
cylZ(0.065, 0.4, M.steelD, stickMesh, 1.78, 0, 0, 12);
box(0.22, 0.16, 0.44, M.steelD, stickMesh, 0.5, 0.18, 0);
regBody(stickMesh, 32.4, [0, 1.6, 0]);

const stickCyl = new THREE.Group();
stickPivot.add(stickCyl);
cylX(0.09, 0.8, M.steelL, stickCyl, 0.5, 0.3, 0, 14);
cylX(0.05, 0.5, M.steelD, stickCyl, 0.9, 0.3, 0, 10);
regBody(stickCyl, 32.4, [0, 1.6, 0]);

/* bucket: bentuk sekop, bukan kotak */
const bucketPivot = new THREE.Group();
bucketPivot.position.set(1.8, 0, 0);
stickPivot.add(bucketPivot);
const bucketMesh = new THREE.Group();
bucketPivot.add(bucketMesh);
// punggung bucket (miring), dasar, dua sisi
const back = box(0.1, 0.85, 0.86, M.red, bucketMesh, 0.28, -0.18, 0); back.rotation.z = 0.22;
box(0.62, 0.1, 0.86, M.red, bucketMesh, 0.55, -0.52, 0);
for (const z of [-0.43, 0.43]) {
  box(0.7, 0.8, 0.07, M.red, bucketMesh, 0.5, -0.2, z);
}
// tepi potong & gigi
box(0.12, 0.16, 0.9, M.steelD, bucketMesh, 0.86, -0.56, 0).rotation.z = 0.1;
for (let i = 0; i < 5; i++) {
  const tooth = mesh(new THREE.ConeGeometry(0.065, 0.26, 6), M.steelL, bucketMesh);
  tooth.position.set(0.96, -0.58, -0.36 + i * 0.18);
  tooth.rotation.z = -Math.PI / 2;
}
// sumbu/ pin bucket
cylZ(0.08, 0.9, M.steelD, bucketMesh, 0.05, 0.1, 0, 12);
regBody(bucketMesh, 32.8, [0, 1.4, 0]);

/* gundukan tanah + batu */
const mound = new THREE.Group();
{
  const g1 = mesh(new THREE.ConeGeometry(1.35, 0.8, 18), M.woodD, mound);
  g1.position.set(2.95, 0.4, 0);
  const g2 = mesh(new THREE.ConeGeometry(0.85, 0.5, 14), M.wood, mound);
  g2.position.set(3.7, 0.25, 0.45);
  const g3 = mesh(new THREE.ConeGeometry(0.7, 0.4, 12), M.woodD, mound);
  g3.position.set(2.3, 0.2, -0.6);
  for (const [x, y, z, r] of [[3.3, 0.16, 0.8, 0.16], [2.6, 0.13, -0.8, 0.12], [4.0, 0.1, -0.3, 0.1]]) {
    const rock = sph(r, M.steelD, mound, x, y, z);
    rock.scale.y = 0.7;
  }
}
regBody(mound, 33.2, [0, 1.2, 0]);
bodyRoot.add(mound);

/* posisi bay (lokal bodyRoot) */
const BAY_LOCAL = new THREE.Vector3(-0.3, 1.52, 0);
const bayWorld = new THREE.Vector3();
const engineTarget = new THREE.Vector3();

/* ============================================================
   KECEPATAN, UPDATE, KAMERA
   ============================================================ */
const OMEGA_SLOW = Math.PI / 3;
const OMEGA_FAST = (Math.PI * 2) / 0.95;

function speedAt(time) {
  if (time < IGNITE) return 0;
  if (time < RUN_START) return 0.6;                                 // starter
  if (time < RUN_END) return OMEGA_SLOW;                            // 4 langkah lambat
  if (time < 38) return 3.0;                                        // terbang ke bay
  if (time < WORK_T) return 3.0;
  return OMEGA_FAST;                                                // bekerja
}

const tmpV = new THREE.Vector3();
const bayMatrix = new THREE.Matrix4();

function updateEntrances(dt) {
  for (const o of entrances) {
    const k0 = THREE.MathUtils.clamp((t - o.userData.start) / 0.55, 0, 1);
    const e0 = k0 <= 0 ? 0 : easeOutBack(k0);
    o.visible = k0 > 0;
    o.userData.off.copy(o.userData.from).multiplyScalar(1 - e0);
    o.userData.entrance = e0;
    if (!o.userData.driven) {
      o.position.copy(o.userData.base).add(o.userData.off);
    }
    o.scale.setScalar(0.9 + 0.1 * e0);
  }
}

function updateBody(dt) {
  const active = t >= BODY_IN;
  bodyRoot.visible = active;
  if (!active) return;
  for (const p of bodyParts) {
    const k = THREE.MathUtils.clamp((t - p.userData.start) / 0.55, 0, 1);
    const e = easeOutBack(k);
    p.visible = k > 0;
    p.position.copy(p.userData.base).addScaledVector(p.userData.from, 1 - e);
    const op = Math.min(1, k * 1.15);
    p.traverse((o) => {
      if (o.material && o.material.transparent) {
        o.material.opacity = op * (o.userData.maxOp ?? 0.94);
      }
    });
  }
}

function updateInstall() {
  const k = THREE.MathUtils.clamp((t - MOVE_T) / MOVE_DUR, 0, 1);
  if (t < MOVE_T) {
    engineRoot.position.set(0, 0, 0);
    engineRoot.scale.setScalar(1);
    engineRoot.rotation.set(0, 0, 0);
    landed = false;
    return;
  }
  const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

  if (!landed) {
    bayWorld.copy(BAY_LOCAL).applyMatrix4(bodyRoot.matrixWorld);
    engineTarget.copy(bayWorld);
    engineTarget.y -= ENGINE_CENTER * ENGINE_SCALE;

    const start = new THREE.Vector3(0, 0, 0);
    engineRoot.position.lerpVectors(start, engineTarget, e);
    engineRoot.position.y += Math.sin(e * Math.PI) * 9.0;
    engineRoot.rotation.z = Math.sin(e * Math.PI) * 0.3;
    engineRoot.rotation.y = e * Math.PI * 2;   // satu putaran penuh saat terbang
    engineRoot.scale.setScalar(1 + (ENGINE_SCALE - 1) * e);

    if (t >= LAND_T) {
      landed = true;
      house.attach(engineRoot);
      engineRoot.position.set(0, -0.42, 0);
      engineRoot.rotation.set(0, 0, 0);
      engineRoot.scale.setScalar(ENGINE_SCALE / BODY_SCALE);
    }
  }
}

function updateBodyWork() {
  if (!landed) return;
  const w = t >= WORK_T;
  const p = w ? (t - WORK_T) * 0.38 : 0;

  const slewA = w ? 0.6 * Math.sin(p * 0.8) : 0;
  house.rotation.y = slewA;

  const s = Math.sin(p * 1.4);
  const s2 = Math.sin(p * 1.4 + 1.1);
  const s3 = Math.sin(p * 1.4 + 2.2);
  if (w) {
    boomPivot.rotation.z = 0.30 + 0.22 * s;
    stickPivot.rotation.z = -1.72 + 0.42 * s2;
    bucketPivot.rotation.z = 0.25 + 0.65 * s3;
    /* track berjalan saat excavator bekerja */
    const tc = theta * 0.03;
    for (const tr of tracks) {
      tr.drive.rotation.z = -tc;
      tr.idler.rotation.z = tc;
    }
    branchSway(p);
  } else {
    boomPivot.rotation.z = 0.611;
    stickPivot.rotation.z = -1.745;
    bucketPivot.rotation.z = 1.134;
  }
}

/* ayunkan pilinan lengan */
function branchSway(p) {
  boomCyl.rotation.z = 0.15 * Math.sin(p * 1.4 + 0.3);
  stickCyl.rotation.z = -0.12 * Math.sin(p * 1.4 + 1.4);
}

function updateEngine(dt) {
  if (!paused) {
    const steps = 4;
    const h = dt / steps;
    for (let i = 0; i < steps; i++) theta += speedAt(t + h * i) * h;
  }
  const thDeg = theta;
  const started = t >= IGNITE;

  crank.position.copy(crank.userData.base).add(crank.userData.off);
  crank.rotation.x = thDeg;

  /* satu silinder */
  {
    const a = thDeg;
    const s = Math.sin(a);
    const c = Math.cos(a);
    const pinY = CRANK_Y + R * c;
    const rodOff = rod.userData.off;
    const pOff = piston.userData.off;

    rod.position.set(rodOff.x, pinY + rodOff.y, rodOff.z);
    const pistonY = pinY + Math.sqrt(Math.max(0.01, ROD_L * ROD_L - R * R * s * s));
    piston.position.set(pOff.x + rodOff.x, pistonY + pOff.y + rodOff.y, pOff.z + rodOff.z);

    const dir = tmpV.set(0, piston.position.y - rod.position.y, 0).normalize();
    rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    let cyc = ((thDeg / (Math.PI * 4)) + CYCLE0[0]) % 1;
    if (cyc < 0) cyc += 1;
    const openIn = (cyc < 0.24 || cyc > 0.78) && started ? 0.14 : 0;
    const openEx = (cyc > 0.74 || cyc < 0.06) && started ? 0.14 : 0;
    for (const v of valves) {
      const lift = v.side < 0 ? openIn : openEx;
      v.g.position.y = 3.68 - lift + v.g.userData.off.y;
    }

    const firing = started && cyc > 0.48 && cyc < 0.58;
    const pts = charge[0];
    pts.visible = started;
    pts.material.color.setHex(cyc < 0.5 ? 0xcfe4ff : 0xffb060);
    pts.material.opacity = started ? (firing ? 0.95 : 0.28) : 0;
    pts.material.size = firing ? 0.26 : 0.12;

    plugs[0].scale.setScalar(firing ? 1.3 : 1);
  }

  cams[0].position.copy(cams[0].userData.base).add(cams[0].userData.off);
  cams[1].position.copy(cams[1].userData.base).add(cams[1].userData.off);
  cams[0].rotation.x = thDeg / 2;
  cams[1].rotation.x = thDeg / 2;
  camSprocket.position.copy(camSprocket.userData.base).add(camSprocket.userData.off);
  crankSprocket.position.copy(crankSprocket.userData.base).add(crankSprocket.userData.off);
  camSprocket.rotation.x = thDeg / 2;
  crankSprocket.rotation.x = thDeg;
  flywheelSpin();

  /* rantai */
  {
    const ck = THREE.MathUtils.clamp((t - 11.6) / 0.55, 0, 1);
    const ce = ck <= 0 ? 0 : easeOutBack(ck);
    chain.visible = ck > 0;
    chain.position.set(2.4 * (1 - ce), 0, 0);
    chain.scale.setScalar(0.9 + 0.1 * ce);
    if (chain.visible) {
      const phase = ((thDeg * 0.3) / chainLen) % 1;
      for (let i = 0; i < N_LINKS; i++) {
        let u = (i / N_LINKS + phase) % 1;
        if (u < 0) u += 1;
        const p = chainCurve.getPointAt(u);
        const tan = chainCurve.getTangentAt(u);
        chainDummy.position.copy(p);
        chainDummy.rotation.set(-Math.atan2(tan.z, tan.y), 0, 0);
        chainDummy.scale.setScalar(1);
        chainDummy.updateMatrix();
        chain.setMatrixAt(i, chainDummy.matrix);
      }
      chain.instanceMatrix.needsUpdate = true;
    }
  }
}
function flywheelSpin() { /* flywheel adalah anak crank → ikut berputar */ }

const camTarget = new THREE.Vector3();
function updateCamera() {
  const build = Math.min(1, t / 18);
  let r = 23.2 - 1.6 * build;
  let az = 0.85 + 0.1 * Math.sin(t * 0.22);
  let el = 0.30;
  let ty = 3.0 + 0.12 * build;

  if (t > RUN_START) {
    const k = Math.min(1, (t - RUN_START) / 2);
    r = THREE.MathUtils.lerp(r, 21.0, k);
    az = THREE.MathUtils.lerp(az, 0.6, k);
    el = THREE.MathUtils.lerp(el, 0.27, k);
    ty = THREE.MathUtils.lerp(ty, 3.1, k);
  }
  if (t > BODY_IN) {
    const k = Math.min(1, (t - BODY_IN) / 3);
    r = THREE.MathUtils.lerp(r, 33, k);
    ty = THREE.MathUtils.lerp(ty, 5.6, k);
    az = THREE.MathUtils.lerp(az, 0.72, k);
    el = THREE.MathUtils.lerp(el, 0.26, k);
  }
  if (t > MOVE_T) {
    const k = Math.min(1, (t - MOVE_T) / 2);
    r = THREE.MathUtils.lerp(r, 30, k);
    ty = THREE.MathUtils.lerp(ty, 5.2, k);
    az = THREE.MathUtils.lerp(az, 0.62, k);
  }
  if (t > LAND_T) {
    const k = Math.min(1, (t - LAND_T) / 2);
    r = THREE.MathUtils.lerp(r, 28, k);
    ty = THREE.MathUtils.lerp(ty, 5.2, k);
  }
  if (t > WORK_T) {
    const k = Math.min(1, (t - WORK_T) / 2);
    r = THREE.MathUtils.lerp(r, 47, k);
    ty = THREE.MathUtils.lerp(ty, 6.4, k);
    el = THREE.MathUtils.lerp(el, 0.24, k);
    az += 0.16 * Math.sin((t - WORK_T) * 0.25);
  }

  camTarget.set(0, ty, 0);
  camera.position.set(
    camTarget.x + r * Math.cos(el) * Math.sin(az),
    camTarget.y + r * Math.sin(el),
    camTarget.z + r * Math.cos(el) * Math.cos(az),
  );
  camera.lookAt(camTarget);

  /* fog melebar saat bodi muncul */
  const fk = Math.min(1, Math.max(0, (t - BODY_IN) / 3));
  scene.fog.near = THREE.MathUtils.lerp(38, 70, fk);
  scene.fog.far = THREE.MathUtils.lerp(80, 170, fk);
}

/* ============================================================
   OVERLAY
   ============================================================ */
const PIXEL = '"Press Start 2P", monospace';
const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const TITLE_LINES = ['BUILD AN', 'EXCAVATOR', 'FROM SCRATCH'];
const TITLE_TOTAL = TITLE_LINES.join('').length;

const STEPS = [
  { t: 0.6, label: 'BASE PLATE', sub: 'Semua dimulai dari alas kayu: tempat mesin berdiri.' },
  { t: 0.9, label: 'MOUNT BOLTS', sub: 'Empat baut mengunci dudukan mesin ke alas.' },
  { t: 2.2, label: 'CRANKSHAFT', sub: 'Poros engkol mengubah gerak naik-turun piston jadi putaran.' },
  { t: 2.9, label: 'FLYWHEEL NUT', sub: 'Mur besar mengunci flywheel ke ujung engkol.' },
  { t: 3.2, label: 'MAIN BEARINGS', sub: 'Bantalan utama memegang engkol supaya putarannya stabil.' },
  { t: 3.6, label: 'OIL PUMP', sub: 'Pompa oli mengirim pelumas ke seluruh mesin.' },
  { t: 4.2, label: 'CONNECTING ROD', sub: 'Batang piston menyambung engkol ke piston.' },
  { t: 4.8, label: 'CRANK DAMPER', sub: 'Peredam getaran meredam puntiran poros engkol.' },
  { t: 5.8, label: 'PISTON', sub: 'Piston naik-turun di dalam silinder.' },
  { t: 6.2, label: 'PISTON PIN', sub: 'Pin mengikat piston ke batang piston.' },
  { t: 6.5, label: 'PISTON RINGS', sub: 'Tiga ring mengunci kompresi dan pelumasan.' },
  { t: 6.8, label: 'OIL PAN', sub: 'Bak oli menampung pelumas di bawah mesin.' },
  { t: 7.0, label: 'DIPSTICK', sub: 'Tongkat ukur untuk memeriksa tinggi oli.' },
  { t: 7.2, label: 'OIL FILTER', sub: 'Filter oli menyaring kotoran sebelum oli beredar.' },
  { t: 7.4, label: 'CYLINDER BLOCK', sub: 'Blok silinder: rumah tempat piston bekerja. Transparan biar kelihatan.' },
  { t: 7.8, label: 'BLOCK BOLTS', sub: 'Baut blok mengencangkan silinder ke bak engkol.' },
  { t: 8.4, label: 'HEAD GASKET', sub: 'Paking kepala silinder merapatkan ruang bakar.' },
  { t: 8.8, label: 'CYLINDER HEAD', sub: 'Kepala silinder menutup ruang bakar dari atas.' },
  { t: 8.95, label: 'VALVE SEALS', sub: 'Seal klep mencegah oli bocor ke ruang bakar.' },
  { t: 9.05, label: 'HEAD BOLTS', sub: 'Baut kepala mengunci silinder dengan torsi tinggi.' },
  { t: 9.4, label: 'VALVES & SPRINGS', sub: 'Klep mengatur kapan gas boleh lewat. Pegas mengembalikannya.' },
  { t: 9.8, label: 'ROCKER ARMS', sub: 'Rocker meneruskan tekanan cam ke batang klep.' },
  { t: 10.2, label: 'CAMSHAFT', sub: 'Camshaft menekan klep sesuai urutan, setengah putaran engkol.' },
  { t: 10.5, label: 'CAM THRUST PLATE', sub: 'Pelat penahan menjaga camshaft tidak bergeser maju-mundur.' },
  { t: 10.8, label: 'VALVE COVER', sub: 'Tutup katup melindungi camshaft dan klep.' },
  { t: 11.2, label: 'CRANK PULLEY', sub: 'Pulley engkol menjadi penggerak sabuk aksesori.' },
  { t: 11.3, label: 'CRANK SEAL', sub: 'Seal mencegah oli merembes keluar dari ujung engkol.' },
  { t: 11.6, label: 'TIMING CHAIN', sub: 'Rantai mengikat engkol dan camshaft supaya klep tepat waktu.' },
  { t: 11.8, label: 'CHAIN GUIDE', sub: 'Pemandu menjaga rantai tetap lurus dan tegang.' },
  { t: 12.0, label: 'TIMING COVER', sub: 'Tutup rantai menjaga timing tetap kering dan bersih.' },
  { t: 12.4, label: 'ALTERNATOR', sub: 'Alternator mengisi baterai saat mesin berputar.' },
  { t: 12.6, label: 'SPARK PLUG', sub: 'Busi menyulut campuran di akhir langkah kompresi.' },
  { t: 12.8, label: 'DRIVE BELT', sub: 'Sabuk menghubungkan pulley engkol ke alternator.' },
  { t: 13.0, label: 'OIL SWITCH', sub: 'Saklar tekanan mematikan lampu oli saat tekanan cukup.' },
  { t: 13.3, label: 'COOLANT SENSOR', sub: 'Sensor suhu melaporkan panas pendingin ke panel.' },
  { t: 13.5, label: 'FUEL FILTER', sub: 'Saringan bahan bakar menahan kotoran sebelum masuk silinder.' },
  { t: 13.8, label: 'INTAKE PIPE', sub: 'Pipa biru mengantar campuran udara-bensin ke silinder.' },
  { t: 14.0, label: 'FUEL LINE', sub: 'Selang bahan bakar menyalurkan bensin dari tangki.' },
  { t: 14.2, label: 'THROTTLE CABLE', sub: 'Kabel gas mengatur bukaan bahan bakar.' },
  { t: 14.4, label: 'EXHAUST PIPE', sub: 'Pipa oranye membuang gas sisa pembakaran.' },
  { t: 14.6, label: 'EXHAUST GASKET', sub: 'Paking buang merapatkan sambungan pipa panas.' },
  { t: 14.8, label: 'SENSOR', sub: 'Sensor membaca suhu dan tekanan mesin.' },
  { t: 15.0, label: 'STARTER', sub: 'Starter memutar engkol pertama kali saat kunci dinyalakan.' },
  { t: 15.2, label: 'STARTER SOLENOID', sub: 'Solenoid mendorong gear starter ke flywheel.' },
  { t: 15.4, label: 'AIR FILTER', sub: 'Saringan udara menyaring debu sebelum masuk mesin.' },
  { t: 15.6, label: 'BATTERY CABLE', sub: 'Kabel baterai mengalirkan arus besar ke starter.' },
  { t: 15.8, label: 'BATTERY', sub: 'Baterai menyimpan listrik untuk starter dan busi.' },
  { t: 16.0, label: 'GROUND STRAP', sub: 'Kabel massa menutup rangkaian listrik ke rangka.' },
  { t: 16.2, label: 'NAMEPLATE', sub: 'Papan nama menandai mesin ini sudah selesai dirakit.' },
  { t: 16.4, label: 'THERMOSTAT', sub: 'Termostat membuka aliran pendingin saat mesin panas.' },
  { t: 16.6, label: 'WATER PUMP', sub: 'Pompa air memutar pendingin mengelilingi mesin.' },
  { t: 16.8, label: 'COOLANT HOSE', sub: 'Selang pendingin menghubungkan mesin ke radiator.' },
  { t: 17.0, label: 'RADIATOR', sub: 'Radiator melepas panas pendingin ke udara.' },
  { t: 17.15, label: 'RADIATOR FAN', sub: 'Kipas menarik udara melewati radiator.' },
];

const STROKES = [
  { t: 20.5, name: 'LANGKAH HISAP', sub: 'Piston turun, klep masuk terbuka, campuran udara-bensin terhisap.' },
  { t: 22.9, name: 'LANGKAH KOMPRESI', sub: 'Klep tertutup, piston naik, campuran dimampatkan sampai panas.' },
  { t: 25.3, name: 'LANGKAH BAKAR', sub: 'Busi menyulit. Ledakan mendorong piston turun. Inilah tenaganya.'.replace('menyulit', 'menyulut') },
  { t: 27.7, name: 'LANGKAH BUANG', sub: 'Piston naik lagi, klep buang terbuka, gas sisa keluar.' },
  { t: 29.4, name: 'MESIN SIAP', sub: 'Empat langkah selesai. Putaran engkol kini halus.' },
  { t: 30.4, name: 'BODI EXCAVATOR', sub: 'Rumah, kabin, lengan, dan track muncul dari garis tipis.' },
  { t: 34.0, name: 'PASANG KE RUMAH MESIN', sub: 'Mesin terbang masuk ke ruang mesin di belakang kabin.' },
  { t: 38.0, name: 'TERPASANG', sub: 'Mesin terkunci di dalam rumah excavator.' },
  { t: 40.0, name: 'EXCAVATOR BEKERJA', sub: 'Tenaga mesin sekarang menggerakkan lengan, bucket, dan track.' },
  { t: 47.5, name: 'SELESAI', sub: 'Dari komponen lepas, jadi mesin yang bekerja.' },
];

const CHAPTER_TAGS = [
  { t: 20.5, label: 'HISAP' },
  { t: 22.9, label: 'KOMPRESI' },
  { t: 25.3, label: 'BAKAR' },
  { t: 27.7, label: 'BUANG' },
  { t: 30.4, label: 'BODI' },
  { t: 34.0, label: 'PASANG' },
  { t: 40.0, label: 'KERJA' },
];

function wrap(text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawTitle() {
  const cx = 66;
  const cy = 96;
  const cw = 588;
  const ch = 256;
  const collapse = THREE.MathUtils.clamp((t - 3.4) / 0.9, 0, 1);
  const scale = 1 - 0.45 * collapse;
  const alpha = 1 - collapse;
  if (t < 0.15 || alpha <= 0.01) return;
  const shiftY = -46 * collapse;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy + shiftY);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);
  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(cx, cy, cw, ch);
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 5;
  ctx.strokeRect(cx + 5, cy + 5, cw - 10, ch - 10);
  ctx.strokeStyle = 'rgba(90,74,122,0.9)';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx + 15, cy + 15, cw - 30, ch - 30);

  const shown = Math.max(0, Math.min(TITLE_TOTAL, Math.floor((t - 0.15) * 16)));
  if (shown <= 0) { ctx.restore(); return; }
  let used = 0;
  const rows = [
    { size: 38, color: '#f2ead8', y: cy + 92 },
    { size: 46, color: '#ff9a3c', y: cy + 164 },
    { size: 22, color: '#b9aed6', y: cy + 222 },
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
    ctx.fillText(text, cx + 44, r.y);
    if (take < line.length && take > 0) {
      const w = ctx.measureText(text).width;
      ctx.fillRect(cx + 44 + w + 4, r.y - r.size * 0.75, r.size * 0.5, r.size * 0.85);
    }
  }
  ctx.restore();
}

function drawLabel(text, alpha, idx = 0) {
  /* kotak label acak: pilih salah satu sisi di luar area mesin, terhindar dari
     part yang sedang terpasang, tetap di dalam layar */
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `16px ${PIXEL}`;
  const tw = ctx.measureText(text).width;
  const padX = 14;
  const bw = tw + padX * 2;
  const bh = 44;

  /* proyeksikan kotak pembatas mesin (x ±2.9, y 0..4.4, z ±1.5) ke layar */
  let minX = W, maxX = 0, minY = H, maxY = 0;
  for (const x of [-2.9, 2.9]) for (const y of [-0.4, 4.6]) for (const z of [-1.5, 1.5]) {
    tmpV.set(x, y, z).project(camera);
    const sx = (tmpV.x * 0.5 + 0.5) * W;
    const sy = (-tmpV.y * 0.5 + 0.5) * H;
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }

  const topLimit = t < 4.4 ? 360 : 170;
  const bottomLimit = H - 320;
  const cands = [
    { x: minX - bw - 14, y: minY + 20 },              // kiri atas
    { x: maxX + 14, y: minY + 20 },                   // kanan atas
    { x: minX - bw - 14, y: maxY - 70 },              // kiri bawah
    { x: maxX + 14, y: maxY - 70 },                   // kanan bawah
    { x: (minX + maxX) / 2 - bw / 2, y: minY - bh - 18 }, // atas
    { x: (minX + maxX) / 2 - bw / 2, y: maxY + 18 },  // bawah
  ];
  /* buang kandidat yang keluar layar */
  const valid = cands.filter((c) => c.x >= 16 && c.x + bw <= W - 16 && c.y >= topLimit && c.y + bh <= bottomLimit);
  /* acak deterministik per langkah (supaya tidak melompat tiap frame) */
  const h = Math.abs(Math.sin((idx + 1) * 12.9898 + 4.1414));
  let pick;
  if (valid.length) {
    pick = valid[Math.floor(h * valid.length) % valid.length];
  } else {
    /* kalau mesin terlalu besar: taruh di tepi layar */
    const leftSide = h < 0.5;
    pick = {
      x: leftSide ? 16 : W - bw - 16,
      y: Math.max(topLimit, Math.min(bottomLimit - bh, minY + (maxY - minY) * h)),
    };
  }
  const bx = Math.max(16, Math.min(W - 16 - bw, pick.x));
  const by = Math.max(topLimit, Math.min(bottomLimit - bh, pick.y));

  /* garis penunjuk tipis dari kotak ke area mesin */
  const ax = Math.max(minX, Math.min(maxX, bx + bw / 2));
  const ay = Math.max(minY, Math.min(maxY, by + bh / 2));
  ctx.strokeStyle = 'rgba(224,160,64,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx + (bx < ax ? bw : 0), by + bh / 2);
  ctx.lineTo(ax, ay);
  ctx.stroke();

  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 3;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.strokeStyle = 'rgba(90,74,122,0.85)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx + 5, by + 5, bw - 10, bh - 10);

  ctx.fillStyle = '#fff6e8';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, by + bh / 2 + 1);
  ctx.restore();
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
  const baseY = H - 290 - (lines.length - 1) * lh;
  ctx.lineWidth = 9;
  ctx.strokeStyle = 'rgba(0,0,0,0.9)';
  ctx.lineJoin = 'round';
  for (let i = 0; i < lines.length; i++) ctx.strokeText(lines[i], W / 2, baseY + i * lh);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < lines.length; i++) ctx.fillText(lines[i], W / 2, baseY + i * lh);
  ctx.restore();
}

function drawChips() {
  let idx = -1;
  for (let i = 0; i < CHAPTER_TAGS.length; i++) if (t >= CHAPTER_TAGS[i].t) idx = i;
  if (idx < 0 || t > 50.5) return;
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

function drawBadge(text, at) {
  const dur = 2.2;
  const a = Math.min(1, (t - at) / 0.2) * Math.min(1, Math.max(0, (at + dur - t) / 0.4));
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = `34px ${PIXEL}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const tw = ctx.measureText(text).width;
  const bw = tw + 52;
  const bh = 68;
  const bx = W / 2 - bw / 2;
  const by = 300;
  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 3;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.fillStyle = '#ffb347';
  ctx.shadowColor = '#ff5a1f';
  ctx.shadowBlur = 24;
  ctx.fillText(text, W / 2, by + bh / 2 + 2);
  ctx.restore();
}

function drawCta() {
  if (t < CTA_T) return;
  const a = Math.min(1, (t - CTA_T) / 0.8) * Math.min(1, Math.max(0, (END_T + 0.1 - t) / 0.6));
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(6,4,14,0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0d0a1c';
  const by = H * 0.46 - 70;
  ctx.fillRect(96, by, 528, 140);
  ctx.strokeStyle = '#e0a040';
  ctx.lineWidth = 3;
  ctx.strokeRect(96, by, 528, 140);
  ctx.strokeStyle = 'rgba(90,74,122,0.85)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(102, by + 6, 516, 128);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `24px ${PIXEL}`;
  ctx.fillStyle = '#f2ead8';
  ctx.fillText('DARI KOMPONEN', W / 2, by + 50);
  ctx.fillStyle = '#ff9a3c';
  ctx.fillText('JADI EXCAVATOR', W / 2, by + 92);
  ctx.restore();
}

function drawOverlay() {
  /* vignette */
  const vg = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.24, W / 2, H * 0.45, H * 0.8);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(8,5,18,0.55)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  drawTitle();
  drawChips();

  /* progress */
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(0, H - 6, W, 5);
  ctx.fillStyle = '#ff9a3c';
  ctx.fillRect(0, H - 6, W * Math.min(1, t / END_T), 5);

  /* label + subtitle babak rakit */
  for (let i = 0; i < STEPS.length; i++) {
    const s = STEPS[i];
    const next = i + 1 < STEPS.length ? STEPS[i + 1].t : BUILD_END;
    if (t < s.t || t >= next + 0.3) continue;
    const a = Math.min(1, (t - s.t) / 0.3) * Math.min(1, Math.max(0, (next - t) / 0.3));
    drawLabel(s.label, a, i);
    drawSubtitle(s.sub, a);
  }

  /* badging */
  drawBadge('IGNITION', 18.1);
  drawBadge('TERPASANG', 38.3);
  drawBadge('BEKERJA', 40.4);

  /* narasi babak */
  for (let i = 0; i < STROKES.length; i++) {
    const s = STROKES[i];
    const next = i + 1 < STROKES.length ? STROKES[i + 1].t : CTA_T - 0.1;
    if (t < s.t || t >= next + 0.2) continue;
    const a = Math.min(1, (t - s.t) / 0.35) * Math.min(1, Math.max(0, (next - t) / 0.3));
    drawSubtitle(s.sub, a);
  }

  drawCta();

  if (t > END_T - 1.2) {
    const a = Math.min(1, (t - (END_T - 1.2)) / 1.2);
    ctx.fillStyle = `rgba(0,0,0,${a})`;
    ctx.fillRect(0, 0, W, H);
  }
}

/* ============================================================
   LOOP
   ============================================================ */
function update(dt) {
  updateEntrances(dt);
  updateEngine(dt);
  updateBody(dt);
  updateInstall();
  updateBodyWork();
  updateCamera();
}

function render() {
  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  drawOverlay();
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!paused) t = Math.min(END_T, t + dt);
  update(dt);
  render();
  if (t >= END_T) {
    paused = true;
    if (recording) stopRecording();
    document.getElementById('btnPause').textContent = 'Lanjut';
  }
  requestAnimationFrame(frame);
}

/* ============================================================
   KONTROL / REKAM
   ============================================================ */
const btnRestart = document.getElementById('btnRestart');
const btnPause = document.getElementById('btnPause');
const btnRec = document.getElementById('btnRec');
const resultEl = document.getElementById('result');
const resultVideo = document.getElementById('resultVideo');
const dlEl = document.getElementById('dl');
const shareBtn = document.getElementById('shareBtn');
const linkNote = document.getElementById('linkNote');

function restart() {
  t = 0;
  theta = 0;
  paused = false;
  landed = false;
  btnPause.textContent = 'Jeda';
  if (engineRoot.parent !== scene) scene.attach(engineRoot);
  engineRoot.position.set(0, 0, 0);
  engineRoot.rotation.set(0, 0, 0);
  engineRoot.scale.setScalar(1);
  house.rotation.y = 0;
  boomPivot.rotation.z = 0.611;
  stickPivot.rotation.z = -1.745;
  bucketPivot.rotation.z = 1.134;
  for (const o of entrances) {
    o.visible = false;
    o.scale.setScalar(0.9);
    if (!o.userData.driven) {
      o.userData.off.set(0, 0, 0);
      o.position.copy(o.userData.base).add(o.userData.from);
    }
  }
  chain.visible = false;
}

btnRestart.addEventListener('click', () => { if (!recording) restart(); });
btnPause.addEventListener('click', () => {
  if (t >= END_T) { restart(); return; }
  paused = !paused;
  btnPause.textContent = paused ? 'Lanjut' : 'Jeda';
});

function pickMime() {
  const list = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  if (!window.MediaRecorder) return '';
  return list.find((m) => MediaRecorder.isTypeSupported(m)) || '';
}

function startRecording() {
  if (!view.captureStream || !window.MediaRecorder) {
    statusEl.textContent = 'Browser ini tidak mendukung perekaman.';
    setTimeout(() => { statusEl.textContent = ''; }, 4000);
    return;
  }
  const mime = pickMime();
  if (!mime) { statusEl.textContent = 'Format rekaman tidak didukung.'; return; }
  restart();
  chunks = [];
  uiHidden = true;
  document.getElementById('controls').style.visibility = 'hidden';
  const stream = view.captureStream(30);
  recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 });
  recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: mime.split(';')[0] });
    lastBlob = blob;
    if (lastUrl) URL.revokeObjectURL(lastUrl);
    lastUrl = URL.createObjectURL(blob);
    const ext = mime.includes('mp4') ? 'mp4' : 'webm';
    resultVideo.src = lastUrl;
    dlEl.href = lastUrl;
    dlEl.download = `excavator.${ext}`;
    dlEl.textContent = `Unduh ${ext.toUpperCase()}`;
    linkNote.textContent = ext === 'mp4'
      ? 'Video 56 detik siap. Jika Unduh tidak menyimpan, tekan Bagikan / Simpan lalu pilih Simpan Video.'
      : 'Browser ini hanya merekam WebM. Tombol Bagikan / Simpan tetap bisa dipakai.';
    resultEl.hidden = false;
    recording = false;
    btnRec.classList.remove('on');
    btnRec.textContent = 'Rekam 56 dtk';
    statusEl.textContent = '';
    if (uiHidden) { document.getElementById('controls').style.visibility = ''; uiHidden = false; }
    stream.getTracks().forEach((tr) => tr.stop());
  };
  recorder.start(100);
  recording = true;
  btnRec.classList.add('on');
  btnRec.textContent = 'Stop';
  statusEl.textContent = 'Merekam 56 detik…';
}
function stopRecording() {
  if (recorder && recorder.state !== 'inactive') recorder.stop();
}
btnRec.addEventListener('click', () => {
  if (recording) stopRecording(); else startRecording();
});
shareBtn.addEventListener('click', async () => {
  if (!lastBlob) return;
  const ext = lastBlob.type.includes('mp4') ? 'mp4' : 'webm';
  const file = new File([lastBlob], `excavator.${ext}`, { type: lastBlob.type || 'video/mp4' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Build an Excavator From Scratch' });
      return;
    }
  } catch (e) { /* dibatalkan */ }
  window.open(lastUrl, '_blank');
});
document.getElementById('closeResult').addEventListener('click', () => {
  resultEl.hidden = true;
  resultVideo.pause();
});

/* hook pemeriksaan */
window.__engine = (time) => {
  const target = Math.min(Math.max(0, Number(time) || 0), END_T - 0.05);
  t = 0;
  theta = 0;
  landed = false;
  if (engineRoot.parent !== scene) scene.attach(engineRoot);
  engineRoot.position.set(0, 0, 0);
  engineRoot.rotation.set(0, 0, 0);
  engineRoot.scale.setScalar(1);
  for (const o of entrances) {
    o.visible = false;
    o.scale.setScalar(0.9);
    if (!o.userData.driven) {
      o.userData.off.set(0, 0, 0);
      o.position.copy(o.userData.base).add(o.userData.from);
    }
  }
  const step = 1 / 30;
  for (let s = 0; s < target; s += step) {
    t = Math.min(target, s + step);
    update(step);
  }
  t = target;
  update(0);
  render();
  const r2 = (n) => Math.round(n * 100) / 100;
  return {
    t: r2(t),
    enginePos: [r2(engineRoot.position.x), r2(engineRoot.position.y), r2(engineRoot.position.z)],
    engineScale: r2(engineRoot.scale.x),
    engineParent: engineRoot.parent === house ? 'house' : 'scene',
    inBay: landed,
    bodyVisible: bodyRoot.visible,
    houseSlew: r2(house.rotation.y),
    theta: r2(theta),
    piston0: r2(piston.position.y),
  };
};

async function boot() {
  try {
    await document.fonts.load('16px "Press Start 2P"');
    await document.fonts.ready;
  } catch (e) { /* abaikan */ }
  statusEl.textContent = '';
  restart();
  render();
  last = performance.now();
  requestAnimationFrame(frame);
}
boot();
