// Everything that moves: cars, buses, bikes, people, a kangaroo, a train.
// Models face away from you (minus z) at rest, with the road at y = 0.
import { THREE, RoundedBoxGeometry, PI, mat, paint, glass, black, chrome, lampMat, canvasTex, loft, mesh, cached, box, rbox, cyl, ball, cap, torus, bar, glow, group, mergeGeometries } from './kit.js'

const HEAD = '#FFF6DC', TAIL = '#FF2436', AMBER = '#FF9A1F'
const tyre = mat('#1A1C26', { roughness: .92 }), rimM = mat('#C3CCDA', { roughness: .3, metalness: .75 })

function wheel(r, w) {
  const spokes = cached('sp' + r, () => mergeGeometries([0, 1, 2, 3, 4].map((i) => new THREE.BoxGeometry(w * .5, r * 1.24, r * .2).rotateX(i * PI / 5))))
  const g = group(mesh(cached('ty' + r + w, () => new THREE.CylinderGeometry(r, r, w, 28).rotateZ(PI / 2)), tyre), mesh(cached('ri' + r + w, () => new THREE.CylinderGeometry(r * .66, r * .66, w + .015, 24).rotateZ(PI / 2)), mat('#3A4052', { roughness: .5, metalness: .4 })), mesh(cached('rr' + r + w, () => mergeGeometries([-1, 1].map((s) => new THREE.TorusGeometry(r * .66, r * .06, 8, 28).rotateY(PI / 2).translate(s * w * .5, 0, 0)))), rimM), mesh(spokes, rimM, w * .3), mesh(spokes, rimM, -w * .3))
  return g
}
const lamp = (geo, c, x, y, z, o = {}) => { const m = mesh(geo, lampMat(c), x, y, z, { cast: false, ...o }); return m }
const on = (m, v) => { if (m.isSprite) m.visible = v > 0; else m.material.emissiveIntensity = v }

// Shared wiring: which lamps are what, so any vehicle can indicate, brake and light up.
function rig(g, r) {
  g.userData = { wheels: [], left: [], right: [], tail: [], head: [], beacon: [], glows: [], ...r }
  g.lights = ({ ind, night, brake, tick }) => {
    const u = g.userData
    u.left.forEach((l) => on(l, tick && (ind === 'left' || ind === 'both') ? 3.4 : 0)); u.right.forEach((l) => on(l, tick && (ind === 'right' || ind === 'both') ? 3.4 : 0))
    u.tail.forEach((l) => on(l, brake ? 3 : night ? 1 : .18)); u.head.forEach((l) => on(l, night ? 5 : .5)); u.glows.forEach((l) => { l.visible = !!night })
  }
  g.beacon = (t, still) => { const a = still ? 0 : Math.floor(t * 3) % 2; g.userData.beacon.forEach((b, i) => on(b, (i >> 1) % 2 === a ? 7 : .2)) }
  g.roll = (d) => g.userData.wheels.forEach((w) => { w.rotation.x = -d / w.userData.r })
  return g
}

const plate = (text) => canvasTex(128, 48, (c) => { c.fillStyle = '#F6F4EC'; c.fillRect(0, 0, 128, 48); c.fillStyle = '#24439B'; c.font = '700 30px Gabarito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 64, 26) })
let plateM; const plateMat = () => plateM || (plateM = new THREE.MeshStandardMaterial({ map: plate('GIVE·WAY'), roughness: .5 }))

/* ---- cars --------------------------------------------------------------- */
const SHAPE = {
  hatch: { L: 4.2, W: .91, body: [[-2.1, .6, .44, .62], [-2.02, .76, .34, .74], [-1.75, .86, .27, .84], [-1.1, .91, .24, .93], [-.4, .92, .23, .97], [.8, .92, .23, 1], [1.5, .9, .25, 1], [1.95, .84, .33, .97], [2.08, .74, .42, .88], [2.12, .6, .5, .78]], cabin: [[-1.12, .66, .84, .95], [-.6, .75, .86, 1.24], [-.12, .77, .88, 1.42], [.5, .77, .88, 1.47], [1.2, .75, .9, 1.44], [1.62, .72, .9, 1.3], [1.98, .66, .88, .98]], roof: [[-.34, .6, 1.33, 1.385], [-.05, .69, 1.36, 1.46], [.5, .705, 1.38, 1.5], [1.15, .69, 1.37, 1.475], [1.62, .62, 1.27, 1.36]], post: [[-1.05, .92, .665, -.2, 1.39, .66], [.42, .94, .775, .42, 1.42, .69], [1.72, .96, .72, 1.48, 1.36, .655]], ax: [-1.32, 1.28] },
  sedan: { L: 4.6, W: .92, body: [[-2.3, .6, .44, .62], [-2.22, .78, .34, .73], [-1.9, .87, .27, .82], [-1.2, .92, .24, .91], [-.4, .93, .23, .95], [.9, .93, .23, .98], [1.7, .91, .25, .98], [2.15, .85, .33, .96], [2.28, .75, .42, .88], [2.32, .6, .5, .78]], cabin: [[-1.2, .66, .82, .93], [-.62, .75, .85, 1.22], [-.12, .77, .86, 1.38], [.45, .77, .86, 1.42], [1, .75, .88, 1.36], [1.5, .7, .88, 1.14], [1.92, .62, .86, .96]], roof: [[-.36, .6, 1.3, 1.35], [-.08, .69, 1.32, 1.42], [.45, .7, 1.33, 1.455], [.95, .68, 1.29, 1.4], [1.28, .6, 1.2, 1.29]], post: [[-1.12, .9, .665, -.22, 1.35, .66], [.4, .92, .775, .4, 1.38, .69], [1.72, .94, .67, 1.12, 1.3, .65]], ax: [-1.42, 1.4] },
  suv: { L: 4.5, W: .95, body: [[-2.24, .66, .5, .8], [-2.16, .82, .4, .94], [-1.85, .9, .33, 1.03], [-1.1, .95, .3, 1.1], [-.4, .96, .29, 1.12], [.9, .96, .29, 1.14], [1.7, .94, .31, 1.14], [2.1, .89, .4, 1.1], [2.22, .8, .5, 1], [2.26, .66, .58, .9]], cabin: [[-1.15, .7, 1, 1.12], [-.7, .78, 1.02, 1.42], [-.28, .8, 1.03, 1.62], [.5, .8, 1.03, 1.68], [1.4, .79, 1.05, 1.66], [1.85, .76, 1.05, 1.5], [2.14, .72, 1.04, 1.16]], roof: [[-.46, .64, 1.53, 1.585], [-.18, .73, 1.56, 1.665], [.5, .74, 1.58, 1.71], [1.4, .73, 1.57, 1.69], [1.88, .67, 1.46, 1.56]], post: [[-1.1, 1.08, .705, -.32, 1.59, .69], [.4, 1.1, .805, .4, 1.63, .72], [1.95, 1.12, .755, 1.72, 1.56, .7]], ax: [-1.38, 1.4], r: .37 },
}
export function car(color, kind = 'hatch', o = {}) {
  const s = SHAPE[kind], p = paint(color), h = s.L / 2, r = s.r || .33, g = new THREE.Group(), u = { wheels: [], left: [], right: [], tail: [], head: [], glows: [], beacon: [] }
  g.add(mesh(cached(kind + 'b', () => loft(s.body)), p))
  const cabin = group(mesh(cached(kind + 'c', () => loft(s.cabin, { px: .36, py: .62 })), glass), mesh(cached(kind + 'r', () => loft(s.roof, { px: .5, py: .6 })), p))
  s.post.forEach(([z0, y0, x0, z1, y1, x1], i) => [-1, 1].forEach((d) => cabin.add(bar([d * x0, y0, z0], [d * x1, y1, z1], i === 1 ? .045 : .05, i === 1 ? black : p))))
  g.add(cabin); g.cabin = cabin
  const top = (z) => { const b = s.body; for (let i = 1; i < b.length; i++) if (b[i][0] >= z) { const k = (z - b[i - 1][0]) / (b[i][0] - b[i - 1][0]); return [b[i - 1][1] + (b[i][1] - b[i - 1][1]) * k, b[i - 1][3] + (b[i][3] - b[i - 1][3]) * k] } return [b.at(-1)[1], b.at(-1)[3]] }
  const f = top(-h + .16), b = top(h - .12), fy = f[1] - .12, by = b[1] - .16;
  [-1, 1].forEach((d) => {
    const hd = lamp(rbox(.36, .13, .16, .05), HEAD, d * (f[0] - .2), fy, -h + .13, { ry: d * .28 }), tl = lamp(rbox(.32, .15, .12, .05), TAIL, d * (b[0] - .19), by, h - .06, { ry: -d * .22 })
    const fi = lamp(rbox(.13, .1, .16, .04), AMBER, d * (f[0] + .03), fy - .015, -h + .24, { ry: d * .6 }), bi = lamp(rbox(.12, .13, .12, .04), AMBER, d * (b[0] + .005), by, h - .12, { ry: -d * .6 }), sm = lamp(rbox(.05, .05, .13, .02), AMBER, d * (s.W + .13), top(-.6)[1] + .06, -.66)
    g.add(hd, tl, fi, bi, sm); u.head.push(hd); u.tail.push(tl); (d < 0 ? u.left : u.right).push(fi, bi, sm)
    const gl = glow('#FFF0C8', 1.7); gl.position.set(d * (f[0] - .2), fy, -h - .05); const gt = glow('#FF2030', .8); gt.position.set(d * (b[0] - .19), by, h + .05); g.add(gl, gt); u.glows.push(gl, gt)
    const mirror = group(mesh(rbox(.2, .14, .12, .05), p, d * (s.W + .05), top(-.6)[1] + .08, -.62)); g.add(mirror)
    g.add(mesh(box(.012, .02, .16), black, d * (s.W - .005), top(.1)[1] - .1, .12), mesh(box(.012, .02, .16), black, d * (s.W - .01), top(1)[1] - .1, 1.02))
    s.ax.forEach((z) => { const w = wheel(r, .22); w.position.set(d * (s.W - .12), r, z); w.userData.r = r; g.add(w); u.wheels.push(w); g.add(mesh(cached('arch' + r, () => new THREE.CylinderGeometry(r + .075, r + .075, .06, 26).rotateZ(PI / 2)), black, d * (s.W - .045), r + .02, z, { cast: false })) })
  })
  g.add(mesh(rbox(1.2, .16, .08, .03), black, 0, fy - .16, -h + .02), mesh(rbox(1.3, .16, .1, .04), mat('#2A2E40', { roughness: .8 }), 0, .4, h - .02), mesh(rbox(1.3, .14, .1, .04), mat('#2A2E40', { roughness: .8 }), 0, .36, -h + .06), mesh(box(.42, .13, .01), plateMat(), 0, by - .06, h + .035, { cast: false }), mesh(box(.42, .13, .01), plateMat(), 0, .47, -h - .02, { ry: PI, cast: false }))
  if (o.police) {
    const chk = cached('chk', () => new THREE.MeshStandardMaterial({ roughness: .5, map: canvasTex(256, 32, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 32); c.fillStyle = '#1B4FBF'; for (let i = 0; i < 16; i++) c.fillRect(i * 16, (i % 2) * 16, 16, 16) }) }));
    [-1, 1].forEach((d) => g.add(mesh(cached('chg', () => new THREE.PlaneGeometry(3.1, .22)), chk, d * (s.W + .012), .68, .1, { ry: d * PI / 2, cast: false })))
    g.add(mesh(rbox(1.15, .07, .3, .03), black, 0, 1.5, .35)); [[-.42, '#2060FF'], [-.18, '#2060FF'], [.18, '#FF2030'], [.42, '#FF2030']].forEach(([x, c]) => { const l = lamp(rbox(.2, .12, .26, .04), c, x, 1.57, .35), gl = glow(c, 2.4); gl.position.set(x, 1.6, .35); g.add(l); u.beacon.push(l) })
  }
  return rig(g, u)
}

/* ---- bigger vehicles ---------------------------------------------------- */
function shell(g, u, { L, W, H, y, body, z = 0, stripe, windows = [], r = .22 }) {
  g.add(mesh(rbox(W, H, L, r, 4), body, 0, y + H / 2, z))
  if (stripe) [-1, 1].forEach((d) => g.add(mesh(cached(`st${L}${stripe[0]}`, () => new THREE.PlaneGeometry(L - r * 2.2, stripe[1])), mat(stripe[0], { roughness: .4 }), d * (W / 2 + .008), y + stripe[2], z, { ry: d * PI / 2, cast: false })))
  windows.forEach(([w, h, x, yy, zz, ry, rr = .06]) => g.add(mesh(rbox(w, h, .05, rr > .02 ? .024 : .01), glass, x, yy, zz, { ry, cast: false })))
}
function lamps(g, u, W, L, fy, by, big = 1) {
  [-1, 1].forEach((d) => {
    const hd = lamp(rbox(.34 * big, .18 * big, .1, .04), HEAD, d * (W / 2 - .34), fy, -L / 2 - .01), tl = lamp(rbox(.18 * big, .3 * big, .08, .03), TAIL, d * (W / 2 - .2), by, L / 2 + .01), fi = lamp(rbox(.14, .18 * big, .12, .04), AMBER, d * (W / 2 - .09), fy, -L / 2 + .02), bi = lamp(rbox(.18 * big, .18 * big, .08, .03), AMBER, d * (W / 2 - .2), by + .3 * big, L / 2 + .01), sd = lamp(rbox(.05, .1, .22, .02), AMBER, d * (W / 2 + .01), fy + .5, -L / 2 + .9)
    g.add(hd, tl, fi, bi, sd); u.head.push(hd); u.tail.push(tl); (d < 0 ? u.left : u.right).push(fi, bi, sd)
    const gl = glow('#FFF0C8', 2); gl.position.set(d * (W / 2 - .34), fy, -L / 2 - .1); g.add(gl); u.glows.push(gl)
  })
}
const axles = (g, u, W, r, w, zs) => zs.forEach((z) => [-1, 1].forEach((d) => { const q = wheel(r, w); q.position.set(d * (W / 2 - w / 2 + .02), r, z); q.userData.r = r; g.add(q); u.wheels.push(q); g.add(mesh(cached('ar' + r, () => new THREE.CylinderGeometry(r + .1, r + .1, .05, 26).rotateZ(PI / 2)), black, d * (W / 2 - .01), r, z, { cast: false })) }))
const blank = () => ({ wheels: [], left: [], right: [], tail: [], head: [], glows: [], beacon: [] })

export function bus(sign) {
  const g = new THREE.Group(), u = blank(), W = 2.5, L = 11, side = [], y = 1.95
  for (let i = 0; i < 7; i++) [-1, 1].forEach((d) => { if (!(d < 0 && (i === 0 || i === 3))) side.push([1.32, .98, d * (W / 2 - .008), y, -L / 2 + 1.35 + i * 1.44, PI / 2]) })
  shell(g, u, { L, W, H: 2.75, y: .35, body: mat('#F4F6FA', { roughness: .35 }), stripe: ['#2F7FB8', .42, .5], windows: [...side, [2.2, 1.35, 0, 1.92, -L / 2 + .008, 0], [1.9, .85, 0, 2.25, L / 2 - .008, 0]] });
  [-L / 2 + 1.35, -L / 2 + 1.35 + 3 * 1.44].forEach((z) => { g.add(mesh(rbox(.05, 2.1, 1.1, .02), glass, -W / 2 + .004, 1.5, z), mesh(box(.02, 2.1, .04), black, -W / 2 - .022, 1.5, z)) })
  g.add(mesh(cached('dest', () => new THREE.PlaneGeometry(1.7, .3)), cached('destm', () => new THREE.MeshStandardMaterial({ emissive: '#ffffff', emissiveIntensity: 1.1, color: '#000', emissiveMap: canvasTex(256, 44, (c) => { c.fillStyle = '#10131f'; c.fillRect(0, 0, 256, 44); c.fillStyle = '#FFB02E'; c.font = '700 30px Gabarito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Perth Busport', 128, 24) }) })), 0, 2.85, -L / 2 - .012, { ry: PI, cast: false }), mesh(rbox(1.5, .22, 4, .1), mat('#DDE3EC'), 0, 3.15, 1.5))
  g.add(mesh(cached('gwp', () => new THREE.PlaneGeometry(.62, .62)), sign, .62, 1.35, L / 2 + .012, { cast: false }))
  lamps(g, u, W, L, .78, .85, 1.1); axles(g, u, W, .46, .3, [-3, 3]); return rig(g, u)
}
export function truck() {
  const g = new THREE.Group(), u = blank(), W = 2.45, L = 9
  g.add(mesh(rbox(2.1, .3, L - .6, .06), black, 0, .72, .1))
  shell(g, u, { L: 6.4, W, H: 2.55, y: .92, z: 1.25, body: mat('#EEF1F6', { roughness: .45 }), stripe: ['#2CA5B8', .3, .5], r: .07 })
  g.add(mesh(box(.02, 2.4, .02), black, 0, 2.2, 4.46), mesh(rbox(W * .95, 1.95, 2, .22, 4), paint('#3C5DA8'), 0, 1.52, -3.35), mesh(rbox(2.05, .86, .06, .02), glass, 0, 1.92, -4.335), mesh(rbox(1.9, .28, .06, .02), black, 0, 1.12, -4.34));
  [-1, 1].forEach((d) => g.add(mesh(rbox(.05, .75, 1, .02), glass, d * (W * .95 / 2 - .005), 1.95, -3.5), mesh(rbox(.12, .5, .1, .03), black, d * 1.42, 1.95, -4.15)))
  lamps(g, u, W * .96, L - .36, .82, .72); axles(g, u, W, .5, .3, [-3.15, 2.4, 3.5]); return rig(g, u)
}
export function ambulance() {
  const g = new THREE.Group(), u = blank(), W = 2.05, L = 5.6
  g.add(mesh(cached('ambs', () => loft([[-2.8, .8, .45, .9], [-2.7, .95, .36, 1.12], [-2.2, 1.02, .3, 1.35], [-1.6, 1.02, .3, 2.1], [-1.1, 1.02, .3, 2.5], [2.6, 1.02, .3, 2.55], [2.78, .98, .36, 2.5], [2.8, .9, .45, 2.4]], { px: .2, py: .22 })), mat('#F7F8FB', { roughness: .3 })))
  g.add(mesh(cached('ambw', () => new THREE.PlaneGeometry(1.7, .92)), glass, 0, 1.78, -2.0, { rx: -.98, ry: 0, cast: false })); g.children.at(-1).rotation.set(0, PI, 0); g.children.at(-1).rotateX(-.63)
  const chk = cached('achk', () => new THREE.MeshStandardMaterial({ roughness: .5, map: canvasTex(256, 32, (c) => { c.fillStyle = '#FFE14D'; c.fillRect(0, 0, 256, 32); c.fillStyle = '#D32338'; for (let i = 0; i < 16; i++) c.fillRect(i * 16, (i % 2) * 16, 16, 16) }) }));
  [-1, 1].forEach((d) => g.add(mesh(cached('achg', () => new THREE.PlaneGeometry(4.4, .42)), chk, d * 1.03, 1.02, .4, { ry: d * PI / 2, cast: false }), mesh(rbox(.04, .62, .9, .015), glass, d * 1.012, 1.72, -1.15)))
  g.add(mesh(rbox(1.3, .5, .04, .015), glass, 0, 1.95, 2.8), mesh(cached('achb', () => new THREE.PlaneGeometry(1.6, .42)), chk, 0, 1.1, 2.815, { cast: false }), mesh(rbox(1.5, .1, .36, .04), black, 0, 2.56, -.85));
  [[-.58, '#2060FF'], [-.24, '#2060FF'], [.24, '#FF2030'], [.58, '#FF2030']].forEach(([x, c]) => { const l = lamp(rbox(.28, .18, .32, .05), c, x, 2.68, -.85); g.add(l); u.beacon.push(l) })
  lamps(g, u, W, L, .82, 1, .95); axles(g, u, W, .37, .24, [-1.75, 1.75]); return rig(g, u)
}
export function train() {
  const g = new THREE.Group(), body = mat('#E8ECF2', { roughness: .3, metalness: .4 }), green = mat('#1E7A4E', { roughness: .4 })
  for (let i = 0; i < 4; i++) { const z = i * 20.6; g.add(mesh(rbox(2.95, 3.1, 20, .35, 4), body, 0, 2.35, z), mesh(box(2.4, .7, 18), black, 0, .55, z)); [-1, 1].forEach((d) => { g.add(mesh(cached('trg', () => new THREE.PlaneGeometry(19.2, .5)), green, d * 1.482, 1.35, z, { ry: d * PI / 2, cast: false }), mesh(rbox(.05, .95, 18.4, .02), glass, d * 1.465, 2.65, z)); for (const q of [-5, 5]) g.add(mesh(rbox(.06, 2.1, 1.5, .02), mat('#F2C230', { roughness: .5 }), d * 1.47, 2.05, z + q)) }) }
  g.add(mesh(rbox(2.4, 1.2, .1, .04), glass, 0, 2.95, -9.98)); const u = blank(); [-1, 1].forEach((d) => { const l = lamp(ball(.17), HEAD, d * .95, 1.55, -10), gl = glow('#FFF3D0', 1.9); l.material.emissiveIntensity = 5; gl.position.set(d * .95, 1.55, -10.3); g.add(l, gl) }); return rig(g, u)
}

/* ---- people ------------------------------------------------------------- */
const SKINS = ['#8D5A3C', '#E3B08A', '#C68A62', '#F0C8A4']
export function person(o = {}) {
  const s = o.size || 1, g = new THREE.Group(), n = o.n || 0, skin = mat(SKINS[n % 4], { roughness: .7 }), top = mat(o.top || ['#E8553D', '#2CA5B8', '#F2B53A', '#7A5AB5'][n % 4]), leg = mat(o.legs || ['#2B3A78', '#3B3F52', '#6C5A48'][n % 3]), hair = mat(['#2B1C15', '#5A3A24', '#1C1A22', '#A06A35'][n % 4]), shoe = mat('#F3F4F8')
  const limb = (r, a, m, x, y, end) => { const p = new THREE.Group(); p.position.set(x, y, 0); const low = new THREE.Group(); low.position.y = -a; p.add(mesh(cap(r, a - r * .6), m, 0, -a / 2), low); low.add(mesh(cap(r * .88, a - r * .6), end === 'shoe' ? m : o.sleeves ? m : skin, 0, -a / 2)); low.add(end === 'shoe' ? mesh(rbox(.11, .09, .25, .04), shoe, 0, -a - .02, -.05) : mesh(ball(r * 1.15), skin, 0, -a - .02)); p.low = low; return p }
  const L = limb(.078, .4, leg, -.095, .86, 'shoe'), R = limb(.078, .4, leg, .095, .86, 'shoe'), A = limb(.052, .27, top, -.235, 1.36), B = limb(.052, .27, top, .235, 1.36)
  const torso = mesh(cached('torso', () => loft([[0, .15, -.1, .1], [.06, .165, -.115, .115], [.3, .165, -.11, .11], [.46, .2, -.115, .115], [.56, .17, -.09, .09], [.6, .08, -.06, .06]], { seg: 18, px: .75, py: .8 }).rotateX(-PI / 2)), top, 0, .84)
  g.add(L, R, A, B, torso, mesh(cyl(.05, .06, .12), skin, 0, 1.47), mesh(ball(.125), skin, 0, 1.62), mesh(cached('hair', () => new THREE.SphereGeometry(.137, 16, 12, 0, 2 * PI, 0, PI * .56).rotateX(.35)), hair, 0, 1.63, .01))
  if (n % 3 === 1 && !o.hat) g.add(mesh(ball(.07), hair, 0, 1.66, .15))
  if (o.vest) g.add(mesh(cached('vest', () => loft([[0, .16, -.11, .11], [.08, .176, -.126, .126], [.3, .176, -.121, .121], [.46, .205, -.124, .124], [.54, .17, -.1, .1]], { seg: 18, px: .75, py: .8 }).rotateX(-PI / 2)), mat(o.vest, { emissive: o.vest, emissiveIntensity: .18 }), 0, .87), mesh(cached('vb', () => new THREE.CylinderGeometry(.172, .172, .055, 18, 1, true).scale(1.06, 1, .76)), mat('#F4F7FF', { roughness: .25, side: THREE.DoubleSide, emissive: '#ffffff', emissiveIntensity: .15 }), 0, 1.08))
  if (o.hat === 'hard') g.add(mesh(cached('hh', () => new THREE.SphereGeometry(.155, 18, 10, 0, 2 * PI, 0, PI / 2)), mat('#FFD23F', { roughness: .4 }), 0, 1.65), mesh(cyl(.19, .19, .018), mat('#FFD23F', { roughness: .4 }), 0, 1.655, -.02))
  if (o.hat === 'police') g.add(mesh(cyl(.165, .14, .08), mat('#1A2A5E'), 0, 1.76), mesh(cyl(.145, .145, .05), mat('#ffffff'), 0, 1.71), mesh(rbox(.2, .015, .1, .006), black, 0, 1.69, -.16))
  if (o.bag) g.add(mesh(rbox(.24, .32, .13, .05), mat('#5B49A8'), 0, 1.2, .17))
  g.scale.setScalar(s)
  g.walk = (p, k = 1) => { const a = Math.sin(p), b = Math.cos(p); L.rotation.x = a * .55 * k; R.rotation.x = -a * .55 * k; L.low.rotation.x = -Math.max(0, -b) * .9 * k; R.low.rotation.x = -Math.max(0, b) * .9 * k; if (!o.pose) { A.rotation.x = -a * .45 * k; B.rotation.x = a * .45 * k; A.low.rotation.x = B.low.rotation.x = .3 * k + .1 } g.children[4].rotation.z = a * .03 * k; g.position.y = (g.userData.y || 0) + Math.abs(b) * .03 * k }
  if (o.pose === 'stop') { B.rotation.x = 1.75; B.low.rotation.x = .1; A.rotation.x = .1 }     // palm out, facing you
  if (o.pose === 'bat') { B.rotation.x = 1.15; B.low.rotation.x = .5 }
  return g
}
export function cyclist(moto, n = 0) {
  const g = new THREE.Group(), u = blank(), r = moto ? .31 : .34, frame = moto ? paint('#D9382E') : paint(n ? '#2CA5B8' : '#1F8A78'), W = moto ? .14 : .045;
  [-1, 1].forEach((d) => { const w = new THREE.Group(); w.add(mesh(torus(r - W / 2, W / 2), tyre, 0, 0, 0, { ry: PI / 2 }), mesh(cyl(.05, .05, .1, 10), chrome, 0, 0, 0, { rz: PI / 2 })); for (let i = 0; i < 4; i++) w.add(mesh(box(.012, r * 1.85, .012), chrome, 0, 0, 0, { rx: i * PI / 4, cast: false })); w.position.set(0, r, d * (moto ? .68 : .52)); w.userData.r = r; g.add(w); u.wheels.push(w) })
  const P = (a, b, q = .022, m = frame) => g.add(bar(a, b, q, m))
  if (moto) {
    g.add(mesh(cached('mt', () => loft([[-.5, .07, .55, .72], [-.35, .15, .6, .9], [-.05, .17, .62, .93], [.2, .13, .62, .82], [.6, .1, .7, .86], [.85, .05, .82, .9]], { seg: 18, px: .7, py: .7 })), frame), mesh(rbox(.3, .34, .46, .08), mat('#3A3F52', { metalness: .5, roughness: .4 }), 0, .46, -.03)); P([0, .31, -.68], [0, .92, -.42], .035, chrome); P([-.34, .98, -.38], [.34, .98, -.38], .018, black); P([.13, .3, .1], [.13, .42, .75], .045, chrome)
    const hd = lamp(ball(.1), HEAD, 0, .82, -.58), tl = lamp(rbox(.14, .07, .05, .02), TAIL, 0, .84, .88), gl = glow('#FFF0C8', 1.8); gl.position.set(0, .82, -.7); g.add(hd, tl, gl); u.head.push(hd); u.tail.push(tl)
  } else {
    P([0, .34, .52], [0, .3, 0]); P([0, .3, 0], [0, .78, .16]); P([0, .34, .52], [0, .74, .15], .014); P([0, .74, .15], [0, .8, -.36]); P([0, .3, 0], [0, .72, -.38]); P([0, .34, -.52], [0, .92, -.36]); P([-.24, .95, -.4], [.24, .95, -.4], .014, black); g.add(mesh(rbox(.13, .05, .26, .02), black, 0, .84, .17)); const tl = lamp(ball(.035), TAIL, 0, .76, .24); tl.material.emissiveIntensity = 3; g.add(tl)
  }
  const y = moto ? .88 : .86, z = moto ? .22 : .16, skin = mat(SKINS[n + 1]), top = mat(moto ? '#22273D' : n ? '#F2B53A' : '#FF7A3D'), leg = mat(moto ? '#1C2030' : '#2B3A78')
  const rider = group(bar([0, y, z], [0, y + .5, z - .24], .15, top, .17), mesh(ball(.15), top, 0, y + .5, z - .24), mesh(ball(moto ? .165 : .12), moto ? paint('#F4F6FB') : skin, 0, y + .74, z - .32));
  [-1, 1].forEach((d) => { rider.add(bar([d * .17, y + .48, z - .25], [d * .24, y + .26, z - .42], .05, top), bar([d * .24, y + .26, z - .42], [d * (moto ? .3 : .22), moto ? 1 : .97, moto ? -.38 : -.4], .042, moto ? top : skin), bar([d * .09, y, z], [d * .11, .62, -.12 + d * .06], .075, leg), bar([d * .11, .62, -.12 + d * .06], [d * .12, .28, .06 + d * .1], .055, leg), mesh(rbox(.09, .08, .24, .03), black, d * .12, .24, .02 + d * .1)) })
  rider.add(moto ? mesh(rbox(.2, .1, .1, .04), glass, 0, y + .75, z - .45) : mesh(cached('hel', () => new THREE.SphereGeometry(.15, 16, 10, 0, 2 * PI, 0, PI * .55).scale(1, .9, 1.2)), mat('#F4F6FB', { roughness: .4 }), 0, y + .77, z - .31))
  g.add(rider); return rig(g, u)
}
export function kangaroo() {
  const f = mat('#A9784C', { roughness: .95 }), d = mat('#7E5534', { roughness: .95 }), pale = mat('#D9BC96', { roughness: .95 }), g = new THREE.Group(), b = new THREE.Group(); g.add(b)
  const e = (sx, sy, sz, x, y, z, rx = 0, m = f) => { const q = mesh(ball(1, 18), m, x, y, z, { rx }); q.scale.set(sx, sy, sz); b.add(q); return q }
  e(.3, .36, .44, 0, .82, .2, -.5); e(.2, .3, .26, 0, 1.18, -.16, -.4); e(.14, .22, .13, 0, 1.18, -.27, -.35, pale); e(.1, .22, .12, 0, 1.46, -.3, -.3); e(.1, .11, .19, 0, 1.66, -.42, .15); e(.06, .06, .08, 0, 1.62, -.58, .1, d);
  [-1, 1].forEach((s) => { e(.05, .17, .035, s * .075, 1.87, -.32, .1, d); e(.018, .02, .018, s * .08, 1.71, -.52, 0, black); e(.14, .28, .24, s * .2, .62, .2, .5); b.add(bar([s * .22, .45, .06], [s * .22, .2, .32], .065, f), bar([s * .22, .1, .34], [s * .22, .05, -.18], .05, d), bar([s * .15, 1.18, -.3], [s * .15, .98, -.44], .04, f), bar([s * .15, .98, -.44], [s * .13, .92, -.58], .035, d)) })
  b.add(bar([0, .68, .5], [0, .3, 1.1], .13, f, .09), bar([0, .3, 1.1], [0, .1, 1.7], .09, f, .04)); g.body = b; g.scale.setScalar(1.05); return g
}
export { on, HEAD, AMBER }
