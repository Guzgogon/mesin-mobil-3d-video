# Kode + Angka 15 Gaya Visual

File ini berisi **kode yang bisa dijalankan**, bukan hanya daftar nilai. Implementasi lengkap dan halamannya ada di akar proyek: [`gaya-demo.js`](../../gaya-demo.js) dan [`gaya-demo.html`](../../gaya-demo.html) — buka `gaya-demo.html` untuk melihat 15 gaya, mode banding A/B, dan tombol **Kode gaya**.

Cara pakai: salin `SKILL.md` apa adanya (kanvas 720×1280, `preserveDrawingBuffer`, loop 5 langkah, overlay, `MediaRecorder`), lalu ganti **hanya** bagian di bawah ini. Kinematika (`G:` di resep) tidak diubah.

---

## 1. Kerangka bersama (salin sekali)

```js
/* ---------- gradasi toon ---------- */
function gradientMap(steps = 4) {
  const data = new Uint8Array(steps);
  for (let i = 0; i < steps; i++) data[i] = Math.round(255 * (i / (steps - 1)));
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RedFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/* ---------- material per gaya ---------- */
const PALETTE_DEFAULT = {
  wood: 0xc4713c, woodD: 0x9c552c, woodDeep: 0x6d3a20, gold: 0xe2b24a, goldD: 0xb98632,
  steel: 0x93a3bd, steelD: 0x6f7e97, steelL: 0xc6d0e0, piston: 0xcbd4e2,
  red: 0xd6503e, blue: 0x3f78d8, orange: 0xc9762f, white: 0xeef2f8, dark: 0x3f4a5e,
};

function makeMaterial(style, role, grad, opts = {}) {
  const pal = style.palette || PALETTE_DEFAULT;
  const color = opts.color ?? (pal[role] ?? PALETTE_DEFAULT[role] ?? 0xcccccc);
  const tr = !!opts.transparent, op = opts.opacity ?? 1;
  switch (style.material) {
    case 'toon':
      return new THREE.MeshToonMaterial({ color, gradientMap: grad, transparent: tr, opacity: op, depthWrite: !tr });
    case 'phong':
      return new THREE.MeshPhongMaterial({ color, shininess: style.shininess ?? 60,
        specular: style.specular ?? 0x223344, transparent: tr, opacity: op });
    case 'lambert':
      return new THREE.MeshLambertMaterial({ color, transparent: tr, opacity: op });
    case 'xray':
      return opts.shell
        ? new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.10, side: THREE.DoubleSide,
            depthWrite: false, blending: THREE.AdditiveBlending })
        : new THREE.MeshPhongMaterial({ color, emissive: color, emissiveIntensity: 0.45, shininess: 90,
            transparent: true, opacity: 0.68, depthWrite: false, side: THREE.DoubleSide });
    case 'hidden':   // hanya garis (blueprint / line art / whiteboard)
      return new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true });
    default:
      return new THREE.MeshLambertMaterial({ color });
  }
}

/* ---------- outline + wireframe ---------- */
function addEdges(mesh, style, role) {
  const o = style.outline;
  if (o) {
    const color = typeof o.color === 'function' ? o.color(role) : o.color;
    const mat = new THREE.LineBasicMaterial({ color, transparent: o.opacity < 1 || !!o.additive,
      opacity: o.opacity ?? 1, blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    for (let i = 0; i < (o.thick || 1); i++) {           // thick=3 → 3 lapis Edges (outline tebal)
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, o.thresh ?? 30), mat);
      if (i > 0) e.scale.setScalar(1 + i * 0.012);
      mesh.add(e);
    }
  }
  if (style.wire) {
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 1),
      new THREE.LineBasicMaterial({ color: style.wire.color, transparent: true, opacity: style.wire.opacity })));
  }
}

/* ---------- lampu ---------- */
function applyLights(scene, style) {
  for (const L of style.lights) {
    if (L[0] === 'hemi') scene.add(new THREE.HemisphereLight(L[1], L[2], L[3]));
    else if (L[0] === 'dir') {
      const d = new THREE.DirectionalLight(L[1], L[2]);
      d.position.set(...L[3]);
      if (L[4]) {
        d.castShadow = true;
        d.shadow.mapSize.set(1024, 1024);
        Object.assign(d.shadow.camera, { left: -8, right: 8, top: 10, bottom: -5, near: 1, far: 44 });
        d.shadow.bias = -0.0008;
      }
      scene.add(d);
    } else if (L[0] === 'point') {
      const p = new THREE.PointLight(L[1], L[2], L[3]);
      p.position.set(...L[4]);
      scene.add(p);
    }
  }
}

/* ---------- kamera ---------- */
function makeCamera(style, aspect) {
  const c = style.cam;
  if (c.ortho) {
    const f = c.frustum;
    return new THREE.OrthographicCamera(-f * aspect, f * aspect, f, -f, 0.1, 300);
  }
  return new THREE.PerspectiveCamera(c.fov ?? 36, aspect, 0.1, 300);
}
// updateCamera(style, t):  az = cam.az + 0.1*sin(t*0.8); el = cam.el; ty = cam.ty;
//   dist = cam.ortho ? 40 : cam.r;  camera.position.set(sin(az)*cos(el)*dist, ty + sin(el)*dist, cos(az)*cos(el)*dist);
//   camera.lookAt(0, ty, 0);

/* ---------- efek khusus (dipanggil di update) ---------- */
function updateExtras(style, statics, t) {
  if (style.explode) {                       // gaya 4: part menjauh dari pusat
    const k = style.explode * (0.75 + 0.25 * Math.sin(t * 1.2));
    for (const s of statics) s.mesh.position.copy(s.base).addScaledVector(s.dir, k);
  }
  if (style.wobble) {                        // gaya 15: goyang lembut
    for (const s of statics) s.mesh.position.y = s.base.y + Math.sin(t * 9 + s.base.x * 3) * 0.012;
  }
}
// statics: [{ mesh, base: Vector3, dir: Vector3 }] — part yang tidak digerakkan G:
// explosi: dir = normalisasi (posisi − pusat mesin); explode 1.0 = jarak ±1 unit.
```

```js
/* ---------- dekorasi overlay (canvas 2D) ---------- */
function drawDecor(ctx, style, t, W, H) {
  const o = style.overlay, d = style.decor;
  const bracket = (m, len) => { ctx.strokeStyle = o.border; ctx.lineWidth = 2;
    for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
      ctx.beginPath(); ctx.moveTo(x + sx * len, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * len); ctx.stroke(); } };

  if (d === 'vignette') {
    const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.45, H * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,5,18,0.5)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  } else if (d === 'scan') {
    ctx.fillStyle = 'rgba(85,225,255,0.025)';
    for (let y = 64; y < H; y += 6) ctx.fillRect(0, y, W, 1);
    bracket(26, 26);
    const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.22, W / 2, H * 0.45, H * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,3,10,0.65)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  } else if (d === 'bracket') {
    bracket(30, 30);
  } else if (d === 'dither') {
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 66; y < H; y += 3) for (let x = 0; x < W; x += 3) ctx.fillRect(x, y, 1, 1);
  } else if (d === 'noise') {
    let seed = 1337, rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    ctx.fillStyle = style.noiseInk || 'rgba(63,42,31,0.05)';
    for (let i = 0; i < 420; i++) ctx.fillRect(rnd() * W, 66 + rnd() * (H - 66), 2 + rnd() * 3, 2 + rnd() * 2);
  } else if (d === 'hud') {
    bracket(28, 34);
    ctx.globalAlpha = 0.35; ctx.strokeStyle = o.border; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(W / 2, H * 0.42, 190 + 6 * Math.sin(t * 2.2), 0, TAU); ctx.stroke();
    ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.arc(W / 2, H * 0.42, 250 + 10 * Math.sin(t * 1.4), 0, TAU); ctx.stroke();
    ctx.globalAlpha = 1; ctx.fillStyle = o.accent; ctx.font = '400 12px "Space Mono", monospace';
    ctx.fillText(`ANGLE ${(t * 58).toFixed(0)}°   RPM ${(900 + 40 * Math.sin(t * 3)).toFixed(0)}`, 40, H - 120);
  } else if (d === 'speed') {
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const y = 120 + i * 82 + ((t * 260 + i * 37) % 60);
      if (y > H - 120) continue;
      const len = 30 + ((i * 53) % 90);
      ctx.beginPath(); ctx.moveTo(W - 20 - len, y); ctx.lineTo(W - 20, y); ctx.stroke();
    }
  } else if (d === 'pointer') {
    ctx.strokeStyle = o.accent; ctx.lineWidth = 3;
    const px = W - 120 + 8 * Math.sin(t * 2.4), py = 250 + 10 * Math.sin(t * 3.1);
    ctx.beginPath(); ctx.moveTo(px, py + 70); ctx.lineTo(px, py);
    ctx.moveTo(px - 16, py + 18); ctx.lineTo(px, py); ctx.lineTo(px + 16, py + 18); ctx.stroke();
  }
}

/* ---------- overlay atas (bar nama gaya + waktu) ---------- */
function drawOverlay(ctx, style, t, W, H) {
  const o = style.overlay;
  ctx.fillStyle = o.bar;   ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = o.border; ctx.fillRect(0, 64, W, 2);
  ctx.textBaseline = 'middle';
  ctx.font = '700 15px "Space Mono", monospace'; ctx.fillStyle = o.text;
  ctx.fillText(`${style.id}. ${style.name}`, 24, 26);
  ctx.font = '400 11px "Space Mono", monospace'; ctx.fillStyle = o.accent;
  ctx.fillText(style.sub, 24, 46);
  ctx.textAlign = 'right'; ctx.fillStyle = o.text;
  ctx.font = '700 13px "Space Mono", monospace';
  ctx.fillText(`${t.toFixed(2)} / ${END_T.toFixed(2)} s`, W - 24, 36);
  ctx.textAlign = 'left';
  drawDecor(ctx, style, t, W, H);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(0, H - 10, W, 4);
  ctx.fillStyle = o.accent; ctx.fillRect(0, H - 10, W * Math.min(1, t / END_T), 4);
}
```

```js
/* ---------- glitch (gaya 6) dan dither (gaya 5) di loop render ---------- */
const sx = single.style.glitch && Math.sin(t * 13) > 0.94 ? 4 : 0;
ctx.drawImage(renderer.domElement, sx, 0, W, H);   // geser isi WebGL 4px sesekali
drawOverlay(ctx, style, t, W, H);
```

## 2. Konfigurasi 15 gaya

Salin objek yang dipilih ke `const style = { … }`, lalu pakai fungsi bagian 1.

```js
// 1. Cel-Shaded (default) — toon 4 langkah + outline gelap, latar ungu
{ id: 1, name: 'Cel-Shaded', sub: 'Toon 4 langkah + outline gelap, latar ungu',
  bg: 0x130d26, fog: [38, 80], material: 'toon', toonSteps: 4,
  outline: { color: 0x0d0a1a, thresh: 35, opacity: 1 }, shadows: 'soft',
  lights: [['hemi', 0xbcd0ff, 0x2a1c3e, 1.05], ['dir', 0xfff2df, 1.9, [7, 14, 9], true],
           ['dir', 0x8aa6ff, 0.85, [-8, 8, -9]], ['dir', 0xffb27a, 0.45, [2, 3, 10]]],
  grid: { a: 0x7a63b8, b: 0x3b2d64, op: 0.5 }, dial: 0x9a6238,
  cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 },
  overlay: { bar: '#0d0a1c', border: '#e0a040', text: '#fff6e8', accent: '#ff9a3c' }, decor: 'vignette' }

// 2. Blueprint — putih, hanya garis biru tua (CAD)
{ id: 2, name: 'Blueprint', sub: 'Latar putih, hanya garis biru tua (gaya CAD)',
  bg: 0xf4f7fa, fog: [60, 160], material: 'hidden',
  outline: { color: 0x0a3a6e, thresh: 22, opacity: 1 },
  lights: [['hemi', 0xffffff, 0xffffff, 1]],
  grid: { a: 0x9fc0e0, b: 0xd6e4f0, op: 0.55 },
  cam: { ortho: true, frustum: 3.1, el: 0.25, az: 0.6, ty: 2.0 },
  overlay: { bar: '#ffffff', border: '#0a3a6e', text: '#0a3a6e', accent: '#0a3a6e' }, decor: 'bracket' }

// 3. X-Ray Neon — transparan + glow additive
{ id: 3, name: 'X-Ray Neon', sub: 'Transparan + glow additive, latar hitam',
  bg: 0x02050b, fog: [0.025], fogType: 'exp', material: 'xray',
  outline: { color: 0x36dffc, thresh: 28, opacity: 0.78, additive: true },
  lights: [['hemi', 0x8cecff, 0x07101f, 1.5], ['point', 0xff4fc8, 14, 12, [0, 3.5, 1.5]]],
  grid: { a: 0x16d9ff, b: 0x0a3a4d, op: 0.24 },
  cam: { fov: 36, r: 13.2, el: 0.2, az: 0.55, ty: 2.6 },
  overlay: { bar: '#020b14', border: '#4de1ff', text: '#effdff', accent: '#54e9ff' }, decor: 'scan' }

// 4. Exploded View — part terpisah, Phong mengkilap
{ id: 4, name: 'Exploded View', sub: 'Part terpisah melayang, Phong mengkilap',
  bg: 0x0b0f14, fog: [45, 110], material: 'phong', shininess: 70, specular: 0x334455,
  outline: { color: 0x0d0a1a, thresh: 35, opacity: 1 },
  lights: [['hemi', 0x9fc4ff, 0x0a1018, 0.9], ['dir', 0xdfefff, 2.2, [6, 12, 10], true],
           ['dir', 0xffa060, 0.9, [-7, 5, -8]]],
  grid: { a: 0x2a4a5a, b: 0x16242e, op: 0.4 },
  cam: { fov: 34, r: 16.0, el: 0.28, az: 0.5, ty: 2.2 }, explode: 1.0,
  overlay: { bar: '#0b1118', border: '#d0a060', text: '#e8f0ff', accent: '#ff9a3c' }, decor: 'vignette' }

// 5. Retro Pixel — Lambert low-poly, palet 16 warna, dither, antialias mati
{ id: 5, name: 'Retro Pixel', sub: 'Lambert low-poly, palet 16 warna, dithering',
  bg: 0x101820, fog: [40, 70], material: 'lambert', antialias: false,
  palette: { wood: 0xc47a3c, woodD: 0x8a4a2a, woodDeep: 0x4a2a1a, gold: 0xe2b24a, goldD: 0xb08a2a,
             steel: 0x7aa6c8, steelD: 0x4a6a8a, steelL: 0xc8d8e8, piston: 0xe0e0e0,
             red: 0xd6503e, blue: 0x3f78d8, orange: 0xe0a030, white: 0xf0f0f0, dark: 0x2a3a4a },
  outline: { color: 0x000000, thresh: 30, opacity: 1 },
  lights: [['hemi', 0x9fc4e8, 0x2a3a4a, 1.3], ['dir', 0xffffff, 1.4, [6, 10, 8]]],
  grid: { a: 0x2a4a6a, b: 0x1a2a3a, op: 0.8 },
  cam: { fov: 30, r: 13.5, el: 0.24, az: 0.6, ty: 2.0 },
  overlay: { bar: '#101820', border: '#e2b24a', text: '#ffe066', accent: '#e2b24a' }, decor: 'dither' }

// 6. Neon Cyberpunk — bodi gelap + outline neon magenta/cyan
{ id: 6, name: 'Neon Cyberpunk', sub: 'Bodi gelap + outline neon magenta/cyan',
  bg: 0x0a001f, fog: [30, 70], material: 'toon', toonSteps: 3, palette: {
    wood: 0x1a1030, woodD: 0x140c26, woodDeep: 0x0e0818, gold: 0x20143a, goldD: 0x180f2c,
    steel: 0x1a1430, steelD: 0x120e22, steelL: 0x241a40, piston: 0x2a1a44,
    red: 0x3a1030, blue: 0x10223a, orange: 0x3a2018, white: 0x2a2440, dark: 0x0e0a1c },
  outline: { color: (role) => (['gold', 'goldD', 'orange'].includes(role) ? 0xff2bd6 : 0x00e5ff),
             thresh: 28, opacity: 1 },
  lights: [['hemi', 0x3a1a6a, 0x05000c, 0.8], ['dir', 0x00e5ff, 1.4, [6, 10, 8]],
           ['dir', 0xff2bd6, 1.2, [-7, 6, -8]], ['point', 0xff2bd6, 8, 10, [0, 2, 2]]],
  grid: { a: 0xff2bd6, b: 0x2a1450, op: 0.55 }, dial: 0xff2bd6,
  cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 }, glitch: true,
  overlay: { bar: '#0a001f', border: '#ff2bd6', text: '#e8f6ff', accent: '#00e5ff' }, decor: 'scan' }

// 7. Minimalist Line Art — garis hitam di latar krem
{ id: 7, name: 'Minimalist Line Art', sub: 'Hanya garis hitam di latar krem',
  bg: 0xf8f4eb, fog: [80, 200], material: 'hidden',
  outline: { color: 0x111111, thresh: 20, opacity: 1 },
  lights: [['hemi', 0xffffff, 0xffffff, 1]], grid: null,
  cam: { ortho: true, frustum: 3.1, el: 0.24, az: 0.6, ty: 2.0 },
  overlay: { bar: '#f8f4eb', border: '#111111', text: '#111111', accent: '#111111' }, decor: 'bracket' }

// 8. Isometric Technical — ortho 30°, Lambert flat
{ id: 8, name: 'Isometric Technical', sub: 'Ortho isometric 30°, Lambert flat',
  bg: 0xeef1f4, fog: [70, 150], material: 'lambert',
  outline: { color: 0x1a1a22, thresh: 35, opacity: 1 },
  lights: [['hemi', 0xffffff, 0x8a8a9a, 1.2], ['dir', 0xffffff, 1.6, [8, 14, 8], true]],
  grid: { a: 0xb8c4d0, b: 0xd8e0e8, op: 0.7 },
  cam: { ortho: true, frustum: 3.4, el: 0.52, az: 0.78, ty: 2.0 },
  overlay: { bar: '#ffffff', border: '#1a1a22', text: '#1a1a22', accent: '#c47a1a' }, decor: 'bracket' }

// 9. Vintage Blueprint — kertas tua sepia
{ id: 9, name: 'Vintage Blueprint', sub: 'Kertas tua sepia + garis coklat',
  bg: 0xe8d9b8, fog: [70, 180], material: 'hidden',
  outline: { color: 0x3f2a1f, thresh: 24, opacity: 1 },
  lights: [['hemi', 0xffffff, 0xffffff, 1]],
  grid: { a: 0x9a7a52, b: 0xc0a577, op: 0.3 },
  cam: { ortho: true, frustum: 3.1, el: 0.24, az: 0.6, ty: 2.0 },
  overlay: { bar: '#e8d9b8', border: '#3f2a1f', text: '#3f2a1f', accent: '#7a3a1a' },
  decor: 'noise', noiseInk: 'rgba(63,42,31,0.05)' }

// 10. Holographic HUD — cyan additive + HUD
{ id: 10, name: 'Holographic HUD', sub: 'Hologram cyan additive + HUD',
  bg: 0x000814, fog: [0.03], fogType: 'exp', material: 'xray',
  outline: { color: 0x7ff0ff, thresh: 28, opacity: 0.9, additive: true },
  lights: [['hemi', 0x0a2a3a, 0x000000, 0.8], ['point', 0x2ad8ff, 10, 12, [0, 4, 2]]],
  grid: { a: 0x0a4a6a, b: 0x04222e, op: 0.4 },
  cam: { fov: 36, r: 12.8, el: 0.2, az: 0.55, ty: 2.2 },
  overlay: { bar: '#001018', border: '#2ad8ff', text: '#c8f8ff', accent: '#2ad8ff' }, decor: 'hud' }

// 11. Clay / Soft Matte — plastik matte, tanpa outline
{ id: 11, name: 'Clay / Soft Matte', sub: 'Plastik matte lembut, tanpa outline',
  bg: 0xd8dde2, fog: [50, 120], material: 'phong', shininess: 8, specular: 0x111111, outline: null,
  palette: { wood: 0xd08a5a, woodD: 0xb07848, woodDeep: 0x8a6040, gold: 0xe8c070, goldD: 0xc8a858,
             steel: 0xb0b8c4, steelD: 0x909aa8, steelL: 0xd0d8e2, piston: 0xd8dfe8,
             red: 0xd88a7a, blue: 0x7a9ad0, orange: 0xd89a6a, white: 0xf0f2f5, dark: 0x7a8492 },
  lights: [['hemi', 0xffffff, 0x7a808a, 1.4], ['dir', 0xffffff, 1.2, [5, 10, 8], true],
           ['dir', 0xffffff, 0.6, [-6, 4, -6]], ['dir', 0xffffff, 0.4, [0, 2, 10]]],
  grid: null, cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 },
  overlay: { bar: '#eef1f4', border: '#8a929c', text: '#2a3038', accent: '#d08a5a' }, decor: null }

// 12. Wireframe Hybrid — toon + wireframe putih
{ id: 12, name: 'Wireframe Hybrid', sub: 'Solid toon + wireframe putih',
  bg: 0x0e1420, fog: [40, 90], material: 'toon', toonSteps: 4,
  outline: { color: 0x0d0a1a, thresh: 35, opacity: 1 }, wire: { color: 0xffffff, opacity: 0.55 },
  lights: [['hemi', 0xbcd0ff, 0x2a1c3e, 1.05], ['dir', 0xfff2df, 2.1, [7, 14, 9], true],
           ['dir', 0x8aa6ff, 0.9, [-8, 8, -9]]],
  grid: { a: 0x2a3a5a, b: 0x16203a, op: 0.5 },
  cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 },
  overlay: { bar: '#0e1420', border: '#ffffff', text: '#ffffff', accent: '#ffb347' }, decor: 'vignette' }

// 13. Anime Cel — toon 3 + outline tebal 3 lapis, bayangan keras
{ id: 13, name: 'Anime Cel', sub: 'Toon 3 + outline tebal, bayangan keras',
  bg: 0x9fd0e8, fog: [60, 140], material: 'toon', toonSteps: 3,
  palette: { wood: 0xe0803c, woodD: 0xb0602c, woodDeep: 0x8a4820, gold: 0xf0b030, goldD: 0xd09020,
             steel: 0xa8b8d0, steelD: 0x8090a8, steelL: 0xd8e2f0, piston: 0xe8eef8,
             red: 0xd8402a, blue: 0x2f6fe0, orange: 0xe07a2a, white: 0xf4f8ff, dark: 0x2a3450 },
  outline: { color: 0x000000, thresh: 20, opacity: 1, thick: 3 }, shadows: 'hard',
  lights: [['hemi', 0xffffff, 0x8aa0b8, 0.9], ['dir', 0xffffff, 2.0, [6, 12, 8], true]],
  grid: { a: 0x6a98b8, b: 0x8ab4cc, op: 0.35 },
  cam: { fov: 36, r: 12.2, el: 0.2, az: 0.6, ty: 2.0 },
  overlay: { bar: '#ffffff', border: '#000000', text: '#000000', accent: '#e04030' }, decor: 'speed' }

// 14. Industrial Gritty — metal kusam, karat, pabrik gelap
{ id: 14, name: 'Industrial Gritty', sub: 'Metal kusam, karat, latar pabrik gelap',
  bg: 0x1a1f24, fog: [40, 95], material: 'toon', toonSteps: 3,
  palette: { wood: 0x8a5a30, woodD: 0x6a4424, woodDeep: 0x4a3018, gold: 0xb08a3a, goldD: 0x8a6a2a,
             steel: 0x7a8490, steelD: 0x5c6670, steelL: 0x9aa4b0, piston: 0x8a94a0,
             red: 0xa04838, blue: 0x3a5a80, orange: 0xc06020, white: 0xd0d4d8, dark: 0x2a2f33 },
  outline: { color: 0x05070a, thresh: 40, opacity: 1 }, shadows: 'soft',
  lights: [['hemi', 0x8a9aaa, 0x101418, 0.8], ['dir', 0xffd0a0, 1.2, [6, 10, 6], true],
           ['point', 0xff8a3a, 6, 12, [0, 1, 0]]],
  grid: { a: 0x3a4048, b: 0x22272c, op: 0.5 },
  cam: { fov: 36, r: 12.8, el: 0.22, az: 0.6, ty: 2.0 },
  overlay: { bar: '#14181c', border: '#c06020', text: '#e8e0d0', accent: '#c06020' },
  decor: 'noise', noiseInk: 'rgba(200,160,110,0.05)' }

// 15. Educational Whiteboard — garis hitam di papan putih
{ id: 15, name: 'Educational Whiteboard', sub: 'Garis hitam tebal di papan putih',
  bg: 0xfafafa, fog: [100, 240], material: 'hidden',
  outline: { color: 0x121212, thresh: 22, opacity: 1 },
  lights: [['hemi', 0xffffff, 0xffffff, 1]], grid: null,
  cam: { ortho: true, frustum: 3.1, el: 0.24, az: 0.6, ty: 2.0 }, wobble: true,
  overlay: { bar: '#fafafa', border: '#121212', text: '#121212', accent: '#d04030' }, decor: 'pointer' }
```

## 3. Yang perlu diterapkan di luar objek (ringkas)

| Bagian | Nilai |
|---|---|
| Renderer | `antialias: style.antialias !== false`; `toneMapping = NoToneMapping`; `preserveDrawingBuffer: true` |
| Shadow | `shadows: 'soft'` → `PCFSoftShadowMap`; `'hard'` → `BasicShadowMap`; tidak ada → mati |
| Grid | `GridHelper(26, 26, grid.a, grid.b)`, `transparent`, `opacity: grid.op`, `y = -0.38` |
| Dial | `CylinderGeometry(3.1, 3.1, 0.04, 64)` warna `dial`, `y = -0.4` |
| Kamera | formula di komentar `makeCamera`; `az` ditambah `0.1*sin(t*0.8)` |
| Overlay | `drawOverlay(ctx, style, t, W, H)` setelah `ctx.drawImage(renderer.domElement…)` |
| Glitch | gaya 6: geser gambar WebGL `4px` saat `Math.sin(t*13) > 0.94` |
| Explode | gaya 4: `updateExtras` (dir = normalisasi posisi − pusat mesin) |
| Wobble | gaya 15: `0.012 * sin(t*9 + base.x*3)` pada part statis |

Semua gaya tetap memakai **kanvas 720×1280, `preserveDrawingBuffer: true`, loop 5 langkah, overlay di kanvas yang sama, `captureStream` + `MediaRecorder`** — jangan ada yang dihilangkan.

## 4. Tabel ringkas

| Gaya | Latar | Material | Cocok untuk |
|---|---|---|---|
| 1 cel-shaded | ungu gelap | Toon 4 | mesin otomotif |
| 2 blueprint | putih | hidden + garis biru | mesin teknik/CAD |
| 3 x-ray | hitam | Additive neon | mesin kecil, 5–10 dtk |
| 4 exploded | hitam kebiruan | Phong | perakitan mesin |
| 5 retro pixel | biru tua | Lambert + palet | game-feel |
| 6 cyberpunk | ungu gelap | Toon 3 + neon | mesin listrik/futuristik |
| 7 line art | krem | hidden + garis hitam | penjelasan bersih |
| 8 isometric | abu muda | Lambert | diagram mekanik |
| 9 sepia | krem tua | hidden + garis coklat | mesin klasik |
| 10 holographic | biru hitam | Additive cyan | data/HUD |
| 11 clay | abu | Phong matte | ramah pemula |
| 12 wireframe | hitam kebiruan | Toon + wire putih | teknis modern |
| 13 anime | biru langit | Toon 3 + outline tebal | konten sosial |
| 14 industrial | abu gelap | Toon 3 + noise | tambang/berat |
| 15 whiteboard | putih | hidden + garis hitam | edukasi anak |
