import * as THREE from 'three';

/* Contoh 5 detik: 40 part dirakit cepat, kotak label acak dan tidak menutupi part. */

const W = 720, H = 1280, END_T = 5;
const view = document.getElementById('view');
view.width = W; view.height = H;
const ctx = view.getContext('2d', { alpha: false });
const statusEl = document.getElementById('status');

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = false;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x130d26);
scene.fog = new THREE.Fog(0x130d26, 30, 80);
const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 200);
scene.add(new THREE.HemisphereLight(0xbcd0ff, 0x2a1c3e, 1.05));
const key = new THREE.DirectionalLight(0xfff2df, 1.9);
key.position.set(7, 14, 9);
scene.add(key);
const rim = new THREE.DirectionalLight(0x8aa6ff, 0.8);
rim.position.set(-8, 8, -9);
scene.add(rim);

/* toon */
function gradientMap(n = 4) {
  const d = new Uint8Array(n);
  for (let i = 0; i < n; i++) d[i] = Math.round(255 * i / (n - 1));
  const t = new THREE.DataTexture(d, n, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
}
const GRAD = gradientMap(4);
const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD, ...o });
const C = {
  wood: 0xc4713c, woodD: 0x9c552c, woodDeep: 0x6d3a20, gold: 0xe2b24a, goldD: 0xb98632,
  steel: 0x93a3bd, steelD: 0x6f7e97, steelL: 0xc6d0e0, piston: 0xcbd4e2,
  red: 0xd6503e, blue: 0x3f78d8, orange: 0xc9762f, white: 0xeef2f8, dark: 0x3f4a5e, line: 0x0d0a1a,
};
const M = {};
for (const k of Object.keys(C)) if (k !== 'line') M[k] = toon(C[k]);
const trans = toon(C.steel, { transparent: true, opacity: 0.28, depthWrite: false });
const transL = toon(C.steelL, { transparent: true, opacity: 0.34, depthWrite: false });
const LINE = new THREE.LineBasicMaterial({ color: C.line });

const floor = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), toon(0x1a1230));
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.25;
scene.add(floor);
const grid = new THREE.GridHelper(120, 60, 0x7a63b8, 0x3b2d64);
grid.position.y = -0.24;
grid.material.transparent = true;
grid.material.opacity = 0.45;
scene.add(grid);

const root = new THREE.Group();
scene.add(root);

function edge(m) {
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), LINE));
  return m;
}
function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return edge(m);
}
function cylX(r, h, mat, x, y, z, seg = 16) {
  const g = new THREE.CylinderGeometry(r, r, h, seg);
  g.rotateZ(Math.PI / 2);
  const m = new THREE.Mesh(g, mat);
  m.position.set(x, y, z);
  return edge(m);
}
function cylY(r, h, mat, x, y, z, seg = 16) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y, z);
  return edge(m);
}
function tor(R, tube, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(R, tube, 6, 24), mat);
  m.position.set(x, y, z);
  return edge(m);
}

/* 40 part: [label, sub, mesh, waktu] */
const PARTS = [];
const add = (label, sub, mesh, time) => {
  mesh.userData.base = mesh.position.clone();
  mesh.userData.t = time;
  mesh.visible = false;
  root.add(mesh);
  PARTS.push({ label, sub, mesh, t: time });
};

add('BASE PLATE', 'Alas kayu: tempat mesin berdiri.', box(4.2, 0.18, 2.5, M.wood, 0, -0.09, 0), 0.10);
add('MOUNT BOLT 1', 'Baut mengunci dudukan ke alas.', cylY(0.1, 0.14, M.gold, -1.85, -0.15, -1.0, 12), 0.19);
add('MOUNT BOLT 2', 'Baut kedua mengunci sisi kiri.', cylY(0.1, 0.14, M.gold, -1.85, -0.15, 1.0, 12), 0.28);
add('MOUNT BOLT 3', 'Baut ketiga mengunci sisi kanan.', cylY(0.1, 0.14, M.gold, 1.85, -0.15, -1.0, 12), 0.37);
add('MOUNT BOLT 4', 'Baut terakhir mengunci dudukan.', cylY(0.1, 0.14, M.gold, 1.85, -0.15, 1.0, 12), 0.46);
add('CRANKSHAFT', 'Poros engkol mengubah gerak lurus jadi putaran.', cylX(0.14, 3.5, M.steelD, 0, 1.4, 0, 20), 0.55);
add('FLYWHEEL', 'Flywheel menyimpan tenaga putar mesin.', cylX(0.9, 0.2, M.goldD, -1.85, 1.4, 0, 32), 0.64);
add('FLYWHEEL NUT', 'Mur besar mengunci flywheel ke engkol.', cylX(0.2, 0.14, M.goldD, -2.06, 1.4, 0, 16), 0.73);
add('CRANK SEAL', 'Seal menahan oli di ujung poros engkol.', cylX(0.3, 0.08, M.dark, -1.62, 1.4, 0, 20), 0.82);
add('CRANK PULLEY', 'Pulley engkol penggerak sabuk aksesori.', cylX(0.42, 0.28, M.goldD, -2.45, 1.4, 0, 22), 0.91);
add('CRANK DAMPER', 'Peredam getaran meredam puntiran engkol.', cylX(0.46, 0.16, M.dark, -1.98, 1.4, 0, 24), 1.00);
add('MAIN CAP', 'Tutup bantalan utama memegang engkol.', box(0.72, 0.22, 1.05, M.steelD, 0, 0.78, 0), 1.09);
add('MAIN BOLT 1', 'Baut bantalan kiri dikencangkan.', cylY(0.08, 0.18, M.gold, -0.26, 0.98, 0.36, 10), 1.18);
add('MAIN BOLT 2', 'Baut bantalan kanan dikencangkan.', cylY(0.08, 0.18, M.gold, 0.26, 0.98, 0.36, 10), 1.27);
add('CONNECTING ROD', 'Batang piston menyambung engkol ke piston.', box(0.18, 0.62, 0.2, M.steel, 0, 1.75, 0), 1.36);
add('PISTON', 'Piston naik-turun di dalam silinder.', cylY(0.44, 0.72, M.piston, 0, 2.3, 0, 22), 1.45);
add('PISTON RING 1', 'Ring atas mengunci kompresi.', tor(0.45, 0.026, M.goldD, 0, 2.52, 0), 1.54);
add('PISTON RING 2', 'Ring kedua mengatur pelumasan dinding.', tor(0.45, 0.026, M.goldD, 0, 2.64, 0), 1.63);
add('PISTON PIN', 'Pin mengikat piston ke batang piston.', cylX(0.1, 0.95, M.steelD, 0, 2.3, 0, 12), 1.72);
add('CYLINDER BLOCK', 'Blok silinder: rumah piston, dibuat transparan.', box(1.65, 1.4, 1.25, trans, 0, 2.1, 0), 1.81);
add('BLOCK BOLT 1', 'Baut blok kiri dikencangkan.', cylY(0.07, 0.2, M.gold, -0.72, 2.85, -0.5, 10), 1.90);
add('BLOCK BOLT 2', 'Baut blok kanan dikencangkan.', cylY(0.07, 0.2, M.gold, 0.72, 2.85, -0.5, 10), 1.99);
add('HEAD GASKET', 'Paking merapatkan kepala ke blok.', box(1.72, 0.03, 1.28, M.steelL, 0, 3.15, 0), 2.08);
add('CYLINDER HEAD', 'Kepala silinder menutup ruang bakar.', box(1.72, 0.34, 1.28, transL, 0, 3.35, 0), 2.17);
add('HEAD BOLT 1', 'Baut kepala kiri dikunci torsi tinggi.', cylY(0.075, 0.16, M.goldD, -0.78, 3.49, -0.5, 10), 2.26);
add('HEAD BOLT 2', 'Baut kepala kanan dikunci torsi tinggi.', cylY(0.075, 0.16, M.goldD, 0.78, 3.49, -0.5, 10), 2.35);
add('VALVE IN', 'Klep masuk membuka saat langkah hisap.', cylY(0.055, 0.56, M.steelD, 0.12, 3.68, -0.32, 10), 2.44);
add('VALVE OUT', 'Klep buang membuka saat langkah buang.', cylY(0.055, 0.56, M.steelD, 0.12, 3.68, 0.32, 10), 2.53);
add('SPRING', 'Pegas mengembalikan klep ke tempatnya.', tor(0.1, 0.024, M.steel, 0.12, 3.7, -0.32), 2.62);
add('CAMSHAFT', 'Camshaft menekan klep sesuai urutan.', cylX(0.09, 3, M.steelD, 0, 3.98, 0, 16), 2.71);
add('VALVE COVER', 'Tutup katup melindungi camshaft.', box(1.78, 0.14, 1.32, M.gold, 0, 4.25, 0), 2.80);
add('TIMING SPROCKET', 'Gear atas penggerak rantai timing.', cylX(0.6, 0.16, M.gold, 2.35, 3.98, 0, 24), 2.89);
add('CRANK SPROCKET', 'Gear bawah rantai, seputar engkol.', cylX(0.3, 0.16, M.goldD, 2.35, 1.4, 0, 20), 2.98);
add('TIMING CHAIN', 'Rantai mengikat engkol dan camshaft.', tor(0.55, 0.06, M.steelD, 2.35, 2.7, 0), 3.07);
add('SPARK PLUG', 'Busi menyulut campuran di ruang bakar.', cylY(0.09, 0.34, M.steelL, 0, 3.7, 0, 12), 3.16);
add('INTAKE PIPE', 'Pipa biru mengantar campuran ke silinder.', box(1.6, 0.16, 0.16, M.blue, -0.6, 2.7, -0.7), 3.25);
add('EXHAUST PIPE', 'Pipa oranye membuang gas sisa.', box(1.6, 0.16, 0.16, M.orange, 0.9, 3.0, 0.7), 3.34);
add('STARTER', 'Starter memutar engkol pertama kali.', cylX(0.24, 0.7, M.steelD, -1.45, 1.05, -0.5, 16), 3.43);
add('BATTERY', 'Baterai menyimpan listrik untuk starter.', box(0.95, 0.5, 0.62, M.dark, 1.65, 0.55, 0.95), 3.52);
add('NAMEPLATE', 'Papan nama: mesin selesai dirakit.', box(1.0, 0.28, 0.04, M.gold, 1.0, -0.02, 1.27), 3.61);

/* partikel ignition */
const sparks = [];
{
  const n = 16;
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0xffc070, size: 0.2, transparent: true, opacity: 0, depthWrite: false });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.visible = false;
  root.add(pts);
  sparks.push({ pts, pos, n });
}

let t = 0, paused = false, last = performance.now();
let recording = false, recorder = null, chunks = [], lastBlob = null, lastUrl = '';

function easeOutBack(x) {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function update() {
  for (const p of PARTS) {
    const k = THREE.MathUtils.clamp((t - p.t) / 0.18, 0, 1);
    p.mesh.visible = k > 0;
    const e = easeOutBack(k);
    p.mesh.position.copy(p.mesh.userData.base);
    p.mesh.position.y += (1 - e) * 2.4;
    p.mesh.scale.setScalar(0.85 + 0.15 * e);
  }
  const ig = (t - 3.8) / 0.5;
  const sp = sparks[0];
  sp.pts.visible = ig > 0 && ig < 1;
  if (sp.pts.visible) {
    for (let i = 0; i < sp.n; i++) {
      const a = (i / sp.n) * Math.PI * 2;
      const r = ig * 1.4;
      sp.pos[i * 3] = Math.cos(a) * r * 0.6;
      sp.pos[i * 3 + 1] = 3.9 + Math.sin(a) * r;
      sp.pos[i * 3 + 2] = Math.sin(a) * r * 0.4;
    }
    sp.pts.geometry.attributes.position.needsUpdate = true;
    sp.pts.material.opacity = Math.max(0, 1 - ig);
  }
  const az = 0.6 + 0.1 * Math.sin(t * 1.1);
  const r = 17.5;
  const el = 0.26;
  camera.position.set(Math.sin(az) * Math.cos(el) * r, 3.0 + Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r);
  camera.lookAt(0, 2.6, 0);
}

/* overlay */
const PIXEL = '"Press Start 2P", monospace';
const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const tmpV = new THREE.Vector3();

function drawLabel(text, alpha, idx) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `16px ${PIXEL}`;
  const tw = ctx.measureText(text).width;
  const bw = tw + 28;
  const bh = 44;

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
  const topLimit = 180, bottomLimit = H - 260;
  const cands = [
    { x: minX - bw - 30, y: minY + 30 },
    { x: maxX + 30, y: minY + 30 },
    { x: minX - bw - 30, y: maxY - 80 },
    { x: maxX + 30, y: maxY - 80 },
    { x: (minX + maxX) / 2 - bw / 2, y: minY - bh - 26 },
    { x: (minX + maxX) / 2 - bw / 2, y: maxY + 26 },
  ];
  const valid = cands.filter((c) => c.x >= 16 && c.x + bw <= W - 16 && c.y >= topLimit && c.y + bh <= bottomLimit);
  const h = Math.abs(Math.sin((idx + 1) * 12.9898 + 4.1414));
  let pick = valid.length ? valid[Math.floor(h * valid.length) % valid.length]
    : { x: h < 0.5 ? 16 : W - bw - 16, y: topLimit + (bottomLimit - topLimit - bh) * h };
  const bx = Math.max(16, Math.min(W - 16 - bw, pick.x));
  const by = Math.max(topLimit, Math.min(bottomLimit - bh, pick.y));

  // garis penunjuk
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
  ctx.fillStyle = '#fff6e8';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + 14, by + bh / 2 + 1);
  ctx.restore();
}

function wrap(str, maxW) {
  ctx.font = `700 28px ${SANS}`;
  const words = str.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawSubtitle(text, alpha) {
  if (alpha <= 0 || !text) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 28px ${SANS}`;
  const lines = wrap(text, W - 96);
  const baseY = H - 150 - (lines.length - 1) * 36;
  ctx.lineWidth = 8;
  ctx.strokeStyle = 'rgba(0,0,0,0.9)';
  ctx.lineJoin = 'round';
  for (let i = 0; i < lines.length; i++) ctx.strokeText(lines[i], W / 2, baseY + i * 36);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < lines.length; i++) ctx.fillText(lines[i], W / 2, baseY + i * 36);
  ctx.restore();
}

function drawOverlay() {
  // header
  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = '#e0a040';
  ctx.fillRect(0, 64, W, 2);
  ctx.textBaseline = 'middle';
  ctx.font = `14px ${PIXEL}`;
  ctx.fillStyle = '#f2ead8';
  ctx.fillText('CONTOH 5 DETIK', 24, 26);
  ctx.font = `700 11px "Space Mono", monospace`;
  ctx.fillStyle = '#ff9a3c';
  ctx.fillText('40 PART  •  KOTAK LABEL ACAK', 24, 48);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#fff';
  ctx.fillText(`${t.toFixed(2)} / 5.00 s`, W - 24, 32);
  ctx.textAlign = 'left';

  // label + subtitle part aktif
  for (let i = 0; i < PARTS.length; i++) {
    const p = PARTS[i];
    const next = i + 1 < PARTS.length ? PARTS[i + 1].t : 3.8;
    if (t < p.t || t >= next + 0.06) continue;
    const a = Math.min(1, (t - p.t) / 0.05) * Math.min(1, Math.max(0, (next - t) / 0.05));
    drawLabel(p.label, a, i);
    drawSubtitle(p.sub, a);
  }

  // ignition
  const ig = (t - 3.8) / 0.5;
  if (ig >= 0 && ig < 1) {
    const a = Math.min(1, ig * 4) * Math.min(1, (1 - ig) * 4);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.font = `30px ${PIXEL}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffb347';
    ctx.shadowColor = '#ff5a1f';
    ctx.shadowBlur = 24;
    ctx.fillText('NYALA!', W / 2, 340);
    ctx.restore();
  }

  // akhir
  if (t >= 4.3) {
    const a = Math.min(1, (t - 4.3) / 0.3);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.font = `20px ${PIXEL}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2ead8';
    ctx.fillText('40 PART SELESAI', W / 2, H * 0.78);
    ctx.restore();
  }

  // progress
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(0, H - 8, W, 5);
  ctx.fillStyle = '#ff9a3c';
  ctx.fillRect(0, H - 8, W * Math.min(1, t / END_T), 5);
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!paused) t = Math.min(END_T, t + dt);
  update();
  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  drawOverlay();
  if (t >= END_T) {
    paused = true;
    if (recording) stopRecording();
  }
  requestAnimationFrame(frame);
}

function restart() {
  t = 0; paused = false;
  for (const p of PARTS) p.mesh.visible = false;
  sparks[0].pts.visible = false;
}
function pickMime() {
  const l = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  return window.MediaRecorder ? (l.find((m) => MediaRecorder.isTypeSupported(m)) || '') : '';
}
function startRecording() {
  if (!view.captureStream || !window.MediaRecorder) { statusEl.textContent = 'Tidak didukung.'; return; }
  const mime = pickMime();
  if (!mime) return;
  restart();
  chunks = [];
  document.getElementById('controls').style.visibility = 'hidden';
  const stream = view.captureStream(30);
  recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5000000 });
  recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  recorder.onstop = () => {
    lastBlob = new Blob(chunks, { type: mime.split(';')[0] });
    if (lastUrl) URL.revokeObjectURL(lastUrl);
    lastUrl = URL.createObjectURL(lastBlob);
    const ext = mime.includes('mp4') ? 'mp4' : 'webm';
    const dl = document.getElementById('dl');
    if (dl) { dl.href = lastUrl; dl.download = `contoh-5dtk.${ext}`; dl.textContent = `Unduh ${ext.toUpperCase()}`; }
    const r = document.getElementById('result');
    if (r) r.hidden = false;
    recording = false;
    document.getElementById('btnRec').classList.remove('on');
    document.getElementById('controls').style.visibility = '';
    stream.getTracks().forEach((tr) => tr.stop());
  };
  recorder.start(100);
  recording = true;
  document.getElementById('btnRec').classList.add('on');
  statusEl.textContent = 'Merekam 5 detik…';
}
function stopRecording() { if (recorder && recorder.state !== 'inactive') recorder.stop(); }

document.getElementById('btnRestart').onclick = () => { if (!recording) restart(); };
document.getElementById('btnRec').onclick = () => { if (recording) stopRecording(); else startRecording(); };

window.__contoh = (time) => {
  t = Math.max(0, Math.min(END_T, Number(time) || 0));
  paused = true;
  update();
  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  drawOverlay();
  return { t, parts: PARTS.length };
};

async function boot() {
  try {
    await document.fonts.load('16px "Press Start 2P"');
    await document.fonts.ready;
  } catch (e) { /* abaikan */ }
  statusEl.textContent = '';
  restart();
  last = performance.now();
  requestAnimationFrame(frame);
}
boot();
