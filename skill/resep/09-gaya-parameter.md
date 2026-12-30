# Kode + Angka 26 Gaya Visual

File ini adalah **katalog parameter resmi 26 gaya visual** (nomor sama dengan `GAYA.md`). Gaya 1–15 memakai kerangka toon/Lambert/xray di bawah; gaya 16–26 menambahkan PBR/teknik khusus. Implementasi yang bisa dijalankan: [`gaya-demo.js`](../../gaya-demo.js) + [`gaya-demo.html`](../../gaya-demo.html) untuk gaya 1–15, dan [`studio.html`](../../studio.html) untuk gaya 16–26 + latar 15–24 + alas E–J.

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
    case 'standard': {
      const p = (style.pbr && style.pbr[role]) || {};
      return new THREE.MeshStandardMaterial({
        color, metalness: p.metalness ?? style.metalness ?? 0.7,
        roughness: p.roughness ?? style.roughness ?? 0.35,
        transparent: tr, opacity: op,
      });
    }
    case 'thermal':
      return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.4,
        metalness: 0, roughness: 0.55, transparent: tr, opacity: op });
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

## 2. Konfigurasi gaya 1–15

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

## 2b. Konfigurasi gaya 16–26

Gaya 16–26 tetap memakai fungsi bagian 1, tetapi membutuhkan material `standard` (atau `thermal` untuk 21), lingkungan PMREM, dan beberapa `fx`. Salin helper berikut sekali:

```js
// import { RoomEnvironment } from 'https://unpkg.com/three@0.160.0/examples/jsm/environments/RoomEnvironment.js';
function applyEnv(renderer, scene, style) {
  if (!style.env) return;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const es = new RoomEnvironment();
  if (style.env === 'strip') {
    for (const x of [-1.5, 1.5]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.03, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff }));
      m.position.set(x, 4, 0); es.add(m);
    }
  }
  scene.environment = pmrem.fromScene(es, 0.04).texture;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}
function thermoColor(u) { // u 0..1 → ungu → merah → kuning
  const c = new THREE.Color(0x250f54);
  c.lerp(new THREE.Color(0xf54836), THREE.MathUtils.smoothstep(u, 0, 0.55));
  c.lerp(new THREE.Color(0xffe875), THREE.MathUtils.smoothstep(u, 0.55, 1));
  return c;
}
```

```js
// 16. Studio Otomotif PBR — metal mengilap, karet matte, tanpa outline
{ id: 16, name: 'Studio Otomotif PBR', sub: 'PBR metalik + softbox studio',
  bg: 0xb9c1ca, fog: [45, 140], material: 'standard', env: 'room',
  pbr: { wood: { metalness: .88, roughness: .29 }, gold: { metalness: .9, roughness: .24 },
         steel: { metalness: .9, roughness: .27 }, dark: { metalness: .02, roughness: .82 } },
  palette: { wood: 0x9ba7b1, woodD: 0x77838f, woodDeep: 0x56616c, gold: 0xff681e, goldD: 0xd45312,
             steel: 0xb8c2cc, steelD: 0x7e8a95, steelL: 0xdce3ea, piston: 0xd8e0e8,
             red: 0xe45b3c, blue: 0x4a7dcc, orange: 0xff7a2a, white: 0xf3f5f7, dark: 0x252a30 },
  outline: null, lights: [['hemi', 0xffffff, 0x9aa0aa, 1.0], ['dir', 0xffffff, 2.2, [-6, 10, 6], true],
           ['dir', 0xdcecff, 1.4, [7, 6, -7]]],
  grid: null, cam: { fov: 32, r: 13.2, el: 0.18, az: 0.55, ty: 2.0 },
  overlay: { bar: '#aeb7c1', border: '#323b46', text: '#151b22', accent: '#ff6840' }, decor: 'vignette' }

// 17. Potongan Ensiklopedia — casing dipotong, penampang arsir 45°
{ id: 17, name: 'Potongan Ensiklopedia', sub: 'Potongan casing + arsir 45°',
  bg: 0xf0e7d8, fog: [60, 160], material: 'standard', roughness: .62, metalness: .05, fx: 'cutaway',
  palette: { wood: 0xf6eddc, woodD: 0xe2d4ba, woodDeep: 0xcbb58e, gold: 0xc43131, goldD: 0x9d2424,
             steel: 0xcfd4d6, steelD: 0x8e9699, steelL: 0xe6ebec, piston: 0xdce2e4,
             red: 0xc43131, blue: 0x426d9b, orange: 0xb9703f, white: 0xfffaf0, dark: 0x4b3a30 },
  outline: { color: 0x4b3a30, thresh: 32, opacity: 0.75 },
  lights: [['hemi', 0xffffff, 0xe6d8c2, 1.0], ['dir', 0xfff5e6, 2.0, [-5, 9, 6], true],
           ['dir', 0xdce8ff, 0.9, [6, 5, -6]]],
  grid: null, cam: { fov: 32, r: 13.0, el: 0.22, az: 0.52, ty: 2.0 },
  overlay: { bar: '#f0e7d8', border: '#c43131', text: '#3f3028', accent: '#c43131' }, decor: 'bracket' }

// 18. Diorama Miniatur — FOV 22°, elevasi 32°, pastel matte
{ id: 18, name: 'Diorama Miniatur', sub: 'Model mini pastel, FOV 22°, elevasi 32°',
  bg: 0x84c8b1, fog: [45, 120], material: 'lambert',
  palette: { wood: 0x84c8b1, woodD: 0x6eaa96, woodDeep: 0x558577, gold: 0xffc34a, goldD: 0xd89f32,
             steel: 0xb6c9c4, steelD: 0x8ea6a1, steelL: 0xd8e4e0, piston: 0xdde6e2,
             red: 0xe88d73, blue: 0x6aa2d6, orange: 0xf2aa58, white: 0xf4f2e8, dark: 0x52676a },
  outline: null, lights: [['hemi', 0xffffff, 0x9ab8ad, 1.2], ['dir', 0xfff4dc, 1.4, [-6, 12, 5], true]],
  grid: null, cam: { fov: 22, r: 14.0, el: 0.56, az: 0.55, ty: 2.0 },
  overlay: { bar: '#6fa993', border: '#ffc34a', text: '#17332c', accent: '#ffc34a' }, decor: null }

// 19. Ukiran Tinta — arsiran silang mengikuti bayangan
{ id: 19, name: 'Ukiran Tinta', sub: 'Arsiran silang tinta di kertas tua',
  bg: 0xe8d8b6, fog: [60, 170], material: 'toon', toonSteps: 2, fx: 'hatch',
  palette: { wood: 0xd8c6a2, woodD: 0xc2ae86, woodDeep: 0xa58f68, gold: 0x917c55, goldD: 0x6b5b3e,
             steel: 0xb8a682, steelD: 0x7c6b4f, steelL: 0xdacaa8, piston: 0xe0d1ae,
             red: 0x8e4a36, blue: 0x5b6670, orange: 0x9b6b40, white: 0xf3e9ce, dark: 0x5b4b35 },
  outline: { color: 0x30241f, thresh: 24, opacity: 0.9 },
  lights: [['hemi', 0xfff4dc, 0xd2bf9d, 1.0], ['dir', 0xfff0d2, 1.6, [-4, 9, 6], true]],
  grid: null, cam: { ortho: true, frustum: 3.2, el: 0.25, az: 0.6, ty: 2.0 },
  overlay: { bar: '#e8d8b6', border: '#30241f', text: '#30241f', accent: '#7c3f27' }, decor: 'noise' }

// 20. Kertas Berlapis — extrusi tipis, tepi putih, bayangan kontak
{ id: 20, name: 'Kertas Berlapis', sub: 'Lapisan kertas tipis, tepi putih, kamera frontal',
  bg: 0xf8ebcf, fog: [70, 180], material: 'lambert', fx: 'paper',
  palette: { wood: 0xf8ebcf, woodD: 0xe4d2b0, woodDeep: 0xc7ae86, gold: 0x23699c, goldD: 0x184d75,
             steel: 0xb8c9d6, steelD: 0x7c98ac, steelL: 0xdeebf2, piston: 0xe6eff5,
             red: 0xb85a4e, blue: 0x23699c, orange: 0xc98a43, white: 0xffffff, dark: 0x3b4d5b },
  outline: { color: 0x6b8ba1, thresh: 30, opacity: 0.55 },
  lights: [['hemi', 0xffffff, 0xe9dcc4, 1.1], ['dir', 0xfff7e8, 1.6, [-5, 8, 7], true]],
  grid: null, cam: { fov: 34, r: 13.2, el: 0.12, az: 0.48, ty: 2.0 },
  overlay: { bar: '#f8ebcf', border: '#23699c', text: '#17354a', accent: '#23699c' }, decor: 'bracket' }

// 21. Termografi Ilustratif — warna dummy berdasarkan fase, wajib label SIMULASI
{ id: 21, name: 'Termografi Ilustratif', sub: 'Peta fase kerja (SIMULASI), bukan suhu sensor',
  bg: 0x250f54, fog: [30, 100], material: 'thermal', fx: 'thermo', legend: 'SIMULASI',
  palette: { wood: 0x5a1e70, woodD: 0x442060, woodDeep: 0x32194c, gold: 0xffb838, goldD: 0xe87838,
             steel: 0x8b3a89, steelD: 0x57236b, steelL: 0xc85765, piston: 0xd65a4e,
             red: 0xf54836, blue: 0x5a2a8a, orange: 0xffa744, white: 0xffe875, dark: 0x250f54 },
  outline: { color: 0xffd375, thresh: 35, opacity: 0.22, additive: true },
  lights: [['hemi', 0x8a5bb8, 0x180a2e, 0.8], ['point', 0xff7a4a, 8, 16, [0, 3, 2]]],
  grid: null, cam: { fov: 34, r: 12.8, el: 0.22, az: 0.55, ty: 2.2 },
  overlay: { bar: '#1e0b45', border: '#f54836', text: '#fff0c8', accent: '#ffe875' }, decor: 'scan' }

// 22. Krom Monokrom — krom .96/.17, satu aksen aktif
{ id: 22, name: 'Krom Monokrom', sub: 'Krom perak/grafit + aksen aktif oranye',
  bg: 0x24262a, fog: [40, 110], material: 'standard', metalness: .96, roughness: .17, env: 'strip',
  palette: { wood: 0xdee3e9, woodD: 0x969ba2, woodDeep: 0x5b6066, gold: 0xf8a620, goldD: 0xc27b10,
             steel: 0xdfe6ed, steelD: 0x8b939d, steelL: 0xffffff, piston: 0xe9eef2,
             red: 0xa34a3b, blue: 0x566b85, orange: 0xf8a620, white: 0xf4f6f9, dark: 0x30343a },
  outline: null, lights: [['hemi', 0xffffff, 0x3b4047, 0.9], ['dir', 0xffffff, 2.2, [6, 9, 5], true],
           ['dir', 0xd6e6ff, 1.2, [-6, 6, -6]]],
  grid: null, cam: { fov: 32, r: 12.6, el: 0.20, az: 0.55, ty: 2.0 },
  overlay: { bar: '#181b1f', border: '#8b939d', text: '#f2f5f8', accent: '#f8a620' }, decor: 'vignette' }

// 23. Stop Motion Bengkel — pose 12 fps saat merakit, matte
{ id: 23, name: 'Stop Motion Bengkel', sub: 'Perakitan 12 fps (pose di kuantisasi), matte',
  bg: 0x30261d, fog: [30, 90], material: 'lambert', fx: 'stopmotion',
  palette: { wood: 0xd99a43, woodD: 0xa77632, woodDeep: 0x745022, gold: 0xd6a24e, goldD: 0xa77d35,
             steel: 0x82909a, steelD: 0x465662, steelL: 0xb7bfc4, piston: 0xc2c8c9,
             red: 0xae4f38, blue: 0x344657, orange: 0xbd7d3b, white: 0xebe4d3, dark: 0x27343e },
  outline: { color: 0x171e24, thresh: 34, opacity: 0.9 },
  lights: [['hemi', 0xffe3bf, 0x302318, 0.85], ['dir', 0xffc78a, 1.8, [5, 9, 5], true],
           ['point', 0xffa74d, 7, 14, [-3, 3, 2]]],
  grid: null, cam: { fov: 36, r: 13.0, el: 0.24, az: 0.58, ty: 2.0 },
  overlay: { bar: '#241b14', border: '#d99a43', text: '#f5e8cf', accent: '#d99a43' }, decor: 'vignette' }

// 24. Komik Halftone — toon 2 tingkat + raster titik di bayangan
{ id: 24, name: 'Komik Halftone', sub: 'Toon 2 tingkat + raster titik bayangan',
  bg: 0xe8ddc4, fog: [60, 150], material: 'toon', toonSteps: 2, fx: 'halftone',
  palette: { wood: 0xe5d9be, woodD: 0xc5b596, woodDeep: 0x97866a, gold: 0xe74a42, goldD: 0xb6332e,
             steel: 0xaebbc9, steelD: 0x66748a, steelL: 0xd7dee5, piston: 0xe2e7eb,
             red: 0xe74a42, blue: 0x202346, orange: 0xe59c45, white: 0xf7f1e3, dark: 0x202346 },
  outline: { color: 0x15151c, thresh: 26, opacity: 1, thick: 2 },
  lights: [['hemi', 0xfff6e4, 0x8f8da0, 1.1], ['dir', 0xffffff, 1.7, [6, 10, 6], true]],
  grid: null, cam: { fov: 34, r: 12.8, el: 0.22, az: 0.58, ty: 2.0 },
  overlay: { bar: '#f7f1e3', border: '#202346', text: '#202346', accent: '#e74a42' }, decor: 'dither' }

// 25. Jalur Tenaga — casing redup, tahap tenaga menyala berurutan
{ id: 25, name: 'Jalur Tenaga', sub: 'Pulsa emissive per tahap: penggerak → transmisi → keluaran',
  bg: 0x0e161c, fog: [30, 90], material: 'toon', toonSteps: 3, fx: 'powerpath',
  palette: { wood: 0x394553, woodD: 0x293540, woodDeep: 0x1e2832, gold: 0xffaa25, goldD: 0xc77d16,
             steel: 0x4a5c6b, steelD: 0x344552, steelL: 0x6f8392, piston: 0x8293a0,
             red: 0xa65235, blue: 0x28d8c3, orange: 0xffaa25, white: 0xc9d5dd, dark: 0x1c252e },
  outline: { color: 0x0b1117, thresh: 35, opacity: 0.9 },
  lights: [['hemi', 0x4d6e82, 0x0a1117, 0.7], ['dir', 0x9fc8e0, 1.2, [5, 9, 6], true],
           ['point', 0x28d8c3, 6, 16, [-2, 2, 3]]],
  grid: { a: 0x2b6570, b: 0x132d38, op: 0.35 }, cam: { fov: 35, r: 13.0, el: 0.22, az: 0.55, ty: 2.0 },
  overlay: { bar: '#0b1218', border: '#2a8994', text: '#dff7fb', accent: '#ffaa25' }, decor: 'scan' }

// 26. Dokumenter Mekanik Realistis — PBR bengkel, ACES, cahaya jendela lebar
{ id: 26, name: 'Dokumenter Mekanik Realistis', sub: 'PBR bengkel + ACES + kamera dokumenter',
  bg: 0x525c64, fog: [30, 95], material: 'standard', env: 'room', fx: 'doc',
  pbr: { wood: { metalness: .86, roughness: .68 }, steel: { metalness: .95, roughness: .29 },
         gold: { metalness: .03, roughness: .44 }, dark: { metalness: 0, roughness: .84 },
         piston: { metalness: .95, roughness: .29 }, white: { metalness: .70, roughness: .38 } },
  palette: { wood: 0x595e61, woodD: 0x454b4e, woodDeep: 0x33393c, gold: 0xd99121, goldD: 0xa86d15,
             steel: 0xb5b8bb, steelD: 0x848a90, steelL: 0xd5d9dc, piston: 0xcbd0d2,
             red: 0xa94335, blue: 0x365b84, orange: 0xc87525, white: 0xe7ebec, dark: 0x252629 },
  outline: null, lights: [['hemi', 0xd7e2ea, 0x3b4145, 0.7], ['dir', 0xfff2dc, 2.4, [-7, 8, 5], true],
           ['dir', 0xbfd8ee, 0.8, [7, 6, -6]]],
  grid: null, cam: { fov: 32, r: 12.2, el: 0.20, az: 0.50, ty: 2.0 },
  overlay: { bar: '#20272c', border: '#d99121', text: '#f0f2f3', accent: '#ffb14d' }, decor: 'vignette' }
```

### Aturan `fx` gaya 16–26

| Gaya | `fx` | Implementasi singkat |
|---|---|---|
| 16 | — | `applyEnv('room')`; PBR per-role; tanpa outline; `toneMapping ACES` |
| 17 | `cutaway` | `renderer.localClippingEnabled = true`; `clippingPlanes` hanya pada casing; bidang potong berarsir 45° |
| 18 | — | FOV 22°, `el .56` (32°), bayangan lembut; properti jauh dibuat redup/berkabut |
| 19 | `hatch` | Tekstur arsiran silang 45°/−45° terikat UV; rapat di bayangan; cahaya datar |
| 20 | `paper` | Bentuk extruded tipis; tepi putih; bayangan kontak di bawah tiap lapisan |
| 21 | `thermo` | Warna per phase kerja via `thermoColor(phase)`; tulis legenda `SIMULASI`; tanpa angka derajat |
| 22 | — | `applyEnv('strip')`; krom `.96/.17`; hanya part aktif diberi warna aksen |
| 23 | `stopmotion` | Saat merakit: `poseT = Math.floor(t * 12) / 12`; saat bekerja: waktu kontinu; material matte |
| 24 | `halftone` | Toon 2 tingkat; raster titik 5 px hanya di bayangan; teks/label digambar sesudah efek |
| 25 | `powerpath` | Emissive per tahap ±0.8 dtk: penggerak → transmisi → keluaran; casing redup |
| 26 | `doc` | PBR bengkel + ACES + `applyEnv('room')`; bevel 0.5%; oil tipis di sambungan; tanpa outline; kamera mendorong pelan ke sambungan aktif |

## 2c. Protokol wajib penerapan gaya 16–26 (salin sebelum membuat mesin)

Muse **tidak boleh hanya menyalin nama `fx`**. Terapkan urutan berikut setelah renderer, scene, kamera, dan semua mesh dibuat. Ini adalah kontrak implementasi: setiap gaya harus melewati `applyStyleRuntime()` dan `updateStyleFx()` pada setiap frame.

```js
function applyStyleRuntime(renderer, scene, style) {
  renderer.localClippingEnabled = style.fx === 'cutaway';
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if ([16, 22, 26].includes(style.id)) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    applyEnv(renderer, scene, style); // wajib untuk 16/22/26
  } else {
    renderer.toneMapping = THREE.NoToneMapping;
  }
  if (style.shadows === 'soft') renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  else if (style.shadows === 'hard') renderer.shadowMap.type = THREE.BasicShadowMap;
}

function makeStyleMaterial(style, role, grad, opts = {}) {
  const mat = makeMaterial(style, role, grad, opts);
  if (style.id === 17 && opts.casing) {
    mat.clippingPlanes = [new THREE.Plane(new THREE.Vector3(1, 0, 0), 0.15)];
    mat.clipIntersection = false;
  }
  if (style.id === 26 && opts.oilyJoint) {
    mat.color.multiplyScalar(0.42); mat.metalness = 0.55; mat.roughness = 0.18;
  }
  return mat;
}

function addStyleFx(scene, style, parts, engineRoot) {
  const fx = { style, parts, engineRoot, hatch: [], labels: [] };
  if (style.id === 17) { // bidang penampang berarsir, hanya di casing
    fx.cutPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0.15);
    fx.section = new THREE.Group(); engineRoot.add(fx.section);
    fx.section.userData.cutaway = true;
  }
  if (style.id === 19) fx.hatchTexture = makeHatchTexture(512, '#30241f', '#e8d8b6');
  if (style.id === 20) fx.paperShadow = makeContactShadowTexture();
  if (style.id === 21) fx.legend = 'SIMULASI';
  if (style.id === 24) fx.halftone = makeHalftoneTexture(256, '#202346');
  if (style.id === 25) fx.path = parts.filter(p => p.userData.powerRole).sort((a,b) =>
    (a.userData.powerOrder ?? 0) - (b.userData.powerOrder ?? 0));
  if (style.id === 26) fx.oil = parts.filter(p => p.userData.oilyJoint);
  return fx;
}

function updateStyleFx(fx, t, phase, ctx, W, H) {
  const id = fx.style.id;
  if (id === 17) updateCutaway(fx, t);
  if (id === 19) updateHatch(fx, t);
  if (id === 20) updatePaperLayers(fx, t);
  if (id === 21) updateThermo(fx, phase);
  if (id === 23) fx.poseT = phase < 0.45 ? Math.floor(t * 12) / 12 : t;
  if (id === 24) drawHalftone(ctx, fx.halftone, W, H);
  if (id === 25) updatePowerPath(fx.path, t);
  if (id === 26) updateDocumentary(fx, t);
}

function makeHatchTexture(size, ink, paper) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d'); x.fillStyle = paper; x.fillRect(0, 0, size, size);
  x.strokeStyle = ink; x.globalAlpha = 0.22; x.lineWidth = 2;
  for (let i = -size; i < size * 2; i += 12) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + size, size); x.stroke(); x.beginPath(); x.moveTo(i + size, 0); x.lineTo(i, size); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t;
}
function makeContactShadowTexture() { return makeHatchTexture(128, '#5c4a38', '#00000000'); }
function makeHalftoneTexture(size, color) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
  x.fillStyle = color; for (let y = 0; y < size; y += 10) for (let z = 0; z < size; z += 10) { x.beginPath(); x.arc(z + 5, y + 5, 2, 0, Math.PI * 2); x.fill(); }
  return new THREE.CanvasTexture(c);
}
function updateCutaway(fx) { for (const p of fx.parts) if (!p.userData.casing) p.material.clippingPlanes = []; }
function updateHatch(fx) { for (const p of fx.parts) if (p.material.map) p.material.map.offset.x = 0.02; }
function updatePaperLayers(fx, t) { for (const p of fx.parts) p.material.emissive?.set?.(0x000000); }
function updateThermo(fx, phase) { for (const p of fx.parts) if (p.userData.thermal) p.material.color.copy(thermoColor(p.userData.thermal(phase))); }
function drawHalftone(ctx, texture, W, H) { ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = ctx.createPattern(texture.image, 'repeat'); ctx.fillRect(0, 64, W, H - 128); ctx.restore(); }
function updatePowerPath(path, t) { path.forEach((p, i) => { const on = (t % 2.4) > i * 0.8 && (t % 2.4) < i * 0.8 + 0.8; p.material.emissive?.set?.(on ? 0xffaa25 : 0x000000); }); }
function updateDocumentary(fx, t) { fx.oil.forEach(p => { p.material.roughness = 0.16; }); }
```

**Urutan pemakaian yang tidak boleh diubah:**

1. Buat renderer dengan `preserveDrawingBuffer: true`.
2. Buat scene, kamera, environment, dan semua mesh.
3. Tandai mesh: `casing`, `powerRole` + `powerOrder`, `thermal`, atau `oilyJoint` sesuai kebutuhan.
4. Buat material melalui `makeStyleMaterial()`, bukan langsung `new MeshStandardMaterial()`.
5. Panggil `applyStyleRuntime(renderer, scene, style)` sekali setelah scene selesai.
6. Panggil `const styleFx = addStyleFx(scene, style, parts, engineRoot)` sekali.
7. Di loop frame: jalankan kinematika `G:` → `updateStyleFx(styleFx, t, phase, ctx, W, H)` → render WebGL → `drawOverlay()`.
8. Verifikasi `style.id`, `renderer.toneMapping`, `scene.environment !== null` untuk 16/22/26, serta efek `fx` yang sesuai.

### Checklist khusus sebelum Muse menyatakan selesai

- [ ] Gaya 16: `MeshStandardMaterial`, PMREM/RoomEnvironment, ACES, metalness/roughness per role, bevel, tanpa outline.
- [ ] Gaya 17: clipping hanya casing; part internal tidak ikut terpotong; bidang penampang berarsir.
- [ ] Gaya 18: FOV 22° dan elevasi 32°; properti jauh tidak mengaburkan mesin.
- [ ] Gaya 19: hatch terikat UV, dua arah 45°, bukan sekadar filter layar.
- [ ] Gaya 20: part memiliki extrude tipis, tepi putih, dan contact shadow.
- [ ] Gaya 21: warna mengikuti `phase`, legenda **SIMULASI**, tidak mengklaim suhu sensor.
- [ ] Gaya 22: environment strip aktif; krom `.96/.17`; hanya part aktif berwarna aksen.
- [ ] Gaya 23: perakitan memakai `floor(t*12)/12`; babak kerja kontinu.
- [ ] Gaya 24: halftone hanya pada bayangan; teks digambar paling akhir.
- [ ] Gaya 25: `powerRole` dan `powerOrder` ada; pulsa 0.8 detik berjalan berurutan.
- [ ] Gaya 26: PBR bengkel, ACES, PMREM, tekstur/bump, bevel, oli hanya pada sambungan, tanpa outline.
- [ ] Semua gaya: render tidak blank, `__engine(10/19/30)` tetap bekerja, label tidak menutup part, dan rekaman mengambil kanvas final.



| Bagian | Nilai |
|---|---|
| Renderer | `antialias: style.antialias !== false`; `preserveDrawingBuffer: true`; `toneMapping = NoToneMapping` untuk gaya 1–15, `ACESFilmicToneMapping` (exposure 1) untuk gaya 16, 22, 26 |
| Lingkungan PBR | gaya 16 & 26: `applyEnv('room')`; gaya 22: `applyEnv('strip')`; gaya lain tidak memakai PMREM |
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
| 16 studio otomotif PBR | abu studio | Standard PBR + env | produk/premium |
| 17 potongan ensiklopedia | gading | Standard + clipping | buku teknik |
| 18 diorama miniatur | mint | Lambert pastel | maket/miniatur |
| 19 ukiran tinta | kertas tua | Toon 2 + hatch | klasik/editorial |
| 20 kertas berlapis | krem | Lambert + extrude tipis | ilustrasi ramah |
| 21 termografi ilustratif | ungu gelap | Standard thermal/emissive | edukasi fase (SIMULASI) |
| 22 krom monokrom | grafit | Standard krom + strip env | detail presisi |
| 23 stop motion bengkel | cokelat gelap | Lambert matte + 12 fps | bengkel/ nostalgia |
| 24 komik halftone | kertas hangat | Toon 2 + halftone | konten sosial |
| 25 jalur tenaga | biru gelap | Toon 3 + emissive path | edukasi alur tenaga |
| 26 dokumenter mekanik | bengkel | Standard PBR + ACES | realistis/dokumenter |
