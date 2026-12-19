import * as THREE from 'three';

/* Kontak sheet 14 konsep latar & panggung — 4×4 sel, tiap sel dirender
   dari scene Three.js sendiri lalu digambar ke satu kanvas 720×1280. */

const W = 720;
const H = 1280;
const CW = 180;
const CH = 320;
const COLS = 4;

const view = document.getElementById('view');
view.width = W; view.height = H;
const ctx = view.getContext('2d', { alpha: false });
const statusEl = document.getElementById('status');

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(CW, CH, false);
renderer.toneMapping = THREE.NoToneMapping;

function gradientMap(n = 4) {
  const d = new Uint8Array(n);
  for (let i = 0; i < n; i++) d[i] = Math.round(255 * i / (n - 1));
  const t = new THREE.DataTexture(d, n, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
}
const GRAD = gradientMap(4);

function M(color, opts = {}) {
  return new THREE.MeshToonMaterial({ color, gradientMap: GRAD, ...opts });
}

function mesh(geo, mat, parent, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = false;
  parent.add(m);
  return m;
}
function box(w, h, d, mat, p, x = 0, y = 0, z = 0) { return mesh(new THREE.BoxGeometry(w, h, d), mat, p, x, y, z); }
function cyl(r, h, mat, p, x = 0, y = 0, z = 0, seg = 14) { return mesh(new THREE.CylinderGeometry(r, r, h, seg), mat, p, x, y, z); }
function sph(r, mat, p, x = 0, y = 0, z = 0) { return mesh(new THREE.SphereGeometry(r, 12, 9), mat, p, x, y, z); }

/* mesin contoh yang sama di semua panggung */
function addMachine(scene) {
  const g = new THREE.Group();
  scene.add(g);
  box(3.9, 0.16, 2.3, M(0x6d3a20), g, 0, -0.09, 0);
  box(4.1, 0.05, 2.5, M(0xe2b24a), g, 0, -0.19, 0);
  box(2.4, 1.5, 1.2, M(0x93a3bd), g, 0, 1.15, 0);
  box(2.5, 0.3, 1.25, M(0xc6d0e0), g, 0, 2.05, 0);
  cyl(0.5, 0.6, M(0xe2b24a), g, -1.7, 0.5, 0, 20);
  cyl(0.12, 2.8, M(0x6f7e97), g, -1.7, 1.2, 0, 12).rotation.z = 0;
  box(0.3, 1.4, 0.3, M(0xd6503e), g, 1.0, 2.8, 0);
  cyl(0.16, 0.7, M(0x3f78d8), g, -0.9, 2.9, 0.5, 12);
  cyl(0.16, 0.7, M(0xc9762f), g, 0.2, 2.9, -0.5, 12);
  return g;
}

/* panggung A/B/C/D */
function addStage(scene, type, color) {
  const g = new THREE.Group();
  scene.add(g);
  if (type === 'A') { // meja kerja
    box(5.2, 0.2, 3.4, M(color ?? 0xc4713c), g, 0, -0.1, 0);
    box(5.4, 0.08, 3.6, M(0x9c552c), g, 0, -0.24, 0);
    for (const x of [-2.2, 2.2]) for (const z of [-1.4, 1.4]) box(0.22, 2.0, 0.22, M(0x6d3a20), g, x, -1.2, z);
  } else if (type === 'B') { // turntable
    cyl(4.6, 0.2, M(0x6f7e97), g, 0, -0.28, 0, 40);
    cyl(4.1, 0.14, M(0xe2b24a), g, 0, -0.14, 0, 40);
    cyl(4.9, 0.06, M(0x3f4a5e), g, 0, -0.42, 0, 40);
  } else if (type === 'C') { // pedestal
    box(5.2, 0.9, 3.8, M(0xeef2f8), g, 0, -0.45, 0);
    box(5.6, 0.12, 4.2, M(0x93a3bd), g, 0, -0.06, 0);
    box(5.8, 0.2, 4.4, M(0x3f4a5e), g, 0, -1.0, 0);
  } else { // pabrik D
    box(6.8, 0.3, 4.6, M(0x3f4a5e), g, 0, -0.15, 0);
    for (const x of [-3.0, 3.0]) box(0.16, 1.8, 0.16, M(0x6f7e97), g, x, 0.9, -2.0);
    box(6.2, 0.14, 0.16, M(0x6f7e97), g, 0, 1.8, -2.0);
  }
  return g;
}

/* 14 konsep */
const CONCEPTS = [
  { id: 1, name: 'Studio Ungu', bg: 0x130d26, fog: [22, 60], floor: 0x1a1230, grid: [0x7a63b8, 0x3b2d64, 0.5], stage: 'B',
    setup(s, L) { s.add(new THREE.HemisphereLight(0xbcd0ff, 0x2a1c3e, 1.0)); L([0xfff2df, 1.8, 7, 12, 9]); L([0x8aa6ff, 0.8, -8, 8, -9]);
      for (const r of [5.6, 7.2, 9.0]) { const ring = mesh(new THREE.RingGeometry(r, r + 0.08, 48), new THREE.MeshBasicMaterial({ color: 0x9a6238, side: THREE.DoubleSide }), s); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; } } },
  { id: 2, name: 'Bengkel Kayu', bg: 0x2a1c14, fog: [16, 46], floor: 0x3a2a1c, grid: null, stage: 'A',
    setup(s, L) { s.add(new THREE.HemisphereLight(0xffe0b0, 0x201410, 0.7)); L([0xffc98a, 2.2, 4, 9, 7]); L([0xffb060, 0.9, 0, 5, 0]);
      box(5.0, 0.12, 0.3, M(0x9c552c), s, 0, 4.4, -2.6); box(5.0, 0.12, 0.3, M(0x9c552c), s, 0, 3.0, -2.6);
      for (const x of [-1.8, 0, 1.8]) box(0.12, 1.0, 0.12, M(0x6d3a20), s, x, 3.85, -2.6);
      cyl(0.16, 0.5, M(0x3f4a5e), s, 0, 4.2, -0.4, 10); sph(0.2, M(0xffd27a), s, 0, 3.95, -0.4); } },
  { id: 3, name: 'Lantai Kaca', bg: 0x05070c, fog: [30, 90], floor: 0x0a0e16, grid: [0x14324a, 0x0a1826, 0.35], stage: 'B', phong: true,
    setup(s, L) { s.add(new THREE.HemisphereLight(0x9fd0ff, 0x05070c, 0.7)); L([0xffffff, 1.9, 6, 10, 6]); L([0x66d8ff, 1.2, -6, 6, -6]);
      for (const z of [-2.2, -1.2, 0, 1.2, 2.2]) box(0.1, 0.08, 9, M(0xffffff), s, 0, 9, z);
      for (const x of [-3.6, 3.6]) box(0.2, 5, 0.2, M(0x9fd0ff, { transparent: true, opacity: 0.35 }), s, x, 2.6, -3); } },
  { id: 4, name: 'Panggung Teater', bg: 0x0a0508, fog: [22, 64], floor: 0x1a0f0c, grid: null, stage: 'C',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x2a1a20, 0x000000, 0.45)); L([0xfff0d0, 2.2, 0, 9, 3]);
      box(12, 0.06, 7, M(0x5a1418), s, 0, 0.02, 0);
      for (const x of [-5.2, 5.2]) { box(0.5, 9, 0.8, M(0x6a1820), s, x, 4.5, -2.6); box(0.5, 9, 0.8, M(0x7a1c22), s, x * 0.86, 4.5, -2.8); }
      box(9.4, 0.12, 0.6, M(0x6a1820), s, 0, 8.4, -2.4); } },
  { id: 5, name: 'Hangar Industri', bg: 0x10161c, fog: [26, 80], floor: 0x2a3038, grid: null, stage: 'D',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x8a9aaa, 0x101418, 0.55)); L([0xffd0a0, 1.6, 3, 7, 2]); L([0xbfd8ff, 0.7, -6, 8, -6]);
      for (const x of [-2.8, 2.8]) box(0.3, 8, 0.3, M(0x6f7e97), s, x, 4, -3);
      box(6.2, 0.24, 0.3, M(0x6f7e97), s, 0, 8, -3);
      box(0.8, 0.12, 0.3, M(0x3f4a5e), s, -2.8, 7.6, -2.7); sphereLamp(s, -2.8, 7.4, -2.7); sphereLamp(s, 2.8, 7.4, -2.7);
      for (const z of [-1.4, 0, 1.4]) box(20, 0.02, 0.14, M(0xc8a020), s, 0, 0.02, z); } },
  { id: 6, name: 'Laboratorium Putih', bg: 0xeef3f7, fog: [30, 100], floor: 0xf6fafc, grid: [0xbfd4e2, 0xdbe8f0, 0.6], stage: 'C',
    setup(s, L) { s.add(new THREE.HemisphereLight(0xffffff, 0xc0d0e0, 1.1)); L([0xffffff, 1.4, 6, 12, 8]); L([0xcfe8ff, 0.6, -6, 6, -8]);
      for (const x of [-3.2, 3.2]) box(0.08, 3.4, 2.8, M(0x9fd8f0, { transparent: true, opacity: 0.25 }), s, x, 1.8, -2.6);
      for (const x of [-1.5, 0, 1.5]) box(1.4, 0.06, 0.5, M(0xffffff), s, x, 6, -0.6);
      box(5.2, 0.05, 3.8, M(0x4aa8d8), s, 0, 0.01, 0); } },
  { id: 7, name: 'Luar Angkasa', bg: 0x02030a, fog: null, floor: null, grid: null, stage: 'B',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x1a2a4a, 0x000000, 0.6)); L([0xffffff, 2.2, 10, 6, 8]); L([0x4a8aff, 0.9, -8, -2, -8]);
      const starGeo = new THREE.BufferGeometry(); const pts = [];
      for (let i = 0; i < 90; i++) pts.push((Math.sin(i * 127.1) * 30), (Math.abs(Math.sin(i * 311.7)) * 24) - 2, (Math.cos(i * 74.7) * 30) - 6);
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      s.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.18, sizeAttenuation: true })));
      sph(5.5, M(0x2a4a8a), s, -13, -1, -26);
      box(2.4, 0.05, 1.1, M(0x2a4a7a), s, -4.6, 0.8, 0).rotation.z = 0.3;
      box(2.4, 0.05, 1.1, M(0x2a4a7a), s, 4.6, 0.8, 0).rotation.z = -0.3; } },
  { id: 8, name: 'Bawah Air', bg: 0x062030, fog: [8, 34], floor: 0x0e3a4a, grid: null, stage: 'C',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x4aa8c8, 0x062030, 0.9)); L([0x9fe8ff, 1.2, 4, 14, 2]);
      for (let i = 0; i < 14; i++) sph(0.08 + (i % 3) * 0.04, M(0xcfe8f0, { transparent: true, opacity: 0.6 }), s, Math.sin(i * 2.1) * 3.4, 0.8 + (i % 5) * 1.1, Math.cos(i * 1.7) * 2.2);
      for (const x of [-2.8, -1.8, 2.2, 3.1]) { const g = box(0.08, 1.9, 0.08, M(0x2a7a4a), s, x, 0.5, -2.4); g.rotation.z = 0.2 * Math.sin(x * 3); }
      const c1 = mesh(new THREE.ConeGeometry(1.2, 9, 10, 1, true), M(0x9fe8ff, { transparent: true, opacity: 0.12 }), s, 0, 4.5, 0); c1.rotation.x = 0.2; } },
  { id: 9, name: 'Gurun Senja', bg: 0x3a2418, fog: [18, 70], floor: 0x8a5a34, grid: null, stage: 'A',
    setup(s, L) { s.add(new THREE.HemisphereLight(0xffd0a0, 0x3a2418, 0.8)); L([0xffb060, 2.2, 12, 5, 6]);
      sph(2.2, M(0xffc060), s, 9, 5, -16);
      for (const [x, z, r] of [[-7, -12, 5], [6, -14, 6], [0, -18, 8]]) { const c = mesh(new THREE.ConeGeometry(r, r * 0.5, 12), M(0x7a4e2e), s, x, 0, z); c.rotation.x = 0; }
      for (const [x, z] of [[-3.4, -1.8], [3.6, -2.4]]) { box(0.22, 1.8, 0.22, M(0x3a6a3a), s, x, 0.9, z); box(0.5, 0.2, 0.2, M(0x3a6a3a), s, x - 0.22, 1.2, z); } } },
  { id: 10, name: 'Hutan / Kanopi', bg: 0x0e1a10, fog: [10, 40], floor: 0x1e3a1c, grid: null, stage: 'A',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x8ad080, 0x0e1a10, 0.7)); L([0xfff0c0, 1.6, 6, 12, 4]);
      for (let i = 0; i < 7; i++) { const x = -6 + i * 2; cyl(0.24, 8, M(0x3a2a1c), s, x, 3.6, -5 - (i % 3) * 1.6, 8); sph(1.8 + (i % 2) * 0.4, M(0x1e5a24), s, x, 7 + (i % 2) * 0.6, -5 - (i % 3) * 1.6); }
      for (const x of [-2, 1.2]) { const c = mesh(new THREE.ConeGeometry(1.6, 7, 10, 1, true), M(0xd8ffb0, { transparent: true, opacity: 0.12 }), s, x, 4.4, 0); c.rotation.x = 0.25; }
      for (let i = 0; i < 6; i++) box(1.3, 0.06, 1.1, M(0x2a5a22), s, -2.6 + i * 1.0, 0.04, 1.4 - (i % 3) * 0.5); } },
  { id: 11, name: 'Kota Malam', bg: 0x070a18, fog: [22, 80], floor: 0x141a28, grid: null, stage: 'D',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x2a3a6a, 0x05060e, 0.5)); L([0x9fb8ff, 0.9, -6, 10, -8]); L([0xffb060, 1.4, 3, 4, 2]);
      for (let i = 0; i < 10; i++) { const w = 2 + (i % 3), h = 5 + ((i * 7) % 9), x = -11 + i * 2.4; box(w, h, 2.4, M(0x0e1420), s, x, h / 2 - 0.4, -11 - (i % 2) * 2);
        for (let k = 0; k < 4; k++) box(0.3, 0.36, 0.05, M(k % 2 ? 0xffd070 : 0x80c8ff), s, x - w / 2 + 0.5 + (k % 2) * 0.8, 1 + k * (h / 5), -9.6 - (i % 2) * 2); }
      for (const x of [-3.2, 3.2]) { box(0.08, 3.4, 0.08, M(0x3f4a5e), s, x, 1.7, 1.6); sph(0.24, M(0xfff0c0), s, x, 3.5, 1.6); } } },
  { id: 12, name: 'Tambang Bawah Tanah', bg: 0x0a0806, fog: [16, 44], floor: 0x2a2018, grid: null, stage: 'D',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x6a5030, 0x050403, 0.7)); L([0xffb040, 1.8, 4, 5, 2]); L([0x8aa0c0, 0.5, -4, 6, 4]);
      for (let i = 0; i < 8; i++) { const x = -9 + i * 2.4; box(2.2, 5.2, 1.2, M(0x2a2018), s, x, 2.2, -7.5); box(0.24, 3.8, 0.24, M(0x3a2a1c), s, x + 1.0, 1.7, -4.8); }
      for (const x of [-2.4, 0.4, 3.0]) { sph(0.16, M(0xffc060), s, x, 3.7, -4.2); }
      for (const z of [-1.0, 1.0]) box(16, 0.06, 0.12, M(0x6f7e97), s, 0, 0.02, z); } },
  { id: 13, name: 'Museum / Vitrine', bg: 0x14161a, fog: [20, 70], floor: 0x1e2228, grid: null, stage: 'C',
    setup(s, L) { s.add(new THREE.HemisphereLight(0xc8d0e0, 0x0a0c10, 0.5)); L([0xffffff, 1.8, 3, 6, 2]); L([0xffe0b0, 0.7, 0, 5, -5]);
      for (const x of [-2.8, 2.8]) for (const z of [-2, 2]) box(0.07, 4.8, 0.07, M(0xcfe8f0, { transparent: true, opacity: 0.22 }), s, x, 2.3, z);
      box(5.8, 0.08, 4.2, M(0x6f7e97), s, 0, 4.75, 0);
      box(7, 0.03, 5, M(0x2a2a34), s, 0, 0.01, 0);
      for (const x of [-1.6, 1.6]) { const c = mesh(new THREE.ConeGeometry(1.4, 4, 10, 1, true), M(0xffffff, { transparent: true, opacity: 0.12 }), s, x, 3.4, 0); c.rotation.x = 0; } } },
  { id: 14, name: 'Panggung Neon', bg: 0x06021a, fog: [22, 70], floor: 0x0e0828, grid: [0xff2bd6, 0x4a1a8a, 0.7], stage: 'B',
    setup(s, L) { s.add(new THREE.HemisphereLight(0x2a1a5a, 0x05000c, 0.6)); L([0x00e5ff, 1.1, 6, 8, 6]); L([0xff2bd6, 1.3, -6, 6, -6]);
      for (const x of [-4, 4]) box(0.08, 7, 0.08, M(0x00e5ff, { transparent: true, opacity: 0.45 }), s, x, 3.5, -3.2);
      for (const y of [2.2, 4.8]) { const torus = mesh(new THREE.TorusGeometry(5.2, 0.04, 6, 40), M(0x00e5ff), s, 0, y, -3.2); }
      const ring = mesh(new THREE.TorusGeometry(4.4, 0.05, 6, 40), M(0x00e5ff), s, 0, 0.02, 0); ring.rotation.x = -Math.PI / 2; } },
];

function sphereLamp(s, x, y, z) { sph(0.26, M(0xfff0c0), s, x, y, z); }

function buildScene(c) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(c.bg);
  if (c.fog) scene.fog = new THREE.Fog(c.bg, c.fog[0], c.fog[1]);

  const L = (arr) => {
    const l = new THREE.DirectionalLight(arr[0], arr[1]);
    l.position.set(arr[2], arr[3], arr[4]);
    scene.add(l);
  };

  if (c.floor !== null && c.floor !== undefined) {
    const fm = c.phong
      ? new THREE.MeshPhongMaterial({ color: c.floor, shininess: 90, specular: 0x8899aa })
      : M(c.floor);
    const fl = mesh(new THREE.PlaneGeometry(120, 120), fm, scene, 0, 0, 0);
    fl.rotation.x = -Math.PI / 2;
  }
  if (c.grid) {
    const g = new THREE.GridHelper(80, 80, c.grid[0], c.grid[1]);
    g.material.transparent = true; g.material.opacity = c.grid[2]; g.material.depthWrite = false;
    g.position.y = 0.01;
    scene.add(g);
  }
  addStage(scene, c.stage, c.stage === 'A' ? 0xc4713c : undefined);
  c.setup(scene, L);
  addMachine(scene);

  const camera = new THREE.PerspectiveCamera(38, CW / CH, 0.1, 300);
  const r = 19, el = 0.3, az = 0.7, ty = 2.6;
  camera.position.set(Math.sin(az) * Math.cos(el) * r, ty + Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r);
  camera.lookAt(0, ty, 0);
  return scene;
}

function disposeScene(scene) {
  scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
      else o.material.dispose();
    }
  });
}

function labelCell(x, y, num, name) {
  ctx.save();
  ctx.fillStyle = 'rgba(4,4,10,0.72)';
  ctx.fillRect(x, y + CH - 34, CW, 34);
  ctx.fillStyle = '#ffb347';
  ctx.font = '700 11px "Space Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num).padStart(2, '0'), x + 8, y + CH - 17);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 11px "Space Mono", monospace';
  const nm = name.length > 19 ? name.slice(0, 18) + '…' : name;
  ctx.fillText(nm, x + 30, y + CH - 17);
  ctx.restore();
}

function drawTitleCell(x, y) {
  ctx.save();
  ctx.fillStyle = '#0d0a1c';
  ctx.fillRect(x, y, CW, CH);
  ctx.strokeStyle = '#e0a040'; ctx.lineWidth = 4; ctx.strokeRect(x + 6, y + 6, CW - 12, CH - 12);
  ctx.strokeStyle = 'rgba(90,74,122,0.9)'; ctx.lineWidth = 1.5; ctx.strokeRect(x + 14, y + 14, CW - 28, CH - 28);
  ctx.fillStyle = '#f2ead8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '16px "Press Start 2P"'; ctx.fillText('14', x + CW / 2, y + 96);
  ctx.fillStyle = '#ff9a3c'; ctx.font = '12px "Press Start 2P"'; ctx.fillText('LATAR &', x + CW / 2, y + 144); ctx.fillText('PANGGUNG', x + CW / 2, y + 172);
  ctx.fillStyle = '#b9aed6'; ctx.font = '700 10px "Space Mono", monospace';
  ctx.fillText('KONSEP 1–14', x + CW / 2, y + 214);
  ctx.fillText('SKILL/PANGGUNG.MD', x + CW / 2, y + 234);
  ctx.restore();
}

function drawLegendCell(x, y) {
  ctx.save();
  ctx.fillStyle = '#11131a'; ctx.fillRect(x, y, CW, CH);
  ctx.strokeStyle = '#2a3342'; ctx.lineWidth = 2; ctx.strokeRect(x + 4, y + 4, CW - 8, CH - 8);
  ctx.fillStyle = '#9fd0ff'; ctx.font = '700 11px "Space Mono", monospace'; ctx.textBaseline = 'middle';
  ctx.fillText('MODEL ALAS', x + 14, y + 34);
  ctx.fillStyle = '#e8f0ff'; ctx.font = '700 10px "Space Mono", monospace';
  const rows = [['A', 'Meja kerja kayu'], ['B', 'Turntable'], ['C', 'Pedestal museum'], ['D', 'Panggung pabrik']];
  rows.forEach((r, i) => { ctx.fillStyle = '#ffb347'; ctx.fillText(r[0], x + 14, y + 68 + i * 34); ctx.fillStyle = '#e8f0ff'; ctx.fillText(r[1], x + 34, y + 68 + i * 34); });
  ctx.fillStyle = '#7f9ab0'; ctx.font = '400 9px "Space Mono", monospace';
  ctx.fillText('Tiap sel = 1 konsep,', x + 14, y + 216);
  ctx.fillText('mesin contoh sama.', x + 14, y + 232);
  ctx.fillText('Resep lengkap di', x + 14, y + 258);
  ctx.fillText('skill/PANGGUNG.md', x + 14, y + 274);
  ctx.restore();
}

function build() {
  ctx.fillStyle = '#06060b';
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 16; i++) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = col * CW;
    const y = row * CH;
    if (i === 0) {
      drawTitleCell(x, y);
    } else if (i <= 14) {
      const c = CONCEPTS[i - 1];
      const scene = buildScene(c);
      renderer.render(scene, scene.userData.cam ?? null);
    }
  }
}

/* render satu per satu agar aman: buat scene, ambil kamera dari buildScene */
function buildAll() {
  ctx.fillStyle = '#06060b';
  ctx.fillRect(0, 0, W, H);
  drawTitleCell(0, 0);
  for (let i = 1; i <= 14; i++) {
    const c = CONCEPTS[i - 1];
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = col * CW;
    const y = row * CH;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(c.bg);
    if (c.fog) scene.fog = new THREE.Fog(c.bg, c.fog[0], c.fog[1]);
    const L = (arr) => {
      const l = new THREE.DirectionalLight(arr[0], arr[1]);
      l.position.set(arr[2], arr[3], arr[4]);
      scene.add(l);
    };
    if (c.floor !== null && c.floor !== undefined) {
      const fm = c.phong
        ? new THREE.MeshPhongMaterial({ color: c.floor, shininess: 90, specular: 0x8899aa })
        : M(c.floor);
      const fl = mesh(new THREE.PlaneGeometry(120, 120), fm, scene, 0, 0, 0);
      fl.rotation.x = -Math.PI / 2;
    }
    if (c.grid) {
      const g = new THREE.GridHelper(80, 80, c.grid[0], c.grid[1]);
      g.material.transparent = true;
      g.material.opacity = c.grid[2];
      g.material.depthWrite = false;
      g.position.y = 0.01;
      scene.add(g);
    }
    addStage(scene, c.stage, c.stage === 'A' ? 0xc4713c : undefined);
    c.setup(scene, L);
    addMachine(scene);

    const camera = new THREE.PerspectiveCamera(38, CW / CH, 0.1, 300);
    const r = 19, el = 0.3, az = 0.7, ty = 2.6;
    camera.position.set(Math.sin(az) * Math.cos(el) * r, ty + Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r);
    camera.lookAt(0, ty, 0);

    renderer.render(scene, camera);
    ctx.drawImage(renderer.domElement, x, y, CW, CH);
    labelCell(x, y, c.id, c.name);
    disposeScene(scene);
  }
  drawLegendCell(3 * CW, 3 * CH);
  statusEl.textContent = '';
}

async function go() {
  try {
    await document.fonts.load('16px "Press Start 2P"');
    await document.fonts.ready;
  } catch (e) { /* abaikan */ }
  buildAll();
}
go();
