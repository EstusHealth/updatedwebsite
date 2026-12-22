// Shared pieces for the 3D world: colours, materials, textures, small shapes.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export { THREE, RoundedBoxGeometry, mergeGeometries, mergeVertices }
export const PI = Math.PI
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280) }

/* ---- the light of the day ---------------------------------------------- */
export const LOOKS = {
  day: { top: '#3E8FD0', mid: '#9CCDEB', low: '#E9F4F4', sun: '#FFF3DC', sunI: 3.1, sunDir: [.62, .74, .34], hemi: ['#CFE6FA', '#96988A', 1.15], env: .55, cloud: .62, cloudC: '#FFFFFF', fog: ['#DCEBF0', 90, 420], expo: 1.0, hill: ['#8FB39A', '#7CA58A'], star: 0 },
  dusk: { top: '#2F4488', mid: '#9A7FA6', low: '#FFBE92', sun: '#FFB885', sunI: 2.7, sunDir: [-.72, .26, -.5], hemi: ['#C3BCE6', '#77736E', 1.75], env: .7, cloud: .55, cloudC: '#FFC3A8', fog: ['#D79A92', 80, 380], expo: 1.12, hill: ['#5D5A83', '#4B567A'], star: .12 },
  night: { top: '#0A1026', mid: '#161D3C', low: '#363F62', sun: '#A9BEFF', sunI: .55, sunDir: [-.4, .8, -.3], hemi: ['#5E72B8', '#1D2636', .62], env: .16, cloud: .25, cloudC: '#3A477E', fog: ['#1A2450', 50, 300], expo: 1.15, hill: ['#141C42', '#10183A'], star: 1 },
  rain: { top: '#6F8199', mid: '#94A4B5', low: '#BFC9D0', sun: '#E8EEF5', sunI: .8, sunDir: [.3, .9, .3], hemi: ['#C5D2E0', '#7A8078', 1.7], env: .7, cloud: 1, cloudC: '#A8B4C2', fog: ['#B4C0C9', 22, 170], expo: 1.0, hill: ['#93A5A8', '#7F9492'], star: 0 },
  fog: { top: '#D5DCE2', mid: '#DAE0E5', low: '#DEE3E7', sun: '#FFFFFF', sunI: .5, sunDir: [.3, .9, .3], hemi: ['#EEF2F6', '#A9B0A8', 2.1], env: .5, cloud: 0, cloudC: '#FFFFFF', fog: ['#DCE1E6', 3, 34], expo: 1.0, hill: ['#D8DEE3', '#D8DEE3'], star: 0 },
}
LOOKS.nightfog = { ...LOOKS.fog, top: '#6A7597', mid: '#6E799B', low: '#737E9F', hemi: ['#9AA5CC', '#5C6480', 1.3], fog: ['#717C9D', 3, 34], hill: ['#717C9D', '#717C9D'], sunI: .3 }

/* ---- materials ---------------------------------------------------------- */
const mats = new Map()
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o)
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: .85, metalness: 0, ...o }))
  return mats.get(k)
}
export const paint = (c) => mat(c, { roughness: .28, metalness: .15, envMapIntensity: 1.5 })
export const glass = mat('#141B33', { roughness: .06, metalness: .4, envMapIntensity: 2.2 })
export const black = mat('#15182A', { roughness: .7 })
export const chrome = mat('#C9D2E2', { roughness: .25, metalness: .9 })
// A lamp has its own material so it can be switched on and off by itself.
export const lampMat = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0, roughness: .35 })

/* ---- textures ----------------------------------------------------------- */
export function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = o.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 8
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat, o.repeat) }
  return t
}
const speckle = (base, dots, n, max, seed) => (g, w, h) => {
  const r = rnd(seed); g.fillStyle = base; g.fillRect(0, 0, w, h)
  for (let i = 0; i < n; i++) { g.globalAlpha = .1 + r() * .35; g.fillStyle = dots[(r() * dots.length) | 0]; const s = .6 + r() * max, x = r() * w, y = r() * h; for (const [a, b] of [[0, 0], [w, 0], [0, h], [w, h]]) g.fillRect(x - (a && x < 8 ? -a : 0), y - (b && y < 8 ? -b : 0), s, s) }
  g.globalAlpha = 1
}
let T
export const textures = () => T || (T = {
  road: canvasTex(512, 512, (g, w, h) => { speckle('#5C5F67', ['#54575F', '#646770', '#4F525A', '#6B6E76'], 30000, 1.6, 3)(g, w, h); g.globalAlpha = 1 }, { repeat: 1 / 5 }),
  grass: canvasTex(512, 512, (g, w, h) => { speckle('#7FA65A', ['#6B954B', '#93B768', '#5E8743', '#A5C077', '#8A9E55'], 26000, 2.2, 5)(g, w, h); const r = rnd(4); g.globalAlpha = .1; for (let i = 0; i < 26; i++) { g.fillStyle = r() > .5 ? '#C2BC7A' : '#4C7A3C'; g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 60, 14 + r() * 40, r() * 3, 0, 7); g.fill() } g.globalAlpha = 1 }, { repeat: 1 / 9 }),
  path: canvasTex(256, 256, (g, w, h) => { speckle('#D2CEC4', ['#BDB9AE', '#E0DDD4', '#C6C2B6'], 4200, 2.2, 6)(g, w, h); g.strokeStyle = 'rgba(90,88,80,.34)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h) }, { repeat: 1 / 1.6 }),
  gravel: canvasTex(256, 256, speckle('#C09870', ['#A67F58', '#D8B48C', '#93704E', '#E3C7A4'], 6500, 3.4, 9), { repeat: 1 / 4 }),
  ballast: canvasTex(256, 256, speckle('#948A82', ['#6E665F', '#B5ACA3', '#5B544E'], 6000, 5, 10), { repeat: 1 / 3 }),
  brick: canvasTex(256, 256, (g, w, h) => { const r = rnd(2); g.fillStyle = '#E2D8CB'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) { const v = r(); g.fillStyle = v > .7 ? '#C9785A' : v > .35 ? '#BC6B50' : '#AD5F47'; g.fillRect(x * 32 + (y % 2) * 16 + 1.5, y * 16 + 1.5, 29, 13) } }, { repeat: 1 / 2.2 }),
  tile: canvasTex(256, 256, (g, w, h) => { const r = rnd(12); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) { for (let x = 0; x < 16; x++) { const v = 205 + r() * 50; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 16, y * 16, 15, 16) } g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, y * 16 + 13, w, 3) } }, { repeat: 1 / 4 }),
  glow: canvasTex(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.18, 'rgba(255,255,255,.55)'); q.addColorStop(.5, 'rgba(255,255,255,.13)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128) }),
  puff: canvasTex(128, 128, (g) => { const r = rnd(7); for (let i = 0; i < 26; i++) { const x = 64 + (r() - .5) * 50, y = 64 + (r() - .5) * 50, s = 14 + r() * 22, q = g.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, 'rgba(255,255,255,.2)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128) } }),
  ripple: canvasTex(256, 256, (g, w, h) => { const im = g.createImageData(w, h), f = (x, y) => Math.sin(x * .0491 * 3 + Math.sin(y * .0491 * 2) * 1.6) + Math.sin(y * .0491 * 5 + Math.sin(x * .0491 * 3) * 1.2) * .7; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = f(x + 1, y) - f(x - 1, y), dy = f(x, y + 1) - f(x, y - 1), i = (y * w + x) * 4; im.data[i] = 128 + dx * 70; im.data[i + 1] = 128 + dy * 70; im.data[i + 2] = 255; im.data[i + 3] = 255 } g.putImageData(im, 0, 0) }, { repeat: 1 / 6, data: true }),
})

/* ---- shapes ------------------------------------------------------------- */
// A smooth body from cross sections along its length. Each station is [z (front is minus), half width, bottom, top].
export function loft(stations, { seg = 28, px = .42, py = .5 } = {}) {
  const pos = [], idx = []
  stations.forEach(([z, w, y0, y1]) => { for (let i = 0; i < seg; i++) { const a = i / seg * 2 * PI, c = Math.cos(a), s = Math.sin(a); pos.push(w * Math.sign(c) * Math.abs(c) ** px, (y0 + y1) / 2 + (y1 - y0) / 2 * Math.sign(s) * Math.abs(s) ** py, z) } })
  for (let j = 0; j < stations.length - 1; j++) for (let i = 0; i < seg; i++) { const a = j * seg + i, b = j * seg + (i + 1) % seg, c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c) }
  const n = pos.length / 3; [[0, 1], [stations.length - 1, -1]].forEach(([j, dir], q) => { const [z, , y0, y1] = stations[j]; pos.push(0, (y0 + y1) / 2, z); for (let i = 0; i < seg; i++) { const a = j * seg + i, b = j * seg + (i + 1) % seg; dir > 0 ? idx.push(n + q, b, a) : idx.push(n + q, a, b) } })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g
}
export const mesh = (g, m, x = 0, y = 0, z = 0, o = {}) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); if (o.rx) q.rotation.x = o.rx; if (o.ry) q.rotation.y = o.ry; if (o.rz) q.rotation.z = o.rz; q.castShadow = o.cast !== false; q.receiveShadow = o.recv !== false; return q }
const geo = new Map(); export const cached = (k, f) => { if (!geo.has(k)) geo.set(k, f()); return geo.get(k) }
export const box = (w, h, d) => cached(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d))
export const rbox = (w, h, d, r = .06, s = 3) => cached(`r${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, s, r))
export const cyl = (a, b, h, s = 16) => cached(`c${a},${b},${h},${s}`, () => new THREE.CylinderGeometry(a, b, h, s))
export const ball = (r, s = 16) => cached(`s${r},${s}`, () => new THREE.SphereGeometry(r, s, Math.ceil(s * .7)))
export const cap = (r, h) => cached(`k${r},${h}`, () => new THREE.CapsuleGeometry(r, h, 6, 12))
export const torus = (r, t, s = 28, a = 2 * PI) => cached(`t${r},${t},${s},${a}`, () => new THREE.TorusGeometry(r, t, 10, s, a))
// A bar between two points, for poles, pillars, arms and legs.
export function bar(a, b, r, m, r2 = r) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), q = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, d.length(), 10), m); q.position.copy(A).addScaledVector(d, .5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); q.castShadow = true; return q }
export const glow = (c, s) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: textures().glow, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); q.scale.setScalar(s); return q }
export const group = (...k) => { const g = new THREE.Group(); k.flat().forEach((x) => x && g.add(x)); return g }
