import * as THREE from 'three';

/* ============================================================
   DEMO 15 GAYA VISUAL — 5 DETIK
   Satu mesin, 15 gaya. Tiap gaya menerapkan: background, fog,
   material, outline, cahaya, kamera, grid, dan dekorasi overlay.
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

/* ---------- palet ---------- */

const DEFAULT_PALETTE = {
  wood: 0xc4713c, woodD: 0x9c552c, woodDeep: 0x6d3a20,
  gold: 0xe2b24a, goldD: 0xb98632,
  steel: 0x93a3bd, steelD: 0x6f7e97, steelL: 0xc6d0e0,
  piston: 0xcbd4e2, red: 0xd6503e, blue: 0x3f78d8, orange: 0xc9762f,
  white: 0xeef2f8, dark: 0x3f4a5e,
};

const PALETTES = {
  clay: {
    wood: 0xd08a5a, woodD: 0xb07848, woodDeep: 0x8a6040,
    gold: 0xe8c070, goldD: 0xc8a858, steel: 0xb0b8c4, steelD: 0x909aa8,
    steelL: 0xd0d8e2, piston: 0xd8dfe8, red: 0xd88a7a, blue: 0x7a9ad0,
    orange: 0xd89a6a, white: 0xf0f2f5, dark: 0x7a8492,
  },
  anime: {
    wood: 0xe0803c, woodD: 0xb0602c, woodDeep: 0x8a4820,
    gold: 0xf0b030, goldD: 0xd09020, steel: 0xa8b8d0, steelD: 0x8090a8,
    steelL: 0xd8e2f0, piston: 0xe8eef8, red: 0xd8402a, blue: 0x2f6fe0,
    orange: 0xe07a2a, white: 0xf4f8ff, dark: 0x2a3450,
  },
  gritty: {
    wood: 0x8a5a30, woodD: 0x6a4424, woodDeep: 0x4a3018,
    gold: 0xb08a3a, goldD: 0x8a6a2a, steel: 0x7a8490, steelD: 0x5c6670,
    steelL: 0x9aa4b0, piston: 0x8a94a0, red: 0xa04838, blue: 0x3a5a80,
    orange: 0xc06020, white: 0xd0d4d8, dark: 0x2a2f33,
  },
  retro: {
    wood: 0xc47a3c, woodD: 0x8a4a2a, woodDeep: 0x4a2a1a,
    gold: 0xe2b24a, goldD: 0xb08a2a, steel: 0x7aa6c8, steelD: 0x4a6a8a,
    steelL: 0xc8d8e8, piston: 0xe0e0e0, red: 0xd6503e, blue: 0x3f78d8,
    orange: 0xe0a030, white: 0xf0f0f0, dark: 0x2a3a4a,
  },
  neon: {
    wood: 0x1a1030, woodD: 0x140c26, woodDeep: 0x0e0818,
    gold: 0x20143a, goldD: 0x180f2c, steel: 0x1a1430, steelD: 0x120e22,
    steelL: 0x241a40, piston: 0x2a1a44, red: 0x3a1030, blue: 0x10223a,
    orange: 0x3a2018, white: 0x2a2440, dark: 0x0e0a1c,
  },
};

/* ---------- 15 gaya ---------- */

const STYLES = [
  {
    id: 1, name: 'Cel-Shaded', sub: 'Toon 4 langkah + outline gelap, latar ungu',
    bg: 0x130d26, fog: [38, 80], material: 'toon', toonSteps: 4,
    outline: { color: 0x0d0a1a, thresh: 35, opacity: 1 },
    shadows: 'soft',
    lights: [['hemi', 0xbcd0ff, 0x2a1c3e, 1.05], ['dir', 0xfff2df, 1.9, [7, 14, 9], true], ['dir', 0x8aa6ff, 0.85, [-8, 8, -9]], ['dir', 0xffb27a, 0.45, [2, 3, 10]]],
    grid: { a: 0x7a63b8, b: 0x3b2d64, op: 0.5 }, dial: 0x9a6238,
    cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 },
    overlay: { bar: '#0d0a1c', border: '#e0a040', text: '#fff6e8', accent: '#ff9a3c' },
    decor: 'vignette',
  },
  {
    id: 2, name: 'Blueprint', sub: 'Latar putih, hanya garis biru tua (gaya CAD)',
    bg: 0xf4f7fa, fog: [60, 160], material: 'hidden',
    outline: { color: 0x0a3a6e, thresh: 22, opacity: 1 },
    lights: [['hemi', 0xffffff, 0xffffff, 1]],
    grid: { a: 0x9fc0e0, b: 0xd6e4f0, op: 0.55 },
    cam: { ortho: true, frustum: 3.1, el: 0.25, az: 0.6, ty: 2.0 },
    overlay: { bar: '#ffffff', border: '#0a3a6e', text: '#0a3a6e', accent: '#0a3a6e' },
    decor: 'bracket',
  },
  {
    id: 3, name: 'X-Ray Neon', sub: 'Transparan + glow additive, latar hitam',
    bg: 0x02050b, fog: [0.025], fogType: 'exp', material: 'xray', antialias: true,
    outline: { color: 'role', thresh: 28, opacity: 0.78, additive: true },
    lights: [['hemi', 0x8cecff, 0x07101f, 1.5], ['point', 0xff4fc8, 14, 12, [0, 3.5, 1.5]]],
    grid: { a: 0x16d9ff, b: 0x0a3a4d, op: 0.24 },
    cam: { fov: 36, r: 13.2, el: 0.2, az: 0.55, ty: 2.6 },
    overlay: { bar: '#020b14', border: '#4de1ff', text: '#effdff', accent: '#54e9ff' },
    decor: 'scan',
  },
  {
    id: 4, name: 'Exploded View', sub: 'Part terpisah melayang, Phong mengkilap',
    bg: 0x0b0f14, fog: [45, 110], material: 'phong', shininess: 70, specular: 0x334455,
    outline: { color: 0x0d0a1a, thresh: 35, opacity: 1 },
    lights: [['hemi', 0x9fc4ff, 0x0a1018, 0.9], ['dir', 0xdfefff, 2.2, [6, 12, 10], true], ['dir', 0xffa060, 0.9, [-7, 5, -8]]],
    grid: { a: 0x2a4a5a, b: 0x16242e, op: 0.4 },
    cam: { fov: 34, r: 16.0, el: 0.28, az: 0.5, ty: 2.2 },
    explode: 1.0,
    overlay: { bar: '#0b1118', border: '#d0a060', text: '#e8f0ff', accent: '#ff9a3c' },
    decor: 'vignette',
  },
  {
    id: 5, name: 'Retro Pixel', sub: 'Lambert low-poly, palet 16 warna, dithering',
    bg: 0x101820, fog: [40, 70], material: 'lambert', antialias: false,
    palette: 'retro',
    outline: { color: 0x000000, thresh: 30, opacity: 1 },
    lights: [['hemi', 0x9fc4e8, 0x2a3a4a, 1.3], ['dir', 0xffffff, 1.4, [6, 10, 8]]],
    grid: { a: 0x2a4a6a, b: 0x1a2a3a, op: 0.8 },
    cam: { fov: 30, r: 13.5, el: 0.24, az: 0.6, ty: 2.0 },
    overlay: { bar: '#101820', border: '#e2b24a', text: '#ffe066', accent: '#e2b24a' },
    decor: 'dither',
  },
  {
    id: 6, name: 'Neon Cyberpunk', sub: 'Bodi gelap + outline neon magenta/cyan',
    bg: 0x0a001f, fog: [30, 70], material: 'toon', toonSteps: 3,
    palette: 'neon',
    outline: {
      color: (role) => (role === 'gold' || role === 'goldD' || role === 'orange' ? 0xff2bd6 : 0x00e5ff),
      thresh: 28, opacity: 1,
    },
    lights: [['hemi', 0x3a1a6a, 0x05000c, 0.8], ['dir', 0x00e5ff, 1.4, [6, 10, 8]], ['dir', 0xff2bd6, 1.2, [-7, 6, -8]], ['point', 0xff2bd6, 8, 10, [0, 2, 2]]],
    grid: { a: 0xff2bd6, b: 0x2a1450, op: 0.55 }, dial: 0xff2bd6,
    cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 },
    overlay: { bar: '#0a001f', border: '#ff2bd6', text: '#e8f6ff', accent: '#00e5ff' },
    decor: 'scan',
    glitch: true,
  },
  {
    id: 7, name: 'Minimalist Line Art', sub: 'Hanya garis hitam di latar krem',
    bg: 0xf8f4eb, fog: [80, 200], material: 'hidden',
    outline: { color: 0x111111, thresh: 20, opacity: 1 },
    lights: [['hemi', 0xffffff, 0xffffff, 1]],
    grid: null,
    cam: { ortho: true, frustum: 3.1, el: 0.24, az: 0.6, ty: 2.0 },
    overlay: { bar: '#f8f4eb', border: '#111111', text: '#111111', accent: '#111111' },
    decor: 'bracket',
  },
  {
    id: 8, name: 'Isometric Technical', sub: 'Ortho isometric 30°, Lambert flat',
    bg: 0xeef1f4, fog: [70, 150], material: 'lambert',
    outline: { color: 0x1a1a22, thresh: 35, opacity: 1 },
    lights: [['hemi', 0xffffff, 0x8a8a9a, 1.2], ['dir', 0xffffff, 1.6, [8, 14, 8], true]],
    grid: { a: 0xb8c4d0, b: 0xd8e0e8, op: 0.7 },
    cam: { ortho: true, frustum: 3.4, el: 0.52, az: 0.78, ty: 2.0 },
    overlay: { bar: '#ffffff', border: '#1a1a22', text: '#1a1a22', accent: '#c47a1a' },
    decor: 'bracket',
  },
  {
    id: 9, name: 'Vintage Blueprint', sub: 'Kertas tua sepia + garis coklat',
    bg: 0xe8d9b8, fog: [70, 180], material: 'hidden',
    outline: { color: 0x3f2a1f, thresh: 24, opacity: 1 },
    lights: [['hemi', 0xffffff, 0xffffff, 1]],
    grid: { a: 0x9a7a52, b: 0xc0a577, op: 0.3 },
    cam: { ortho: true, frustum: 3.1, el: 0.24, az: 0.6, ty: 2.0 },
    overlay: { bar: '#e8d9b8', border: '#3f2a1f', text: '#3f2a1f', accent: '#7a3a1a' },
    decor: 'noise',
  },
  {
    id: 10, name: 'Holographic HUD', sub: 'Hologram cyan additive + HUD',
    bg: 0x000814, fog: [0.03], fogType: 'exp', material: 'xray',
    outline: { color: 0x7ff0ff, thresh: 28, opacity: 0.9, additive: true },
    lights: [['hemi', 0x0a2a3a, 0x000000, 0.8], ['point', 0x2ad8ff, 10, 12, [0, 4, 2]]],
    grid: { a: 0x0a4a6a, b: 0x04222e, op: 0.4 },
    cam: { fov: 36, r: 12.8, el: 0.2, az: 0.55, ty: 2.2 },
    overlay: { bar: '#001018', border: '#2ad8ff', text: '#c8f8ff', accent: '#2ad8ff' },
    decor: 'hud',
  },
  {
    id: 11, name: 'Clay / Soft Matte', sub: 'Plastik matte lembut, tanpa outline',
    bg: 0xd8dde2, fog: [50, 120], material: 'phong', shininess: 8, specular: 0x111111,
    palette: 'clay',
    outline: null,
    lights: [['hemi', 0xffffff, 0x7a808a, 1.4], ['dir', 0xffffff, 1.2, [5, 10, 8], true], ['dir', 0xffffff, 0.6, [-6, 4, -6]], ['dir', 0xffffff, 0.4, [0, 2, 10]]],
    grid: null,
    cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 },
    overlay: { bar: '#eef1f4', border: '#8a929c', text: '#2a3038', accent: '#d08a5a' },
    decor: null,
  },
  {
    id: 12, name: 'Wireframe Hybrid', sub: 'Solid toon + wireframe putih',
    bg: 0x0e1420, fog: [40, 90], material: 'toon', toonSteps: 4,
    outline: { color: 0x0d0a1a, thresh: 35, opacity: 1 },
    wire: { color: 0xffffff, opacity: 0.55 },
    lights: [['hemi', 0xbcd0ff, 0x2a1c3e, 1.05], ['dir', 0xfff2df, 2.1, [7, 14, 9], true], ['dir', 0x8aa6ff, 0.9, [-8, 8, -9]]],
    grid: { a: 0x2a3a5a, b: 0x16203a, op: 0.5 },
    cam: { fov: 36, r: 12.5, el: 0.22, az: 0.6, ty: 2.0 },
    overlay: { bar: '#0e1420', border: '#ffffff', text: '#ffffff', accent: '#ffb347' },
    decor: 'vignette',
  },
  {
    id: 13, name: 'Anime Cel', sub: 'Toon 3 + outline tebal, bayangan keras',
    bg: 0x9fd0e8, fog: [60, 140], material: 'toon', toonSteps: 3,
    palette: 'anime',
    outline: { color: 0x000000, thresh: 20, opacity: 1, thick: 3 },
    shadows: 'hard',
    lights: [['hemi', 0xffffff, 0x8aa0b8, 0.9], ['dir', 0xffffff, 2.0, [6, 12, 8], true]],
    grid: { a: 0x6a98b8, b: 0x8ab4cc, op: 0.35 },
    cam: { fov: 36, r: 12.2, el: 0.2, az: 0.6, ty: 2.0 },
    overlay: { bar: '#ffffff', border: '#000000', text: '#000000', accent: '#e04030' },
    decor: 'speed',
  },
  {
    id: 14, name: 'Industrial Gritty', sub: 'Metal kusam, karat, latar pabrik gelap',
    bg: 0x1a1f24, fog: [40, 95], material: 'toon', toonSteps: 3,
    palette: 'gritty',
    outline: { color: 0x05070a, thresh: 40, opacity: 1 },
    shadows: 'soft',
    lights: [['hemi', 0x8a9aaa, 0x101418, 0.8], ['dir', 0xffd0a0, 1.2, [6, 10, 6], true], ['point', 0xff8a3a, 6, 12, [0, 1, 0]]],
    grid: { a: 0x3a4048, b: 0x22272c, op: 0.5 },
    cam: { fov: 36, r: 12.8, el: 0.22, az: 0.6, ty: 2.0 },
    overlay: { bar: '#14181c', border: '#c06020', text: '#e8e0d0', accent: '#c06020' },
    decor: 'noise',
  },
  {
    id: 15, name: 'Educational Whiteboard', sub: 'Garis hitam tebal di papan putih',
    bg: 0xfafafa, fog: [100, 240], material: 'hidden',
    outline: { color: 0x121212, thresh: 22, opacity: 1 },
    lights: [['hemi', 0xffffff, 0xffffff, 1]],
    grid: null,
    cam: { ortho: true, frustum: 3.1, el: 0.24, az: 0.6, ty: 2.0 },
    overlay: { bar: '#fafafa', border: '#121212', text: '#121212', accent: '#d04030' },
    decor: 'pointer',
    wobble: true,
  },
];

/* ---------- geometri & material ---------- */

function gradientMap(steps) {
  const data = new Uint8Array(steps);
  for (let i = 0; i < steps; i++) data[i] = Math.round(255 * (i / (steps - 1)));
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

const boxGeo = (w, h, d) => new THREE.BoxGeometry(w, h, d);
function cylXGeo(r, h, seg = 22) {
  const g = new THREE.CylinderGeometry(r, r, h, seg);
  g.rotateZ(Math.PI / 2);
  return g;
}
const cylYGeo = (r, h, seg = 22) => new THREE.CylinderGeometry(r, r, h, seg);
function torXGeo(R, tube, seg = 10, tub = 24) {
  const g = new THREE.TorusGeometry(R, tube, seg, tub);
  g.rotateY(Math.PI / 2);
  return g;
}

function paletteOf(style) {
  if (!style.palette) return DEFAULT_PALETTE;
  if (typeof style.palette === 'string') return PALETTES[style.palette];
  return style.palette;
}

function makeMaterial(style, role, grad, opts = {}) {
  const pal = paletteOf(style);
  const color = opts.color ?? (pal[role] ?? DEFAULT_PALETTE[role] ?? 0xcccccc);
  const transparent = !!opts.transparent;
  const opacity = opts.opacity ?? 1;

  switch (style.material) {
    case 'toon':
      return new THREE.MeshToonMaterial({
        color, gradientMap: grad,
        transparent, opacity, depthWrite: !transparent,
      });
    case 'phong':
      return new THREE.MeshPhongMaterial({
        color, shininess: style.shininess ?? 60, specular: style.specular ?? 0x223344,
        transparent, opacity,
      });
    case 'lambert':
      return new THREE.MeshLambertMaterial({ color, transparent, opacity });
    case 'xray':
      if (opts.shell) {
        return new THREE.MeshBasicMaterial({
          color, transparent: true, opacity: 0.10, side: THREE.DoubleSide,
          depthWrite: false, blending: THREE.AdditiveBlending,
        });
      }
      return new THREE.MeshPhongMaterial({
        color, emissive: color, emissiveIntensity: 0.45, shininess: 90,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.DoubleSide,
      });
    case 'hidden':
      return new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true });
    default:
      return new THREE.MeshLambertMaterial({ color });
  }
}

/* ---------- EngineView: satu scene + renderer untuk satu gaya ---------- */

class EngineView {
  constructor(style, w, h) {
    this.style = style;
    this.w = w;
    this.h = h;

    this.renderer = new THREE.WebGLRenderer({
      antialias: style.antialias !== false,
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.renderer.toneMapping = THREE.NoToneMapping;
    if (style.shadows) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = style.shadows === 'hard' ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(style.bg);
    if (style.fog) {
      this.scene.fog = style.fogType === 'exp'
        ? new THREE.FogExp2(style.bg, style.fog[0])
        : new THREE.Fog(style.bg, style.fog[0], style.fog[1]);
    }

    this.grad = gradientMap(style.toonSteps || 4);

    const aspect = w / h;
    if (style.cam.ortho) {
      const f = style.cam.frustum;
      this.camera = new THREE.OrthographicCamera(-f * aspect, f * aspect, f, -f, 0.1, 300);
    } else {
      this.camera = new THREE.PerspectiveCamera(style.cam.fov ?? 36, aspect, 0.1, 300);
    }

    this.addLights();

    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.statics = [];
    this.buildEngine();
    this.buildEnvironment();
  }

  addLights() {
    for (const L of this.style.lights || []) {
      if (L[0] === 'hemi') {
        this.scene.add(new THREE.HemisphereLight(L[1], L[2], L[3]));
      } else if (L[0] === 'dir') {
        const d = new THREE.DirectionalLight(L[1], L[2]);
        d.position.set(L[3][0], L[3][1], L[3][2]);
        if (L[4]) {
          d.castShadow = true;
          d.shadow.mapSize.set(1024, 1024);
          d.shadow.camera.left = -8;
          d.shadow.camera.right = 8;
          d.shadow.camera.top = 10;
          d.shadow.camera.bottom = -5;
          d.shadow.camera.near = 1;
          d.shadow.camera.far = 44;
          d.shadow.bias = -0.0008;
        }
        this.scene.add(d);
      } else if (L[0] === 'point') {
        const p = new THREE.PointLight(L[1], L[2], L[3]);
        p.position.set(L[4][0], L[4][1], L[4][2]);
        this.scene.add(p);
      }
    }
  }

  meshesAdd(parent, geo, role, x, y, z, opts = {}) {
    const mat = makeMaterial(this.style, role, this.grad, opts);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (this.style.shadows) {
      m.castShadow = !opts.transparent;
      m.receiveShadow = true;
    }
    this.addEdges(m, role, opts);
    parent.add(m);
    if (opts.static) {
      this.statics.push({
        mesh: m,
        base: new THREE.Vector3(x, y, z),
        dir: new THREE.Vector3(x, y - 1.8, z).normalize(),
      });
    }
    return m;
  }

  addEdges(m, role, opts) {
    const o = this.style.outline;
    if (!o || opts.noEdge) return;
    const color = typeof o.color === 'function' ? o.color(role) : o.color;
    const layers = o.thick || 1;
    const mat = new THREE.LineBasicMaterial({
      color,
      transparent: o.opacity < 1 || !!o.additive,
      opacity: o.opacity ?? 1,
      blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    for (let i = 0; i < layers; i++) {
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, o.thresh ?? 30), mat);
      if (i > 0) e.scale.setScalar(1 + i * 0.012);
      m.add(e);
    }
    const wire = this.style.wire;
    if (wire) {
      const we = new THREE.LineSegments(
        new THREE.EdgesGeometry(m.geometry, 1),
        new THREE.LineBasicMaterial({ color: wire.color, transparent: true, opacity: wire.opacity }),
      );
      m.add(we);
    }
  }

  buildEngine() {
    const S = this.style;
    const R = this.root;
    const XS = [-0.8, -0.25, 0.25, 0.8];
    const CRANK_Y = 1.4;
    const R_CRANK = 0.55;
    const ROD = 1.85;

    /* engkol */
    const crank = new THREE.Group();
    crank.position.set(0, CRANK_Y, 0);
    R.add(crank);
    this.crank = crank;
    this.meshesAdd(crank, cylXGeo(0.13, 2.6), 'steelD', 0, 0, 0);
    for (const x of [-0.35, 0.35]) {
      this.meshesAdd(crank, cylXGeo(0.6, 0.15), 'steel', x, 0, 0);
    }
    const fly = this.meshesAdd(crank, cylXGeo(0.85, 0.18, 48), 'steelD', -1.05, 0, 0);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      const tooth = this.meshesAdd(crank, boxGeo(0.14, 0.2, 0.12), 'steelD', -1.05, Math.cos(a) * 0.93, Math.sin(a) * 0.93);
      tooth.rotation.x = a;
    }

    /* piston + batang */
    this.pistons = [];
    this.rods = [];
    for (let i = 0; i < 4; i++) {
      const p = new THREE.Group();
      p.position.set(XS[i], CRANK_Y + R_CRANK, 0);
      R.add(p);
      this.meshesAdd(p, cylYGeo(0.42, 0.7), 'piston', 0, 0, 0);
      this.meshesAdd(p, cylYGeo(0.44, 0.06), 'steelL', 0, 0.38, 0);
      this.pistons.push(p);

      const g = new THREE.Group();
      R.add(g);
      this.meshesAdd(g, boxGeo(0.18, ROD - 0.2, 0.18), 'steel', 0, ROD / 2 - 0.1, 0);
      this.meshesAdd(g, torXGeo(0.18, 0.06), 'goldD', 0, ROD, 0);
      this.meshesAdd(g, torXGeo(0.26, 0.07), 'gold', 0, 0, 0);
      this.rods.push(g);
    }

    /* blok & kepala transparan */
    this.meshesAdd(R, boxGeo(2.4, 1.7, 1.2), 'steel', 0, 2.0, 0, { transparent: true, opacity: 0.28, static: true });
    this.meshesAdd(R, boxGeo(2.5, 0.35, 1.25), 'steelL', 0, 3.05, 0, { transparent: true, opacity: 0.32, static: true });

    /* camshaft + klep */
    this.cam = new THREE.Group();
    this.cam.position.set(0, 3.32, 0.45);
    R.add(this.cam);
    this.meshesAdd(this.cam, cylXGeo(0.11, 2.7), 'steelD', 0, 0, 0);
    for (let i = 0; i < 4; i++) {
      const lobe = this.meshesAdd(this.cam, cylXGeo(0.17, 0.1), 'goldD', XS[i], 0.07, 0);
      lobe.rotation.x = i * 1.2;
    }
    this.valves = [];
    for (let i = 0; i < 4; i++) {
      const v = new THREE.Group();
      v.position.set(XS[i], 3.8, 0.45);
      R.add(v);
      this.meshesAdd(v, cylYGeo(0.05, 0.6), 'steelD', 0, 0, 0);
      this.meshesAdd(v, cylYGeo(0.12, 0.06), 'goldD', 0, -0.32, 0);
      this.valves.push(v);
      this.statics.push({
        mesh: v,
        base: new THREE.Vector3(XS[i], 3.8, 0.45),
        dir: new THREE.Vector3(XS[i], 2.0, 0.45).normalize(),
      });
    }

    /* alas kayu */
    this.meshesAdd(R, boxGeo(3.4, 0.12, 2.2), 'woodDeep', 0, -0.1, 0, { static: true });
    this.meshesAdd(R, boxGeo(3.8, 0.14, 2.6), 'wood', 0, -0.22, 0, { static: true });
  }

  buildEnvironment() {
    const S = this.style;
    if (S.grid) {
      const grid = new THREE.GridHelper(26, 26, S.grid.a, S.grid.b);
      grid.material.transparent = true;
      grid.material.opacity = S.grid.op ?? 0.4;
      grid.position.y = -0.38;
      this.scene.add(grid);
    }
    if (S.dial) {
      const dial = new THREE.Mesh(
        new THREE.CylinderGeometry(3.1, 3.1, 0.04, 64),
        new THREE.MeshBasicMaterial({ color: S.dial }),
      );
      dial.position.y = -0.4;
      this.scene.add(dial);
    }
  }

  update(t) {
    const theta = t * 1.8;
    const CRANK_Y = 1.4;
    const R = 0.55;
    const L = 1.85;
    const XS = [-0.8, -0.25, 0.25, 0.8];

    this.crank.rotation.x = theta * 0.6;

    for (let i = 0; i < 4; i++) {
      const a = theta + (i % 2) * Math.PI;
      const s = Math.sin(a);
      const c = Math.cos(a);
      const pistonY = CRANK_Y + R * c + Math.sqrt(L * L - R * R * s * s);
      this.pistons[i].position.y = pistonY;

      const g = this.rods[i];
      g.position.set(XS[i], CRANK_Y + R * c, R * s);
      const dir = new THREE.Vector3(0, pistonY - g.position.y, -R * s).normalize();
      g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    }

    this.cam.rotation.x = theta * 0.3;
    for (let i = 0; i < 4; i++) {
      const lift = 0.12 * Math.max(0, Math.sin(theta * 1.5 + i * 1.6));
      this.valves[i].position.y = 3.8 - lift;
    }

    if (this.style.explode) {
      const k = this.style.explode * (0.75 + 0.25 * Math.sin(t * 1.2));
      for (const s of this.statics) {
        s.mesh.position.copy(s.base).addScaledVector(s.dir, k);
      }
    }

    if (this.style.wobble) {
      for (const s of this.statics) {
        s.mesh.position.y = s.base.y + Math.sin(t * 9 + s.base.x * 3) * 0.012;
      }
    }

    this.updateCamera(t);
  }

  updateCamera(t) {
    const cam = this.style.cam;
    const az = (cam.az ?? 0.6) + 0.1 * Math.sin(t * 0.8);
    const el = cam.el ?? 0.22;
    const r = cam.r ?? 12.5;
    const ty = cam.ty ?? 2.0;
    const dist = cam.ortho ? 40 : r;
    this.camera.position.set(
      Math.sin(az) * Math.cos(el) * dist,
      ty + Math.sin(el) * dist,
      Math.cos(az) * Math.cos(el) * dist,
    );
    this.camera.lookAt(0, ty, 0);
  }

  render(t) {
    this.update(t);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    try {
      this.scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    } catch (e) {
      /* abaikan */
    }
  }
}

/* ---------- overlay & dekorasi ---------- */

function hex(n) {
  return '0x' + n.toString(16).padStart(6, '0');
}

function drawDecor(style, t) {
  const o = style.overlay;
  const d = style.decor;

  if (d === 'vignette') {
    const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.45, H * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(8,5,18,0.5)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  } else if (d === 'scan') {
    ctx.fillStyle = 'rgba(85,225,255,0.025)';
    for (let y = 64; y < H; y += 6) ctx.fillRect(0, y, W, 1);
    ctx.strokeStyle = o.border;
    ctx.lineWidth = 2;
    const m = 26;
    for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(x + sx * 26, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * 26);
      ctx.stroke();
    }
    const vg = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.22, W / 2, H * 0.45, H * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,3,10,0.65)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  } else if (d === 'bracket') {
    ctx.strokeStyle = o.border;
    ctx.lineWidth = 2;
    for (const [x, y, sx, sy] of [[30, 30, 1, 1], [W - 30, 30, -1, 1], [30, H - 30, 1, -1], [W - 30, H - 30, -1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(x + sx * 30, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * 30);
      ctx.stroke();
    }
  } else if (d === 'dither') {
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 66; y < H; y += 3) {
      for (let x = 0; x < W; x += 3) ctx.fillRect(x, y, 1, 1);
    }
  } else if (d === 'noise') {
    let seed = 1337;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    ctx.fillStyle = style.id === 14 ? 'rgba(200,160,110,0.05)' : 'rgba(63,42,31,0.05)';
    for (let i = 0; i < 420; i++) {
      const x = rnd() * W;
      const y = 66 + rnd() * (H - 66);
      ctx.fillRect(x, y, 2 + rnd() * 3, 2 + rnd() * 2);
    }
  } else if (d === 'hud') {
    ctx.strokeStyle = o.border;
    ctx.lineWidth = 2;
    const m = 28;
    for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(x + sx * 34, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * 34);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.42, 190 + 6 * Math.sin(t * 2.2), 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.42, 250 + 10 * Math.sin(t * 1.4), 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = o.accent;
    ctx.font = '400 12px "Space Mono", monospace';
    ctx.fillText(`ANGLE ${(t * 58).toFixed(0)}°   RPM ${(900 + 40 * Math.sin(t * 3)).toFixed(0)}`, 40, H - 120);
  } else if (d === 'speed') {
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const y = 120 + i * 82 + ((t * 260 + i * 37) % 60);
      if (y > H - 120) continue;
      const len = 30 + ((i * 53) % 90);
      ctx.beginPath();
      ctx.moveTo(W - 20 - len, y);
      ctx.lineTo(W - 20, y);
      ctx.stroke();
    }
  } else if (d === 'pointer') {
    ctx.strokeStyle = o.accent;
    ctx.lineWidth = 3;
    const px = W - 120 + 8 * Math.sin(t * 2.4);
    const py = 250 + 10 * Math.sin(t * 3.1);
    ctx.beginPath();
    ctx.moveTo(px, py + 70);
    ctx.lineTo(px, py);
    ctx.moveTo(px - 16, py + 18);
    ctx.lineTo(px, py);
    ctx.lineTo(px + 16, py + 18);
    ctx.stroke();
  }
}

function drawOverlay(style, t, label) {
  const o = style.overlay;

  ctx.save();
  ctx.fillStyle = o.bar;
  ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = o.border;
  ctx.fillRect(0, 64, W, 2);
  ctx.fillStyle = o.text;
  ctx.textBaseline = 'middle';
  ctx.font = '700 15px "Space Mono", monospace';
  ctx.fillText(`${style.id}. ${style.name}`, 24, 26);
  ctx.font = '400 11px "Space Mono", monospace';
  ctx.fillStyle = o.accent;
  ctx.fillText(label || style.sub, 24, 46);
  ctx.fillStyle = o.text;
  ctx.font = '700 13px "Space Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${t.toFixed(2)} / 5.00 s`, W - 24, 36);
  ctx.textAlign = 'left';
  ctx.restore();

  drawDecor(style, t);

  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(0, H - 10, W, 4);
  ctx.fillStyle = o.accent;
  ctx.fillRect(0, H - 10, (W * Math.min(1, t / END_T)), 4);
  ctx.restore();
}

/* ---------- state & render ---------- */

let single = null;
let cmpA = null;
let cmpB = null;
let compareMode = false;
let currentId = 1;
let t = 0;
let paused = false;
let last = performance.now();
let recording = false;
let recorder = null;
let chunks = [];
let lastBlob = null;
let lastUrl = '';

function disposeSingle() {
  if (single) { single.dispose(); single = null; }
}

function disposeCompare() {
  if (cmpA) { cmpA.dispose(); cmpA = null; }
  if (cmpB) { cmpB.dispose(); cmpB = null; }
}

function buildSingle(id) {
  disposeSingle();
  const style = STYLES[id - 1];
  single = new EngineView(style, W, H);
}

function buildCompare(a, b) {
  disposeCompare();
  cmpA = new EngineView(STYLES[a - 1], W / 2, H);
  cmpB = new EngineView(STYLES[b - 1], W / 2, H);
}

function setStyle(id) {
  currentId = id;
  pause(false);
  t = 0;
  if (compareMode) {
    const a = parseInt(document.getElementById('selA').value, 10) || 1;
    const b = parseInt(document.getElementById('selB').value, 10) || 3;
    buildCompare(a, b);
  } else {
    buildSingle(id);
  }
  document.querySelectorAll('#gayaBar button').forEach((btn, i) => {
    btn.classList.toggle('on', i + 1 === id);
  });
}

function pause(v) {
  paused = v;
}

function draw(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!paused) {
    t = Math.min(END_T, t + dt);
    if (t >= END_T) {
      paused = true;
      if (recording) stopRecording();
    }
  }

  if (compareMode && cmpA && cmpB) {
    cmpA.render(t);
    cmpB.render(t);
    const glitch = cmpA.style.glitch || cmpB.style.glitch;
    const gx = glitch ? Math.round((Math.sin(t * 13) > 0.94 ? 4 : 0)) : 0;
    ctx.drawImage(cmpA.renderer.domElement, 0, 0, W / 2, H);
    ctx.drawImage(cmpB.renderer.domElement, W / 2 + gx, 0, W / 2, H);
    ctx.fillStyle = '#000';
    ctx.fillRect(W / 2 - 2 + gx, 0, 4, H);
    drawCompareOverlay(cmpA.style, cmpB.style, t);
  } else if (single) {
    single.render(t);
    const sx = single.style.glitch ? Math.round((Math.sin(t * 13) > 0.94 ? 4 : 0)) : 0;
    ctx.drawImage(single.renderer.domElement, sx, 0);
    drawOverlay(single.style, t);
  }

  requestAnimationFrame(draw);
}

function drawCompareOverlay(a, b, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.72)';
  ctx.fillRect(0, 0, W / 2, 52);
  ctx.fillRect(W / 2, 0, W / 2, 52);
  ctx.font = '700 13px "Space Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = a.overlay.accent;
  ctx.fillText(`A · ${a.id}. ${a.name}`, 16, 26);
  ctx.fillStyle = b.overlay.accent;
  ctx.fillText(`B · ${b.id}. ${b.name}`, W / 2 + 16, 26);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.font = '700 12px "Space Mono", monospace';
  ctx.fillText(`${t.toFixed(2)} / 5.00 s`, W / 2, H - 30);
  ctx.restore();
}

/* ---------- kontrol ---------- */

function restart() {
  t = 0;
  pause(false);
}

function pickMime() {
  const list = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm',
  ];
  if (!window.MediaRecorder) return '';
  return list.find((m) => MediaRecorder.isTypeSupported(m)) || '';
}

function showResult(blob) {
  lastBlob = blob;
  if (lastUrl) URL.revokeObjectURL(lastUrl);
  lastUrl = URL.createObjectURL(blob);
  const ext = blob.type.includes('mp4') ? 'mp4' : 'webm';
  document.getElementById('resultVideo').src = lastUrl;
  const dl = document.getElementById('dl');
  dl.href = lastUrl;
  dl.download = `mesin-gaya.${ext}`;
  dl.textContent = `Unduh ${ext.toUpperCase()}`;
  document.getElementById('result').hidden = false;
}

function startRecording() {
  if (!view.captureStream || !window.MediaRecorder) {
    statusEl.textContent = 'Perekaman tidak didukung.';
    setTimeout(() => { statusEl.textContent = ''; }, 3000);
    return;
  }
  const mime = pickMime();
  if (!mime) {
    statusEl.textContent = 'Format rekaman tidak didukung.';
    return;
  }
  restart();
  chunks = [];
  const stream = view.captureStream(FPS);
  recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5000000 });
  recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  recorder.onstop = () => {
    recording = false;
    document.getElementById('btnRec').classList.remove('on');
    document.getElementById('btnRec').textContent = 'Rekam 5 dtk';
    statusEl.textContent = '';
    showResult(new Blob(chunks, { type: mime.split(';')[0] }));
    stream.getTracks().forEach((tr) => tr.stop());
  };
  recorder.start(100);
  recording = true;
  document.getElementById('btnRec').classList.add('on');
  document.getElementById('btnRec').textContent = 'Stop';
  statusEl.textContent = 'Merekam 5 detik…';
}

function stopRecording() {
  if (recorder && recorder.state !== 'inactive') recorder.stop();
}

/* ---------- panel kode ---------- */

function codeFor(style) {
  const o = style.outline
    ? `{ color: ${typeof o.color === 'function' ? 'role → 0xff2bd6 / 0x00e5ff' : hex(o.color)}, thresh: ${o.thresh}, opacity: ${o.opacity}, thick: ${o.thick || 1}${o.additive ? ', blending: AdditiveBlending' : ''} }`
    : null;
  const lines = [];
  lines.push(`// Gaya ${style.id} — ${style.name}`);
  lines.push(`// ${style.sub}`);
  lines.push(`scene.background = new THREE.Color(${hex(style.bg)});`);
  if (style.fog) {
    lines.push(style.fogType === 'exp'
      ? `scene.fog = new THREE.FogExp2(${hex(style.bg)}, ${style.fog[0]});`
      : `scene.fog = new THREE.Fog(${hex(style.bg)}, ${style.fog[0]}, ${style.fog[1]});`);
  } else {
    lines.push('scene.fog = null;');
  }
  lines.push('');
  lines.push(`// material: ${style.material}${style.toonSteps ? ` · toonSteps ${style.toonSteps}` : ''}${style.shininess ? ` · shininess ${style.shininess}` : ''}`);
  if (style.palette) lines.push(`// palette: ${typeof style.palette === 'string' ? style.palette : 'custom'}`);
  if (o) lines.push(`outline = ${o}`);
  if (style.wire) lines.push(`wire = { color: ${hex(style.wire.color)}, opacity: ${style.wire.opacity} }`);
  if (style.explode) lines.push(`explode = ${style.explode}; // offset part dari pusat sepanjang dir`);
  if (style.wobble) lines.push('wobble = true; // goyang kecil sin(t*9) pada part statis');
  lines.push('');
  lines.push('// lights:');
  for (const L of style.lights || []) {
    if (L[0] === 'hemi') lines.push(`new THREE.HemisphereLight(${hex(L[1])}, ${hex(L[2])}, ${L[3]});`);
    else if (L[0] === 'dir') lines.push(`new THREE.DirectionalLight(${hex(L[1])}, ${L[2]}).position.set(${L[3].join(', ')});${L[4] ? ' // castShadow' : ''}`);
    else lines.push(`new THREE.PointLight(${hex(L[1])}, ${L[2]}, ${L[3]}).position.set(${L[4].join(', ')});`);
  }
  lines.push('');
  if (style.grid) lines.push(`grid = new THREE.GridHelper(26, 26, ${hex(style.grid.a)}, ${hex(style.grid.b)}); // opacity ${style.grid.op}`);
  if (style.dial) lines.push(`dial = new THREE.MeshBasicMaterial({ color: ${hex(style.dial)} });`);
  lines.push('');
  const c = style.cam;
  lines.push(c.ortho
    ? `camera = new THREE.OrthographicCamera(frustum ±${c.frustum}, el ${c.el}, az ${c.az}, lookAtY ${c.ty});`
    : `camera = new THREE.PerspectiveCamera(${c.fov}, aspect, 0.1, 300); // r ${c.r}, el ${c.el}, az ${c.az}, lookAtY ${c.ty}`);
  lines.push('');
  lines.push(`overlay = { bar: '${style.overlay.bar}', border: '${style.overlay.border}', text: '${style.overlay.text}', accent: '${style.overlay.accent}' };`);
  lines.push(`decor = ${style.decor ? `'${style.decor}'` : 'null'};`);
  return lines.join('\n');
}

function openCode() {
  const style = STYLES[currentId - 1];
  document.getElementById('codeTitle').textContent = `Kode gaya — ${style.id}. ${style.name}`;
  document.getElementById('codeText').textContent = codeFor(style);
  document.getElementById('codePanel').hidden = false;
}

/* ---------- init ---------- */

function initGayaBar() {
  const bar = document.getElementById('gayaBar');
  STYLES.forEach((s) => {
    const b = document.createElement('button');
    b.textContent = `${s.id}`;
    b.title = s.name;
    b.addEventListener('click', () => setStyle(s.id));
    bar.appendChild(b);
  });

  const selA = document.getElementById('selA');
  const selB = document.getElementById('selB');
  STYLES.forEach((s) => {
    const oa = document.createElement('option');
    oa.value = s.id; oa.textContent = `${s.id}. ${s.name}`;
    selA.appendChild(oa);
    const ob = oa.cloneNode(true);
    selB.appendChild(ob);
  });
  selA.value = 1;
  selB.value = 3;
  selA.addEventListener('change', () => { if (compareMode) setStyle(currentId); });
  selB.addEventListener('change', () => { if (compareMode) setStyle(currentId); });
}

function toggleCompare() {
  compareMode = !compareMode;
  document.getElementById('compareBar').hidden = !compareMode;
  document.getElementById('gayaBar').style.display = compareMode ? 'none' : 'flex';
  document.getElementById('btnCompare').textContent = compareMode ? 'Tunggal' : 'Bandingkan';
  if (compareMode) {
    const a = parseInt(document.getElementById('selA').value, 10) || 1;
    const b = parseInt(document.getElementById('selB').value, 10) || 3;
    disposeSingle();
    t = 0; pause(false);
    buildCompare(a, b);
  } else {
    disposeCompare();
    setStyle(currentId);
  }
}

function boot() {
  initGayaBar();
  buildSingle(1);
  restart();

  document.getElementById('btnRestart').addEventListener('click', () => { if (!recording) restart(); });
  document.getElementById('btnCompare').addEventListener('click', toggleCompare);
  document.getElementById('btnCode').addEventListener('click', openCode);
  document.getElementById('btnRec').addEventListener('click', () => {
    if (recording) stopRecording(); else startRecording();
  });
  document.getElementById('closeCode').addEventListener('click', () => {
    document.getElementById('codePanel').hidden = true;
  });
  document.getElementById('copyCode').addEventListener('click', async () => {
    const txt = document.getElementById('codeText').textContent;
    try {
      await navigator.clipboard.writeText(txt);
      document.getElementById('copyCode').textContent = 'Tersalin';
      setTimeout(() => { document.getElementById('copyCode').textContent = 'Salin'; }, 1400);
    } catch (e) {
      statusEl.textContent = 'Gagal menyalin — pilih teks manual.';
      setTimeout(() => { statusEl.textContent = ''; }, 2500);
    }
  });
  document.getElementById('shareBtn').addEventListener('click', async () => {
    if (!lastBlob) return;
    const ext = lastBlob.type.includes('mp4') ? 'mp4' : 'webm';
    const file = new File([lastBlob], `mesin-gaya.${ext}`, { type: lastBlob.type });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Demo Gaya Visual' });
        return;
      }
    } catch (e) { /* dibatalkan */ }
    window.open(lastUrl, '_blank');
  });
  document.getElementById('closeResult').addEventListener('click', () => {
    document.getElementById('result').hidden = true;
    document.getElementById('resultVideo').pause();
  });

  window.__gaya = (time, styleId) => {
    if (styleId) setStyle(styleId);
    t = Math.max(0, Math.min(END_T, Number(time) || 0));
    paused = true;
    if (single) {
      single.render(t);
      ctx.drawImage(single.renderer.domElement, 0, 0);
      drawOverlay(single.style, t);
    }
    return {
      style: currentId,
      t,
      piston0: single ? single.pistons[0].position.y : null,
      crank: single ? single.crank.rotation.x : null,
      durations: END_T,
    };
  };

  last = performance.now();
  requestAnimationFrame(draw);
  statusEl.textContent = '';
}

boot();
