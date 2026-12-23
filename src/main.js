import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
gsap.registerPlugin(ScrollTrigger);

// Measured from the reference video. t = video progress; sizes are fractions of screen height.
// t, phoneH, roll°, yaw, y, horizon, spotX, spotY, spotRX, spotRY, shadowDX, shadowDY
const KEYS = [
  [0,   .458, 11, -.30, .487, .10, -.05, .65, .55, .45,  -.05, -.15],
  [.2,  .350, 15, -.34, .495, .29, -.09, .65, .50, .22,  -.13, -.065],
  [.34, .290, 18, -.37, .500, .38, -.08, .64, .45, .13,  -.12, -.04],
  [.5,  .245, 20, -.39, .503, .42, -.10, .62, .43, .085, -.11, -.025],
  [.68, .210, 21, -.40, .507, .45, -.11, .60, .42, .055, -.10, -.012],
  [1,   .185, 21, -.40, .503, .45, -.10, .59, .36, .040, -.075, -.008],
];
function sample(t) {
  let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = (t - a[0]) / (b[0] - a[0]);
  return a.map((v, j) => v + (b[j] - v) * k);
}

const studio = document.querySelector('#studio'), ctx = studio.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#phone'), alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(18, 1, .1, 200);
camera.position.z = 5 / Math.tan(THREE.MathUtils.degToRad(9)); // view is 10 units tall
const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 6, 8); scene.add(key);

// ---------- Phone ----------
const phone = new THREE.Group(); scene.add(phone);
function rr(w, h, r, s = new THREE.Shape()) {
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
const metal = (color, roughness) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness });
const titanium = metal(0xb4aa9c, .28), dark = metal(0x4a4640, .4);
const black = new THREE.MeshPhysicalMaterial({ color: 0x020202, roughness: .08, clearcoat: 1 });
function add(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); phone.add(m); return m; }
function slab(w, h, r, depth, bevel, mat, x, y, z) {
  const g = new THREE.ExtrudeGeometry(rr(w - 2 * bevel, h - 2 * bevel, r - bevel), { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 32 });
  g.translate(0, 0, -depth / 2); return add(g, mat, x, y, z);
}
slab(2.7, 5.6, .44, .22, .055, titanium, 0, 0, 0);            // frame, front face at z=.165
add(new THREE.ShapeGeometry(rr(2.63, 5.53, .41), 32), black, 0, 0, .167); // glass bezel
// Buttons: action + volume (left), side button + camera control (right)
for (const [x, y, h] of [[-1.36, 1.55, .28], [-1.36, .95, .48], [-1.36, .35, .48], [1.36, .9, .75], [1.36, -.95, .55]])
  slab(.07, h, .033, .1, .015, titanium, x, y, 0);
// Antenna lines
for (const x of [-1.35, 1.35]) for (const y of [2.15, -2.15]) add(new THREE.BoxGeometry(.006, .035, .2), dark, x, y, 0);
// Bottom port and speaker holes
add(new THREE.BoxGeometry(.34, .012, .08), black, 0, -2.8, 0);
for (let i = 0; i < 5; i++) for (const s of [-1, 1]) add(new THREE.SphereGeometry(.028, 12, 8), black, s * (.35 + i * .1), -2.79, 0);
// Back camera plate and lenses
slab(2.5, 1.45, .35, .05, .025, titanium, 0, 1.95, -.19);
for (const [x, y] of [[.82, 2.27], [.82, 1.63], [.22, 1.95]]) {
  add(new THREE.CylinderGeometry(.27, .27, .09, 48), dark, x, y, -.27).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(.18, .18, .1, 48), black, x, y, -.28).rotation.x = Math.PI / 2;
}

// Screen: your picture, scaled evenly to the screen height (never stretched)
const SW = 2.56, SH = 5.46;
const img = await new THREE.ImageLoader().loadAsync('/assets/lockscreen.jpeg');
const cv = document.createElement('canvas'); cv.height = img.height; cv.width = Math.round(img.height * SW / SH);
const c = cv.getContext('2d'), cut = (img.width - cv.width) / 2, k = img.width / 756;
c.drawImage(img, -cut, 0);
// The narrower screen would hide the signal and battery icons, so move those two patches inward
const patch = (x, y, w, h, dx) => c.drawImage(img, x * k, y * k, w * k, h * k, dx, y * k, w * k, h * k);
for (const [x, w] of [[0, 24], [cv.width / k - 34, 34]]) c.drawImage(img, cut + x * k, 58 * k, w * k, 52 * k, x * k, 0, w * k, 52 * k);
patch(6, 4, 82, 36, 30 * k); patch(608, 4, 140, 48, cv.width - 166 * k);
const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
const sg = new THREE.ShapeGeometry(rr(SW, SH, .375), 32), p = sg.attributes.position, uv = sg.attributes.uv;
for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / SW + .5, p.getY(i) / SH + .5);
add(sg, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, .169);
// Dynamic Island with lens
add(new THREE.ShapeGeometry(rr(.8, .23, .114), 24), new THREE.MeshBasicMaterial({ color: 0 }), 0, 2.56, .172);
add(new THREE.CircleGeometry(.055, 24), new THREE.MeshBasicMaterial({ color: 0x0c1430 }), .26, 2.56, .174);

// ---------- Studio backdrop, spotlight and shadow ----------
let W, H, U, progress = 0;
function resize() {
  W = innerWidth; H = innerHeight; U = Math.min(H, W * 1.5);
  renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
  studio.width = W; studio.height = H; draw();
}
function draw() {
  const [, ph, roll, yaw, y, hz, sx, sy, rx, ry, dx, dy] = sample(progress);
  phone.scale.setScalar(ph * U / H * 10 / 5.6);
  phone.position.set(0, (.5 - y) * 10, 0);
  phone.rotation.set(-.08, yaw, THREE.MathUtils.degToRad(roll));
  phone.updateMatrixWorld();

  const g = ctx.createLinearGradient(0, 0, 0, H), at = v => Math.min(1, Math.max(0, v));
  [[-.13, '#131414'], [-.06, '#222226'], [0, '#77787c'], [.07, '#c6c7c8'], [.14, '#cfd1d0']]
    .forEach(([o, col]) => g.addColorStop(at(hz + o), col));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  ctx.save(); ctx.translate(W / 2 + sx * U, sy * H); ctx.scale(rx * U, ry * U);
  const s = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  s.addColorStop(0, '#fff'); s.addColorStop(.6, 'rgba(250,250,250,.95)'); s.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = s; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill(); ctx.restore();

  const px = (x, yy) => { const v = phone.localToWorld(new THREE.Vector3(x, yy, -.1)).project(camera); return [(v.x + 1) * W / 2, (1 - v.y) * H / 2]; };
  const a = px(-1.1, -2.72), b = px(1.15, -2.75);
  ctx.save(); ctx.filter = 'blur(1.5px)'; ctx.fillStyle = 'rgba(12,12,14,.88)'; ctx.beginPath();
  ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(b[0] + dx * U * .45, b[1] + dy * U * .4);
  ctx.lineTo(a[0] + dx * U, a[1] + dy * U); ctx.closePath(); ctx.fill(); ctx.restore();
  renderer.render(scene, camera);
}
addEventListener('resize', resize); resize();
const state = { t: 0 };
gsap.to(state, { t: 1, ease: 'none', onUpdate() { progress = state.t; draw(); },
  scrollTrigger: { trigger: '#scroll-space', start: 'top top', end: 'bottom bottom', scrub: .8 } });

