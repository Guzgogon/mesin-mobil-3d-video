import * as THREE from 'three';

/* ============================================================
   MESIN MOTOR 2-TAK — X-RAY / 5 DETIK
   Satu silinder, satu putaran engkol = satu kali pembakaran.
   Semua gambar dan HUD masuk ke kanvas 720x1280 agar bisa direkam.
   ============================================================ */

const W = 720;
const H = 1280;
const END_T = 5;
const FPS = 30;
const TAU = Math.PI * 2;

const view = document.getElementById('view');
view.width = W;
view.height = H;
const ctx = view.getContext('2d', { alpha: false });
const statusEl = document.getElementById('status');

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02050b);
scene.fog = new THREE.FogExp2(0x02050b, 0.025);

const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);
scene.add(new THREE.HemisphereLight(0x8cecff, 0x07101f, 1.5));
const coreLight = new THREE.PointLight(0xff4fc8, 14, 12, 2);
coreLight.position.set(0, 3.5, 1.5);
scene.add(coreLight);

/* ---------- material x-ray ---------- */

function ghost(color, opacity = 0.12) {
  return new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, side: THREE.DoubleSide,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
}

function inner(color, opacity = 0.72) {
  return new THREE.MeshPhongMaterial({
    color, emissive: color, emissiveIntensity: 0.42,
    shininess: 90, transparent: true, opacity,
    depthWrite: false, side: THREE.DoubleSide,
  });
}

function lineMat(color, opacity = 0.75) {
  return new THREE.LineBasicMaterial({
    color, transparent: true, opacity,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
}

const MAT = {
  shell: ghost(0x36dffc, 0.095),
  shellLine: lineMat(0x55eaff, 0.72),
  fin: ghost(0x31b9e8, 0.15),
  piston: inner(0xff4fc8, 0.62),
  pistonLine: lineMat(0xffa8e6, 0.9),
  rod: inner(0xffc857, 0.74),
  rodLine: lineMat(0xffe29a, 0.85),
  crank: inner(0xff6b35, 0.55),
  crankLine: lineMat(0xffb08a, 0.88),
  intake: ghost(0x36e4ff, 0.3),
  transfer: ghost(0x53ffae, 0.27),
  exhaust: ghost(0xff7438, 0.27),
  plug: inner(0xdffcff, 0.82),
};

function mesh(geo, mat, parent = scene, edge = null) {
  const m = new THREE.Mesh(geo, mat);
  parent.add(m);
  if (edge) {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), edge);
    m.add(e);
  }
  return m;
}

function cylinderX(r, len, mat, parent, edge, segments = 32) {
  const g = new THREE.CylinderGeometry(r, r, len, segments);
  g.rotateZ(Math.PI / 2);
  return mesh(g, mat, parent, edge);
}

function tube(points, radius, mat, parent = scene) {
  const curve = new THREE.CatmullRomCurve3(points);
  const g = new THREE.TubeGeometry(curve, 48, radius, 10, false);
  mesh(g, mat, parent);
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)),
    lineMat(mat.color.getHex(), 0.48),
  );
  parent.add(line);
  return curve;
}

function segment(a, b, r1, r2, mat) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const g = new THREE.CylinderGeometry(r2, r1, dir.length(), 24, 1, true);
  const m = mesh(g, mat, scene, lineMat(mat.color.getHex(), 0.35));
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

/* ---------- latar teknis ---------- */

const grid = new THREE.GridHelper(28, 28, 0x16d9ff, 0x0a3a4d);
grid.material.transparent = true;
grid.material.opacity = 0.24;
grid.position.y = 0;
scene.add(grid);

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,0.85)');
  grad.addColorStop(0.18, 'rgba(255,255,255,0.36)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.08)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const glowMap = glowTexture();

function glow(color, position, scale, opacity) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowMap, color, transparent: true, opacity,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  s.position.copy(position);
  s.scale.set(scale, scale, 1);
  scene.add(s);
  return s;
}

glow(0x00c8ff, new THREE.Vector3(0, 2.8, -1.2), 9, 0.25);
glow(0xff2caa, new THREE.Vector3(0, 4.1, 0), 3.2, 0.13);

/* ---------- crankcase dan silinder transparan ---------- */

const crankcase = mesh(new THREE.SphereGeometry(1, 32, 20), MAT.shell, scene, MAT.shellLine);
crankcase.position.set(0, 1.48, 0);
crankcase.scale.set(1.32, 0.93, 1.02);

const caseBand = mesh(new THREE.TorusGeometry(1.04, 0.025, 8, 48), MAT.shell, scene);
caseBand.position.set(0, 1.48, 0);
caseBand.rotation.y = Math.PI / 2;
caseBand.scale.set(1, 0.93, 1);

const liner = mesh(
  new THREE.CylinderGeometry(0.93, 0.93, 2.65, 40, 1, true),
  MAT.shell, scene, MAT.shellLine,
);
liner.position.set(0, 3.52, 0);

const fins = new THREE.Group();
scene.add(fins);
for (let i = 0; i < 8; i++) {
  const fin = mesh(
    new THREE.CylinderGeometry(1.12, 1.12, 0.065, 40, 1, true),
    MAT.fin, fins, lineMat(0x4bdcf8, 0.42),
  );
  fin.position.y = 2.55 + i * 0.28;
}

const head = mesh(
  new THREE.CylinderGeometry(1.01, 0.95, 0.34, 40),
  MAT.shell, scene, MAT.shellLine,
);
head.position.set(0, 4.99, 0);
for (let i = 0; i < 3; i++) {
  const fin = mesh(new THREE.CylinderGeometry(1.17, 1.17, 0.055, 40, 1, true), MAT.fin, scene);
  fin.position.set(0, 5.02 + i * 0.14, 0);
}

/* dudukan mesin */
const mount = mesh(new THREE.BoxGeometry(3.25, 0.12, 2.35), ghost(0x1c8ba8, 0.13), scene, lineMat(0x248da8, 0.42));
mount.position.set(0, 0.34, 0);
for (const x of [-0.82, 0.82]) {
  const foot = mesh(new THREE.BoxGeometry(0.24, 0.55, 0.65), MAT.shell, scene, MAT.shellLine);
  foot.position.set(x, 0.63, 0);
}

/* ---------- engkol: sumbu X, radius 0,62 ---------- */

const CRANK_Y = 1.5;
const R = 0.62;
const ROD_L = 2.05;
const crank = new THREE.Group();
crank.position.set(0, CRANK_Y, 0);
scene.add(crank);

cylinderX(0.17, 3.15, MAT.crank, crank, MAT.crankLine);
for (const x of [-0.43, 0.43]) {
  const web = cylinderX(0.79, 0.18, MAT.crank, crank, MAT.crankLine);
  web.position.x = x;
  const hub = cylinderX(0.29, 0.24, MAT.rod, crank, MAT.rodLine);
  hub.position.x = x;
}
const crankPin = cylinderX(0.16, 1.08, MAT.rod, crank, MAT.rodLine);
crankPin.position.set(0, R, 0);

const flywheel = cylinderX(0.96, 0.2, ghost(0xa970ff, 0.25), crank, lineMat(0xc9a1ff, 0.72), 48);
flywheel.position.x = -1.15;
for (let i = 0; i < 6; i++) {
  const a = (i / 6) * TAU;
  const spoke = mesh(new THREE.BoxGeometry(0.24, 1.55, 0.09), ghost(0xa970ff, 0.42), crank);
  spoke.position.x = -1.15;
  spoke.rotation.x = a;
}

/* ---------- piston dan connecting rod ---------- */

const piston = new THREE.Group();
scene.add(piston);
mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.86, 36), MAT.piston, piston, MAT.pistonLine);
const crown = mesh(new THREE.CylinderGeometry(0.69, 0.69, 0.07, 36), MAT.piston, piston, MAT.pistonLine);
crown.position.y = 0.455;
for (const y of [0.25, 0.35]) {
  const ring = mesh(new THREE.TorusGeometry(0.69, 0.024, 8, 48), inner(0xffd3f1, 0.9), piston);
  ring.position.y = y;
  ring.rotation.x = Math.PI / 2;
}
cylinderX(0.12, 1.48, MAT.rod, piston, MAT.rodLine);
for (const x of [-0.42, 0.42]) {
  const clip = mesh(new THREE.TorusGeometry(0.14, 0.018, 6, 24), MAT.rod, piston);
  clip.position.x = x;
  clip.rotation.y = Math.PI / 2;
}

const rod = new THREE.Group();
scene.add(rod);
const rodBeam = mesh(new THREE.BoxGeometry(0.24, ROD_L - 0.25, 0.25), MAT.rod, rod, MAT.rodLine);
rodBeam.position.y = ROD_L / 2;
for (const [y, r, tubeR] of [[0, 0.34, 0.085], [ROD_L, 0.22, 0.065]]) {
  const end = mesh(new THREE.TorusGeometry(r, tubeR, 10, 36), MAT.rod, rod, MAT.rodLine);
  end.position.y = y;
  end.rotation.y = Math.PI / 2;
}

/* ---------- busi ---------- */

const plug = new THREE.Group();
plug.position.set(0, 5.15, 0);
scene.add(plug);
mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.72, 16), MAT.plug, plug, lineMat(0xdffcff, 0.7));
mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 6), MAT.rod, plug, MAT.rodLine).position.y = -0.32;
for (let i = 0; i < 5; i++) {
  const rib = mesh(new THREE.TorusGeometry(0.14, 0.022, 6, 20), MAT.plug, plug);
  rib.position.y = 0.02 + i * 0.1;
  rib.rotation.x = Math.PI / 2;
}
const electrode = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.4, 10), MAT.plug, plug);
electrode.position.y = -0.55;
const spark = glow(0xe8ffff, new THREE.Vector3(0, 4.7, 0), 0.6, 0);

/* ---------- intake, transfer, exhaust khas 2-tak ---------- */

const intakeCurve = tube([
  new THREE.Vector3(0.55, 1.65, -2.85),
  new THREE.Vector3(0.42, 1.65, -2.15),
  new THREE.Vector3(0.1, 1.55, -1.35),
  new THREE.Vector3(0, 1.5, -0.65),
], 0.25, MAT.intake);
const carb = mesh(new THREE.BoxGeometry(0.8, 0.72, 0.65), MAT.shell, scene, MAT.shellLine);
carb.position.set(0.55, 1.65, -2.75);
const reed = mesh(new THREE.BoxGeometry(0.65, 0.52, 0.055), inner(0x43eaff, 0.5), scene, MAT.shellLine);
reed.position.set(0, 1.52, -0.92);
reed.rotation.x = -0.25;

const transferCurves = [];
for (const side of [-1, 1]) {
  transferCurves.push(tube([
    new THREE.Vector3(side * 0.75, 1.35, 0),
    new THREE.Vector3(side * 1.03, 1.9, 0),
    new THREE.Vector3(side * 1.0, 2.75, 0),
    new THREE.Vector3(side * 0.68, 3.48, 0),
  ], 0.16, MAT.transfer));
}

const exhaustPoints = [
  new THREE.Vector3(0, 3.92, 0.82),
  new THREE.Vector3(0, 3.8, 1.35),
  new THREE.Vector3(0.08, 3.35, 1.9),
  new THREE.Vector3(0.18, 2.75, 2.28),
  new THREE.Vector3(0.25, 2.05, 2.48),
  new THREE.Vector3(0.3, 1.35, 2.57),
  new THREE.Vector3(0.32, 0.95, 2.85),
  new THREE.Vector3(0.32, 0.9, 3.55),
];
const exhaustRadii = [0.19, 0.22, 0.36, 0.53, 0.5, 0.29, 0.13];
for (let i = 0; i < exhaustRadii.length; i++) {
  const a = exhaustPoints[i];
  const b = exhaustPoints[i + 1];
  segment(a, b, exhaustRadii[i], exhaustRadii[i + 1] || 0.12, MAT.exhaust);
}
const exhaustCurve = new THREE.CatmullRomCurve3(exhaustPoints);

/* port di dinding silinder: bukaan, bukan klep */
const exhaustPort = mesh(new THREE.BoxGeometry(0.74, 0.38, 0.08), inner(0xff7438, 0.55), scene, MAT.crankLine);
exhaustPort.position.set(0, 3.92, 0.91);
for (const side of [-1, 1]) {
  const port = mesh(new THREE.BoxGeometry(0.07, 0.32, 0.62), inner(0x53ffae, 0.5), scene, lineMat(0x8bffd0, 0.75));
  port.position.set(side * 0.9, 3.48, 0);
}

/* ---------- aliran gas ---------- */

function makeFlow(curve, color, count = 18) {
  const positions = new Float32Array(count * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color, size: 0.12, map: glowMap, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);
  return { curve, points, positions, count, mat };
}

const intakeFlow = makeFlow(intakeCurve, 0x61edff, 16);
const transferFlow = makeFlow(transferCurves[0], 0x6dffbd, 20);
const transferFlow2 = makeFlow(transferCurves[1], 0x6dffbd, 20);
const exhaustFlow = makeFlow(exhaustCurve, 0xff8248, 24);

function updateFlow(flow, time, strength, speed = 0.7) {
  flow.mat.opacity = strength * 0.9;
  flow.points.visible = strength > 0.015;
  if (!flow.points.visible) return;
  for (let i = 0; i < flow.count; i++) {
    const u = (time * speed + i / flow.count) % 1;
    const p = flow.curve.getPointAt(u);
    flow.positions[i * 3] = p.x;
    flow.positions[i * 3 + 1] = p.y;
    flow.positions[i * 3 + 2] = p.z;
  }
  flow.points.geometry.attributes.position.needsUpdate = true;
}

const scanRing = mesh(new THREE.TorusGeometry(1.28, 0.014, 6, 64), ghost(0x66f2ff, 0.85), scene);
scanRing.rotation.x = Math.PI / 2;

/* ---------- timeline dan gerak ---------- */

let t = 0;
let paused = false;
let last = performance.now();
let recording = false;
let recorder = null;
let chunks = [];
let lastBlob = null;
let lastUrl = '';

const camTarget = new THREE.Vector3();
function updateCamera() {
  const az = 0.48 + 0.1 * Math.sin(t * 0.75);
  const radius = 13.2;
  const el = 0.2;
  camTarget.set(0, 2.72, 0.35);
  camera.position.set(
    radius * Math.cos(el) * Math.sin(az),
    camTarget.y + radius * Math.sin(el),
    camTarget.z + radius * Math.cos(el) * Math.cos(az),
  );
  camera.lookAt(camTarget);
}

function phaseInfo(phase) {
  if (t < 0.35) return ['X-RAY CUTAWAY', 'Tanpa klep: piston sendiri yang membuka dan menutup port.'];
  if (t > 4.55) return ['SATU PUTARAN, SATU LEDAKAN', 'Hisap, kompresi, bakar, dan buang selesai dalam 360°.'];
  if (phase < 0.22) return ['01 / PEMBAKARAN', 'Ledakan mendorong piston turun dan memutar engkol.'];
  if (phase < 0.38) return ['02 / PORT BUANG TERBUKA', 'Gas sisa keluar melalui expansion chamber oranye.'];
  if (phase < 0.65) return ['03 / TRANSFER', 'Campuran baru mengalir naik dari bak engkol.'];
  return ['04 / KOMPRESI + HISAP', 'Piston naik; bak engkol menghisap campuran baru.'];
}

const up = new THREE.Vector3(0, 1, 0);
const pinWorld = new THREE.Vector3();
const pistonWorld = new THREE.Vector3();
const rodDir = new THREE.Vector3();

function updateScene() {
  const runT = Math.max(0, t - 0.35);
  const theta = runT * (TAU / 1.65);
  const phase = (theta / TAU) % 1;
  const s = Math.sin(theta);
  const c = Math.cos(theta);

  crank.rotation.x = theta;
  const pistonY = CRANK_Y + R * c + Math.sqrt(ROD_L * ROD_L - R * R * s * s);
  piston.position.set(0, pistonY, 0);

  pinWorld.set(0, CRANK_Y + R * c, R * s);
  pistonWorld.set(0, pistonY, 0);
  rod.position.copy(pinWorld);
  rodDir.subVectors(pistonWorld, pinWorld).normalize();
  rod.quaternion.setFromUnitVectors(up, rodDir);

  /* Reed terbuka saat piston naik dan tekanan bak engkol turun. */
  reed.rotation.x = -0.25 - (phase > 0.64 ? 0.35 * Math.sin(((phase - 0.64) / 0.36) * Math.PI) : 0);

  const exhaustStrength = phase > 0.22 && phase < 0.7
    ? Math.sin(((phase - 0.22) / 0.48) * Math.PI) : 0;
  const transferStrength = phase > 0.38 && phase < 0.68
    ? Math.sin(((phase - 0.38) / 0.3) * Math.PI) : 0;
  const intakeStrength = phase > 0.65
    ? Math.sin(((phase - 0.65) / 0.35) * Math.PI) : 0;
  const running = t >= 0.35 && t <= 4.7 ? 1 : 0;

  updateFlow(exhaustFlow, t, exhaustStrength * running, 0.55);
  updateFlow(transferFlow, t, transferStrength * running, 0.85);
  updateFlow(transferFlow2, t, transferStrength * running, 0.85);
  updateFlow(intakeFlow, t, intakeStrength * running, 0.8);

  const fire = phase < 0.075 ? 1 - phase / 0.075 : 0;
  spark.material.opacity = fire * running;
  spark.scale.setScalar(0.35 + fire * 1.65);
  coreLight.intensity = 8 + fire * 35;
  coreLight.color.setHex(fire > 0.1 ? 0xff7438 : 0xff4fc8);

  scanRing.position.set(0, 1.1 + ((t * 0.62) % 1) * 4.65, 0);
  scanRing.material.opacity = 0.25 + 0.35 * Math.sin(t * 5) ** 2;
  return phase;
}

/* ---------- HUD / overlay ---------- */

const MONO = '"Space Mono", ui-monospace, monospace';
const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const tmp = new THREE.Vector3();

function project(p) {
  tmp.copy(p).project(camera);
  return { x: (tmp.x * 0.5 + 0.5) * W, y: (-tmp.y * 0.5 + 0.5) * H };
}

function text(str, x, y, font, color, align = 'left') {
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

function callout(label, anchor, dx, dy, color) {
  const p = project(anchor);
  const x = p.x + dx;
  const y = p.y + dy;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(x, y);
  ctx.lineTo(x + (dx < 0 ? -32 : 32), y);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 3.5, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.font = `700 13px ${MONO}`;
  const w = ctx.measureText(label).width;
  const bx = dx < 0 ? x - 32 - w - 16 : x + 24;
  ctx.fillStyle = 'rgba(2,10,18,0.82)';
  ctx.fillRect(bx, y - 15, w + 16, 30);
  ctx.strokeRect(bx, y - 15, w + 16, 30);
  text(label, bx + 8, y + 1, `700 13px ${MONO}`, color);
  ctx.restore();
}

function wrap(str, maxWidth, font) {
  ctx.font = font;
  const words = str.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (current && ctx.measureText(next).width > maxWidth) {
      lines.push(current);
      current = word;
    } else current = next;
  }
  if (current) lines.push(current);
  return lines;
}

function drawOverlay(phase) {
  /* scanline dan vignette dibuat ringan supaya bentuk tetap terbaca */
  ctx.save();
  ctx.fillStyle = 'rgba(85,225,255,0.025)';
  for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 1);
  const vignette = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.45, H * 0.72);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,3,10,0.72)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = 'rgba(83,231,255,0.65)';
  ctx.lineWidth = 2;
  for (const [x, y, sx, sy] of [[26, 26, 1, 1], [W - 26, 26, -1, 1], [26, H - 26, 1, -1], [W - 26, H - 26, -1, -1]]) {
    ctx.beginPath();
    ctx.moveTo(x + sx * 28, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * 28);
    ctx.stroke();
  }
  ctx.restore();

  text('X-RAY SERIES  /  02', 48, 62, `700 13px ${MONO}`, '#66eaff');
  text('MESIN MOTOR 2-TAK', 48, 108, `800 34px ${SANS}`, '#effdff');
  text('1 SILINDER  •  CUTAWAY  •  5 DETIK', 49, 145, `400 13px ${MONO}`, '#75a8b7');
  text(`${t.toFixed(2)} / 5.00 s`, W - 48, 63, `700 13px ${MONO}`, '#ff9ecf', 'right');

  const titleAlpha = THREE.MathUtils.clamp(1 - (t - 0.8) / 0.5, 0, 1);
  if (titleAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = titleAlpha;
    ctx.strokeStyle = 'rgba(83,231,255,0.7)';
    ctx.strokeRect(47, 177, 250, 34);
    text('TANPA KLEP  /  HANYA PORT', 60, 195, `700 12px ${MONO}`, '#75f2ff');
    ctx.restore();
  }

  callout('BUSI', new THREE.Vector3(0, 5.32, 0), -100, -46, '#dffcff');
  callout('PORT BUANG', new THREE.Vector3(0, 3.92, 0.94), 112, -30, '#ff986b');
  callout('PORT TRANSFER', new THREE.Vector3(-0.9, 3.48, 0), -92, 12, '#78ffc3');
  callout('BAK ENGKOL', new THREE.Vector3(-0.85, 1.45, 0), -100, 55, '#72eaff');
  callout('EXPANSION CHAMBER', new THREE.Vector3(0.25, 2.05, 2.48), 94, 68, '#ffad85');

  /* Subtitle punya pita sendiri di bawah, tidak menutupi mesin. */
  const [name, sub] = phaseInfo(phase);
  const bandY = 1058;
  ctx.fillStyle = 'rgba(2,11,20,0.9)';
  ctx.fillRect(30, bandY, W - 60, 150);
  ctx.strokeStyle = 'rgba(74,225,255,0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(30, bandY, W - 60, 150);
  ctx.fillStyle = phase < 0.22 && t > 0.35 ? '#ff7c45' : '#4de9ff';
  ctx.fillRect(30, bandY, 4, 150);
  text(name, 54, bandY + 30, `700 15px ${MONO}`, '#65eaff');
  const lines = wrap(sub, W - 116, `600 24px ${SANS}`);
  for (let i = 0; i < lines.length; i++) {
    text(lines[i], 54, bandY + 72 + i * 32, `600 24px ${SANS}`, '#effcff');
  }

  text('720 × 1280   /   30 FPS   /   PROCEDURAL 3D', W / 2, 1240, `400 11px ${MONO}`, '#4f7d8b', 'center');
  ctx.fillStyle = 'rgba(99,231,255,0.14)';
  ctx.fillRect(30, H - 12, W - 60, 3);
  ctx.fillStyle = '#54e9ff';
  ctx.fillRect(30, H - 12, (W - 60) * Math.min(1, t / END_T), 3);

  const fadeIn = Math.min(1, t / 0.2);
  const fadeOut = Math.min(1, Math.max(0, (END_T - t) / 0.22));
  const fade = Math.min(fadeIn, fadeOut);
  if (fade < 1) {
    ctx.fillStyle = `rgba(0,2,7,${1 - fade})`;
    ctx.fillRect(0, 0, W, H);
  }
}

function render() {
  const phase = updateScene();
  updateCamera();
  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  drawOverlay(phase);
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!paused) t = Math.min(END_T, t + dt);
  render();
  if (t >= END_T) {
    paused = true;
    document.getElementById('btnPause').textContent = 'Lanjut';
    if (recording) stopRecording();
  }
  requestAnimationFrame(frame);
}

/* ---------- kontrol dan rekaman ---------- */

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
  paused = false;
  btnPause.textContent = 'Jeda';
  render();
}

btnRestart.addEventListener('click', () => {
  if (!recording) restart();
});

btnPause.addEventListener('click', () => {
  if (t >= END_T) restart();
  else {
    paused = !paused;
    btnPause.textContent = paused ? 'Lanjut' : 'Jeda';
  }
});

function pickMime() {
  const types = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4;codecs=avc1',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm',
  ];
  if (!window.MediaRecorder) return '';
  return types.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

function showResult(blob, mime) {
  lastBlob = blob;
  if (lastUrl) URL.revokeObjectURL(lastUrl);
  lastUrl = URL.createObjectURL(blob);
  const mp4 = mime.includes('mp4');
  const ext = mp4 ? 'mp4' : 'webm';
  resultVideo.src = lastUrl;
  dlEl.href = lastUrl;
  dlEl.download = `mesin-2tak-xray.${ext}`;
  dlEl.textContent = `Unduh ${ext.toUpperCase()}`;
  linkNote.textContent = mp4
    ? 'Video MP4 5 detik siap. Jika Unduh tidak menyimpan, tekan Bagikan / Simpan lalu pilih Simpan Video atau Simpan ke File.'
    : 'Browser ini hanya dapat merekam WebM. Untuk MP4, buka halaman ini di Safari iOS terbaru; tombol Bagikan / Simpan tetap dapat digunakan.';
  resultEl.hidden = false;
}

function startRecording() {
  if (!view.captureStream || !window.MediaRecorder) {
    statusEl.textContent = 'Perekaman tidak didukung; gunakan Rekam Layar iPhone.';
    setTimeout(() => { statusEl.textContent = ''; }, 4000);
    return;
  }
  const mime = pickMime();
  if (!mime) {
    statusEl.textContent = 'Format rekaman tidak didukung browser ini.';
    return;
  }
  restart();
  chunks = [];
  const stream = view.captureStream(FPS);
  recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 });
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size) chunks.push(e.data);
  };
  recorder.onstop = () => {
    recording = false;
    btnRec.classList.remove('on');
    btnRec.textContent = 'Rekam 5 dtk';
    statusEl.textContent = '';
    showResult(new Blob(chunks, { type: mime.split(';')[0] }), mime);
    stream.getTracks().forEach((track) => track.stop());
  };
  recorder.start(100);
  recording = true;
  btnRec.classList.add('on');
  btnRec.textContent = 'Stop';
  statusEl.textContent = 'Merekam 5 detik…';
}

function stopRecording() {
  if (recorder && recorder.state !== 'inactive') recorder.stop();
}

btnRec.addEventListener('click', () => {
  if (recording) stopRecording();
  else startRecording();
});

shareBtn.addEventListener('click', async () => {
  if (!lastBlob) return;
  const ext = lastBlob.type.includes('mp4') ? 'mp4' : 'webm';
  const file = new File([lastBlob], `mesin-2tak-xray.${ext}`, { type: lastBlob.type });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Mesin Motor 2-Tak — X-Ray' });
      return;
    }
  } catch (e) {
    /* Pengguna membatalkan share sheet. */
  }
  window.open(lastUrl, '_blank');
});

document.getElementById('closeResult').addEventListener('click', () => {
  resultEl.hidden = true;
  resultVideo.pause();
});

/* Hook pemeriksaan tanpa query string: __twoStroke(2.5) */
window.__twoStroke = (time) => {
  t = THREE.MathUtils.clamp(Number(time) || 0, 0, END_T);
  paused = true;
  render();
  return {
    t,
    pistonY: piston.position.y,
    crankAngle: crank.rotation.x,
    rod: rod.position.toArray(),
    duration: END_T,
  };
};

async function boot() {
  try {
    await document.fonts.load('700 13px "Space Mono"');
    await document.fonts.ready;
  } catch (e) {
    /* Font cadangan monospace tetap dapat dipakai. */
  }
  statusEl.textContent = '';
  restart();
  last = performance.now();
  requestAnimationFrame(frame);
}

boot();
