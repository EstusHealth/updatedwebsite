// The inside of your car: dash, wheel, screens, mirrors. The driver sits on the right, as in every WA car.
import { THREE, PI, mat, paint, black, canvasTex, loft, mesh, box, rbox, cyl, torus, bar, group, mergeGeometries, cached } from './kit.js'

export const EYE = new THREE.Vector3(.37, 1.36, .02)
export function cockpit(kit) {
  const g = new THREE.Group(), soft = mat('#2A2F45', { roughness: .92 }), dark = mat('#1B1F31', { roughness: .85 }), lite = mat('#8F94A6', { roughness: .95, envMapIntensity: .5 }), trim = mat('#8E3F7A', { roughness: .45 }), sat = mat('#8B93A8', { roughness: .35, metalness: .6 }), add = (...m) => { m.forEach((q) => { q.castShadow = false; q.traverse && q.traverse((x) => { x.castShadow = false }) }); g.add(...m) }
  // Dash: one long soft shape under the windscreen, with a plum line across it
  const dash = loft([[-.76, .06, -.14, .14], [-.72, .15, -.17, .16], [-.3, .2, -.19, .175], [.3, .2, -.19, .175], [.72, .15, -.17, .16], [.76, .06, -.14, .14]], { seg: 30, px: .6, py: .62 }).rotateY(PI / 2)
  add(mesh(dash, soft, 0, .86, -.74), mesh(rbox(1.5, .05, .62, .02), dark, 0, .96, -.98), mesh(rbox(1.42, .014, .02, .006), trim, 0, .9, -.542), mesh(rbox(1.46, .34, .2, .06), dark, 0, .62, -.66))
  for (const d of [-1, 1]) add(mesh(rbox(.22, .34, .5, .06), soft, d * .8, .8, -.86))
  // Vents
  for (const x of [-.66, -.14, .1, .68]) { const v = group(mesh(rbox(.16, .085, .03, .02), black)); for (let i = 0; i < 4; i++) v.add(mesh(box(.14, .005, .02), sat, 0, -.027 + i * .018, .012)); v.position.set(x, .84, -.528); add(v) }
  // Instrument screen, behind the wheel
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 200; const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace; ct.anisotropy = 4
  const cluster = mesh(new THREE.PlaneGeometry(.37, .145), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false }), .37, 1.05, -.66, { rx: -.3 }); add(mesh(rbox(.41, .182, .05, .02), black, .37, 1.047, -.689, { rx: -.3 }), mesh(rbox(.46, .02, .16, .009), dark, .37, 1.15, -.69, { rx: .08 }), cluster)
  // Centre screen: a live map of the scene from above
  const cRT = new THREE.WebGLRenderTarget(448, 288, { samples: 2 }); cRT.texture.colorSpace = THREE.SRGBColorSpace
  const mapM = new THREE.MeshBasicMaterial({ map: cRT.texture, toneMapped: false }), mapP = mesh(new THREE.PlaneGeometry(.336, .216), mapM, -.1, 1.02, -.603, { ry: .16, rx: -.1 }); add(mesh(rbox(.366, .246, .02, .009), black, -.1, 1.019, -.617, { ry: .16, rx: -.1 }), mapP)
  // Lower middle: dials and the gear lever
  add(mesh(rbox(.3, .5, .4, .06), dark, 0, .5, -.45)); for (const x of [-.09, .09]) add(mesh(cyl(.028, .032, .03, 20), sat, x, .755, -.54, { rx: PI / 2 })); add(mesh(cyl(.022, .026, .16, 14), sat, 0, .74, -.32, { rx: .15 }), mesh(cyl(.034, .03, .06, 16), black, 0, .83, -.31))
  // Wheel
  const wheel = new THREE.Group(); wheel.position.set(.37, .86, -.43); wheel.rotation.x = -.42
  const spin = new THREE.Group(); wheel.add(spin); const rimM = mat('#1E2234', { roughness: .72 })
  spin.add(mesh(torus(.178, .0165, 56), rimM), mesh(cached('hub', () => new THREE.CylinderGeometry(.066, .058, .04, 28).rotateX(PI / 2).scale(1.18, .92, 1)), rimM, 0, -.008, -.008), mesh(rbox(.24, .034, .018, .008), rimM, 0, .006, -.006), mesh(rbox(.036, .13, .016, .007), rimM, 0, -.1, -.006), mesh(rbox(.05, .018, .008, .003), sat, -.1, .006, .006), mesh(rbox(.05, .018, .008, .003), sat, .1, .006, .006));
  ['#4664B4', '#3A86BC', '#2CA5B8', '#C06AAA'].forEach((c, i) => spin.add(mesh(rbox(.019, .008, .006, .002), mat(c, { roughness: .4 }), -.0315 + i * .021, -.006, .0145)))
  add(wheel, bar([.37, .9, -.44], [.37, .8, -.66], .035, dark)); const stalk = (d) => group(bar([.37 + d * .04, .93, -.5], [.37 + d * .2, .955, -.49], .008, black)); const stL = stalk(-1), stR = stalk(1); add(stL, stR)
  // Pillars, roof edge, doors. You look past these when you turn your head.
  const pl = mat('#4A5068', { roughness: .9, envMapIntensity: .5 });
  [-1, 1].forEach((d) => { add(bar([d * .76, .98, -1.06], [d * .64, 1.6, -.26], .032, pl, .028), bar([d * .64, 1.61, -.28], [d * .64, 1.61, .9], .03, pl), bar([d * .75, .9, .62], [d * .64, 1.61, .55], .055, pl)); add(mesh(rbox(.08, .5, 2.3, .035), soft, d * .8, .7, -.2), mesh(rbox(.1, .05, 2.3, .02), dark, d * .78, .95, -.2), mesh(rbox(.06, .05, .5, .02), trim, d * .745, .8, -.1)) })
  add(mesh(rbox(1.3, .05, 1.3, .02), lite, 0, 1.65, .38), mesh(rbox(1.24, .06, .1, .028), pl, 0, 1.615, -.27));
  [.33, -.33].forEach((x) => add(mesh(rbox(.42, .02, .15, .009), lite, x, 1.6, -.16, { rx: .1 })))
  // The passenger seat, for when you look left
  add(mesh(rbox(.48, .62, .14, .06), dark, -.37, .85, .42, { rx: .18 }), mesh(rbox(.26, .16, .1, .045), dark, -.37, 1.24, .5, { rx: .18 }))
  // Mirrors: each shows what is really behind you
  const mirrors = [['mid', .0, 1.565, -.36, .25, .066, -.36, PI], ['right', .99, 1.02, -.62, .2, .13, .1, PI], ['left', -.99, 1.02, -.62, .2, .13, .1, PI]].map(([id, x, y, z, w, h]) => {
    const rt = new THREE.WebGLRenderTarget(id === 'mid' ? 384 : 256, id === 'mid' ? 112 : 168, { samples: 2 }); rt.texture.colorSpace = THREE.SRGBColorSpace
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: rt.texture, toneMapped: false })), hold = new THREE.Group(); m.scale.x = -1; m.material.side = THREE.DoubleSide
    hold.add(mesh(rbox(w + .022, h + .022, .03, .012), black, 0, 0, -.018), m); if (id !== 'mid') hold.add(mesh(rbox(w + .05, h + .05, .1, .045), paint('#8E3F7A'), 0, 0, -.075)); hold.position.set(x, y, z); g.add(hold); hold.children[0].castShadow = false
    hold.lookAt(EYE.x, EYE.y, EYE.z); if (id === 'mid') add(bar([0, 1.58, -.38], [0, 1.64, -.3], .012, black)); else add(bar([Math.sign(x) * .8, .95, -.78], [x - Math.sign(x) * .04, .97, -.72], .03, trim))
    const cam = new THREE.PerspectiveCamera(id === 'mid' ? 13 : 19, w / h, 1, 700); return { id, rt, cam, m }
  })
  // A phone in a mount, only for the phone question
  const phone = group(mesh(rbox(.085, .17, .012, .006), black), mesh(new THREE.PlaneGeometry(.074, .156), new THREE.MeshBasicMaterial({ toneMapped: false, map: canvasTex(148, 312, (c) => { c.fillStyle = '#1D2550'; c.fillRect(0, 0, 148, 312); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 24px Gabarito, sans-serif'; c.fillText('Mum', 74, 92); c.font = '400 16px sans-serif'; c.fillText('calling', 74, 118); c.fillStyle = '#2FD67B'; c.beginPath(); c.arc(74, 236, 30, 0, 7); c.fill() }) }), 0, 0, .0075)); phone.position.set(.115, 1.1, -.63); phone.rotation.set(-.12, .14, 0); add(phone, bar([.115, 1.0, -.66], [.115, 1.08, -.645], .012, black)); phone.visible = false; g.phone = phone
  // The front of the car, over the dash
  add(mesh(loft([[-2.12, .6, .5, .78], [-2.08, .74, .42, .88], [-1.95, .84, .33, .965], [-1.6, .9, .3, 1.0], [-1.2, .9, .3, 1.02], [-1.1, .86, .3, .98]]), paint('#8E3F7A')))
  const fill = new THREE.PointLight('#B9C6FF', 0, 3, 1.4); fill.position.set(.1, 1.45, .1); g.add(fill); g.fill = fill
  // Wipers
  const wip = [-.12, .42].map((x) => { const p = new THREE.Group(); p.position.set(x, 1.0, -1.16); p.rotation.x = -.62; const a = mesh(rbox(.018, .52, .012, .005), black, 0, .27, 0); a.castShadow = false; p.add(a); g.add(p); return p })

  let last = ''
  const draw = (kmh, ind, tick, gear) => {
    const key = [kmh, ind && tick ? ind : '', gear].join(); if (key === last) return; last = key; const c = cv.getContext('2d'); c.fillStyle = '#0D1230'; c.fillRect(0, 0, 512, 200)
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'
    if (kmh === null) { c.font = '600 40px Gabarito, sans-serif'; c.fillText('Ready', 256, 98) } else { c.font = '700 104px Gabarito, sans-serif'; c.fillText(String(kmh), 256, 92); c.font = '500 28px Gabarito, sans-serif'; c.fillStyle = '#A9B6E6'; c.fillText('km/h', 256, 160) }
    c.lineWidth = 12; c.lineCap = 'round'; c.strokeStyle = '#27306A'; c.beginPath(); c.arc(256, 150, 138, PI * 1.04, PI * 1.96); c.stroke(); if (kmh) { c.strokeStyle = '#2CA5B8'; c.beginPath(); c.arc(256, 150, 138, PI * 1.04, PI * (1.04 + .92 * Math.min(1, kmh / 110))); c.stroke() }
    const arrow = (x, d, lit) => { c.fillStyle = lit ? '#2FE07F' : '#222A5C'; c.beginPath(); c.moveTo(x + d * 34, 44); c.lineTo(x, 14); c.lineTo(x, 31); c.lineTo(x - d * 30, 31); c.lineTo(x - d * 30, 57); c.lineTo(x, 57); c.lineTo(x, 74); c.fill() }; arrow(56, -1, ind === 'left' && tick); arrow(456, 1, ind === 'right' && tick)
    c.fillStyle = '#A9B6E6'; c.font = '700 38px Gabarito, sans-serif'; c.fillText(gear, 458, 160); ct.needsUpdate = true
  }
  g.set = ({ kmh = null, ind = null, tick = false, steer = 0, rain = false, still = false, t = 0, gear = 'D' }) => { draw(kmh, ind, tick, gear); spin.rotation.z = -steer; stL.rotation.z = ind === 'left' ? -.06 : ind === 'right' ? .06 : 0; wip.forEach((p, i) => { p.visible = rain; p.rotation.z = rain && !still ? -1.35 + (Math.sin(t * 2.6) * .5 + .5) * (i ? 1.5 : 1.7) : -1.4 }) }
  g.mirrors = mirrors; g.map = { rt: cRT }; return g
}
