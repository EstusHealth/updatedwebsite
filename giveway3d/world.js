// Give Way! in 3D. The same scene is drawn from inside your car and from a drone above it.
// It replaces GW.drawSeat and GW.drawTop with versions that take the same arguments, so the
// game does not care which one it has: if a device cannot do 3D, the flat drawings stay.
import { THREE, mergeGeometries, mergeVertices, PI, LOOKS, rnd, mat, paint, glass, black, chrome, canvasTex, textures, mesh, cached, box, rbox, cyl, ball, bar, glow, group } from './kit.js'
import * as A from './actors.js'
import { cockpit, EYE } from './cockpit.js'

const K = GW.kit, { clamp, lerp, ease } = K, F = 170
let R, scene, cam, sun, hemi, sky, pmrem, inside, ego, S = null, quality = 2, lost = false
const envs = new Map(), V3 = (x, y, z) => new THREE.Vector3(x, y, -z)   // game metres (z is north) to 3D

/* ---- sky ---------------------------------------------------------------- */
const skyMat = () => new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, cloudC: { value: new THREE.Color() }, dir: { value: new THREE.Vector3() }, cloud: { value: 0 }, star: { value: 0 } },
  vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `varying vec3 d; uniform vec3 top, mid, low, sunC, cloudC, dir; uniform float cloud, star;
    float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ s += a*n(p); p = p*2.03 + 7.1; a *= .5; } return s; }
    void main(){ vec3 v = normalize(d); float y = max(v.y, 0.);
      vec3 c = mix(low, mid, smoothstep(0., .2, y)); c = mix(c, top, smoothstep(.12, .75, y));
      float s = max(dot(v, dir), 0.); c += sunC * (pow(s, 900.) * 3. + pow(s, 40.) * .22 + pow(s, 6.) * .12) * (1. - star * .75);
      if (cloud > 0. && v.y > .015) { vec2 p = v.xz / (v.y + .16) * 1.15; float q = fbm(p + 3.), e = fbm(p * 1.0 + 3. + dir.xz * .12); float m = smoothstep(.62 - cloud * .24, .86 - cloud * .2, q) * smoothstep(.015, .16, v.y); vec3 cc = mix(cloudC, cloudC * .72 + top * .12, smoothstep(.0, .3, e - .38)); c = mix(c, cc, m * .92); }
      if (star > .05) { vec2 g = vec2(atan(v.z, v.x) * 60., v.y * 90.); vec2 i = floor(g); float r = h(i); vec2 o = fract(g) - .5 - (vec2(h(i+3.), h(i+9.)) - .5) * .7; c += vec3(.9,.95,1.) * smoothstep(.13, .0, length(o)) * step(.93, r) * star * smoothstep(.02, .3, v.y); }
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
})

function boot() {
  if (R) return true; if (lost) return false
  try {
    R = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false })
  } catch (e) { lost = true; return false }
  R.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; GW.use2d && GW.use2d() })
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(60, 1.4, .12, 700)
  sky = new THREE.Mesh(new THREE.SphereGeometry(500, 40, 24), skyMat()); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky)
  sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; Object.assign(sun.shadow.camera, { near: 1, far: 170 }); scene.add(sun, sun.target)
  hemi = new THREE.HemisphereLight('#fff', '#888', 1); scene.add(hemi); pmrem = new THREE.PMREMGenerator(R)
  inside = cockpit(); scene.add(inside); ego = A.car(K.COL.you, 'hatch'); return true
}
function applyLook(name) {
  const L = LOOKS[name], u = sky.material.uniforms, lin = (k, c) => u[k].value.set(c); lin('top', L.top); lin('mid', L.mid); lin('low', L.low); lin('sunC', L.sun); lin('cloudC', L.cloudC); u.dir.value.set(...L.sunDir).normalize(); u.cloud.value = L.cloud; u.star.value = L.star
  if (!envs.has(name)) { const s = new THREE.Scene(); s.add(new THREE.Mesh(sky.geometry, sky.material), new THREE.Mesh(new THREE.CircleGeometry(400, 24).rotateX(-PI / 2).translate(0, -8, 0), new THREE.MeshBasicMaterial({ color: L.hemi[1] }))); envs.set(name, pmrem.fromScene(s, .02, 1, 1000).texture) }
  scene.environment = envs.get(name); scene.environmentIntensity = L.env; sun.color.set(L.sun); sun.intensity = L.sunI; hemi.color.set(L.hemi[0]); hemi.groundColor.set(L.hemi[1]); hemi.intensity = L.hemi[2]; R.toneMappingExposure = L.expo
  scene.fog = new THREE.Fog(L.fog[0], L.fog[1], L.fog[2]); return L
}

/* ---- the ground --------------------------------------------------------- *
   The road is one flat surface. Land sits on it as raised blocks with real
   kerbs, and rounded corners where roads meet.                              */
function blocks(m, g) { // outlines of the land, pushed back by g metres from the road
  const { w, G } = m, H = G.HW + g, r = Math.max(.6, 4 - g), lay = w.layout, B = []
  const quad = (sx, sz) => { // one corner block
    const s = new THREE.Shape(), q = (x, z) => [sx * x, sz * z]
    if (lay === 'roundabout' && (G.RR + g) ** 2 - H * H > (H + .5) ** 2) { const RR = G.RR + g, zi = Math.sqrt(RR * RR - H * H), a0 = Math.atan2(zi, H), a1 = Math.atan2(H, zi); s.moveTo(...q(H, F)); s.lineTo(...q(H, zi + 1.6)); s.quadraticCurveTo(...q(H, zi + .2), ...q(RR * Math.cos(a0 - .1), RR * Math.sin(a0 - .1))); for (let i = 1; i <= 10; i++) { const a = lerp(a0 - .1, a1 + .1, i / 10); s.lineTo(...q(RR * Math.cos(a), RR * Math.sin(a))) } s.quadraticCurveTo(...q(zi + .2, H), ...q(zi + 1.6, H)); s.lineTo(...q(F, H)); s.lineTo(...q(F, F)) }
    else if (w.slip && sx < 0 && sz < 0) { const k = g * .42; s.moveTo(-H, -F); s.lineTo(-H, -17 - k); s.quadraticCurveTo(-H - .3, -13 - k, -7 - g * .7, -10.6 - g * .7); s.lineTo(-10.6 - g * .7, -7 - g * .7); s.quadraticCurveTo(-13 - k, -H - .3, -17 - k, -H); s.lineTo(-F, -H); s.lineTo(-F, -F) }
    else { s.moveTo(...q(H, F)); s.lineTo(...q(H, H + r)); s.quadraticCurveTo(...q(H, H), ...q(H + r, H)); s.lineTo(...q(F, H)); s.lineTo(...q(F, F)) }
    B.push(s)
  }
  const rect = (x0, z0, x1, z1) => { const s = new THREE.Shape(); s.moveTo(x0, z0); s.lineTo(x1, z0); s.lineTo(x1, z1); s.lineTo(x0, z1); B.push(s) }
  if (lay === 'cross' || lay === 'roundabout') { quad(1, 1); quad(-1, 1); quad(1, -1); quad(-1, -1) }
  else if (lay === 'tee') { rect(-F, H, F, F); quad(1, -1); quad(-1, -1) }
  else if (lay === 'tee-left') { rect(H, -F, F, F); quad(-1, 1); quad(-1, -1) }
  else if (lay === 'tee-right') { rect(-F, -F, -H, F); quad(1, 1); quad(1, -1) }
  else {
    rect(H, -F, F, F)
    if (w.freeway) { const s = new THREE.Shape(), a = G.HW; s.moveTo(-F, -F); s.lineTo(-H, -F); s.lineTo(-H, 1); s.quadraticCurveTo(-H - .4, 5, -a - 3.8 - g, 13); s.quadraticCurveTo(-a - 6 - g, 26, -a - 12 - g, 46); s.lineTo(-a - 44 - g, 130); s.lineTo(-F, 130); B.push(s); const t = new THREE.Shape(); t.moveTo(-H, 22 + g * 3); t.lineTo(-H, F); t.lineTo(-a - 53 + g, F); t.lineTo(-a - 8 + g, 47); t.quadraticCurveTo(-a - 3 + g, 34, -H - .5, 22 + g * 3); B.push(t) } else rect(-F, -F, -H, F)
  }
  return B
}
const up = (geo, y) => geo.rotateX(-PI / 2).translate(0, y, 0) // a shape drawn in (east, north) laid flat
function ground(m, st) {
  const { w, G } = m, T = textures(), rural = !!(w.gravel || w.freeway || w.layout === 'railway' || (K.straightish(w) && !w.houses && !w.schoolzone && !w.crossing && !w.warn === true && !w.roadworks && !w.yellowline && !w.keepclear)), out = []
  st.rural = rural; st.landY = rural ? .03 : .15; const H = G.HW
  const tex = (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: .95, ...o })
  const wet = w.rain ? { roughness: .32, metalness: .1, envMapIntensity: 1.1, color: '#8A909B' } : {}
  const road = new THREE.Mesh(up(new THREE.PlaneGeometry(F * 2, F * 2), 0), tex(T.road, wet)); const uv = road.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * F * 2, uv.getY(i) * F * 2); road.receiveShadow = true; out.push(road)
  const flat = (shapes, y, mt) => { const q = new THREE.Mesh(up(mergeGeometries(shapes.map((s) => new THREE.ShapeGeometry(s, 10))), y), mt); q.receiveShadow = true; out.push(q); return q }
  if (rural) { if (w.gravel) flat(blocks(m, 0), .012, tex(T.gravel)); flat(blocks(m, w.gravel ? 2.4 : .25), .03, tex(T.grass)) }
  else {
    const kerb = new THREE.Mesh(up(mergeGeometries(blocks(m, 0).map((s) => new THREE.ExtrudeGeometry(s, { depth: .15, bevelEnabled: true, bevelThickness: .025, bevelSize: .03, bevelOffset: -.03, bevelSegments: 2, curveSegments: 10 }))), -.025), mat('#C9CCD2', { roughness: .9 })); kerb.receiveShadow = true; out.push(kerb)
    flat(blocks(m, .3), .153, tex(T.grass)); flat(blocks(m, 1.5), .157, tex(T.path)); flat(blocks(m, 3.1), .161, tex(T.grass))
  }
  if (w.slip) { const s = new THREE.Shape(); s.moveTo(-4, -7.4); s.quadraticCurveTo(-4, -4, -7.4, -4); s.quadraticCurveTo(-5.2, -5.2, -4, -7.4); const i = new THREE.Mesh(up(new THREE.ExtrudeGeometry(s, { depth: .15, bevelEnabled: false }), 0), mat('#C9CCD2')); i.receiveShadow = true; out.push(i) }
  if (w.layout === 'roundabout') { const r = G.RR - 5; out.push(mesh(cyl(r, r + .06, .17, 48), mat('#C9CCD2'), 0, .085, 0, { cast: false })); const top = new THREE.Mesh(up(new THREE.CircleGeometry(r - .35, 48), .175), tex(T.grass)); top.geometry.attributes.uv.needsUpdate = true; top.receiveShadow = true; out.push(top); const r2 = rnd(5); for (let i = 0; i < 26; i++) { const a = r2() * 6.3, d = Math.sqrt(r2()) * (r - 1.1), s = .28 + r2() * .42; out.push(mesh(ball(1, 12), mat(['#5F8E4B', '#7BA056', '#4F7F47', '#B65C8E', '#8E9F52'][i % 5]), Math.cos(a) * d, .17 + s * .4, Math.sin(a) * d)); out.at(-1).scale.set(s, s * .8, s) } }
  // Everything painted on the road
  const P = { w: [], y: [], g: [], h: [] }, quad = (k, a, b, c, d) => { const v = [a, b, c, a, c, d]; const n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); (n > 0 ? v : [a, c, b, a, d, c]).forEach((p) => P[k].push(p[0], .014, -p[1])) }
  const rect = (k, x0, z0, x1, z1) => quad(k, [x0, z0], [x1, z0], [x1, z1], [x0, z1]), tri = (k, a, b, c) => quad(k, a, b, c, c)
  const lineZ = (x, z0, z1, hw = .065, k = 'w') => rect(k, x - hw, Math.min(z0, z1), x + hw, Math.max(z0, z1)), dashZ = (x, z0, z1, hw = .065, on = 3, off = 3) => { const a = Math.min(z0, z1), b = Math.max(z0, z1); for (let z = z1 < 0 || z0 < 0 && z1 <= 0 ? b : a; z1 < 0 || z0 < 0 && z1 <= 0 ? z > a : z < b;) { const d = z1 < 0 || z0 < 0 && z1 <= 0 ? -1 : 1, e = clamp(z + d * on, a, b); lineZ(x, z, e, hw); z = e + d * off } }, dashX = (z, x0, x1, hw = .065) => { const d = Math.sign(x1 - x0); for (let x = x0; d > 0 ? x < x1 : x > x1; x += d * 6) rect('w', Math.min(x, x + d * 3), z - hw, Math.max(x, x + d * 3), z + hw) }
  const lay = w.layout, E = lay === 'roundabout' ? G.RR + .4 : H + 1.1, far = 150, runs = K.straightish(w) ? [[-far, far]] : lay === 'tee' ? [[-E, -far]] : [[-E, -far], [E, far]], cen = w.centre || 'broken'
  runs.forEach(([a, b]) => {
    if (cen === 'double') { lineZ(-.13, a, b); lineZ(.13, a, b) } else if (cen === 'single') lineZ(0, a, b, .075); else if (cen === 'combo-broken-yours') { lineZ(.13, a, b); dashZ(-.13, a, b) } else if (cen === 'combo-cont-yours') { lineZ(-.13, a, b); dashZ(.13, a, b) } else dashZ(0, a, b, .07);
    [-1, 1].forEach((d) => { if (rural) { if (!(w.freeway && d < 0)) lineZ(d * (H - .28), a, b, .06); else { lineZ(-H + .28, a, 1, .06); lineZ(-H + .28, 24, b, .06); dashZ(-H + .28, 2, 23, .06, 1, 1) } } if (G.multi) dashZ(d * 3.5, a, b, .06, 2.4, 4.2) })
  })
  if (['cross', 'tee', 'tee-left', 'roundabout'].includes(lay)) dashX(0, -E, -far); if (['cross', 'tee', 'tee-right', 'roundabout'].includes(lay)) dashX(0, E, far)
  const sz = K.straightish(w) ? -2 : -H - .7
  if (w.control === 'stop' || w.crossing === 'children' || w.control === 'signals') rect('w', -H + (w.bikelane ? 2 : .25), sz - .2, -.2, sz + .2)
  if (w.control === 'signals' && lay === 'cross') { rect('w', .2, H + .5, H - .25, H + .9); rect('w', -H - .9, .2, -H - .5, H - .25); rect('w', H + .5, -H + .25, H + .9, -.2) }
  if (w.control === 'giveway') for (let x = -H + .25; x < -.5; x += .95) rect('w', x, sz - .18, x + .6, sz + .18)
  if (lay === 'tee' || (lay === 'tee-left' && !w.bikelane)) { /* the side road gives way */ if (lay === 'tee-left') for (let z = .3; z < H - .5; z += .95) rect('w', -H - .9, z, -H - .55, z + .6) }
  if (lay === 'roundabout') { for (let q = 0; q < 4; q++) for (let i = 0; i < Math.floor((H - .4) / .95); i++) { const x = -H + .35 + i * .95, z = -Math.sqrt(G.RR * G.RR - x * x) - .15, rot = ([a, b]) => { for (let k = 0; k < q; k++) [a, b] = [-b, a]; return [a, b] }; quad('w', ...[[x, z - .17], [x + .6, z - .17], [x + .6, z + .17], [x, z + .17]].map(rot)) } if (G.multi) for (let i = 0; i < 30; i++) { const a = i / 30 * 2 * PI, b = a + .11; quad('w', ...[[a, 8.43], [b, 8.43], [b, 8.57], [a, 8.57]].map(([q, r]) => [Math.cos(q) * r, Math.sin(q) * r])) } [-.9, PI - .9].forEach((q) => { const r = G.multi ? 6.6 : 6.5; for (let i = 0; i < 6; i++) { const a = q + i * .06, b = a + .062; quad('w', ...[[a, r - .09], [b, r - .09], [b, r + .09], [a, r + .09]].map(([k, v]) => [Math.cos(k) * v, Math.sin(k) * v])) } const e = q, c = Math.cos(e), s = Math.sin(e); tri('w', [c * (r - .4), s * (r - .4)], [c * (r + .4), s * (r + .4)], [Math.cos(e - .13) * r, Math.sin(e - .13) * r]) }) }
  if (w.bikelane) { rect('g', -H, -far, -H + 2, -E); rect('g', -H, E, -H + 2, far); lineZ(-H + 2, -E, -far, .06); lineZ(-H + 2, E, far, .06); for (let z = -E; z > -E - 5; z -= 1.4) rect('g', -H + .1, z - .7, -H + 2, z); for (let z = -3; z < 4; z += 1.5) rect('g', -H, z, -H + 2, z + .8) }
  if (w.yellowline) lineZ(-H + .28, -far, far, .075, 'y')
  if (w.arrows === 'right') for (const z0 of [-7.4, -19]) { const x = G.YL; rect('w', x - .1, z0 - 2.6, x + .1, z0); rect('w', x - .1, z0 - .2, x + .75, z0); tri('w', [x + .7, z0 - .55], [x + 1.35, z0 - .1], [x + .7, z0 + .35]) }
  if (w.crossing) { const n = 7, s = (2 * H - .7) / n; for (let i = 0; i < n; i++) rect(w.crossing === 'children' ? 'w' : 'w', -H + .35 + i * s, -.2, -H + .35 + i * s + s * .56, 3.8) }
  if (w.keepclear) { [-3.5, 3.5].forEach((z) => rect('w', -H + .25, z - .1, -.25, z + .1)) }
  if (lay === 'railway') { for (let i = -9; i < 10; i++) for (const d of [-1, 1]) { const x = i * .95, c = (v) => clamp(v, -H, H); const a = [], cut = (z) => x + d * (z - 1.3) * .8; for (let z = -2.4; z < 5; z += .5) { const x0 = cut(z), x1 = cut(z + .5); if (Math.abs(x0) < H - .1 && Math.abs(x1) < H - .1) quad('y', [x0 - .06, z], [x0 + .06, z], [x1 + .06, z + .5], [x1 - .06, z + .5]) } } if (w.boom !== 'none') rect('w', -H + .25, -3.3, -.2, -2.95) }
  const paintOn = { w: '#F3F4F2', y: '#F5B82E', g: '#3F9A78' }; Object.entries(paintOn).forEach(([k, c]) => { if (!P[k].length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P[k], 3)); g.computeVertexNormals(); const q = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: .75, polygonOffset: true, polygonOffsetFactor: k === 'g' ? -1 : -3, polygonOffsetUnits: k === 'g' ? -1 : -3 })); q.receiveShadow = true; q.renderOrder = k === 'g' ? 0 : 1; out.push(q) })
  if (w.keepclear) out.push(mesh(new THREE.PlaneGeometry(H - .7, 6.2), new THREE.MeshStandardMaterial({ transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -3, map: canvasTex(256, 512, (c) => { c.fillStyle = '#F3F4F2'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 88px Gabarito, sans-serif'; [['KEEP', 120], ['CLEAR', 392]].forEach(([s, y]) => { c.save(); c.translate(128, y); c.scale(1, 2.6); c.fillText(s, 0, 4); c.restore() }) }) }), -H / 2, .016, 0, { rx: -PI / 2, cast: false }))
  // Water, rails
  if (w.flood) { const q = mesh(new THREE.PlaneGeometry(200, 10), new THREE.MeshStandardMaterial({ color: '#5F7C80', roughness: .07, metalness: .25, transparent: true, opacity: .9, normalMap: textures().ripple, normalScale: new THREE.Vector2(.35, .35), envMapIntensity: 1.6 }), 0, .06, -2.5, { rx: -PI / 2, cast: false }); const u = q.geometry.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * 200, u.getY(i) * 10); st.water = q; out.push(q) }
  if (lay === 'railway') {
    const bal = new THREE.Mesh(up(new THREE.PlaneGeometry(2 * F, 4.6), .045), tex(T.ballast)); const u = bal.geometry.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * 2 * F, u.getY(i) * 4.6); bal.position.z = -1.3; bal.receiveShadow = true
    const deck = mesh(new THREE.BoxGeometry(2 * H + .8, .05, 3.4), mat('#565A63'), 0, .055, -1.3, { cast: false }), slab = []; for (let x = -150; x < 150; x += .75) if (Math.abs(x) > H + .7) slab.push(new THREE.BoxGeometry(.26, .12, 2.6).translate(x, .07, -1.3))
    out.push(bal, mesh(mergeGeometries(slab), mat('#6E655C')), deck, ...[.58, 2.02].flatMap((z) => [mesh(new THREE.BoxGeometry(2 * F, .12, .07), mat('#B9C2D0', { metalness: .85, roughness: .28 }), 0, .15 - .02, -z)]))
  }
  return out
}

/* ---- the neighbourhood -------------------------------------------------- */
const leaf = (seed, spread) => cached('leaf' + seed, () => { const r = rnd(seed), parts = []; for (let i = 0; i < 7; i++) { const s = .75 + r() * .75, a = r() * 6.3, d = i ? .55 + r() * spread : 0; let g = new THREE.IcosahedronGeometry(s, 3); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const v = new THREE.Vector3().fromBufferAttribute(p, k), q = 1 + .08 * Math.sin(v.x * 7 + seed) * Math.cos(v.y * 6 + i) + .05 * Math.sin(v.z * 11 + i * 2); p.setXYZ(k, v.x * q, v.y * q * .82, v.z * q) } g.translate(Math.cos(a) * d, (r() - .35) * 1.3, Math.sin(a) * d); parts.push(g) } const g = mergeGeometries(parts); g.computeVertexNormals(); const p = g.attributes.position, c = new Float32Array(p.count * 3), nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { const v = clamp(.52 + p.getY(i) * .2 + nn.getY(i) * .2, .3, 1.12); c.set([v, v, v * .92], i * 3) } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g })
function trees(list) {
  const kinds = [0, 1, 2], out = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), cols = ['#6F9C4C', '#5C8C48', '#87A95A', '#4F7F47', '#7C9A5E']
  kinds.forEach((k) => { const L = list.filter((t) => t[3] === k); if (!L.length) return; const c = new THREE.InstancedMesh(leaf(k + 3, [1.5, 1, 1.9][k]), cached('leafm', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, envMapIntensity: .6 })), L.length), t = new THREE.InstancedMesh(cached('trunk', () => mergeGeometries([new THREE.CylinderGeometry(.1, .17, 1, 9).translate(0, .5, 0), new THREE.CylinderGeometry(.05, .09, .5, 7).rotateZ(.7).translate(-.2, 1, 0), new THREE.CylinderGeometry(.05, .09, .5, 7).rotateZ(-.6).rotateY(1).translate(.13, 1, .1)])), mat('#B9A48F', { roughness: .95 }), L.length); L.forEach(([x, z, s, , y0], i) => { const h = s * (k === 1 ? 2.1 : 2.6); Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 2.4 + k); M.compose(new THREE.Vector3(x, y0 + h + s * .8, -z), Q, new THREE.Vector3(s * 1.15, s * 1.1, s * 1.15)); c.setMatrixAt(i, M); c.setColorAt(i, new THREE.Color(cols[(i * 7 + k) % 5])); M.compose(new THREE.Vector3(x, y0 - .05, -z), Q, new THREE.Vector3(s, h + s * .3, s)); t.setMatrixAt(i, M) }); c.castShadow = t.castShadow = true; c.receiveShadow = true; out.push(c, t) })
  return out
}
function house(k, lit) {
  const T = textures(), g = new THREE.Group(), r = rnd(k + 2), W = 11 + r() * 2, D = 9, wall = k % 3 === 1 ? mat('#EFE6D6') : k % 3 === 2 ? mat('#D9DEE3') : cached('brk', () => new THREE.MeshStandardMaterial({ map: T.brick, roughness: .95 })), roofC = ['#A4543F', '#59647F', '#6C4B45', '#3F4A5E'][k % 4], roof = cached('rf' + roofC, () => new THREE.MeshStandardMaterial({ map: T.tile, color: roofC, roughness: .8, side: THREE.DoubleSide })), trim = mat('#F6F4EF'), win = lit ? cached('winl', () => new THREE.MeshStandardMaterial({ color: '#2B2A33', emissive: '#FFC873', emissiveIntensity: 1.5 })) : glass
  const wg = new THREE.BoxGeometry(W, 2.7, D), uv = wg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * W, uv.getY(i) * 2.7); g.add(mesh(wg, wall, 0, 1.35, 0))
  const hip = (w, d, h, x, y, z) => { const a = w / 2, b = d / 2, q = Math.max(.3, a - b), V = [[-a, 0, b], [a, 0, b], [q, h, 0], [-q, h, 0], [a, 0, -b], [-a, 0, -b]], f = [[0, 1, 2], [0, 2, 3], [4, 5, 3], [4, 3, 2], [1, 4, 2], [5, 0, 3]], p = [], u = []; f.forEach((t) => t.forEach((i) => { p.push(...V[i]); u.push(Math.abs(V[t[0]][2] - V[t[1]][2]) < .1 ? V[i][0] : V[i][2], Math.abs(V[t[0]][2] - V[t[1]][2]) < .1 ? Math.abs(V[i][2]) * 1.15 : Math.abs(V[i][0]) * 1.15) })); const n = new THREE.BufferGeometry(); n.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); n.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); n.computeVertexNormals(); return mesh(n, roof, x, y, z) }
  g.add(hip(W + 1.2, D + 1.2, 2.5, 0, 2.66, 0), mesh(new THREE.BoxGeometry(W + 1.25, .14, D + 1.25), trim, 0, 2.64, 0), mesh(new THREE.BoxGeometry(4.4, 2.6, 2.2), wall === mat('#EFE6D6') ? wall : trim, W / 2 - 2.4, 1.3, D / 2 + .9), hip(5.2, 3.6, 1.2, W / 2 - 2.4, 2.62, D / 2 + .7), mesh(rbox(3.4, 2.05, .06, .02), mat(['#7E8AA5', '#5B4A44', '#8E9A92'][k % 3], { roughness: .6 }), W / 2 - 2.4, 1.06, D / 2 + 2.02))
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.BoxGeometry(3.36, .02, .02), mat('#3C4258'), W / 2 - 2.4, .5 + i * .42, D / 2 + 2.06, { cast: false }))
  const window3 = (x, w) => g.add(mesh(new THREE.BoxGeometry(w + .16, 1.36, .08), trim, x, 1.5, D / 2 + .02), mesh(new THREE.BoxGeometry(w, 1.2, .06), win, x, 1.5, D / 2 + .05), mesh(new THREE.BoxGeometry(.05, 1.2, .08), trim, x, 1.5, D / 2 + .06)); window3(-W / 2 + 1.7, 2); g.add(mesh(rbox(.95, 2.1, .08, .02), mat(['#8E3F7A', '#2F6F9E', '#B4604C', '#3E7D6B'][k % 4], { roughness: .5 }), -W / 2 + 4.1, 1.05, D / 2 + .03), mesh(new THREE.BoxGeometry(2.2, .12, 1.4), mat('#C9CCD2'), -W / 2 + 4.1, .06, D / 2 + .7))
  for (let i = 0; i < 6; i++) g.add(mesh(ball(.42 + r() * .25, 10), mat(['#5F8E4B', '#7BA056', '#4F7F47'][i % 3]), -W / 2 + .6 + i * .75 + (i > 3 ? 1.6 : 0), .3, D / 2 + .55 + r() * .4))
  g.add(mesh(new THREE.BoxGeometry(3.3, .04, 6.6), mat('#B8B3AB'), W / 2 - 2.4, .02, D / 2 + 5.3, { cast: false })); return g
}
function streetLight(d, y) { const g = new THREE.Group(), p = mat('#9AA3B2', { metalness: .5, roughness: .5 }); g.add(bar([0, 0, 0], [0, 7.4, 0], .09, p, .055), bar([0, 7.4, 0], [d * 2, 7.75, 0], .045, p), mesh(rbox(.7, .09, .24, .03), p, d * 2.2, 7.74, 0)); g.position.y = y; return g }

const signTex = new Map(), signMat = (kind, text) => { const k = kind + (text || ''); if (!signTex.has(k)) signTex.set(k, new THREE.MeshStandardMaterial({ transparent: true, alphaTest: .4, roughness: .45, side: THREE.FrontSide, emissiveIntensity: .16, emissive: '#ffffff', map: null })); const m = signTex.get(k); if (!m.map) { m.map = canvasTex(512, 512, (c) => { c.translate(256, 256); K.signFace(c, kind, kind === 'text' || kind === 'work' || kind === 'flag' || kind === 'exit' ? 180 : 262, text) }); m.emissiveMap = m.map } return m }
function sign([x, z, kind, text], y0) {
  const g = new THREE.Group(), wide = ['text', 'work', 'flag', 'exit'].includes(kind), s = wide ? 2.5 : 1.55, y = kind === 'school' ? 2.45 : text && text.split('|').length > 3 ? 1.75 : wide ? 2.5 : 2.35
  g.add(mesh(cyl(.035, .035, y + .3, 10), mat('#AEB6C4', { metalness: .6, roughness: .4 }), 0, (y + .3) / 2, 0), mesh(new THREE.PlaneGeometry(s, s), signMat(kind, text), 0, y, .05, { cast: false })); const b = mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshStandardMaterial({ color: '#8D95A5', alphaMap: null, map: signMat(kind, text).map, transparent: true, alphaTest: .4, metalness: .3 }), 0, y, -.04, { ry: PI }); b.material.onBeforeCompile = (q) => { q.fragmentShader = q.fragmentShader.replace('#include <map_fragment>', 'vec4 sampledDiffuseColor = texture2D( map, vMapUv ); diffuseColor.a *= sampledDiffuseColor.a;') }; g.add(b); g.position.set(x, y0, -z); return g
}
function signal(x, z, y0, face, arrow) {
  const g = new THREE.Group(), lamps = {}, pole = mat('#4A5163', { metalness: .4, roughness: .5 }), lampG = cyl(.115, .115, .05, 24), visor = cached('visor', () => new THREE.CylinderGeometry(.135, .135, .2, 20, 1, true, PI * .5, PI * 1).rotateX(PI / 2).rotateZ(-PI / 2))
  g.add(mesh(cyl(.06, .075, 3.4, 12), pole, 0, 1.7, 0)); const head = new THREE.Group(); head.position.set(0, 3.55, .1); g.add(head); head.add(mesh(rbox(.62, 1.42, .05, .02), mat('#F5F6F8', { roughness: .6 }), 0, 0, -.08), mesh(rbox(.56, 1.36, .06, .02), black, 0, 0, -.06), mesh(rbox(.34, 1.12, .2, .05), black, 0, 0, .02))
  const add = (id, c, px, py, pic) => { const m = A.on && new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0, roughness: .4 }); const l = pic ? new THREE.Mesh(new THREE.CircleGeometry(.125, 24), m) : mesh(lampG, m, px, py, .125, { rx: PI / 2, cast: false }); if (pic) { l.position.set(px, py, .14); m.map = m.emissiveMap = canvasTex(64, 64, (q) => { q.fillStyle = '#0c0f1c'; q.fillRect(0, 0, 64, 64); q.fillStyle = '#fff'; q.translate(32, 32); if (pic === 'left') q.scale(-1, 1); q.beginPath(); q.moveTo(26, 0); q.lineTo(2, -22); q.lineTo(2, -7); q.lineTo(-24, -7); q.lineTo(-24, 7); q.lineTo(2, 7); q.lineTo(2, 22); q.fill() }) } head.add(l); const v = mesh(visor, mat('#11131F', { side: THREE.DoubleSide }), px, py, .2, { cast: false }); head.add(v); const gl = glow(c, .95); gl.position.set(px, py, .3); gl.visible = false; head.add(gl); lamps[id] = { m, gl, c } }
  add('red', '#FF2D3D', 0, .37); add('amber', '#FFAE1A', 0, 0); add('green', '#22E07A', 0, -.37)
  if (arrow) { const L = /^left/.test(arrow), gr = /green$/.test(arrow), px = L ? -.42 : .42, py = gr ? -.37 : .37; head.add(mesh(rbox(.36, .4, .2, .05), black, px, py, .02)); add('arrow', gr ? '#22E07A' : '#FF2D3D', px, py, L ? 'left' : 'right') }
  g.position.set(x, y0, -z); g.rotation.y = face; g.set = (s) => Object.entries(lamps).forEach(([k, l]) => { const v = s[k]; l.m.emissiveIntensity = v ? 2.6 : 0; l.m.color.set(v ? l.c : '#23283A'); l.gl.visible = !!v }); return g
}

/* ---- put a scene together ----------------------------------------------- */
function dispose(o) { o.traverse((q) => { if (q.isInstancedMesh) q.dispose() }) }
function build(sc, dim) {
  const w = sc.world, G = K.geom(w), m = { w, G, flags: w.flags }, look = w.fog ? (dim ? 'nightfog' : 'fog') : w.night ? 'night' : w.rain ? 'rain' : w.dusk || dim ? 'dusk' : 'day', key = sc.id + look
  if (S && S.key === key) return S
  if (S) { scene.remove(S.root); dispose(S.root) }
  const root = new THREE.Group(), st = { key, sc, w, G, root, look, L: applyLook(look), night: look === 'night' || look === 'nightfog', dusky: look === 'dusk' }; S = st; scene.add(root)
  root.add(...ground(m, st)); const H = G.HW, y0 = st.landY, lights = st.night || st.dusky || w.rain || w.fog
  const land = (x, z, r) => { const s = K.straightish(w); if (Math.abs(x) < H + r + (w.gravel ? 2.4 : 0)) return false; if (w.freeway && x < 0 && x > -H - 13 - Math.max(0, z) * .4) return false; if (w.layout === 'railway' && Math.abs(z - 1.3) < r + 3) return false; if (w.layout === 'roundabout' && Math.hypot(x, z) < G.RR + r + 1) return false; if (w.slip && x < 0 && z < 0 && x + z > -22 - r) return false; const side = { cross: 1, roundabout: 1, tee: 1, 'tee-left': x < 0, 'tee-right': x > 0 }[w.layout]; return s || !side || Math.abs(z) > H + r }
  // Houses along the road, then trees wherever there is room
  const built = !st.rural && !w.freeway, solid = []
  if (built) { let n = 0; const place = (x, z, ry) => { if (!land(x, z, 8.6)) return; if (solid.some(([a, b]) => Math.hypot(a - x, b - z) < 15.5)) return; const h = house(n++, lights); h.position.set(x, y0, -z); h.rotation.y = ry; root.add(h); solid.push([x, z, 8.4]) }; const sx = H + 13.5; for (const z of [16, 33, 50, 68, 88, -10, -28]) { place(-sx, z, PI / 2); place(sx, z + 5, -PI / 2) } if (!K.straightish(w)) for (const x of [28, 46, 66, 88]) { for (const d of [-1, 1]) { place(d * x, sx, 0); place(d * x, -sx, PI) } } if (w.layout === 'tee') for (const x of [-9, 8]) place(x, sx + 1, 0) }
  if (w.schoolzone) { const g = new THREE.Group(); g.add(mesh((() => { const q = new THREE.BoxGeometry(26, 4, 9), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 26, u.getY(i) * 4); return q })(), cached('brk', () => new THREE.MeshStandardMaterial({ map: textures().brick, roughness: .95 })), 0, 2, 0), mesh(box(27, .3, 10), mat('#3C6E9E'), 0, 4.1, 0)); for (let i = 0; i < 8; i++) g.add(mesh(box(2.2, 1.5, .1), glass, -11 + i * 3.1, 2.2, 4.52)); g.position.set(-30, y0, -14); g.rotation.y = PI / 2; if (land(-30, 14, 8)) root.children.filter((c) => c.position.x < -10 && c.position.z < 0 && c.position.z > -40 && c.type === 'Group').forEach((c) => root.remove(c)); root.add(g); for (let z = 2; z < 27; z += 1.2) root.add(mesh(box(.05, 1.1, .05), mat('#4F7F6B'), -H - 4.4, y0 + .55, -z)); root.add(mesh(box(.05, .06, 26), mat('#4F7F6B'), -H - 4.4, y0 + 1.05, -14.4), mesh(box(.05, .06, 26), mat('#4F7F6B'), -H - 4.4, y0 + .3, -14.4)) }
  const r = rnd((sc.id.length * 7 + sc.id.charCodeAt(0)) % 90 + 1), T = [], tryT = (x, z, s, k) => { const rad = s * 1.9; if (!land(x, z, rad + .3)) return; if (solid.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + rad * .6) || T.some((t) => Math.hypot(t[0] - x, t[1] - z) < (t[2] + s) * 1.35)) return; if ((w.cars || []).length && Math.abs(z) < 9 && Math.abs(x) < 20 && !K.straightish(w)) return; T.push([x, z, s, k, y0]) }
  for (let z = -40; z < 150; z += built ? 17 : 11) for (const d of [-1, 1]) tryT(d * (H + (built ? 2.4 : 6 + r() * 5)) + (built ? 0 : 0), z + (built ? 7 : r() * 6), built ? .82 + r() * .3 : 1.1 + r() * .9, (r() * 3) | 0)
  if (!K.straightish(w)) for (let x = 24; x < 110; x += 15) for (const d of [-1, 1]) for (const e of [-1, 1]) tryT(d * x, e * (H + 2.6), .85 + r() * .3, (r() * 3) | 0)
  for (let i = 0; i < (built ? 90 : 170); i++) { const a = r() * 6.3, q = 24 + r() * 120; tryT(Math.cos(a) * q, Math.sin(a) * q + 25, 1.1 + r() * 1.3, (r() * 3) | 0) }
  root.add(...trees(T))
  if (!built) { const B = [[], []]; for (let i = 0; i < 90; i++) { const x = (r() - .5) * 80, z = r() * 110 - 24, s = .3 + r() * .55; if (land(x, z, s + 1)) B[i % 2].push(new THREE.IcosahedronGeometry(s, 1).scale(1.25, .75, 1.1).translate(x, y0 + s * .4, -z)) } B.forEach((b, i) => b.length && root.add(mesh(mergeGeometries(b), mat(i ? '#8C9A63' : '#6F8A58')))) }
  // Hills at the edge of the world
  const hill = (rad, h, c, ph) => { const p = [], ix = [], n = 90; for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, y = h * (.5 + .3 * Math.sin(a * 5 + ph) + .2 * Math.sin(a * 11 + ph * 2)); p.push(Math.cos(a) * rad, -4, Math.sin(a) * rad, Math.cos(a) * rad * 1.05, y, Math.sin(a) * rad * 1.05); if (i < n) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, fog: false })) }
  if (!w.fog) root.add(hill(330, 34, st.L.hill[0], 1), hill(290, 19, st.L.hill[1], 4))
  if (built || w.schoolzone) for (let i = 0; i < 6; i++) { const z = -26 + i * 31, d = i % 2 ? 1 : -1, x = d * (H + .8); if (!land(x, z, .2)) continue; const l = streetLight(-d, y0); l.position.x = x; l.position.z = -z; root.add(l); if (lights) { const g = glow('#FFDDA0', 3.4); g.position.set(x - d * 2.2, y0 + 7.6, -z); root.add(g); if (st.night && i < 4) { const p = new THREE.SpotLight('#FFD79A', 160, 22, 1.05, .8, 1.6); p.position.set(x - d * 2.2, 7.6, -z); p.target.position.set(x - d * 2.6, 0, -z); root.add(p, p.target) } } }
  // Signs, lights, gates
  K.signsFor(m).forEach((s) => { const q = sign(s, w.layout === 'railway' || !land(s[0], s[1], 0) ? Math.min(y0, .03) : y0); if (s[2] === 'flag') (st.flags = st.flags || []).push(q); (st.signs = st.signs || []).push(q); root.add(q) })
  if (w.signals) { const far = K.straightish(w); st.sig = (far ? [[-H - .9, -2.4, 0], [H + .9, 4.8, 0]] : [[-H - .9, -H - .9, 0], [H + 1, H + 1, 0], [-H - 1, H + 1, 0]]).map(([x, z, f]) => signal(x, z, y0, f, w.signals.arrow)); root.add(...st.sig, ...(st.sigSide || [])) }
  if (w.layout === 'railway') {
    st.gates = []; if (w.boom !== 'none') [[-H - .8, -3.2, 1], [H + .8, 5.8, -1]].forEach(([x, z, d]) => { const g = new THREE.Group(), p = new THREE.Group(); g.add(mesh(cyl(.07, .09, 3, 12), mat('#E8ECF2'), 0, 1.5, 0), mesh(rbox(.4, .9, .4, .05), mat('#C9D2E2', { metalness: .4 }), 0, .55, .25)); for (let i = 0; i < 8; i++) p.add(mesh(box((H + .5) / 8, .13, .05), mat(i % 2 ? '#F5F6F8' : '#D32338', { roughness: .5 }), d * (.35 + (i + .5) * (H + .5) / 8), 0, 0)); p.position.set(0, 1.05, .25); g.add(p); const l = [-.3, .3].map((q) => { const b = mesh(cyl(.13, .13, .06, 20), new THREE.MeshStandardMaterial({ color: '#4A1018', emissive: '#FF1F33', emissiveIntensity: 0 }), q, 2.35, d * .08, { rx: PI / 2 }), k = glow('#FF2036', 1.6); k.position.set(q, 2.35, d * .16); g.add(mesh(cyl(.21, .21, .03, 20), black, q, 2.35, d * .03, { rx: PI / 2 }), b, k); return [b, k] }); g.position.set(x, .03, -z); root.add(g); st.gates.push({ p, l, d }) })
    st.train = [A.train(), A.train()]; st.train.forEach((t) => { t.visible = false; root.add(t) })
  }
  if (w.hydrant) root.add(group(mesh(cyl(.13, .15, .6, 14), mat('#D32338', { roughness: .5 }), 0, .3, 0), mesh(ball(.14), mat('#F4D35E'), 0, .62, 0), mesh(cyl(.06, .06, .42, 10), mat('#F4D35E'), 0, .42, 0, { rz: PI / 2 })).translateX(-H - .9).translateY(y0).translateZ(-4))
  if (w.roadworks) { for (let i = 0; i < 9; i++) { const c = group(mesh(cyl(.03, .2, .68, 16), mat('#FF6A1F', { roughness: .5 }), 0, .38, 0), mesh(cyl(.105, .14, .15, 16), mat('#F6F7F9'), 0, .42, 0), mesh(box(.42, .05, .42), mat('#22263A'), 0, .025, 0)); c.position.set(-H + .55 + Math.min(i, 3) * .12, 0, -(4 + i * 3)); root.add(c) } root.add(mesh(cached('dirt', () => new THREE.ConeGeometry(1.9, 1.2, 18)), mat('#A98662'), -H - 3.6, y0 + .5, -15)) }
  if (w.powerline) { const wood = mat('#8A6E52'); root.add(bar([-H - 2.4, 0, -13], [-H + .9, 1.4, -3.6], .17, wood, .13), bar([-H + .1, 1.0, -4.9], [-H + 1.3, 1.5, -2.6], .07, wood)); const c = new THREE.CatmullRomCurve3([[-H + .9, 1.45, -3.6], [-1.6, .25, -2.2], [-.2, .06, -3.4], [1.4, .06, -1.8], [H + 1.2, .08, -3]].map((q) => new THREE.Vector3(...q))); root.add(mesh(new THREE.TubeGeometry(c, 60, .035, 8), black)); const g = [glow('#BFE4FF', 2.6), glow('#FFFFFF', 1)]; g.forEach((q) => { q.position.set(H + .9, .3, -3); root.add(q) }); st.spark = g }
  // Everyone else
  const spec = (c, i) => { const col = K.col(c.color); switch (c.type) { case 'bus': return A.bus(signMat('giveway')); case 'truck': return A.truck(); case 'ambulance': return A.ambulance(); case 'police': return A.car('#F4F6FA', 'sedan', { police: true }); case 'bike': return A.cyclist(false, i % 2); case 'moto': return A.cyclist(true); default: return A.car(col, c.type === 'breakdown' ? 'suv' : ['hatch', 'sedan', 'suv'][(col.charCodeAt(1) + i) % 3]) } }
  st.cars = (w.cars || []).map((c, i) => { const q = spec(c, i); root.add(q); q.userData.c = c; return q })
  st.peds = (w.peds || []).map((p, i) => { const kid = p.leg === 'emerge' || (w.crossing === 'children') || w.schoolzone, q = A.person({ n: i * 2 + sc.id.length, size: kid ? .74 : 1, bag: kid || i % 2 }); root.add(q); return q })
  const put = (o, x, z, y, ry = 0) => { o.position.set(x, y, -z); o.rotation.y = ry; root.add(o); return o }
  if (w.officer) put(A.person({ n: 1, top: '#24429B', legs: '#16245A', hat: 'police', vest: '#E9FF4D', pose: 'stop', sleeves: true }), 1.2, 1.2, 0, PI)
  if (w.worker) put(A.person({ n: 2, top: '#FF7A2F', legs: '#2B3A78', hat: 'hard', vest: '#FF7A2F', sleeves: true }), -H - 1.4, 6, y0, PI * .8)
  if (w.controller) { put(A.person({ n: 3, top: '#FF7A2F', legs: '#2B3A78', hat: 'hard', vest: '#FF7A2F', pose: 'bat', sleeves: true }), -H - .1, 1, 0, PI); const b = sign([-H + .28, 1.42, 'stop'], 0); b.children[0].scale.y = .82; b.children[0].position.y = 1.15; b.children[1].position.y = b.children[2].position.y = 2.0; b.scale.setScalar(.82); root.add(b) }
  if (w.animal) { st.roo = A.kangaroo(); root.add(st.roo) }
  if (w.crossing === 'children') put(A.person({ n: 0, top: '#FF7A2F', vest: '#FF7A2F', hat: 'hard' }), -H - .9, 1.2, y0, PI * .7)
  // You
  ego.visible = true; root.add(ego); if (!ego.beam) { const q = ego.beam = new THREE.SpotLight('#FFF1D0', 0, 70, .46, .55, 1.1); q.position.set(0, .75, -2.2); q.target.position.set(-.4, .1, -22); ego.add(q, q.target) } ego.beam.visible = st.night || st.dusky; ego.beam.intensity = st.night ? 420 : st.dusky ? 150 : 0; inside.fill.intensity = st.night ? .5 : st.dusky ? .15 : 0
  if (st.night) st.cars.forEach((c) => { if (['bike', 'moto'].includes(c.userData.c.type)) return; const q = new THREE.SpotLight('#FFF1D0', 130, 34, .5, .6, 1.2); q.position.set(0, .8, -2.2); q.target.position.set(-.3, 0, -14); c.add(q, q.target) })
  if (w.lplate) { st.lp = cached('lp', () => new THREE.MeshStandardMaterial({ roughness: .6, side: THREE.DoubleSide, map: canvasTex(128, 128, (c) => { c.fillStyle = '#FFD91A'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#111'; c.font = '800 112px Gabarito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('L', 66, 72) }) })) }
  if (w.rain) { const n = 1500, p = new Float32Array(n * 6), q = rnd(5); st.drops = [...Array(n)].map(() => [(q() - .5) * 36, q() * 14, (q() - .5) * 36, .8 + q() * .5]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); st.rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#DCE8F5', transparent: true, opacity: .42 })); st.rain.frustumCulled = false; root.add(st.rain) }
  if (w.smoke) { st.smoke = [...Array(26)].map((_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: textures().puff, color: i % 3 ? '#3E414D' : '#6A6D78', transparent: true, depthWrite: false, opacity: .7 })); root.add(s); return s }) }
  if (w.glare) { st.glare = [glow('#FFF6DA', 9), glow('#FFFFFF', 3.4), glow('#FFF0C0', 22)]; root.add(...st.glare) }
  // The way you are heading, painted on the road for the drone view
  if (w.yourIntent !== 'park') { const P = K.measure(K.yourPath(w, G, K.youStart(w, G))), end = Math.min(P.len - .2, w.layout === 'roundabout' ? P.len - 8 : K.straightish(w) ? 11 : w.yourIntent === 'straight' ? 15 : 18), rib = (hw, y, c, tip) => { const p = [], ix = []; let n = 0; for (let d = 3; d < end - 1; d += .35) { const a = K.poseOn(P, d, .4), nx = Math.cos(a.h), nz = -Math.sin(a.h); p.push(a.x - nx * hw, y, -(a.z - nz * hw), a.x + nx * hw, y, -(a.z + nz * hw)); if (n) ix.push(n * 2 - 2, n * 2 - 1, n * 2, n * 2, n * 2 - 1, n * 2 + 1); n++ } const e = K.poseOn(P, end - 1.2, .4), at = (r, f) => [e.x + Math.cos(e.h) * r + Math.sin(e.h) * f, y, -(e.z - Math.sin(e.h) * r + Math.cos(e.h) * f)], k = p.length / 3; p.push(...at(-tip, -.1), ...at(tip, -.1), ...at(0, tip * 1.75)); ix.push(k, k + 1, k + 2); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .95, side: THREE.DoubleSide, toneMapped: false, fog: false })) }; st.arrow = group(rib(.42, .2, '#FFFFFF', 1.25), rib(.25, .22, '#B0509A', .92)); st.arrow.children.forEach((q, i) => { q.renderOrder = 5 + i }); root.add(st.arrow) }
  R.shadowMap.needsUpdate = true; return st
}

/* ---- one moment ---------------------------------------------------------- */
let cur = ''
function pose(st, sc, o) {
  const m = K.moment(sc, o), { w, G } = m, f = m.f, t = o.t || 0, y0 = st.landY, tick = o.still || K.blink(t), H = G.HW
  const key = sc.id + (f ? 'f' + f.t.toFixed(3) : 's') + t.toFixed(3) + !!o.done; st.m = m; st.o = o; if (key === cur && st.posed) return m; cur = key; st.posed = true
  const place = (q, e, y = 0) => { q.position.set(e.x, y, -e.z); q.rotation.y = -e.h }
  st.cars.forEach((q, i) => { const e = m.cars[i], c = e.c, d = q.userData, was = d.last; place(q, e); if (f && was && f.t > d.lt) { d.go = (d.go || 0) + Math.hypot(e.x - was[0], e.z - was[1]); d.slow = Math.hypot(e.x - was[0], e.z - was[1]) / Math.max(.001, f.t - d.lt) } d.last = [e.x, e.z]; d.lt = f ? f.t : 0; if (!f) d.go = d.slow = 0; q.roll && q.roll(d.go || 0); q.lights && q.lights({ ind: c.type === 'breakdown' ? 'both' : c.intent === 'right' && !(f && f.t > 7) ? 'right' : null, night: st.night || st.dusky || w.fog || w.rain, brake: c.intent === 'stopped' && !(d.slow > .5), tick }); q.beacon && d.beacon && q.beacon(t, o.still) })
  st.peds.forEach((q, i) => { const e = m.peds[i], p = w.peds[i], tt = f ? f.peds[i] : 0, moving = f && tt < 1 && sc.play.peds; const onRoad = Math.abs(e.x) < H + .1 || (!K.straightish(w) && Math.abs(e.z) < H + .1) || w.slip; q.userData.y = onRoad ? 0 : y0; q.position.set(e.x, 0, -e.z); q.rotation.y = -e.h; q.walk(moving ? t * 8.4 + i * 1.7 : .75 + i, moving ? 1 : .62) })
  if (st.roo && m.animal) { st.roo.position.set(m.animal.x, m.animal.y, -m.animal.z); st.roo.rotation.y = f && f.animal ? PI / 2 : PI * .62; st.roo.body.rotation.x = f && f.animal > 0 && f.animal < 1 ? -.25 + Math.cos(f.animal * PI * 10) * .3 : 0 }
  if (st.sig) { const s = m.signals, on = { red: s.main === 'red', green: s.main === 'green', amber: s.main === 'amber' || (s.main === 'flash' && (o.still || K.blink(t, .8))), arrow: !!s.arrow }; st.sig.forEach((q) => q.set(on)); (st.sigSide || []).forEach((q) => q.set(s.main === 'off' ? {} : s.main === 'flash' ? { amber: on.amber } : { red: s.main !== 'red', green: s.main === 'red' })) }
  if (st.flags) st.flags.forEach((q) => { q.visible = m.flags })
  if (st.gates) { const lit = m.flashing, a = o.still || K.blink(t, .9); st.gates.forEach(({ p, l, d }) => { p.rotation.z = d * m.boomUp * 1.4; l.forEach(([b, g], i) => { const v = lit && (i ? !a : a); b.material.emissiveIntensity = v ? 4 : 0; g.visible = v }) }) }
  if (st.train) { const L = f && f.trains.length ? f.trains : w.trainAt ? [{ x: w.trainAt + (o.still ? 0 : 0), z: 1.3, h: -PI / 2 }] : []; st.train.forEach((q, i) => { const e = L[i]; q.visible = !!e && Math.abs(e.x) < 165; if (e) { q.position.set(e.x, .1, -1.3); q.rotation.y = -e.h } }) }
  if (st.spark) { const v = o.still || Math.sin(t * 9) + Math.sin(t * 23) > .4; st.spark.forEach((g) => { g.visible = v }) }
  if (st.water) { st.water.material.normalMap.offset.set(t * .05, t * .014) }
  if (st.rain) { const p = st.rain.geometry.attributes.position; st.drops.forEach(([x, y, z, v], i) => { const yy = ((y - t * 13 * v) % 14 + 14) % 14, px = x + m.you.x, pz = z - m.you.z - 5; p.setXYZ(i * 2, px, yy, pz); p.setXYZ(i * 2 + 1, px + .03, yy + .42 * v, pz + .06) }); p.needsUpdate = true }
  if (st.smoke) st.smoke.forEach((s, i) => { const a = ((o.still ? 0 : t * .34) + i / 26) % 1; s.position.set(m.you.x + (i % 5 - 2) * .22 + a * .5 * Math.sin(i), .95 + a * 2.6, -(m.you.z + 1.55 - a * .9)); s.scale.setScalar(.7 + a * 2); s.material.opacity = Math.sin(a * PI) * .8; s.material.rotation = i + a })
  if (st.glare) { const c = st.cars[0]; st.glare.forEach((g) => g.position.set(c.position.x, .85, c.position.z + 2.6)) }
  // Your own car
  const tilt = (w.tilt || 0) * PI / 180; ego.position.set(m.ask === 'lane' ? -3.5 : m.you.x, 0, -m.you.z); ego.rotation.set(0, -m.you.h, -tilt, 'YXZ'); const ind = f ? f.ind : w.layout === 'roundabout' || (sc.ask && !o.done) ? null : { left: 'left', right: 'right', lanechange: 'right', pullout: 'right', uturn: 'right' }[w.yourIntent] || null; st.ind = ind; st.tick = tick
  const n = f ? Math.round(f.t * 30) : 0; ego.roll(f ? (GW.sim(sc).dist || (GW.sim(sc).dist = GW.sim(sc).frames.reduce((a, q, i, L) => { a.push(i ? a[i - 1] + Math.hypot(q.you.x - L[i - 1].you.x, q.you.z - L[i - 1].you.z) : 0); return a }, [])))[Math.min(n, GW.sim(sc).frames.length - 1)] : 0); ego.lights({ ind: w.smoke ? 'both' : ind, night: st.night || st.dusky || w.fog || w.rain, brake: !f || f.sp < .3, tick })
  st.steer = f ? clamp(f.turn * 5, -2.2, 2.2) : 0
  const d = sun.shadow.camera, half = 36, c = V3(m.you.x * .3, 0, (m.you.z + 8) * .7 + 2), sd = new THREE.Vector3(...st.L.sunDir).normalize(); if (d.right !== half) { d.left = d.bottom = -half; d.right = d.top = half; d.updateProjectionMatrix() } const snap = 72 / 2048 * 4; c.x = Math.round(c.x / snap) * snap; c.z = Math.round(c.z / snap) * snap; sun.position.copy(c).addScaledVector(sd, 80); sun.target.position.copy(c); sun.target.updateMatrixWorld(); R.shadowMap.needsUpdate = true
  return m
}

const v = new THREE.Vector3()
function toScreen(c, W, H, x, y, z) { v.set(x, y, -z).project(c); const q = v.clone(); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H, front: q.z < 1 && q.z > -1 } }
function blit(ctx, W, H, o) { const r = o.ratio || 1; ctx.drawImage(R.domElement, 0, 0, W, H) }
function size(ctx, W, H) { const w = ctx.canvas.width, h = ctx.canvas.height, c = R.domElement; if (c.width !== w || c.height !== h) { R.setPixelRatio(1); R.setSize(w, h, false) } }

function drone(st, sc, o, aspect) {
  const m = st.m, W = 420 * aspect, H = 420, a = K.topFit(m, sc, W, H, false), b = o.frame ? K.topFit(m, sc, W, H, true) : a, k = o.frame ? ease(o.frame.t / .7) : 0, h = lerp(H / a.S, H / b.S, k), cx = lerp(a.x, b.x, k), cz = lerp(a.z, b.z, k), tilt = .5, fov = 24, d = h / 2 / Math.tan(fov * PI / 360) * 1.02
  cam.fov = fov; cam.aspect = aspect; cam.near = 5; cam.far = 700; cam.position.set(cx, d * Math.cos(tilt), -cz + d * Math.sin(tilt)); cam.up.set(0, 1, 0); cam.lookAt(cx, 0, -cz); cam.updateProjectionMatrix()
}
function seat(st, sc, o, aspect) {
  const m = st.m, { w, G } = m, base = m.ys, see = [], H = G.HW, ex = m.ask === 'lane' ? -3.5 : base.x
  m.cars.forEach((c, n) => { const p = K.carPose(w.cars[n], G), L = K.sizeOf(w.cars[n].type)[0] / 2; if (p.z > base.z + 1) see.push([p.x, p.z, L * Math.abs(Math.sin(p.h)) + 1.3]) }); (w.peds || []).forEach((p) => { const q = K.pedAt(p, p.t, G); see.push([q.x, q.z, 1]) }); if (w.hazard) see.push([w.hazard.x, w.hazard.z, 1]); K.signsFor({ w, G, flags: w.flags }).forEach((s) => { if (s[1] > base.z + 2 && s[2] !== 'rbt' && s[2] !== 'rail') see.push([s[0], s[1], 1]) }); if (w.controller) see.push([-H - .2, 1, 1.2]); if (w.officer) see.push([1.2, 1.2, 1]); if (w.trainAt) see.push([15, 1.3, 1])
  if (m.signals) see.push(K.straightish(w) ? [H + .9, 4.8, .5] : [-H - 1, H + 1, .5], [H + 1, H + 1, .5])
  const A2 = see.map(([x, z, r]) => { const d = Math.max(1.4, z - base.z), a = Math.atan2(x - ex, d), e = Math.min(.5, Math.atan2(r, Math.hypot(x - ex, d))); return [a - e, a + e] }), lo = Math.min(-.12, ...A2.map((a) => a[0])), hi = Math.max(.12, ...A2.map((a) => a[1])), look = w.mirror ? -.2 : clamp((lo + hi) / 2, -.85, .85), half = w.mirror ? .8 : clamp(Math.max(hi - look, look - lo) + .06, .57, 1)
  const kk = m.f ? ease(Math.min(1, Math.hypot(m.you.x - base.x, m.you.z - base.z) / 8)) : 0, lead = m.f ? clamp(m.f.turn * 1.5, -.55, .55) : 0
  const hf = lerp(half, .7, kk), yaw = lerp(look, lead, kk) + (o.look || 0), bob = m.f && !o.still ? Math.sin(m.t * 11) * .002 * m.f.sp / 7 : 0
  ego.updateMatrixWorld(); inside.position.copy(ego.position); inside.quaternion.copy(ego.quaternion); inside.updateMatrixWorld()
  cam.fov = clamp(2 * Math.atan(Math.tan(hf) / aspect) * 180 / PI, 38, 74); cam.aspect = aspect; cam.near = .12; cam.far = 700; const e = EYE.clone(); e.y += bob; e.applyMatrix4(ego.matrixWorld); cam.position.copy(e); const pitch = (w.mirror ? .03 : -.085) + (o.tip || 0), dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)).applyQuaternion(ego.quaternion), upv = new THREE.Vector3(0, 1, 0).applyQuaternion(ego.quaternion); cam.up.copy(upv); cam.lookAt(e.clone().add(dir)); cam.updateProjectionMatrix(); st.yaw = yaw
}
const lean = (st, a) => { [...(st.signs || []), ...(st.sig || []), ...(st.sigSide || [])].forEach((q) => { q.rotation.order = 'YXZ'; q.rotation.x = q.rotation.y ? q.rotation.x : a; q.scale.setScalar(a ? 1.35 : 1) }) }   // from above, signs lie back so you can read them
const real = (on) => { inside.visible = on; ego.cabin.visible = !on; ego.children.forEach((c) => { if (!c.isLight) c.visible = !on }) }

// The mirrors and the car's own map screen are small pictures of the same world.
function screens(st, sc, o) {
  const save = R.getRenderTarget(), tm = R.toneMapping; const shadows = R.shadowMap.needsUpdate; real(false); ego.visible = true
  if (st.arrow) st.arrow.visible = !(st.m.ask) && !st.m.f
  const fg = scene.fog; scene.fog = null; drone(st, sc, o, 448 / 288); R.setRenderTarget(inside.map.rt); R.render(scene, cam); scene.fog = fg
  if (st.arrow) st.arrow.visible = false; ego.visible = false
  inside.position.copy(ego.position); inside.quaternion.copy(ego.quaternion); inside.updateMatrixWorld()
  const list = o.frame ? [inside.mirrors[(st.mi = ((st.mi || 0) + 1) % 3)]] : inside.mirrors
  if (quality > 0 || !o.frame) list.forEach((q) => { const c = q.cam, side = q.id === 'mid' ? 0 : q.id === 'right' ? 1 : -1; c.position.set(side * .99, side ? 1.02 : 1.44, side ? -.55 : -.3).applyMatrix4(ego.matrixWorld); const d = new THREE.Vector3(side * .16, side ? -.05 : -.035, 1).applyQuaternion(ego.quaternion); c.up.set(0, 1, 0); c.lookAt(c.position.clone().add(d)); c.updateProjectionMatrix(); R.setRenderTarget(q.rt); R.render(scene, c) })
  R.setRenderTarget(save); ego.visible = true
}

const drawSeat = (ctx, sc, o) => {
  if (!boot()) return GW.flat.drawSeat(ctx, sc, o); const W = o.W, H = o.H; ctx._W = W; ctx._H = H; const st = build(sc, o.dim), m = pose(st, sc, o), w = m.w, lk = o.label || 1; size(ctx)
  screens(st, sc, o); real(true); lean(st, 0); seat(st, sc, o, W / H); if (st.arrow) st.arrow.visible = false
  inside.mirrors[0].m.parent.scale.setScalar(w.mirror ? 1.7 : 1); inside.mirrors[0].m.parent.position.y = w.mirror ? 1.545 : 1.565; const f = m.f; inside.set({ kmh: f ? Math.round(f.sp * 3.6) : w.yourIntent === 'park' || w.yourIntent === 'pullout' || w.trainAt ? 0 : null, ind: w.smoke ? null : st.ind, tick: st.tick, steer: st.steer, rain: !!w.rain, still: o.still, t: m.t, gear: w.yourIntent === 'park' ? 'P' : 'D' }); inside.phone.visible = !!w.phone
  inside.traverse((q) => { if (q.isMesh && !q.userData.lit) { q.userData.lit = 1; q.receiveShadow = false } })
  R.render(scene, cam); blit(ctx, W, H, o)
  if (w.lplate) { ctx.save(); const p = toScreen(cam, W, H, m.you.x - .62, 1.18, m.you.z + 1.0); ctx.translate(p.x, p.y); ctx.restore() }
  if (w.tired) { const a = o.still ? .35 : .3 + .34 * Math.max(0, Math.sin(m.t * .9)) ** 3; ctx.fillStyle = 'rgba(8,8,24,.93)'; [[0, -1], [H, 1]].forEach(([y, s]) => { ctx.beginPath(); const d = H * a * (s < 0 ? .62 : .42); ctx.moveTo(0, y); ctx.lineTo(0, y - s * d * .35); ctx.quadraticCurveTo(W / 2, y - s * d * 1.9, W, y - s * d * .35); ctx.lineTo(W, y); ctx.fill() }) }
  const used = []; m.cars.map((e) => ({ ...e, far: Math.hypot(e.x - m.you.x, e.z - m.you.z) })).sort((a, b) => a.far - b.far).forEach(({ c, x, z }) => { if (!c.label) return; const T = K.sizeOf(c.type)[2] + .75, p = toScreen(cam, W, H, x, T, z); if (!p.front || p.x < -10 || p.x > W + 10) return; let y = Math.max(p.y, 16 * lk); used.forEach(([a, b]) => { if (Math.abs(a - p.x) < 84 * lk && Math.abs(b - y) < 26 * lk) y = b - 27 * lk }); used.push([p.x, y]); K.tag(ctx, p.x, y, K.name(c.label), K.col(c.color), lk) })
  if (w.hazard) { const hz = f && w.animal ? { ...w.hazard, x: m.animal.x } : w.hazard, p = toScreen(cam, W, H, hz.x, hz.y || 1, hz.z), q = toScreen(cam, W, H, hz.x, (hz.y || 1) + (hz.r || 1.5) * .8, hz.z), r = Math.max(30 * lk, Math.abs(p.y - q.y)); GW.hit = p.front ? { x: p.x, y: p.y, r } : null; if (m.haz.show && !f && p.front) { ctx.lineWidth = 7 * lk; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.stroke(); ctx.lineWidth = 4 * lk; ctx.strokeStyle = m.haz.ok ? '#1E7A4E' : K.COL.you; ctx.stroke(); K.tag(ctx, p.x, p.y - r - 14 * lk, hz.label, m.haz.ok ? '#7FE0AE' : '#EDAFDA', lk) } } else GW.hit = null
  if (m.haz.miss) { const { x, y } = m.haz.miss; ctx.lineCap = 'round';[['#fff', 9], ['#D32338', 5]].forEach(([c, l]) => { ctx.strokeStyle = c; ctx.lineWidth = l * lk; ctx.beginPath(); ctx.moveTo(x - 11 * lk, y - 11 * lk); ctx.lineTo(x + 11 * lk, y + 11 * lk); ctx.moveTo(x + 11 * lk, y - 11 * lk); ctx.lineTo(x - 11 * lk, y + 11 * lk); ctx.stroke() }); ctx.lineCap = 'butt' }
}
const drawTop = (ctx, sc, o) => {
  if (!boot()) return GW.flat.drawTop(ctx, sc, o); const W = o.W, H = o.H; ctx._W = W; ctx._H = H; const st = build(sc, o.dim), m = pose(st, sc, o), w = m.w, lk = o.label || 1; size(ctx)
  real(false); ego.visible = true; lean(st, -.95); if (st.arrow) st.arrow.visible = !m.ask && !m.f; drone(st, sc, o, W / H); const fg = scene.fog; scene.fog = null; R.render(scene, cam); scene.fog = fg; blit(ctx, W, H, o)
  const at = (x, y, z) => toScreen(cam, W, H, x, y, z)
  m.cars.forEach(({ c, x, z }) => { if (!c.label) return; const p = at(x, K.sizeOf(c.type)[2] + 1.5, z); K.tag(ctx, p.x, p.y - 8 * lk, K.name(c.label), K.col(c.color), lk) }); if (w.officer) { const p = at(1.2, 2.6, 1.2); K.tag(ctx, p.x, p.y - 6 * lk, 'Officer', '#7FB0FF', lk) }
  const y = at(ego.position.x, 0, m.you.z - 3.6); K.tag(ctx, y.x, y.y, m.ask === 'lane' ? 'You: which lane?' : 'You', '#fff', lk, true)
  if (w.hazard && m.haz.show) { const p = at(w.hazard.x, .8, w.hazard.z), r = 26 * lk; ctx.lineWidth = 7 * lk; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.stroke(); ctx.lineWidth = 4 * lk; ctx.strokeStyle = m.haz.ok ? '#1E7A4E' : K.COL.you; ctx.stroke() }
}
GW.flat = { drawSeat: GW.drawSeat, drawTop: GW.drawTop }
GW.use2d = () => { GW.is3d = false; Object.assign(GW, GW.flat); GW.redraw && GW.redraw() }
GW.use3d = () => { if (!boot()) return; GW.is3d = true; GW.drawSeat = drawSeat; GW.drawTop = drawTop; GW.redraw && GW.redraw() }
GW.use3d()
GW.three = { quality: (n) => { quality = n; GW.three.shadowSize(n > 1 ? 2048 : 1024) }, info: () => R && R.info.render, setShadows: (on) => { sun.castShadow = on }, shadowSize: (n) => { sun.shadow.mapSize.set(n, n); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null } R.shadowMap.needsUpdate = true } }
