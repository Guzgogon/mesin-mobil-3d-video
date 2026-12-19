import * as THREE from 'three';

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
const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0x111111, 1.2));

let currentStyle = 1;
let t = 0;
let paused = false;
let last = performance.now();
let recording = false;
let recorder = null;
let chunks = [];
let lastBlob = null;
let lastUrl = '';

const STYLE_NAMES = [
  'Cel-Shaded (Default)',
  'Blueprint',
  'X-Ray Neon',
  'Exploded View',
  'Retro Pixel',
  'Neon Cyberpunk',
  'Minimalist Line Art',
  'Isometric Technical',
  'Vintage Blueprint',
  'Holographic HUD',
  'Clay Matte',
  'Wireframe Hybrid',
  'Anime Thick Outline',
  'Industrial Gritty',
  'Educational Whiteboard'
];

function applyStyle(n) {
  currentStyle = n;
  scene.background = new THREE.Color(0x000000);
  scene.fog = null;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = false;

  switch (n) {
    case 1: // cel-shaded
      scene.background = new THREE.Color(0x130d26);
      scene.fog = new THREE.Fog(0x130d26, 38, 80);
      renderer.toneMapping = THREE.NoToneMapping;
      break;
    case 2: // blueprint
      scene.background = new THREE.Color(0xf4f7fa);
      scene.fog = new THREE.Fog(0xf4f7fa, 60, 160);
      break;
    case 3: // x-ray
      scene.background = new THREE.Color(0x02050b);
      scene.fog = new THREE.FogExp2(0x02050b, 0.025);
      break;
    case 4: // exploded
      scene.background = new THREE.Color(0x0b0f14);
      scene.fog = new THREE.Fog(0x0b0f14, 45, 110);
      break;
    case 5: // retro
      scene.background = new THREE.Color(0x101820);
      scene.fog = new THREE.Fog(0x101820, 40, 70);
      break;
    case 6: // cyberpunk
      scene.background = new THREE.Color(0x0a001f);
      scene.fog = new THREE.Fog(0x0a001f, 30, 70);
      break;
    case 7: // line art
      scene.background = new THREE.Color(0xf8f4eb);
      scene.fog = new THREE.Fog(0xf8f4eb, 80, 200);
      break;
    case 8: // isometric
      scene.background = new THREE.Color(0xeef1f4);
      scene.fog = new THREE.Fog(0xeef1f4, 70, 150);
      break;
    case 9: // sepia
      scene.background = new THREE.Color(0xe8d9b8);
      scene.fog = new THREE.Fog(0xe8d9b8, 70, 180);
      break;
    case 10: // holographic
      scene.background = new THREE.Color(0x000814);
      scene.fog = new THREE.FogExp2(0x000814, 0.03);
      break;
    case 11: // clay
      scene.background = new THREE.Color(0xd8dde2);
      scene.fog = new THREE.Fog(0xd8dde2, 50, 120);
      break;
    case 12: // wireframe
      scene.background = new THREE.Color(0x0e1420);
      scene.fog = new THREE.Fog(0x0e1420, 40, 90);
      break;
    case 13: // anime
      scene.background = new THREE.Color(0x9fd0e8);
      scene.fog = new THREE.Fog(0x9fd0e8, 60, 140);
      break;
    case 14: // industrial
      scene.background = new THREE.Color(0x1a1f24);
      scene.fog = new THREE.Fog(0x1a1f24, 40, 95);
      break;
    case 15: // whiteboard
      scene.background = new THREE.Color(0xfafafa);
      scene.fog = new THREE.Fog(0xfafafa, 100, 240);
      break;
  }
}

function makeEngine(style) {
  const g = new THREE.Group();
  scene.add(g);

  const C = {
    wood: 0xc4713c, woodD: 0x9c552c, woodDeep: 0x6d3a20,
    gold: 0xe2b24a, goldD: 0xb98632,
    steel: 0x93a3bd, steelD: 0x6f7e97, steelL: 0xc6d0e0,
    piston: 0xcbd4e2, red: 0xd6503e, blue: 0x3f78d8, orange: 0xc9762f,
    white: 0xeef2f8, dark: 0x3f4a5e
  };

  function mesh(geo, mat, parent = g) {
    const m = new THREE.Mesh(geo, mat);
    parent.add(m);
    return m;
  }

  function outline(m, color = 0x0d0a1a, thresh = 35) {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, thresh), new THREE.LineBasicMaterial({ color }));
    m.add(e);
    return m;
  }

  function toon(color, opts = {}) {
    return new THREE.MeshToonMaterial({ color, gradientMap: gradientMap(4), ...opts });
  }

  function gradientMap(steps) {
    const data = new Uint8Array(steps);
    for (let i = 0; i < steps; i++) data[i] = Math.round(255 * (i / (steps - 1)));
    const tex = new THREE.DataTexture(data, steps, 1, THREE.RedFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    return tex;
  }

  function glow(color, pos, scale, opacity) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const gg = c.getContext('2d');
    const grad = gg.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.18, 'rgba(255,255,255,0.36)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.08)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    gg.fillStyle = grad;
    gg.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.position.copy(pos);
    s.scale.set(scale, scale, 1);
    g.add(s);
    return s;
  }

  const CRANK_Y = 1.4;
  const R = 0.55;
  const ROD_L = 1.85;
  const XS = [-.8, -.25, .25, .8];

  // crank
  const crank = new THREE.Group();
  crank.position.set(0, CRANK_Y, 0);
  g.add(crank);
  mesh(new THREE.CylinderGeometry(.13, .13, 2.6, 22), toon(C.steelD), crank);
  const webL = mesh(new THREE.CylinderGeometry(.6, .6, .15, 22), toon(C.steel), crank);
  webL.position.x = -.35;
  const webR = mesh(new THREE.CylinderGeometry(.6, .6, .15, 22), toon(C.steel), crank);
  webR.position.x = .35;

  // flywheel
  const fly = mesh(new THREE.CylinderGeometry(.85, .85, .18, 48), toon(C.steelD), crank);
  fly.position.x = -1.05;
  outline(fly, 0x111111, 30);

  // pistons + rods (4 silinder)
  const pistons = [];
  const rods = [];
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group();
    p.position.set(XS[i], CRANK_Y + R, 0);
    g.add(p);
    mesh(new THREE.CylinderGeometry(.42, .42, .7, 22), toon(C.piston), p);
    mesh(new THREE.CylinderGeometry(.44, .44, .06, 22), toon(C.steelL), p).position.y = .38;
    pistons.push(p);

    const rod = new THREE.Group();
    g.add(rod);
    mesh(new THREE.BoxGeometry(.18, ROD_L - .2, .18), toon(C.steel), rod);
    mesh(new THREE.TorusGeometry(.18, .06, 8, 24), toon(C.goldD), rod).position.y = ROD_L;
    mesh(new THREE.TorusGeometry(.26, .07, 10, 28), toon(C.gold), rod);
    rods.push(rod);
  }

  // block (transparan)
  const block = mesh(new THREE.BoxGeometry(2.4, 1.7, 1.2), toon(C.steel, { transparent: true, opacity: .28, depthWrite: false }), g);
  block.position.set(0, 2.0, 0);
  outline(block, 0x111111, 25);

  // camshaft + valves (simple)
  const cam = mesh(new THREE.CylinderGeometry(.11, .11, 2.8, 22), toon(C.steelD), g);
  cam.position.set(0, 3.4, .45);
  const valves = [];
  for (let i = 0; i < 4; i++) {
    const v = mesh(new THREE.CylinderGeometry(.06, .06, .7, 10), toon(C.goldD), g);
    v.position.set(XS[i], 3.8, .45);
    valves.push(v);
  }

  // flywheel teeth
  for (let i = 0; i < 32; i++) {
    const t = mesh(new THREE.BoxGeometry(.09, .22, .14), toon(C.steelD), fly);
    t.position.set(0, 0, .9);
    t.rotation.z = (i / 32) * TAU;
  }

  // base plate + wood
  const plate = mesh(new THREE.BoxGeometry(3.4, .12, 2.2), toon(C.woodDeep), g);
  plate.position.set(0, -.1, 0);
  const wood = mesh(new THREE.BoxGeometry(3.8, .14, 2.6), toon(C.wood), g);
  wood.position.set(0, -.22, 0);

  // dial (floor)
  const dial = mesh(new THREE.CylinderGeometry(3.2, 3.2, .04, 64), new THREE.MeshBasicMaterial({ color: 0x9a6238 }), g);
  dial.position.set(0, -.36, 0);

  return { crank, pistons, rods, block, valves, cam, fly, plate, wood, dial };
}

let engine = null;

function updateCamera() {
  const r = 12.5;
  const az = 0.6 + 0.1 * Math.sin(t * 0.8);
  const el = 0.22;
  camera.position.set(
    r * Math.sin(el) * Math.sin(az),
    3.2 + r * Math.sin(el) * 0.4,
    r * Math.cos(el) * Math.cos(az)
  );
  camera.lookAt(0, 2.0, 0);
}

function update(dt) {
  if (!engine || paused) return;
  const { crank, pistons, rods, valves, cam } = engine;
  const theta = t * 1.8;

  crank.rotation.x = theta * 0.6;

  const CRANK_Y = 1.4;
  const R = 0.55;
  const ROD_L = 1.85;

  for (let i = 0; i < 4; i++) {
    const phase = (i % 2) * Math.PI;
    const a = theta + phase;
    const pinY = CRANK_Y + R * Math.cos(a);
    const pistonY = pinY + Math.sqrt(ROD_L * ROD_L - R * R * Math.sin(a) ** 2);
    pistons[i].position.y = pistonY;
    pistons[i].position.x = -0.8 + i * 0.55;

    const rod = rods[i];
    rod.position.set(pistons[i].position.x, CRANK_Y + R * Math.cos(a), 0);
    const dir = new THREE.Vector3(0, pistonY - rod.position.y, 0).normalize();
    rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  }

  cam.rotation.x = theta * 0.3;
  for (let i = 0; i < 4; i++) {
    valves[i].position.y = 3.8 + 0.12 * Math.sin(theta * 1.5 + i);
  }
}

function drawOverlay() {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(0, 0, W, 58);
  ctx.fillStyle = '#fff';
  ctx.font = '700 15px "Space Mono", monospace';
  ctx.fillText(STYLE_NAMES[currentStyle - 1], 28, 36);
  ctx.font = '400 12px "Space Mono", monospace';
  ctx.fillText(`${t.toFixed(1)} / 5.00 s`, W - 28, 36);
  ctx.restore();
}

function render() {
  updateCamera();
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
  }
  requestAnimationFrame(frame);
}

function restart() {
  t = 0;
  paused = false;
  if (engine) {
    engine.crank.rotation.x = 0;
    engine.pistons.forEach((p, i) => p.position.set(-0.8 + i * 0.55, 2.0, 0));
    engine.valves.forEach(v => v.position.y = 3.8);
  }
  render();
}

function pickMime() {
  const list = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm'
  ];
  return list.find(m => MediaRecorder.isTypeSupported(m)) || '';
}

function showResult(blob) {
  lastBlob = blob;
  if (lastUrl) URL.revokeObjectURL(lastUrl);
  lastUrl = URL.createObjectURL(blob);
  const mp4 = blob.type.includes('mp4');
  const ext = mp4 ? 'mp4' : 'webm';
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
    setTimeout(() => statusEl.textContent = '', 3000);
    return;
  }
  const mime = pickMime();
  if (!mime) {
    statusEl.textContent = 'Format tidak didukung.';
    return;
  }
  restart();
  chunks = [];
  const stream = view.captureStream(FPS);
  recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5000000 });
  recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  recorder.onstop = () => {
    recording = false;
    document.getElementById('btnRec').classList.remove('on');
    document.getElementById('btnRec').textContent = 'Rekam 5 dtk';
    statusEl.textContent = '';
    showResult(new Blob(chunks, { type: mime.split(';')[0] }));
    stream.getTracks().forEach(tr => tr.stop());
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

function initGayaBar() {
  const bar = document.getElementById('gayaBar');
  for (let i = 1; i <= 15; i++) {
    const b = document.createElement('button');
    b.textContent = i;
    b.title = STYLE_NAMES[i - 1];
    b.onclick = () => {
      Array.from(bar.children).forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      applyStyle(i);
      if (engine) scene.remove(engine.crank.parent);
      engine = makeEngine(i);
      restart();
    };
    bar.appendChild(b);
  }
  bar.children[0].classList.add('on');
}

function boot() {
  initGayaBar();
  applyStyle(1);
  engine = makeEngine(1);
  restart();

  document.getElementById('btnRestart').onclick = () => { if (!recording) restart(); };
  document.getElementById('btnRec').onclick = () => {
    if (recording) stopRecording();
    else startRecording();
  };
  document.getElementById('shareBtn').onclick = async () => {
    if (!lastBlob) return;
    const ext = lastBlob.type.includes('mp4') ? 'mp4' : 'webm';
    const file = new File([lastBlob], `mesin-gaya.${ext}`, { type: lastBlob.type });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Demo Gaya Visual' });
        return;
      }
    } catch (_) {}
    window.open(lastUrl, '_blank');
  };
  document.getElementById('closeResult').onclick = () => {
    document.getElementById('result').hidden = true;
    document.getElementById('resultVideo').pause();
  };

  last = performance.now();
  requestAnimationFrame(frame);
  statusEl.textContent = '';
}

boot();
