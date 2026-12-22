// Экстерьер за окнами «GUSI в Академе»: зимний вечер, двор Технопарка.
// Координаты зала: x вправо, y вверх, линия окон z = 0, улица в сторону -z. Метры.
// Источников света модуль НЕ добавляет: весь свет запечён в цвета вершин,
// поэтому материалы бара не дорожают, а лампы бара не портят улицу.
import * as THREE from 'three';

// ---------- раскладка (x по залу, o = расстояние от окон наружу, z = -o) ----------
export const LAYOUT = {
  windows: [[5.8, 15.3], [15.8, 19.8], [21.32, 23.12]], // стекло в зал (простенок с гусями 15.3–15.8)
  verandaDoor: [19.8, 21.32],
  streetDoor: [2.3, 4.1],
  sill: 0.55, head: 3.3,
  veranda: { x0: 17, x1: 30.5, o0: 0.35, o1: 9.6, yWall: 4.7, yOut: 3.75 },
  lamp: { x: 10.6, o: 12.2, y: 5.1 },
};
export const REQUIRED_FAR = 330; // camera.far не меньше этого
// красивый ракурс из зала через окно: слева козырёк башни, в центре фонарь, справа веранда
export const WINDOW_VIEW = { position: [11.95, 1.5, 2.9], target: [11.35, 2.3, -9], fov: 56 };
export function createWindowCamera(aspect = 16 / 9) {
  const c = new THREE.PerspectiveCamera(WINDOW_VIEW.fov, aspect, 0.05, REQUIRED_FAR + 10);
  c.name = 'vid-iz-okna'; c.position.set(...WINDOW_VIEW.position); c.lookAt(...WINDOW_VIEW.target); c.updateMatrixWorld(); return c;
}

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lin = (hex) => new THREE.Color(hex); // sRGB -> linear делает three
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), a = x - xi, b = y - yi;
  const u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  return (h2(xi, yi) * (1 - u) + h2(xi + 1, yi) * u) * (1 - v) + (h2(xi, yi + 1) * (1 - u) + h2(xi + 1, yi + 1) * u) * v;
}
const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3 + 3) * 0.15;

// ---------- свет ----------
const SKY = lin('#3d86d6').multiplyScalar(0.27), GROUND = lin('#2a4a7c').multiplyScalar(0.24);
const WARM = new THREE.Color(1.0, 0.60, 0.20), SODIUM = lin('#ffb566'), COOL = lin('#ffd9a8');
const L = LAYOUT;
const lamps = [{ x: L.lamp.x, y: L.lamp.y, z: -L.lamp.o, c: SODIUM, i: 21, main: true }];
for (const x of [-1, 8.5, 18, 27.5, 37]) lamps.push({ x, y: 3.1, z: -33, c: COOL, i: 2.6 });
for (const x of [-6, 20, 46]) lamps.push({ x, y: 8.4, z: -47.2, c: SODIUM, i: 16, down: true });

function insideVeranda(p) {
  const v = L.veranda; return p.x > v.x0 - 0.05 && p.x < v.x1 && -p.z > v.o0 - 0.3 && -p.z < v.o1 + 0.05 && p.y < 4.75;
}
function lightAt(p, n, out, shadow) {
  const up = n.y * 0.5 + 0.5, inV = insideVeranda(p), sk = inV ? 0.42 : 1;
  out.setRGB(
    (GROUND.r + (SKY.r - GROUND.r) * up) * sk, (GROUND.g + (SKY.g - GROUND.g) * up) * sk, (GROUND.b + (SKY.b - GROUND.b) * up) * sk);
  for (let k = 0; k < lamps.length; k++) {
    const l = lamps[k]; let dx = l.x - p.x, dy = l.y - p.y, dz = l.z - p.z;
    const d2 = dx * dx + dy * dy + dz * dz; if (d2 > 1100) continue;
    const d = Math.sqrt(d2) || 1e-3; let nl = (n.x * dx + n.y * dy + n.z * dz) / d; nl = clamp(nl * 0.85 + 0.15);
    let a = l.i * nl / (3 + d2);
    if (l.main || l.down) a *= 0.12 + 0.88 * smooth(0.35, 0.8, dy / d);
    if (inV) a *= 0.35;
    if (l.main && shadow) a *= shadow(p, l);
    out.r += l.c.r * a; out.g += l.c.g * a; out.b += l.c.b * a;
  }
  const o = -p.z;
  // тёплый свет из окон бара: пятна по пролётам, расплываются с расстоянием
  if (o > -0.2 && o < 26) {
    let w = 0; const s = 0.25 + o * 0.42;
    for (const [a, b] of [...L.windows, [2.4, 4]]) w += smooth(a - s, a + s, p.x) - smooth(b - s, b + s, p.x);
    const f = clamp(n.y * 0.62 + n.z * 0.75 + 0.18) * clamp(w) * 0.85 * Math.exp(-o / 3.4) * (p.y > 4 ? 0.3 : 1);
    out.r += WARM.r * f; out.g += WARM.g * f; out.b += WARM.b * f;
  }
  // гирлянда на козырьке вдоль башни
  if (p.x < 14) {
    const zz = clamp(o, 1, 28), dx = 1.6 - p.x, dy = 3.4 - p.y, dz = -zz - p.z, d2 = dx * dx + dy * dy + dz * dz;
    const f = 1.5 / (1.5 + d2) * clamp((n.x * dx + n.y * dy + n.z * dz) / Math.sqrt(d2 + 1e-4) * 0.7 + 0.4);
    out.r += 1.0 * f; out.g += 0.62 * f; out.b += 0.2 * f;
  }
  // гирлянды внутри веранды
  if (o < 14 && p.x > 13) {
    const v = L.veranda, cx = clamp(p.x, v.x0, v.x1), cz = clamp(o, v.o0, v.o1);
    const d = Math.hypot(p.x - cx, o - cz), f = (inV ? 0.17 + 0.16 * smooth(1.5, 4, p.y) : 0.22 * Math.exp(-d / 1.8) * clamp(n.y + 0.2));
    out.r += WARM.r * f; out.g += WARM.g * f; out.b += WARM.b * f;
  }
  return out;
}

// ---------- сборщик: всё одного материала в одну сетку ----------
class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; }
  // o: {emit: светится само, k: множитель света, shadow, colorFn}
  add(geo, m, color, o = {}) {
    if (m) geo.applyMatrix4(m);
    const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv, base = this.p.length / 3;
    const col = color instanceof THREE.Color ? color : lin(color), li = new THREE.Color(), p = V(), n = V();
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i);
      this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
      const a = o.colorFn ? o.colorFn(p, n) : col;
      if (o.emit) this.c.push(a.r * o.emit, a.g * o.emit, a.b * o.emit);
      else { lightAt(p, n, li, o.shadow); const k = o.k ?? 1; this.c.push(a.r * li.r * k, a.g * li.g * k, a.b * li.b * k); }
    }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) this.i.push(base + geo.index.getX(i));
    else for (let i = 0; i < P.count; i++) this.i.push(base + i);
    geo.dispose(); return this;
  }
  box(w, h, d, x, y, z, color, o) { return this.add(new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().makeTranslation(x, y, z), color, o); }
  bar(a, b, r, color, o, seg = 6) { // цилиндр между точками
    const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), seg, 1, true);
    const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1));
    return this.add(g, m, color, o);
  }
  cyl(rt, rb, h, x, y, z, color, o, seg = 10) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), new THREE.Matrix4().makeTranslation(x, y, z), color, o); }
  snow(w, d, t, m, seed = 1, o = {}) { return this.add(snowSlab(w, d, t, seed, o.res), m, SNOW, o); }
  mesh(mat, name) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setIndex(this.i); const s = new THREE.Mesh(g, mat); s.name = name; s.matrixAutoUpdate = false; return s;
  }
}
const SNOW = lin('#eef3fb');
const T = (x, y, z, ry = 0, rx = 0, rz = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z);

// снежная шапка: пухлая плита с округлым краем и свесом; низ в y = 0
function snowSlab(w, d, t, seed = 1, res = 0.22) {
  const nx = clamp(Math.ceil(w / res), 6, 60), nz = clamp(Math.ceil(d / res), 6, 44), g = new THREE.PlaneGeometry(1, 1, nx, nz);
  g.rotateX(-Math.PI / 2); const P = g.attributes.position, r = Math.min(t * 1.1, w / 2, d / 2);
  for (let i = 0; i < P.count; i++) {
    const u = P.getX(i) * 2, v = P.getZ(i) * 2, su = Math.sign(u) * (1 - Math.pow(1 - Math.abs(u), 1.6)), sv = Math.sign(v) * (1 - Math.pow(1 - Math.abs(v), 1.6));
    let x = su * w / 2, z = sv * d / 2; const e = Math.min(w / 2 - Math.abs(x), d / 2 - Math.abs(z));
    const q = clamp(e / r), edge = Math.sqrt(1 - (1 - q) * (1 - q)), nn = noise(x * 1.7 + seed * 13, z * 1.7 + seed * 5);
    const y = t * edge * (0.72 + 0.5 * nn) - (q < 0.02 ? t * 0.25 * nn : 0);
    const b = (nn - 0.5) * t * 0.5 * (1 - q); x += Math.sign(x) * b * (Math.abs(u) > 0.9 ? 1 : 0); z += Math.sign(z) * b * (Math.abs(v) > 0.9 ? 1 : 0);
    P.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return g;
}

// ---------- материалы ----------
const FOG = lin('#39508f').multiplyScalar(0.42);
function baseMat(map, extra = {}, alpha = 1) {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: map || null }, fogC: { value: FOG }, fogD: { value: 0.0052 } },
    defines: map ? { USE_TEX: 1 } : {},
    vertexShader: `attribute vec3 color; varying vec3 vC; varying vec2 vU; varying float vD;
      void main(){ vC=color; vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vD=length(mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 fogC; uniform float fogD; varying vec3 vC; varying vec2 vU; varying float vD;
      void main(){ vec3 c=vC;
      #ifdef USE_TEX
        c*=texture2D(map,vU).rgb;
      #endif
        float f=1.-exp(-max(vD-14.,0.)*fogD); gl_FragColor=vec4(mix(c,fogC,f),${alpha.toFixed(2)});
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`, ...extra,
  });
}
const POINT_SIZE = `float psize(float s, vec4 mv){ return s*uH*projectionMatrix[1][1]*.5/max(-mv.z,.05); }`;

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const LIT = ['#ffd08a', '#ffc36e', '#ffe2b0', '#fff0d2', '#f7b45c', '#dfe9ff'];

// 11/5: оранжевая плитка, белые рамы, тёмные пояса, витрины внизу
const texRed = (cols, seed) => canvasTex(1024, 1024, (g, w, h) => {
  const r = rng(seed), fl = 10, fh = h / (fl + 0.4);
  g.fillStyle = '#5a2b2b'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 13) { g.fillStyle = `rgba(25,8,20,${0.10 + r() * 0.1})`; g.fillRect(0, y, w, 1.5); }
  for (let f = 0; f < fl; f++) {
    const y = h - (f + 1) * fh;
    if (f === 9 || f === 7 || f === 2) { g.fillStyle = f === 9 ? '#3a3d58' : '#292b42'; g.fillRect(0, y + fh * 0.12, w, fh * (f === 9 ? 1 : 0.76)); }
    if (f === 0) { g.fillStyle = '#2b2c3c'; g.fillRect(0, y, w, fh); }
    const cw = w / cols;
    for (let c = 0; c < cols; c++) {
      const x = c * cw + cw * 0.27, ww = cw * 0.46, wh = fh * 0.52, on = r() < (f === 0 ? 0.85 : 0.42);
      g.fillStyle = '#8f98b4'; g.fillRect(x - 3, y + fh * 0.22 - 3, ww + 6, wh + 6);
      g.fillStyle = on ? LIT[(r() * LIT.length) | 0] : '#26304e'; g.fillRect(x, y + fh * 0.22, ww, wh);
      if (on) { g.fillStyle = `rgba(120,50,10,${r() * 0.35})`; g.fillRect(x, y + fh * 0.22, ww, wh * (0.3 + r() * 0.5)); if (r() < 0.4) { g.fillStyle = 'rgba(60,25,10,.55)'; g.fillRect(x, y + fh * 0.22, ww * 0.28, wh); } }
      g.fillStyle = '#8f98b4'; g.fillRect(x + ww * 0.5 - 1.5, y + fh * 0.22, 3, wh); g.fillRect(x + ww * 0.5, y + fh * 0.36, ww * 0.5, 2.5);
      g.fillStyle = '#aebbd8'; g.fillRect(x - 5, y + fh * 0.22 + wh + 2, ww + 10, 5);
    }
    if (f === 0) for (let k = 0; k < 4; k++) { g.fillStyle = ['#ffffff', '#ff6a4a', '#ffd35a', '#7fd0ff'][k]; g.fillRect(w * (0.06 + k * 0.24), y + 4, w * 0.1, 8); }
  }
});
// торец 11/5: тонированное стекло с оранжевыми краями
const texGlass = () => canvasTex(512, 1024, (g, w, h) => {
  const r = rng(77), gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2f4880'); gr.addColorStop(1, '#141b38');
  g.fillStyle = '#5a2b2b'; g.fillRect(0, 0, w, h); g.fillStyle = gr; g.fillRect(w * 0.13, 0, w * 0.74, h);
  const nx = 7, ny = 21, cw = w * 0.74 / nx, ch = h / ny;
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const px = w * 0.13 + x * cw, v = r();
    g.fillStyle = v < 0.1 ? 'rgba(255,205,130,.8)' : v < 0.2 ? 'rgba(255,190,110,.25)' : `rgba(130,165,235,${r() * 0.14})`; g.fillRect(px, y * ch, cw, ch);
    g.strokeStyle = 'rgba(8,12,28,.85)'; g.lineWidth = 3; g.strokeRect(px, y * ch, cw, ch);
  }
  g.fillStyle = '#393a50'; for (const f of [0.2, 0.72]) { g.fillRect(0, h * f, w * 0.13, h * 0.05); g.fillRect(w * 0.87, h * f, w * 0.13, h * 0.05); }
});
// высотки за 11/5: светлые балконы и тёмный фасад с белыми лопатками
const texHigh = () => canvasTex(1024, 1024, (g, w, h) => {
  const r = rng(5), fl = 17, fh = h / fl, cols = 26, cw = w / cols; g.fillStyle = '#252c49'; g.fillRect(0, 0, w, h);
  for (let c = 0; c < cols; c++) {
    const white = c % 7 === 3 || c % 7 === 4; if (white) { g.fillStyle = '#53608a'; g.fillRect(c * cw, 0, cw, h); }
    for (let f = 0; f < fl; f++) { g.fillStyle = r() < 0.4 ? LIT[(r() * LIT.length) | 0] : '#1e2745'; g.fillRect(c * cw + cw * 0.22, f * fh + fh * 0.24, cw * 0.52, fh * 0.5); if (white) { g.fillStyle = '#6f7ca3'; g.fillRect(c * cw + 1, f * fh + fh * 0.74, cw - 2, fh * 0.14); } }
    if (c % 7 === 0) { g.fillStyle = '#7f8cb4'; g.fillRect(c * cw - 3, 0, 7, h); }
  }
});
// Технопарк: ленточные окна в терракотовых поясах, холодная подсветка поясов
const texTech = (fl, cols, led, seed) => canvasTex(1024, 1024, (g, w, h) => {
  const r = rng(seed), fh = h / fl; g.fillStyle = '#56291f'; g.fillRect(0, 0, w, h);
  for (let f = 0; f < fl; f++) {
    const y = h - (f + 1) * fh; g.fillStyle = '#653527'; g.fillRect(0, y + fh * 0.62, w, fh * 0.19);
    g.fillStyle = '#141b34'; g.fillRect(0, y + fh * 0.1, w, fh * 0.5);
    for (let c = 0; c < cols; c++) {
      const v = r(), x = c * w / cols; g.fillStyle = v < 0.3 ? LIT[(r() * 5) | 0] : v < 0.4 ? '#c8d8ff' : `rgba(80,115,200,${0.12 + r() * 0.25})`;
      g.fillRect(x + 2, y + fh * 0.12, w / cols - 4, fh * 0.46);
      if (v < 0.4) { g.fillStyle = 'rgba(70,30,10,.4)'; g.fillRect(x + 2, y + fh * 0.36, w / cols - 4, fh * 0.22); }
    }
    if (led) { g.fillStyle = '#7f9cf0'; g.fillRect(0, y + fh * 0.065, w, 3); }
    for (let c = 0; c < cols; c += 2) { g.fillStyle = 'rgba(20,6,14,.35)'; g.fillRect(c * w / cols, y + fh * 0.62, 1.5, fh * 0.38); }
  }
});
const texSnow = () => canvasTex(256, 256, (g, w, h) => {
  const im = g.createImageData(w, h), r = rng(9);
  for (let i = 0; i < w * h; i++) { const x = i % w, y = (i / w) | 0; const s = Math.sin(x / w * 6.283 * 3 + Math.sin(y / h * 6.283 * 2) * 1.5) * 4, v = 236 + s + (r() - 0.5) * 26 + (r() < 0.004 ? 40 : 0); im.data[i * 4] = v; im.data[i * 4 + 1] = v; im.data[i * 4 + 2] = Math.min(255, v + 3); im.data[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0);
}, true);

// плоскость здания с прямыми углами: a -> b по земле, высота h, верх можно подрезать наклоном
function wall(ax, az, bx, bz, y0, y1, uv = [0, 0, 1, 1], lean = 0) {
  const g = new THREE.BufferGeometry(), dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz), k = lean / len, nx = -dz / len, nz = dx / len;
  g.setAttribute('position', new THREE.Float32BufferAttribute([ax, y0, az, bx, y0, bz, bx, y1, bz, ax + dx * k, y1, az + dz * k], 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz], 3));
  const [u0, v0, u1, v1] = uv; g.setAttribute('uv', new THREE.Float32BufferAttribute([u0, v0, u1, v0, u1, v1, u0 + (u1 - u0) * k, v1], 2));
  g.setIndex([0, 1, 2, 0, 2, 3]); return g;
}

// ---------- машины ----------
const CARS = [ // x, o, длина, цвет, разворот носом к бару, высокая
  [7.0, 8.3, 4.3, '#8f98a6', 1, 0], [9.6, 8.6, 4.5, '#27304a', 0, 0], [14.6, 8.4, 4.6, '#7a2320', 1, 1],
  [2.9, 20.5, 4.4, '#c9cdd6', 0, 0], [5.7, 20.8, 4.6, '#3a4152', 1, 1], [8.5, 20.4, 4.3, '#5a6d8c', 0, 0], [13.9, 20.7, 4.5, '#d6d9e0', 1, 0], [16.7, 20.5, 4.7, '#1f2636', 0, 1], [19.5, 20.6, 4.3, '#8a8f99', 1, 0],
  [-3, 55, 4.4, '#a5a9b5', 0, 0], [2.4, 56, 4.5, '#333a4d', 0, 1], [7.8, 55.5, 4.4, '#7d2b26', 0, 0], [13, 56, 4.4, '#b9bdc8', 0, 0], [21, 65, 4.4, '#3a4a6a', 0, 0], [32, 66, 4.4, '#a5a9b5', 0, 0],
];
const carBoxes = CARS.slice(0, 9).map(([x, o, l, , , tall]) => ({ x0: x - 0.92, x1: x + 0.92, z0: -o - l / 2, z1: -o + l / 2, y1: tall ? 1.75 : 1.42 }));
function shadowMain(p, l) {
  let s = 0; const off = [[0, 0], [0.3, 0.15], [-0.25, 0.25], [0.1, -0.3]];
  for (const [ox, oz] of off) {
    let hit = 0; const dx = l.x + ox - p.x, dy = l.y - p.y, dz = l.z + oz - p.z;
    for (const b of carBoxes) { let t0 = 0, t1 = Math.min(1, (b.y1 - p.y) / dy);
      let a = (b.x0 - p.x) / dx, c = (b.x1 - p.x) / dx; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c));
      a = (b.z0 - p.z) / dz; c = (b.z1 - p.z) / dz; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c));
      if (t0 < t1) { hit = 1; break; } }
    s += 1 - hit;
  }
  return 0.12 + 0.88 * s / off.length;
}
function addCar(B, x, o, len, color, face, tall, detail = true, snow = true, y0 = 0.02) {
  const M = T(x, y0, -o, face ? 0 : Math.PI), H = tall ? 1.68 : 1.36, w = 1.74, l = len;
  const put = (g, m, c, op) => B.add(g, new THREE.Matrix4().multiplyMatrices(M, m || new THREE.Matrix4()), c, op);
  const ext = (pts, width, bev) => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b));
    const g = new THREE.ExtrudeGeometry(s, { depth: width - bev * 2, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: detail ? 2 : 1, steps: 1 }); g.translate(0, 0, -width / 2 + bev); g.rotateY(-Math.PI / 2); return g; };
  const h = l / 2, belt = tall ? 0.98 : 0.86; // нос смотрит в +z (к бару)
  put(ext([[-h + 0.1, 0.3], [h - 0.1, 0.3], [h - 0.05, 0.62], [h - 0.2, belt - 0.14], [h * 0.42, belt - 0.02], [-h + 0.25, belt], [-h + 0.06, belt - 0.25]], w, 0.08), null, color);
  put(ext([[h * 0.42, belt - 0.03], [h * 0.12, H - 0.05], [-h * 0.5, H - 0.03], [tall ? -h * 0.86 : -h * 0.72, belt]], w - 0.18, 0.1), null, '#1a2238');
  put(ext([[h * 0.13, H - 0.09], [h * 0.09, H], [-h * 0.5, H], [-h * 0.56, H - 0.09]], w - 0.22, 0.06), null, color);
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) {
    const g = new THREE.CylinderGeometry(0.32, 0.32, 0.2, detail ? 14 : 8); g.rotateZ(Math.PI / 2); put(g, T(sx * (w / 2 - 0.09), 0.31, sz * h * 0.61), '#0c0f18');
    if (detail) { const r = new THREE.CylinderGeometry(0.19, 0.19, 0.21, 10); r.rotateZ(Math.PI / 2); put(r, T(sx * (w / 2 - 0.08), 0.31, sz * h * 0.61), '#7d8496'); }
    put(new THREE.BoxGeometry(0.34, 0.13, 0.08), T(sx * 0.62, 0.66, sz * (h + 0.02)), sz > 0 ? '#c8d2e6' : '#8a1512', sz > 0 ? {} : { k: 1.4 });
    if (sz > 0 && detail) put(new THREE.BoxGeometry(0.2, 0.13, 0.1), T(sx * (w / 2 + 0.05), belt + 0.05, h * 0.3), color);
  }
  if (detail) for (const s of [-1, 1]) put(new THREE.BoxGeometry(0.5, 0.11, 0.02), T(0, 0.45, s * (h + 0.06)), '#cfd5e2');
  if (!snow) return;
  const sn = (a, b, t, m, i) => B.snow(a, b, t, new THREE.Matrix4().multiplyMatrices(M, m), i + x, { res: detail ? 0.16 : 0.5 });
  sn(w - 0.14, h * 0.72, 0.2, T(0, H - 0.01, -h * 0.2), 1); sn(w - 0.12, h * 0.56, 0.14, T(0, belt - 0.07, h * 0.7, 0, 0.09), 2);
  if (!tall) sn(w - 0.2, h * 0.24, 0.12, T(0, belt - 0.01, -h * 0.86), 3);
}

// ---------- рельеф снега ----------
function groundH(x, o) {
  const n = fbm(x * 0.55, o * 0.55); let y = 0.03 + n * 0.09;
  const hump = (cx, co, rx, ro, h) => h * Math.exp(-(((x - cx) / rx) ** 2 + ((o - co) / ro) ** 2)) * (0.75 + 0.5 * n);
  y += smooth(5.0, 6.4, x) * (1 - smooth(15.6, 17.2, x)) * (0.42 + 0.2 * n) * (1 - smooth(1.4, 3.0, o));   // под окнами
  y += hump(16.1, 5.2, 0.95, 3.8, 1.0) + hump(16.4, 10.8, 1.7, 1.4, 1.25) + hump(22, 11.4, 5.5, 1.1, 0.95) + hump(29, 11.6, 2.8, 1.5, 1.4); // вдоль веранды
  y += hump(12.1, 12.4, 1.8, 2.2, 1.05) + hump(10.3, 13.6, 1.8, 1.3, 0.75);                                // у фонаря
  y += hump(11.2, 21.5, 1.0, 2.4, 1.3) + hump(4.6, 5.6, 0.9, 1.4, 0.45) + hump(-0.2, 15, 0.8, 12, 0.35);
  y += (0.6 + 0.55 * n) * Math.exp(-(((o - 30.6) / 1.7) ** 2)) * (1 - smooth(20.5, 23, x) * (1 - smooth(26, 28.5, x)));          // отвал вдоль тротуара
  y += (0.5 + 0.45 * n) * Math.exp(-(((o - 37.2) / 1.5) ** 2)) + (0.8 + 0.7 * n) * Math.exp(-(((o - 49.5) / 1.6) ** 2));            // отвалы у дороги
  y += hump(30, 69, 14, 2, 1.2) + hump(4, 88, 12, 2.4, 1.4);
  y += hump(8.3, 5.2, 0.6, 1.0, 0.75) + hump(12.2, 6.4, 1.5, 2.2, 0.95) + hump(12.4, 9.4, 1.1, 1.6, 0.8);     // между машинами
  const path = smooth(1.9, 2.8, x) * (1 - smooth(4.2, 5.2, x)) * (1 - smooth(15, 19, o)); y *= 1 - 0.85 * path;             // тропа к двери
  const v = L.veranda; if (x > v.x0 + 0.1 && x < v.x1 + 0.1 && o < v.o1 - 0.1 || x > 19.7 && x < 23.2 && o < 0.5) y = -0.1;                          // под верандой пол
  return y;
}
function groundGeo(x0, x1, o0, o1, s) {
  const nx = Math.round((x1 - x0) / s), nz = Math.round((o1 - o0) / s), g = new THREE.PlaneGeometry(x1 - x0, o1 - o0, nx, nz);
  g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, -(o0 + o1) / 2);
  const P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { P.setY(i, groundH(P.getX(i), -P.getZ(i))); U.setXY(i, P.getX(i) / 2.3, P.getZ(i) / 2.3); }
  g.computeVertexNormals(); return g;
}
const ROAD = lin('#5b6170'), WORN = lin('#9aa3b8');
function groundColor(p) {
  const o = -p.z, c = SNOW.clone(), n = noise(p.x * 1.3, o * 1.3);
  const road = smooth(38.6, 39.6, o) * (1 - smooth(47.2, 48.2, o)), tr = Math.max(...[40.6, 42, 44, 45.6].map((k) => 1 - smooth(0.2, 0.75, Math.abs(o - k))));
  c.lerp(ROAD, road * (0.35 + 0.6 * tr));
  const lane = smooth(11.6, 12.8, o) * (1 - smooth(17, 18.2, o)) * smooth(-1, 2, p.x); // проезд между рядами
  const rut = Math.max(1 - smooth(0.1, 0.45, Math.abs(o - 14 - Math.sin(p.x * 0.3) * 0.3)), 1 - smooth(0.1, 0.45, Math.abs(o - 15.7 - Math.sin(p.x * 0.3) * 0.3)));
  if (p.y < 0.3) c.lerp(WORN, lane * (0.25 + 0.5 * rut) * (0.6 + 0.5 * n));
  const path = smooth(2, 2.8, p.x) * (1 - smooth(4, 5, p.x)) * (1 - smooth(14, 18, o)); c.lerp(WORN, path * (0.2 + 0.6 * smooth(0.45, 0.75, n)));
  return c;
}

// ---------- сборка ----------
export function createExterior(options = {}) {
  const opt = { quality: 'high', windowGarland: true, frost: true, traffic: true, ...options };
  const hi = opt.quality !== 'low', group = new THREE.Group(); group.name = 'exterior';
  const U = { uT: { value: 0 }, uH: { value: 900 } }, bin = [];
  const add = (m) => { group.add(m); bin.push(m); return m; };
  const setH = (r) => { U.uH.value = r.getRenderTarget()?.height ?? r.domElement.height; };
  const B = new Builder(), G = new Builder(), lights = []; // lights: x,y,z,размер,r,g,b,фаза(-1 не мигает)
  const R = rng(2026), bulb = (x, y, z, s = 0.05, c = '#ffc45e', tw = true, k = 1.6) => { const q = lin(c); lights.push(x, y, z, s, q.r * k, q.g * k, q.b * k, tw ? R() * 6.28 : -1); };

  // --- небо: дуга, а не купол, чтобы ничего не висело за спиной у зала
  const sky = new THREE.Mesh(new THREE.CylinderGeometry(300, 300, 260, 40, 1, true, Math.PI / 2, Math.PI), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vP; void main(){ float h=clamp((vP.y+130.-14.)/170.,0.,1.);
      vec3 hor=vec3(.17,.17,.33), mid=vec3(.045,.085,.29), top=vec3(.012,.026,.115);
      vec3 c=mix(hor,mid,smoothstep(0.,.3,h)); c=mix(c,top,smoothstep(.22,1.,h)); c+=vec3(.13,.055,.015)*exp(-h*9.);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  })); sky.position.set(12, 116, 0); sky.renderOrder = -10; sky.name = 'sky'; add(sky);

  // --- земля
  const step = hi ? 0.27 : 0.45;
  G.add(groundGeo(-8, 34, 0.02, 32, step), null, SNOW, { colorFn: groundColor, shadow: shadowMain });
  G.add(groundGeo(-60, 90, 32, 112, 1.0), null, SNOW, { colorFn: groundColor });
  G.add(groundGeo(-140, 160, 112, 290, 18), null, SNOW, { colorFn: groundColor });
  G.add(groundGeo(34, 90, 0.12, 32, 2), null, SNOW, { colorFn: groundColor });

  // --- дома. Свет зданий уже нарисован в текстурах, поэтому emit
  const bld = (tex, parts, name) => { const b = new Builder(); for (const [g, k] of parts) b.add(g, null, '#ffffff', { emit: k ?? 1 }); const m = b.mesh(baseMat(tex, { side: THREE.DoubleSide }), name); add(m); };
  const H5 = 36;
  bld(texRed(14, 11), [[wall(-1.5, -93, 26, -93, 0, H5), 1], [wall(-1.5, -110, -1.5, -93, 0, H5, [0, 0, 0.5, 1]), 0.75], [wall(26, -93, 26, -72.5, 0, H5, [0.5, 0, 0.93, 1]), 0.8]], 'dom-11-5');
  bld(texGlass(), [[wall(26, -72.5, 43, -72.5, 0, H5), 1]], 'dom-11-5-steklo');
  bld(texHigh(), [[wall(-66, -205, -38, -205, 0, 47, [0, 0, 0.55, 0.9]), 0.9], [wall(-36, -198, -12, -198, 0, 56, [0.5, 0, 1, 1]), 1], [wall(-12, -198, -12, -222, 0, 56, [0, 0, 0.4, 1]), 0.7], [wall(52, -215, 84, -215, 0, 50, [0, 0, 0.8, 0.95]), 0.85]], 'vysotki');
  bld(texTech(3, 22, false, 21), [[wall(-46, -93, -12, -93, 0, 11.4), 1], [wall(-12, -93, -12, -112, 0, 11.4, [0, 0, 0.6, 1]), 0.75], [wall(60, -88, 100, -88, 0, 13), 0.8]], 'korpus-11-2');
  bld(texTech(13, 26, true, 33), [[wall(-0.55, -44, -0.55, -0.3, 4.3, 50, [1, 0, 0, 1], 0), 1], [wall(-22, -44, -0.55, -44, 0, 50, [0, 0, 0.5, 1]), 0.6]], 'bashnya-12');
  for (const [x, o, w, d, y] of [[12.2, 101.5, 28.5, 18, H5], [34.5, 91, 18, 37.6, H5], [-29, 102, 35, 20, 11.4]]) B.box(w, 0.7, d, x, y + 0.2, -o, '#dfe7f7', { k: 0.9 });
  // первый этаж башни 12: светящееся лобби, терракотовые колонны, козырёк со снегом и гирляндой
  B.box(0.1, 4.3, 44, -0.6, 2.15, -22, '#1b2036');
  for (let o = 2; o < 43; o += 2.05) { B.box(0.05, 2.7, 1.7, -0.5, 1.55, -o, h2(o, 1) < 0.65 ? '#ffc277' : '#55689c', { emit: h2(o, 1) < 0.65 ? 0.34 + 0.2 * h2(o, 4) : 0.12 }); }
  for (let o = 3.6; o < 32; o += 5.4) { B.box(0.75, 3.35, 0.75, 1.85, 1.67, -o, '#a4553a'); for (let y = 0.4; y < 3.3; y += 0.4) B.box(0.77, 0.025, 0.77, 1.85, y, -o, '#4a2218'); B.snow(1.2, 1.2, 0.35, T(1.9, 0.02, -o), o); }
  const tilt = 0.17; // козырёк поднимается к краю
  B.add(new THREE.BoxGeometry(3.1, 0.07, 30.5), T(0.98, 3.75, -15.9, 0, 0, tilt), '#6f7d9c');
  for (let o = 1; o < 31; o += 1.5) B.add(new THREE.BoxGeometry(3.1, 0.14, 0.07), T(0.98, 3.66, -o, 0, 0, tilt), '#151a28');
  B.add(new THREE.BoxGeometry(0.08, 0.16, 30.6), T(2.5, 3.98, -15.9), '#1a2030');
  B.snow(3.35, 30.6, 0.34, T(1.02, 3.8, -15.9, 0, 0, tilt), 4, { res: 0.3 });
  for (let o = 0.9; o < 31; o += hi ? 0.17 : 0.3) { const ln = 0.35 + 0.65 * h2(o * 9, 2); for (let y = 0; y < ln; y += 0.12) bulb(2.5 + (R() - 0.5) * 0.12, 3.86 - y, -o + (R() - 0.5) * 0.08, 0.05); }
  // заметённая скамья и высокий стол у входа, как на фото
  const bench = (x, o, w) => { for (const s of [-1, 1]) B.box(0.07, 0.45, 0.45, x + s * (w / 2 - 0.15), 0.42, -o, '#20232c'); for (let k = 0; k < 3; k++) { B.box(w, 0.045, 0.12, x, 0.66, -o - 0.16 + k * 0.15, '#7a4a30'); B.box(w, 0.11, 0.04, x, 0.8 + k * 0.15, -o + 0.25, '#7a4a30'); } B.snow(w, 0.42, 0.2, T(x, 0.68, -o - 0.02), x); B.snow(w, 0.13, 0.09, T(x, 1.15, -o + 0.25), x + 2, { res: 0.12 }); };
  bench(6.1, 0.95, 1.9);
  for (const s of [-1, 1]) for (const q of [-1, 1]) B.bar(V(4.95 + s * 0.45, 0, -3.8 + q * 0.42), V(4.95 + s * 0.2, 1.12, -3.8 + q * 0.2), 0.045, '#5d3a26');
  B.box(0.95, 0.06, 0.8, 4.95, 1.13, -3.8, '#6b432b'); B.snow(1.05, 0.9, 0.26, T(4.95, 1.15, -3.8), 8);
  // ограждение под окнами с шапкой снега
  for (let x = 7.4; x <= 16; x += 1.42) B.box(0.05, 0.92, 0.05, x, 0.46, -2.3, '#151a26');
  for (const y of [0.55, 0.92]) B.box(8.6, 0.05, 0.05, 11.68, y, -2.3, '#151a26'); B.snow(8.6, 0.13, 0.1, T(11.68, 0.94, -2.3), 3, { res: 0.15 });
  // снег на наружном отливе окон
  for (const [a, b] of L.windows.slice(0, 1)) B.snow(b - a, 0.26, 0.13, T((a + b) / 2, L.sill - 0.03, -0.2), 6, { res: 0.16 });

  // --- вход: козырёк и хвойная арка с шарами
  { const [a, b] = L.streetDoor, cx = (a + b) / 2, r = rng(3), GREEN = ['#1d4a35', '#2b5f42', '#173a2c'];
    B.add(new THREE.BoxGeometry(3, 0.06, 1.6), T(cx, 3.05, -0.95, 0, 0.16), '#4b566e'); B.snow(3.1, 1.7, 0.28, T(cx, 3.08, -0.95, 0, 0.16), 12);
    const arch = (t) => t < 0.36 ? [a - 0.16, t / 0.36 * 2.35] : t > 0.64 ? [b + 0.16, (1 - t) / 0.36 * 2.35] : [a - 0.16 + (t - 0.36) / 0.28 * (b - a + 0.32), 2.4];
    for (let i = 0; i < 520; i++) { const [x, y] = arch(i / 520), g = new THREE.ConeGeometry(0.032, 0.22 + r() * 0.12, 3); B.add(g, T(x + (r() - 0.5) * 0.2, y + (r() - 0.5) * 0.16, -0.26 - r() * 0.16, r() * 6, r() * 6, r() * 6), r() < 0.16 ? '#dfe8f5' : GREEN[(r() * 3) | 0], { k: 1.2 }); }
    for (let i = 0; i < 26; i++) { const [x, y] = arch(r()); B.add(new THREE.SphereGeometry(0.045 + r() * 0.025, 8, 6), T(x + (r() - 0.5) * 0.2, y, -0.2 - r() * 0.2), ['#c23440', '#d8a94a', '#c23440', '#e8e2d2'][(r() * 4) | 0], { k: 1.5 }); }
    for (let i = 0; i < 120; i++) { const [x, y] = arch(r()); bulb(x + (r() - 0.5) * 0.26, y + (r() - 0.5) * 0.2, -0.2 - r() * 0.24, 0.036); } }

  // --- машины, шлагбаумы
  for (const [i, c] of CARS.entries()) addCar(B, ...c, i < 9);
  for (const [x, o] of [[24.5, 28.5], [4.5, 60.5]]) { B.box(0.42, 1.15, 0.42, x, 0.6, -o, '#d2542a', { k: 1.25 }); B.snow(0.52, 0.52, 0.2, T(x, 1.16, -o), x); for (let k = 0; k < 7; k++) B.box(0.55, 0.09, 0.07, x + 0.45 + k * 0.55, 1.0, -o, k % 2 ? '#e8ebf2' : '#c4301f', { k: 1.2 }); }

  // --- фонари
  const snowBall = (x, y, z, r) => B.snow(r * 2, r * 2, r * 0.8, T(x, y, z), x);
  { const l = L.lamp, z = -l.o, x = l.x + 0.95; B.cyl(0.055, 0.09, 5.4, x, 2.7, z, '#141822'); B.cyl(0.14, 0.17, 0.9, x, 0.6, z, '#141822');
    B.bar(V(x, 5.3, z), V(l.x + 0.15, 5.42, z), 0.035, '#141822'); B.bar(V(x, 4.75, z), V(x - 0.5, 5.35, z), 0.02, '#141822');
    B.add(new THREE.CylinderGeometry(0.1, 0.34, 0.24, 14, 1, true), T(l.x, 5.3, z), '#1a1f2c'); B.add(new THREE.SphereGeometry(0.17, 12, 8), T(l.x, 5.14, z), '#ffd9a0', { emit: 3.2 }); snowBall(l.x, 5.4, z, 0.26); snowBall(x, 5.38, z, 0.12); bulb(l.x, 5.12, z, 2.6, '#ff9d45', false, 0.42); }
  for (const l of lamps) if (!l.main && !l.down) { B.cyl(0.045, 0.06, 3, l.x, 1.5, l.z, '#10131c', {}, 8); B.add(new THREE.SphereGeometry(0.2, 12, 9), T(l.x, 3.15, l.z), '#ffe3b4', { emit: 1.7 }); snowBall(l.x, 3.3, l.z, 0.17); bulb(l.x, 3.15, l.z, 2.2, '#ffb262', false, 0.4); }
    else if (l.down) { B.cyl(0.07, 0.12, 8.6, l.x + 1.8, 4.3, l.z - 1.6, '#4a5266', {}, 8); B.bar(V(l.x + 1.8, 8.6, l.z - 1.6), V(l.x, 8.75, l.z), 0.05, '#4a5266'); B.box(0.6, 0.12, 0.28, l.x, 8.7, l.z, '#ffd9a0', { emit: 2.6 }); bulb(l.x, 8.6, l.z, 4.4, '#ff9d45', false, 0.45); }
  // дальние огни вдоль улицы и двора
  for (const [x, o] of [[-9, 84], [6, 84], [20, 84], [47, 78], [60, 60], [-30, 150], [-14, 160], [70, 130]]) { B.cyl(0.07, 0.1, 6.5, x, 3.2, -o, '#39415a', {}, 5); bulb(x, 6.5, -o, 3.6, '#ffab58', false, 0.42); }

  // --- ели на отвале (додуманы) и голые берёзы у 11/2
  const fir = (x, o, h, s) => { const r = rng(s); B.cyl(0.07, 0.1, 0.7, x, 0.35, -o, '#241a16', {}, 6); const n = 7; for (let i = 0; i < n; i++) { const t = i / n, rad = h * 0.27 * (1 - t) + 0.12, y = 0.5 + t * h * 0.88, g = new THREE.ConeGeometry(rad, h * 0.24, 11, 2), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const q = 0.82 + 0.36 * h2(k * 3.1 + i, s); if (P.getY(k) < h * 0.1) P.setXYZ(k, P.getX(k) * q, P.getY(k) - q * 0.12, P.getZ(k) * q); } g.computeVertexNormals(); B.add(g, T(x, y + h * 0.1, -o, r() * 6), SNOW, { colorFn: (p, m) => (m.y > 0.36 && noise(p.x * 6, p.z * 6 + p.y * 5) > 0.36 ? SNOW : lin('#1c3a33')) }); } };
  fir(14.6, 30.4, 4.6, 1); fir(17.1, 31.2, 3.6, 2); fir(1.2, 30.9, 4.0, 3); fir(-4, 52, 6, 4); fir(23, 53.5, 6.5, 5); fir(36, 53, 5.5, 6);
  const birch = (x, o, h, s) => { const r = rng(s); const br = (a, d, len, rad, lv) => { const b = a.clone().addScaledVector(d, len); B.bar(a, b, rad, lv < 2 ? '#aab2c6' : '#59627c', {}, 4); if (lv < 3) for (let k = 0; k < 3; k++) br(a.clone().lerp(b, 0.45 + 0.25 * k), d.clone().add(V((r() - 0.5) * 1.5, 0.1 + r() * 0.3, (r() - 0.5) * 1.5)).normalize(), len * 0.52, rad * 0.5, lv + 1); }; br(V(x, 0, -o), V(0.03, 1, 0).normalize(), h * 0.62, 0.1, 0); };
  birch(-7, 63, 8.5, 4); birch(9.5, 70, 8, 8); birch(16.5, 62, 9, 12);

  // --- стеклянная веранда
  const C = new Builder(); buildVeranda(B, C, bulb, hi);

  const snowTex = texSnow(); add(G.mesh(baseMat(snowTex), 'sneg')); add(B.mesh(baseMat(null, { side: THREE.DoubleSide }), 'dvor')); { const m = add(C.mesh(baseMat(null, { side: THREE.DoubleSide, transparent: true, depthWrite: false }, 0.42), 'shtory')); m.renderOrder = 3; }

  // --- занавес из огоньков внутри окон (как в зале на фото)
  if (opt.windowGarland) for (const [a, b] of L.windows) for (let x = a + 0.08, k = 0; x < b; x += hi ? 0.19 : 0.28, k++) { const ph = R() * 0.1; for (let y = L.head - 0.08 - ph; y > L.sill + 0.05 + R() * 0.3; y -= (hi ? 0.115 : 0.17) * (0.85 + R() * 0.3)) bulb(x + (R() - 0.5) * 0.05, y, 0.1 + (R() - 0.5) * 0.03, 0.017, '#ffcf7e', true, 1.25); }

  // --- точки света одним вызовом
  { const n = lights.length / 8, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n * 2), c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const q = i * 8; p.set([lights[q], lights[q + 1], lights[q + 2]], i * 3); s.set([lights[q + 3], lights[q + 7]], i * 2); c.set([lights[q + 4], lights[q + 5], lights[q + 6]], i * 3); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 2)); g.setAttribute('aC', new THREE.BufferAttribute(c, 3));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uT,uH; attribute vec2 aS; attribute vec3 aC; varying vec3 vC; varying float vB; ${POINT_SIZE}
        void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); float big=step(.5,aS.x); float s=psize(aS.x*(big>.5?1.:3.4),mv); float m=big>.5?clamp(s,2.2,420.):clamp(s,2.2,uH*.045);
          float tw=aS.y<0.?1.:.72+.28*sin(uT*(.7+fract(aS.y*3.7)*1.3)+aS.y*5.); vB=big; vC=aC*tw*min(1.,s*s/(m*m)+.12); gl_PointSize=m; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vC; varying float vB; void main(){ float d=length(gl_PointCoord-.5)*2.; float h=max(0.,1.-d); float a=vB>.5?h*h*h:smoothstep(.36,.16,d)*1.3+h*h*.42; gl_FragColor=vec4(vC*a,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); m.name = 'ogonki'; m.frustumCulled = false; m.renderOrder = 6; m.onBeforeRender = setH; add(m); }

  // --- конус света главного фонаря
  { const h = 5.0, g = new THREE.CylinderGeometry(0.16, 3.7, h, 40, 1, true); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uT: U.uT }, transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN,vW; varying float vY; void main(){ vY=uv.y; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform float uT; varying vec3 vN,vW; varying float vY; void main(){ vec3 v=cameraPosition-vW; v.y*=.25; float f=pow(abs(dot(normalize(v),normalize(vN))),2.4);
      float n=.9+.1*sin(vW.y*2.3+vW.x*1.7+uT*.35); float a=f*(pow(vY,2.1)*.85+.13*vY)*n; gl_FragColor=vec4(vec3(1.,.66,.30)*a,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); m.position.set(L.lamp.x, L.lamp.y - h / 2 + 0.05, -L.lamp.o); m.renderOrder = 4; m.name = 'konus'; add(m); }

  // --- хлопья: считаются целиком на видеокарте
  { const n = hi ? 9000 : 3600, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n * 4), r = rng(42);
    for (let i = 0; i < n; i++) { const near = i < n * 0.62; p.set([near ? r() * 30 - 5 : r() * 80 - 22, r() * 11, near ? r() * 17 : 15 + r() * 40], i * 3); s.set([0.038 + Math.pow(r(), 2.2) * (near ? 0.062 : 0.085), 0.42 + r() * 0.45, r() * 6.28, r()], i * 4); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 4)); const v = L.veranda, l = L.lamp;
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
      vertexShader: `uniform float uT,uH; attribute vec4 aS; varying vec4 vC; varying vec2 vR; ${POINT_SIZE}
        void main(){ vec3 p=position; float w=11.; p.y=mod(p.y-uT*aS.y,w)-.3; float o=p.z;
          float sw=uT*(.5+aS.w*.7)+aS.z; p.x+=sin(sw)*.34+sin(sw*2.3+1.)*.1+sin(uT*.13)*.5; o+=cos(sw*.8)*.26; o=max(o,.3);
          vec3 q=vec3(p.x,p.y,-o); float kill=0.;
          if(q.x>${(v.x0 - 0.25).toFixed(2)}&&q.x<${v.x1.toFixed(2)}&&o<${(v.o1 + 0.2).toFixed(2)}&&q.y<5.1) kill=1.;           // под крышей веранды сухо
          if(q.x<2.7&&o<31.5&&q.y<4.1) kill=1.; if(q.x<-.4&&o<44.) kill=1.; if(q.x>1.6&&q.x<4.8&&o<1.9&&q.y<3.2) kill=1.;
          vec4 mv=modelViewMatrix*vec4(q,1.); float s=psize(aS.x*1.7,mv), m=max(s,1.6);
          vec3 d=vec3(${l.x.toFixed(2)},${l.y.toFixed(2)},${(-l.o).toFixed(2)})-q; float dl=length(d), cone=smoothstep(.72,.9,d.y/max(dl,.01));
          vec3 c=vec3(.17,.23,.42)*(q.y>0.?1.:0.)+vec3(1.,.66,.34)*(cone*12./(2.+dl*dl*.42)+1.6/(1.5+dl*dl));
          float win=smoothstep(4.5,7.,q.x)*(1.-smoothstep(15.,18.,q.x))*exp(-o/2.6); c+=vec3(1.,.6,.27)*win*.55;
          c+=vec3(1.,.62,.2)*.5/(1.+pow(q.x-2.5,2.)+pow(max(q.y-3.6,0.),2.))*step(o,31.);
          vC=vec4(c,(1.-kill)*min(1.,s*s/(m*m)+.1)*smoothstep(-.3,.1,q.y)*.92); float a=sw*.6; vR=vec2(cos(a),sin(a)); gl_PointSize=kill>.5?0.:min(m,90.); gl_Position=kill>.5?vec4(2.,2.,2.,1.):projectionMatrix*mv; }`,
      fragmentShader: `varying vec4 vC; varying vec2 vR; void main(){ vec2 u=(gl_PointCoord-.5)*2.; u=mat2(vR.x,-vR.y,vR.y,vR.x)*u; float an=atan(u.y,u.x), d=length(u);
        float e=.74+.10*sin(an*3.+vR.x*2.)+.07*sin(an*5.-1.); float a=smoothstep(e,e*.25,d); if(a<.01) discard; gl_FragColor=vec4(vC.rgb*(.85+.3*(1.-d)),a*vC.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); m.frustumCulled = false; m.renderOrder = 5; m.name = 'hlopya'; m.onBeforeRender = setH; add(m); }

  // --- морозный узор по краям стёкол
  if (opt.frost) { const tex = canvasTex(512, 512, (g, w, h) => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ex = Math.min(x, w - x) / w, ey = (h - y) / h, n = fbm(x / 34, y / 34) * 0.6 + Math.abs(fbm(x / 11 + 5, y / 17) - 0.5) * 1.1; const a = clamp(1 - ey / (0.06 + 0.24 * n)) * 0.75 + clamp(1 - ex / (0.02 + 0.10 * n)) * 0.55, i = (y * w + x) * 4; im.data[i] = 176; im.data[i + 1] = 200; im.data[i + 2] = 240; im.data[i + 3] = clamp(a * (0.45 + n)) * 150; } g.putImageData(im, 0, 0); });
    const b = new Builder(); for (const [a, c] of [[5.8, 8.17], [8.17, 10.55], [10.55, 12.92], [12.92, 15.3], [15.8, 17.8], [17.8, 19.8]]) b.add(new THREE.PlaneGeometry(c - a, L.head - L.sill), T((a + c) / 2, (L.head + L.sill) / 2, -0.03), '#fff', { emit: 1 });
    const m = b.mesh(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.55 }), 'moroz'); m.renderOrder = 7; add(m); }

  // --- машина, которая иногда проезжает по Николаева
  let ride = null;
  if (opt.traffic) { const b = new Builder(); addCar(b, 0, 0, 4.5, '#4b566e', 1, 0, false, true);
    ride = new THREE.Group(); const m = b.mesh(baseMat(null, { side: THREE.DoubleSide }), 'mashina-kuzov'); m.matrixAutoUpdate = true; ride.add(m); bin.push(m);
    const glow = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 31); r.addColorStop(0, '#fff'); r.addColorStop(0.2, '#aaa'); r.addColorStop(1, '#000'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
    const spr = (c, x, z, s) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); q.position.set(x, 0.68, z); q.scale.setScalar(s); ride.add(q); bin.push(q); };
    for (const s of [-0.6, 0.6]) { spr('#fff0cc', s, 2.4, 1.9); spr('#ff2a18', s, -2.4, 0.9); }
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(6, 11).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, color: '#6d5a38', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); pool.position.set(0, 0.3, 7); ride.add(pool); bin.push(pool);
    ride.name = 'mashina'; group.add(ride); }

  function update(t) {
    U.uT.value = t;
    if (ride) { const T0 = 26, k = Math.floor(t / T0), q = (t % T0) / 11, dir = k % 2 ? 1 : -1; ride.visible = q < 1; if (ride.visible) { ride.rotation.y = dir * Math.PI / 2; ride.position.set(dir * (-75 + 150 * q), 0.12, -(dir > 0 ? 45 : 41.2)); } }
  }
  update(0);
  function dispose() { for (const o of bin) { o.geometry?.dispose(); const m = o.material; if (m) { (m.map || m.uniforms?.map?.value)?.dispose?.(); m.dispose(); } } group.removeFromParent(); }
  return { group, update, dispose, layout: LAYOUT, requiredFar: REQUIRED_FAR };
}

function buildVeranda(B, C, bulb, hi) {
  const v = L.veranda, W = v.x1 - v.x0, D = v.o1 - v.o0, BLK = '#12151d', WH = '#cdd3de', roof = (o) => v.yWall + (v.yOut - v.yWall) * (o - v.o0) / D, ang = Math.atan2(v.yWall - v.yOut, D), cx = (v.x0 + v.x1) / 2, co = (v.o0 + v.o1) / 2;
  B.box(W, 0.08, D + 0.34, cx, 0.02, -co + 0.17, '#3a3230'); B.box(5.4, 0.02, 3, 21.5, 0.075, -4.6, '#8a2430'); B.box(4.9, 0.022, 2.5, 21.5, 0.078, -4.6, '#5a1f33'); B.box(4.3, 0.024, 1.9, 21.5, 0.081, -4.6, '#93303a');
  for (let x = v.x0 + 0.1, i = 0; x < v.x1; x += 0.24, i++) B.add(new THREE.BoxGeometry(0.21, 0.04, D), T(x, (v.yWall + v.yOut) / 2 - 0.05, -co, 0, -ang), ['#a8743f', '#96622f', '#b8834a', '#8a5a30'][(h2(i, 3) * 4) | 0], { k: 1.15 });
  B.add(new THREE.BoxGeometry(W + 0.5, 0.1, D + 0.4), T(cx, (v.yWall + v.yOut) / 2 + 0.04, -co, 0, -ang), '#23283a');
  B.snow(W + 1.0, D + 0.9, 0.5, T(cx, (v.yWall + v.yOut) / 2 + 0.07, -co - 0.1, 0, -ang), 21, { res: 0.28 });
  // чёрный каркас: левая, передняя стороны; правая — глухая терракотовая стенка (как на панораме)
  const post = (x, o) => B.box(0.09, roof(o), 0.09, x, roof(o) / 2, -o, BLK);
  for (let k = 0; k <= 6; k++) { const o = v.o0 + D * k / 6; post(v.x0, o); }
  for (let k = 0; k <= 9; k++) post(v.x0 + W * k / 9, v.o1);
  for (const y of [0.12, 1.05, 2.45]) { B.box(0.07, 0.07, D, v.x0, y, -co, BLK); B.box(W, 0.07, 0.07, cx, y, -v.o1, BLK); }
  B.box(W, 0.14, 0.12, cx, v.yOut - 0.06, -v.o1, BLK); B.add(new THREE.BoxGeometry(0.12, 0.14, D), T(v.x0, (v.yWall + v.yOut) / 2 - 0.06, -co, 0, -ang), BLK);
  B.box(0.15, 2.9, D, v.x1, 1.45, -co, '#9c4c33'); for (let y = 0.4; y < 2.9; y += 0.42) B.box(0.17, 0.02, D, v.x1, y, -co, '#4a2218');
  // белые колонны-деревья
  for (const x of [20.6, 26.6]) { const o = 6.2, top = V(x, 2.55, -o); B.cyl(0.1, 0.11, 2.55, x, 1.27, -o, WH, {}, 12); for (const [dx, d] of [[-2.7, -2.6], [2.7, -2.6], [-2.7, 2.6], [2.7, 2.6], [0, -3.4], [0, 3]]) B.bar(top, V(x + dx, roof(o + d) - 0.12, -(o + d)), 0.055, WH, {}, 8); }
  for (const o of [1.6, 6.2]) B.bar(V(v.x0, roof(o) - 0.16, -o), V(v.x1, roof(o) - 0.16, -o), 0.045, '#2a2f3c');
  // гирлянды ламп и флажки
  const F = ['#4f9a4a', '#dfe6d8', '#7fb85a', '#dfe6d8'];
  for (const [a, b, fl] of [[[17.1, 3.9, 2.2], [20.6, 2.9, 6.2], 1], [[20.6, 2.9, 6.2], [26.6, 2.9, 6.2], 1], [[20.6, 2.9, 6.2], [23.6, 4.1, 1], 1], [[26.6, 2.9, 6.2], [23.6, 4.1, 1], 1], [[17.1, 3.6, 5], [30.3, 3.6, 5], 0], [[17.1, 4.05, 2.8], [30.3, 4.05, 2.8], 0], [[17.1, 3.3, 8.6], [30.3, 3.3, 8.6], 0], [[17.2, 3.5, 9.4], [17.2, 4.4, 0.6], 0]]) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(len / (fl ? 0.3 : hi ? 0.24 : 0.4));
    for (let i = 0; i <= n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, o = a[2] + (b[2] - a[2]) * t, y = a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * len * 0.055;
      if (fl) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.1, 0, 0, 0.1, 0, 0, 0, -0.26, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); B.add(g, T(x, y, -o, Math.atan2(b[2] - a[2], b[0] - a[0])), F[i % 4], { k: 1.5 }); }
      else bulb(x, y - 0.03, -o, 0.06); } }
  // шторы, люстра (не горит), обогреватели, мебель под чехлами снега нет — внутри сухо
  const curtain = (x, o, w, side) => { const g = new THREE.PlaneGeometry(w, 3.1, 26, 10), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const u = P.getX(i) / w + 0.5, t = 0.5 - P.getY(i) / 3.1, q = t < 0.6 ? 1 - 0.68 * Math.pow(t / 0.6, 1.8) : 0.32 + 0.14 * (t - 0.6); P.setX(i, w * (u * q - 0.5)); P.setZ(i, Math.sin(u * 40) * 0.045); } g.computeVertexNormals(); C.add(g, T(x, 1.85, -o, side ? Math.PI / 2 : 0), '#e6ebf6', { k: 1.5 }); };
  for (let k = 1; k < 9; k += 2) curtain(v.x0 + W * k / 9 + 0.55, v.o1 - 0.16, 1.1); curtain(v.x0 + 0.16, 8.3, 1.0, 1); curtain(v.x0 + 0.16, 5.2, 0.9, 1);
  { const x = 23.6, o = 4.2, y = 2.75; B.bar(V(x, roof(o), -o), V(x, y, -o), 0.03, '#1b1512'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, r = i % 2 ? 0.75 : 0.45, p = V(x + Math.cos(a) * r, y + (i % 2 ? 0 : 0.35), -o + Math.sin(a) * r); B.bar(V(x, y - 0.12, -o), p, 0.02, '#1b1512', {}, 4); B.cyl(0.035, 0.035, 0.14, p.x, p.y + 0.07, p.z, '#8a7a5a', {}, 5); } }
  for (const [x, o] of [[18.3, 2.7], [25.2, 7.8]]) { B.box(0.5, 0.85, 0.5, x, 0.45, -o, '#868c98'); for (const a of [-1, 1]) for (const b of [-1, 1]) B.bar(V(x + a * 0.2, 0.85, -o + b * 0.2), V(x + a * 0.13, 2.2, -o + b * 0.13), 0.014, '#aab0bc', {}, 4); B.add(new THREE.CylinderGeometry(0.2, 0.48, 0.16, 4), T(x, 2.28, -o, Math.PI / 4), '#1a1d26'); }
  const table = (x, o) => { B.box(1.2, 0.05, 0.75, x, 0.76, -o, '#a9793f'); B.cyl(0.04, 0.04, 0.72, x, 0.38, -o, '#16181f', {}, 6); B.box(0.5, 0.04, 0.4, x, 0.06, -o, '#16181f'); B.box(0.2, 0.1, 0.14, x + 0.3, 0.84, -o, '#3b7a48'); };
  const sofa = (x, o, c, r) => { const M = (g, y, z) => B.add(g, T(x + Math.sin(r) * z, y, -o + Math.cos(r) * z, r), c); M(new THREE.BoxGeometry(1.5, 0.42, 0.65), 0.28, 0); M(new THREE.BoxGeometry(1.5, 0.62, 0.17), 0.72, -0.3); };
  for (const [x, o, c] of [[18.8, 6.0, '#9aa0aa'], [22.2, 7.4, '#7e2a35'], [25.6, 3.4, '#4a7a55'], [28.6, 6.6, '#a89a78'], [18.9, 8.4, '#b7ab93']]) { table(x, o); sofa(x, o + 0.8, c, 0); sofa(x, o - 0.8, c, Math.PI); }
  // стойка хостес и торшер у двери на веранду
  B.box(0.8, 1.15, 0.5, 22.3, 0.6, -1.9, '#6e4a33'); B.box(0.16, 0.2, 0.02, 22.3, 0.9, -1.64, '#d23b3b', { emit: 0.7 }); B.cyl(0.02, 0.02, 0.5, 21.95, 1.4, -1.9, '#8a7a5a', {}, 5); B.add(new THREE.CylinderGeometry(0.11, 0.2, 0.26, 12, 1, true), T(21.95, 1.72, -1.9), '#ffdca0', { emit: 1.25 }); bulb(21.95, 1.7, -1.9, 1.1, '#ffb060', false, 0.4);
  // ящики с зеленью вдоль стекла
  for (let k = 0; k < 6; k++) { const x = v.x0 + 1.2 + k * 2.2, o = v.o1 - 0.35; B.box(1.0, 0.24, 0.24, x, 1.2, -o, '#d5d9e2'); for (let i = 0; i < 12; i++) B.add(new THREE.ConeGeometry(0.05, 0.36, 4), T(x - 0.42 + i * 0.076, 1.42, -o, i, (h2(i, k) - 0.5) * 1.3, (h2(k, i) - 0.5) * 1.3), '#33603f'); }
}
