/* ==========================================================================
   The two drawn views. One model of the road, drawn twice: from above and
   from your seat. World axes: +x east, +z north, y up, in metres. You always
   start facing north, in the left lane, at the bottom of the map.

   GW.sim(sc)                works out the replay ("watch it happen")
   GW.drawTop / GW.drawSeat  draw one moment: still, or a frame of the replay
   ========================================================================== */
window.GW = window.GW || {};
(function (GW) {
  'use strict';
  const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => (t = clamp(t, 0, 1), t * t * (3 - 2 * t));

  const COL = { you: '#8E3F7A', a: '#F2A33A', b: '#4C8FD6', c: '#F4F6FB', bus: '#F4F6FB', truck: '#C6D2E6', bike: '#1F8A78', moto: '#D9503C', red: '#D32338', yellow: '#FFD23F', skin: '#E8B98F' };
  const col = (c) => COL[c] || c || COL.a;
  const LOOK = {
    day: { sky: ['#8CC4E8', '#D3EAF6', '#F3F8F6'], hill: ['#A9CBC4', '#8DB99F'], ground: ['#9CC98A', '#84B974'], top: '#A5CF93', tuft: '#93C281', road: '#525C78', line: '#FFFFFF', edge: '#D5DDEB', kerb: '#BCC6D6', path: '#D9D6CC', tree: ['#3F8A58', '#5AA66C', '#7CBF80'], trunk: '#7A5A40', wall: ['#F3E6D2', '#DCE6F0', '#F1D9D0'], roof: ['#B4604C', '#5E6F97', '#8A5F72'], sun: '#FFF3C4', cloud: 'rgba(255,255,255,.8)', dash: '#1D2550', dash2: '#2C3870', shadow: 'rgba(29,37,80,.28)', k: 1 },
    dusk: { sky: ['#232B63', '#6D5B9A', '#EFA98F'], hill: ['#4A4C82', '#37466F'], ground: ['#3F6A62', '#315A52'], top: '#3B665C', tuft: '#345C53', road: '#363E63', line: '#F4F2FC', edge: '#A9B3D6', kerb: '#727DA8', path: '#6D7393', tree: ['#23554C', '#317061', '#458877'], trunk: '#4E3D3C', wall: ['#B9A9B4', '#8F9BC2', '#B495A2'], roof: ['#7C4350', '#3F4B7E', '#5F4263'], sun: '#FFD9A0', cloud: 'rgba(255,214,200,.35)', dash: '#11173A', dash2: '#2A3468', shadow: 'rgba(8,10,34,.42)', k: .86 },
    night: { sky: ['#0B1030', '#1B2454', '#33407C'], hill: ['#1C2650', '#172044'], ground: ['#1C3A38', '#17312F'], top: '#1D3C3A', tuft: '#1A3634', road: '#262D4C', line: '#E9EDFB', edge: '#8590B8', kerb: '#535E88', path: '#474F74', tree: ['#133430', '#1B443E', '#25564D'], trunk: '#2E2628', wall: ['#6F6A7E', '#56618A', '#6C5B70'], roof: ['#4C2D3B', '#2A3563', '#40304B'], sun: '#EEF1FF', cloud: 'rgba(180,190,230,.12)', dash: '#0A0E28', dash2: '#1D2550', shadow: 'rgba(0,0,0,.4)', k: .6 },
  };
  const rain = (P) => ({ ...P, sky: ['#7F8FA8', '#A9B6C8', '#CBD4DE'], hill: ['#8EA2A8', '#7A9690'], ground: ['#7FA57A', '#6C976C'], top: '#86AC80', sun: null, cloud: 'rgba(90,104,130,.45)', road: '#454E69' });
  const palette = (w, dim) => (w.night ? LOOK.night : w.rain ? (dim ? { ...rain(LOOK.dusk), sky: ['#2A3355', '#48527A', '#6B7497'], hill: ['#3E4A6B', '#34425E'], ground: LOOK.dusk.ground, top: LOOK.dusk.top, road: LOOK.dusk.road } : rain(LOOK.day)) : dim ? LOOK.dusk : LOOK.day);

  const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16), c = (s) => clamp(Math.round(((n >> s) & 255) * f), 0, 255); return 'rgb(' + c(16) + ',' + c(8) + ',' + c(0) + ')'; };

  /* ---- the road ---------------------------------------------------------- */
  const straightish = (w) => w.layout === 'straight' || w.layout === 'railway';
  function geom(w) {
    const multi = !!(w.multiLane || w.multi || w.freeway);
    return { multi, HW: multi ? 7 : w.wide ? 5.2 : 3.5, YL: !multi || w.youLane === 'right' ? -1.75 : -5.25, ADJ: multi ? (w.youLane === 'right' ? -5.25 : -1.75) : -1.75, OPP: 1.75, RR: multi ? 11 : 9 };
  }
  const youStart = (w, G) => ({
    x: w.youX !== undefined ? w.youX : w.yourIntent === 'park' || w.yourIntent === 'pullout' ? -(G.HW - 1.3) : G.YL,
    z: w.youZ !== undefined ? w.youZ : w.layout === 'roundabout' ? -(G.RR + 3.5) : straightish(w) ? -8 : -9,
  });
  const SIZE = { bus: [11, 2.5, 3.1], truck: [9, 2.5, 3.3], bike: [1.8, .6, 1.1], moto: [2.1, .8, 1.1], ambulance: [5.6, 2.1, 2.6], train: [20, 2.9, 3.6] };
  const sizeOf = (t) => SIZE[t] || [4.4, 1.85, 1.45];

  function carPose(c, G) {
    if (c.ring !== undefined) { const a = c.ring * PI / 180, r = G.RR - 2.5; return { x: r * Math.cos(a), z: r * Math.sin(a), h: PI - a }; }
    if (c.from === 'north') return { x: c.wrongWay ? G.YL : G.OPP, z: c.d, h: PI };
    if (c.overtaking) return { x: G.OPP, z: c.d, h: 0 };
    if (c.from === 'east') return { x: c.d, z: -1.75, h: -PI / 2 };
    if (c.from === 'west') return { x: -c.d, z: 1.75, h: PI / 2 };
    return { x: c.rightLane ? G.ADJ : c.kerbside ? -(G.HW - 1.3) : c.bikeLane ? -(G.HW - 1.1) : G.YL, z: c.d, h: 0 };
  }
  // Where someone on foot is, from t = 0 (start) to 1 (across).
  function pedAt(p, tt, G) {
    const H = G.HW;
    switch (p.leg) {
      case 'cross': return { x: lerp(-H - 1.2, H + 1.2, tt), z: 1.8, h: PI / 2 };
      case 'north': return { x: lerp(-H - .8, H + .8, tt), z: H + 1.8, h: PI / 2 };
      case 'west': return { x: -H - 1.8, z: lerp(-H - .8, H + .8, tt), h: 0 };
      case 'slip': return { x: lerp(-9.8, -4.8, tt), z: lerp(-9.8, -4.8, tt), h: PI / 4 };
      case 'foot': return { x: -H - 2.2, z: lerp(-2, 14, tt), h: 0 };
      default: return { x: lerp(-H + .6, H + 1.4, tt), z: p.z === undefined ? 3 : p.z, h: PI / 2 }; // emerge, front
    }
  }

  /* ---- the path you want to take ----------------------------------------- */
  function yourPath(w, G, from) {
    const HW = G.HW, i = w.yourIntent, L = 1.75, x0 = from.x, z0 = from.z, pts = [[x0, z0]];
    const go = (x, z) => pts.push([x, z]);
    const curve = (cx, cz, ex, ez, n = 14) => { const a = pts[pts.length - 1]; for (let k = 1; k <= n; k++) { const u = k / n, v = 1 - u; go(v * v * a[0] + 2 * u * v * cx + u * u * ex, v * v * a[1] + 2 * u * v * cz + u * u * ez); } };
    const swerve = (x1, za, zb) => { const xs = pts[pts.length - 1][0]; go(xs, za); for (let k = 1; k <= 12; k++) go(lerp(xs, x1, ease(k / 12)), lerp(za, zb, k / 12)); };
    if (w.layout === 'roundabout') {
      const inner = G.multi && w.youLane === 'right', r = G.multi ? (inner ? 7.25 : 9.75) : 6.5, ex = G.multi ? (inner ? L : 5.25) : L, q = Math.sqrt(r * r - ex * ex);
      let a1 = { left: Math.atan2(-ex, -q), straight: Math.atan2(q, -ex), right: Math.atan2(ex, q), uturn: Math.atan2(-q, ex) }[i];
      const a0 = Math.atan2(-Math.sqrt(r * r - x0 * x0), x0) - .28; // join the ring on a curve, not a corner
      while (a1 >= a0) a1 -= 2 * PI;
      const out = .3, n = 40;
      go(x0, -G.RR - 1);
      if (a1 + out >= a0) { // the first exit comes up before the ring straightens out, so it is one curve
        curve(-6, -6, -G.RR - 1.5, -ex, 20); go(-G.RR - 14, -ex); pts.ring = { a0, a1 }; return pts;
      }
      curve(x0, r * Math.sin(a0) - 1.2, r * Math.cos(a0), r * Math.sin(a0), 8);
      for (let k = 1; k <= n; k++) { const a = lerp(a0, a1 + out, k / n); go(r * Math.cos(a), r * Math.sin(a)); }
      const far = G.RR + 14, m = G.RR + 1.5;
      if (i === 'left') { curve(-r, -ex, -m, -ex, 8); go(-far, -ex); }
      else if (i === 'right') { curve(r, ex, m, ex, 8); go(far, ex); }
      else if (i === 'uturn') { curve(ex, -r, ex, -m, 8); go(ex, -far); }
      else { curve(-ex, r, -ex, m, 8); go(-ex, far); }
      pts.ring = { a0, a1 };
    } else if (w.slip) { go(-1.75, -14.5); curve(-2, -11.5, -5, -9.1); go(-9.1, -5); curve(-11.5, -2, -14.5, -1.75); go(-24, -1.75); }
    else if (i === 'left' && straightish(w)) { swerve(-HW - 1.6, z0 + 5, z0 + 17); go(-HW - 4.6, z0 + 30); }
    else if (i === 'left') { go(x0, -HW - 1.4); curve(x0, -L, -HW - 1.6, -L); go(-HW - 18, -L); }
    else if (i === 'right') { go(x0, -2.2); curve(x0, L, HW * .5 + 1.6, L); go(HW + 18, L); }
    else if (i === 'uturn') { go(x0, -.8); for (let k = 1; k <= 14; k++) { const b = PI - PI * k / 14; go(L * Math.cos(b), -.8 + L * Math.sin(b)); } go(L, z0 - 14); }
    else if (i === 'lanechange') { swerve(x0 + 3.5, z0 + 5, z0 + 17); go(x0 + 3.5, z0 + 30); }
    else if (i === 'pullout') { swerve(G.YL, z0 + 1, z0 + 11); go(G.YL, z0 + 30); }
    else if (i === 'park') go(x0, z0 + 2);
    else go(x0, z0 + 40);
    return pts;
  }
  const measure = (pts) => { const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, s, len: s[s.length - 1] }; };
  function along(P, d) {
    d = clamp(d, 0, P.len - .001); let i = 1; while (i < P.s.length - 1 && P.s[i] < d) i++;
    const a = P.pts[i - 1], b = P.pts[i], k = (d - P.s[i - 1]) / (P.s[i] - P.s[i - 1] || 1);
    return { x: lerp(a[0], b[0], k), z: lerp(a[1], b[1], k) };
  }
  // Heading comes from two points on the path, front and back wheels, so turns look like turns.
  const poseOn = (P, d, half) => { const p = along(P, d), f = along(P, d + half), b = along(P, Math.max(0, d - half)); return { x: p.x, z: p.z, h: Math.atan2(f.x - b.x, f.z - b.z) }; };

  /* ---- the replay -------------------------------------------------------- *
     sc.play = { wait, go, end   captions, in the order they are needed
                 yield: [n]      cars you wait for, by place in world.cars
                 waiters: [n]    cars that wait for you
                 stop: seconds   how long you stop at the line anyway
                 holdZ           where you wait, if not just before the line
                 peds: true      people walk across, and you wait for them
                 train: 1 or 2   trains go past, and you wait for them
                 move: {n:{...}} how a car moves if not straight on
                 stay: true      you never go
                 v               your top speed, in metres a second }        */
  const DT = 1 / 30;
  GW.sim = function (sc) {
    if (sc._sim !== undefined) return sc._sim;
    const pl = sc.play; if (!pl) return (sc._sim = null);
    const w = sc.world, G = geom(w), start = youStart(w, G), P = measure(pl.path ? [[start.x, start.z], ...pl.path] : yourPath(w, G, start));
    const lineZ = w.layout === 'roundabout' ? -G.RR - .4 : w.layout === 'railway' ? -3.1 : straightish(w) ? -2 : -G.HW - .7;
    const holdZ = pl.holdZ !== undefined ? pl.holdZ : lineZ - 2.6, holdS = Math.max(0, holdZ - start.z);
    const cars = (w.cars || []).map((c, n) => {
      const p0 = carPose(c, G), m = (pl.move || {})[n] || {}, half = sizeOf(c.type)[0] * .3;
      let pts = [[p0.x, p0.z]], v = m.v || 8;
      if (c.ring !== undefined) {
        const r = G.RR - 2.5, a0 = c.ring * PI / 180, aX = Math.atan2(-1.75, -Math.sqrt(r * r - 3.06)) - 0, a1 = aX > a0 ? aX - 2 * PI : aX;
        for (let k = 1; k <= 30; k++) { const a = lerp(a0, a1, k / 30); pts.push([r * Math.cos(a), r * Math.sin(a)]); }
        pts.push([-60, -1.75]); v = m.v || 6.5;
      } else if (m.to) pts = pts.concat(m.to);
      else pts.push([p0.x + Math.sin(p0.h) * 90, p0.z + Math.cos(p0.h) * 90]);
      const still = c.intent === 'stopped' && !(pl.move || {})[n];
      return { P: measure(pts), v, half, s: 0, sp: still || m.at || m.from0 ? 0 : v, still, at: m.at || 0, after: m.after, waits: (pl.waiters || []).includes(n), h0: p0.h, x0: p0.x, z0: p0.z, m, n };
    });
    const peds = (w.peds || []).map((p) => ({ p, tt: p.t }));
    const youHalf = 1.3, vmax = pl.v || 7;
    let s = 0, sp = 0, held = 0, released = false, atHold = holdS < .05, t = 0, relT = 0, trainEnd = 0;
    const trains = []; for (let k = 0; k < (pl.train || 0); k++) { const t0 = .8 + k * 6.2; trains.push({ t0, dir: k % 2 ? -1 : 1 }); trainEnd = t0 + 5.6; }
    const passed = (c) => { // is that car clear of where you need to be?
      const q = along(c.P, c.s), y = along(P, holdS);
      if (c.m.clear !== undefined) return c.s > c.m.clear;
      if (sc.world.cars[c.n].ring !== undefined) return c.s > 11.5 + (sizeOf(sc.world.cars[c.n].type)[0] - 4.4) * .7;
      if (Math.abs(Math.sin(c.h0)) > .7) return Math.sin(c.h0) < 0 ? q.x < -G.HW - 3 : q.x > G.HW + 3;
      return Math.cos(c.h0) < 0 ? q.z < -G.HW - 1 : q.z > y.z + 9;
    };
    const frames = [], marks = []; let cap = '';
    const say = (x) => { if (x && x !== cap) { cap = x; marks.push([t, x]); } };
    const need = (pl.yield || []).length || pl.peds || pl.stop || pl.train || pl.stay || pl.animal;
    say(need ? pl.wait : pl.go);
    for (let n = 0; n < 30 * 32; n++) {
      t = n * DT;
      cars.forEach((c) => {
        let hold = false;
        if (c.waits) hold = s < (pl.waitUntil || G.HW * 2 + 8);
        if (c.after === 'peds' && peds.some((q) => q.tt < 1)) hold = true;
        const goal = c.still || hold || t < c.at ? 0 : c.v;
        c.sp += clamp(goal - c.sp, -7 * DT, 3 * DT); if (c.waits && hold) c.sp = 0;
        c.s += c.sp * DT;
      });
      if (pl.peds) peds.forEach((q) => { const len = Math.hypot(pedAt(q.p, 1, G).x - pedAt(q.p, 0, G).x, pedAt(q.p, 1, G).z - pedAt(q.p, 0, G).z); q.tt = Math.min(1, q.tt + (q.p.pace || 1.7) * DT / len); });
      const animal = pl.animal ? clamp((t - .4) / 3.4, 0, 1) : 0;
      if (!released && !pl.stay) {
        const clear = (pl.yield || []).every((k) => passed(cars[k])) && (!pl.peds || peds.every((q) => q.tt > .97)) && t > trainEnd && (!pl.animal || animal >= 1);
        if (!need || (clear && (!pl.stop || held >= pl.stop) && (s >= holdS - .35 || !pl.stop) && t > .7)) { released = true; relT = t; say(pl.go); }
      }
      // Your speed: stop at the hold point until released, then follow anyone ahead at a sensible gap.
      let goal = vmax;
      const left = holdS - s;
      if (!released) goal = left < .06 ? 0 : Math.min(vmax * .6, Math.sqrt(2 * 2.2 * Math.max(0, left)) + .15);
      if (pl.slowNear) goal = Math.min(goal, Math.abs(along(P, s).z - pl.slowNear[0]) < pl.slowNear[1] ? pl.slowNear[2] : vmax);
      const bend = poseOn(P, s + 2, 2).h - poseOn(P, s, 1).h; if (Math.abs(((bend + 3 * PI) % (2 * PI)) - PI) > .12) goal = Math.min(goal, 5);
      if (released) cars.forEach((c) => { const q = along(c.P, c.s), y = along(P, s), yh = poseOn(P, s, youHalf).h, f = (q.x - y.x) * Math.sin(yh) + (q.z - y.z) * Math.cos(yh), l = Math.abs((q.x - y.x) * Math.cos(yh) - (q.z - y.z) * Math.sin(yh)); if (f > 0 && f < 16 && l < 1.5 && !pl.ignore) goal = Math.min(goal, Math.max(0, (f - 6.6) * 1.1)); });
      sp += clamp(goal - sp, -6 * DT, 3 * DT); if (left < .06 && !released) sp = Math.min(sp, 0); sp = Math.max(0, sp);
      s = released ? s + sp * DT : Math.min(holdS, s + sp * DT);
      if (left < .25) held += DT;
      if (pl.late && released && s > pl.late[0]) say(pl.late[1]);
      const you = poseOn(P, s, youHalf); if (s < .4) you.h = lerp(0, you.h, s / .4);
      let ind = { left: 'left', right: 'right', lanechange: 'right', pullout: 'right', uturn: 'right' }[w.yourIntent] || null;
      if (P.pts.ring && w.layout === 'roundabout') { // the signal follows the handbook: left as you pass the exit before yours
        let a = Math.atan2(you.z, you.x); while (a > P.pts.ring.a0 + .6) a -= 2 * PI; if (s > 6 && s > P.len * .5 && a > P.pts.ring.a1 + 5) a -= 2 * PI;
        const togo = a - P.pts.ring.a1, inRing = s > 5; if (w.yourIntent !== 'left') ind = inRing && togo < PI / 2 + .12 ? 'left' : w.yourIntent === 'straight' ? null : 'right';
        if (inRing && ind === 'left' && w.yourIntent !== 'left') say(pl.exit);
      } else if (ind && s > 14 && Math.abs(you.h - poseOn(P, P.len - 1, 1).h) < .04) ind = null;
      if (pl.ind !== undefined) ind = typeof pl.ind === 'function' ? pl.ind(t, s) : pl.ind;
      frames.push({
        t, you, ind, sp, turn: poseOn(P, s + 1.6, youHalf).h - you.h, cap,
        cars: cars.map((c) => (c.s < .02 ? { x: c.x0, z: c.z0, h: c.h0 } : poseOn(c.P, c.s, c.half))),
        peds: peds.map((q) => q.tt), animal, trains: trains.map((k) => ({ x: k.dir * (-95 + (t - k.t0) * 34), z: 1.35, h: k.dir * PI / 2 })),
        boom: pl.train ? (t > trainEnd - .6 ? ease((t - trainEnd + .6) / .9) : 0) : null, amber: pl.amber ? t : null, flags: pl.flags && peds.every((q) => q.tt > .97),
      });
      if (released && (s > P.len - 3 || t - relT > (pl.run || (P.pts.ring ? 15 : 6.5)))) break;
      if (pl.stay && t > (pl.run || 4)) break;
    }
    if (pl.end) { frames.forEach((f, n) => { if (n > frames.length - 45) f.cap = pl.end; }); }
    return (sc._sim = { frames, len: frames.length * DT, at: (tt) => frames[clamp(Math.floor(tt / DT), 0, frames.length - 1)], path: P });
  };

  /* Everything both views need to know about one moment. */
  function moment(sc, o) {
    const w = sc.world, G = geom(w), f = o.frame || null, ys = youStart(w, G);
    const sway = o.still ? 0 : Math.sin((o.t || 0) * .9) * .02;
    return {
      w, G, f, t: o.t || 0, P: palette(w, o.dim), you: f ? f.you : { ...ys, h: 0 }, ys,
      cars: (w.cars || []).map((c, n) => ({ c, ...(f ? f.cars[n] : carPose(c, G)) })),
      peds: (w.peds || []).map((p, n) => ({ ...pedAt(p, f ? f.peds[n] : clamp(p.t + sway, 0, 1), G) })),
      animal: w.animal && { x: f && f.animal ? lerp(w.animal.x, -G.HW - 7, f.animal) : w.animal.x, z: w.animal.z, y: f && f.animal > 0 && f.animal < 1 ? Math.abs(Math.sin(f.animal * PI * 5)) * .8 : 0 },
      signals: w.signals && (f && f.amber !== null ? { ...w.signals, main: f.amber > 1.1 ? 'red' : 'amber' } : w.signals),
      boomUp: f && f.boom !== null ? f.boom : w.boom === 'up' ? 1 : 0, flashing: w.lights === 'flash' && !(f && f.boom > .3), flags: w.flags && !(f && f.flags),
      ask: sc.ask && !o.done && !f ? sc.ask : null, haz: o.haz || {},
    };
  }
  const blink = (t, hz = 1.4) => Math.floor(t * hz * 2) % 2 === 0;

  /* ---- shared bits ------------------------------------------------------- */
  const FONT = (px, wt = 700) => wt + ' ' + px + "px Gabarito, 'Trebuchet MS', sans-serif";
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
  // A name tag. The dot is the colour of the car it belongs to.
  function tag(ctx, x, y, text, c, k, you) {
    const fs = 14 * k; ctx.font = FONT(fs); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const tw = ctx.measureText(text).width, h = fs * 1.6, pad = fs * .55, w = tw + pad * 2;
    x = clamp(x - w / 2, 4, ctx._W - w - 4); y = clamp(y, h / 2 + 3, ctx._H - h / 2 - 3);
    ctx.fillStyle = you ? COL.you : '#1D2550'; rr(ctx, x, y - h / 2, w, h, h / 2); ctx.fill();
    ctx.lineWidth = 2 * k; ctx.strokeStyle = you ? '#fff' : c; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillText(text, x + pad, y + fs * .06);
  }
  const signText = (ctx, lines, x, y, px, c) => { ctx.fillStyle = c; ctx.font = FONT(px, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; lines.forEach((l, i) => ctx.fillText(l, x, y + (i - (lines.length - 1) / 2) * px * 1.05)); };
  // Signs, drawn flat at (0,0) with u = pixels in a metre. Used by both views.
  function signFace(ctx, kind, u, text) {
    const poly = (p, f, s, lw) => { ctx.beginPath(); p.forEach((q, i) => (i ? ctx.lineTo(q[0] * u, q[1] * u) : ctx.moveTo(q[0] * u, q[1] * u))); ctx.closePath(); if (f) { ctx.fillStyle = f; ctx.fill(); } if (s) { ctx.strokeStyle = s; ctx.lineWidth = lw * u; ctx.lineJoin = 'round'; ctx.stroke(); } };
    const oct = (r) => [...Array(8)].map((_, k) => [r * Math.cos(PI / 8 + k * PI / 4), r * Math.sin(PI / 8 + k * PI / 4)]);
    if (kind === 'stop') { poly(oct(.62), COL.red, '#fff', .07); signText(ctx, ['STOP'], 0, .02 * u, .42 * u, '#fff'); }
    else if (kind === 'giveway' || kind === 'rbt') {
      poly([[-.72, -.56], [.72, -.56], [0, .66]], '#fff', COL.red, .16);
      if (kind === 'giveway') signText(ctx, ['GIVE', 'WAY'], 0, -.2 * u, .24 * u, '#1b1b1b');
      else { ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = .07 * u; ctx.beginPath(); ctx.arc(0, -.2 * u, .19 * u, .4, 5.4); ctx.stroke(); }
    } else if (kind === 'school') {
      rr(ctx, -.62 * u, -.95 * u, 1.24 * u, 1.75 * u, .08 * u); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = .04 * u; ctx.stroke();
      ctx.fillStyle = '#FFB703'; ctx.fillRect(-.6 * u, -.93 * u, 1.2 * u, .5 * u); signText(ctx, ['SCHOOL', 'ZONE'], 0, -.68 * u, .22 * u, '#1b1b1b');
      ctx.strokeStyle = COL.red; ctx.lineWidth = .1 * u; ctx.beginPath(); ctx.arc(0, .17 * u, .46 * u, 0, 7); ctx.stroke(); signText(ctx, ['40'], 0, .19 * u, .52 * u, '#1b1b1b');
    } else if (kind === 'warn') {
      poly([[0, -.85], [.85, 0], [0, .85], [-.85, 0]], COL.yellow, '#1b1b1b', .06);
      ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = .11 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-.12 * u, .42 * u); ctx.bezierCurveTo(-.12 * u, .1 * u, .2 * u, .1 * u, .1 * u, -.12 * u); ctx.bezierCurveTo(0, -.3 * u, -.14 * u, -.2 * u, -.04 * u, -.42 * u); ctx.stroke(); ctx.lineCap = 'butt';
    } else if (kind === 'rail') {
      [PI / 4, -PI / 4].forEach((a) => { ctx.save(); ctx.rotate(a); ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.red; ctx.lineWidth = .05 * u; ctx.beginPath(); ctx.rect(-.95 * u, -.14 * u, 1.9 * u, .28 * u); ctx.fill(); ctx.stroke(); ctx.restore(); });
    } else {
      const L = text.split('|'), hh = L.length * .38 + .24, ww = Math.max(...L.map((l) => l.length)) * .19 + .5, bg = kind === 'work' ? '#FF9A3D' : kind === 'exit' ? '#1E7A4E' : kind === 'flag' ? '#FF7A2F' : '#fff';
      rr(ctx, -ww / 2 * u, -hh / 2 * u, ww * u, hh * u, .08 * u); ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = kind === 'exit' ? '#fff' : '#1b1b1b'; ctx.lineWidth = .045 * u; ctx.stroke();
      signText(ctx, L, 0, .02 * u, .35 * u, kind === 'exit' ? '#fff' : '#1b1b1b');
    }
  }
  function signsFor(m) {
    const { w, G } = m, H = G.HW, L = [];
    if (w.control === 'stop') L.push([-H - 1.5, -H - 1.1, 'stop']);
    if (w.control === 'giveway') L.push([-H - 1.5, -H - 1.1, 'giveway']);
    if (w.layout === 'roundabout') L.push([-H - 1.6, -G.RR - 1.2, 'rbt']);
    if (w.schoolzone) L.push([-H - 1.5, 10, 'school']);
    if (w.warn) L.push([-H - 1.6, 9, 'warn']);
    if (w.roadworks) L.push([-H - 1.7, 13, 'work', 'ROAD|WORK']);
    if (w.merge) L.push([-H - 1.9, 9, 'text', 'FORM|ONE LANE']);
    if (w.keepleft) L.push([-H - 2, 12, 'text', 'KEEP LEFT|UNLESS|OVERTAKING']);
    if (w.leftOnRed) L.push([-H - 2.1, -H - 1.6, 'text', 'LEFT TURN|ON RED|PERMITTED|AFTER|STOPPING']);
    if (w.freeway) L.push([-H - 4, 26, 'exit', 'EXIT']);
    if (m.flags) L.push([-H - 1.6, -1, 'flag', 'CHILDREN|CROSSING'], [H + 1.6, -1, 'flag', 'CHILDREN|CROSSING']);
    if (w.layout === 'railway') L.push([-H - 1.4, -3.6, 'rail']);
    return L;
  }
  const TREES = [[-14, 22], [-19, 36], [14, 28], [19, 44], [-16, -8], [15, -12], [-21, 54], [17, 60], [-24, 14], [24, 13], [-13, -19], [13, -22], [26, 30], [-28, 26], [-30, -14], [31, -9], [38, 18], [-40, 12]];
  const HOUSES = [[-16, 14, 0], [-16, 30, 1], [16, 19, 2], [16, 36, 0], [-16, -9, 2], [16, 3, 1]];
  const clearOf = (m, x, z, r) => { const s = straightish(m.w), H = m.G.HW + (m.w.gravel ? 2.6 : 0) + (m.w.freeway && x < 0 ? 5 : 0); return Math.abs(x) > H + r && (s ? !(m.w.layout === 'railway' && Math.abs(z - 1.3) < 3 + r) : Math.abs(z) > H + r || (m.w.layout === 'tee-left' && x > 0) || (m.w.layout === 'tee-right' && x < 0)) && (m.w.layout !== 'roundabout' || Math.hypot(x, z) > m.G.RR + r + 1); };

  /* ==== FROM ABOVE ======================================================== */
  function topFit(m, sc, W, H, forPlay) {
    const { w, G } = m, pts = [[m.ys.x, m.ys.z - 3]], add = (x, z) => pts.push([x, z]), HW = G.HW;
    const cars = (w.cars || []).map((c) => ({ ...carPose(c, G), l: sizeOf(c.type)[0] / 2 }));
    cars.forEach((c) => { add(c.x + Math.sin(c.h) * c.l, c.z + Math.cos(c.h) * c.l); add(c.x - Math.sin(c.h) * c.l, c.z - Math.cos(c.h) * c.l); });
    (w.peds || []).forEach((p) => { const q = pedAt(p, p.t, G); add(q.x, q.z); });
    if (straightish(w)) { add(-HW - 4, 4); add(HW + 4, 4); if (!cars.length) add(0, 13); } else if (w.layout === 'roundabout') { add(-G.RR - 4, 0); add(G.RR + 4, 0); add(0, G.RR + 4); } else { add(-HW - 6, HW + 5); add(HW + 6, 0); }
    signsFor(m).forEach((s) => add(s[0] - 1, s[1] + 2)); if (w.animal) add(w.animal.x + 2, w.animal.z); if (w.powerline) add(-HW - 4, 12);
    if (forPlay && sc.play) { const S = GW.sim(sc), l = S.frames[S.frames.length - 1].you; add(clamp(l.x, -17, 17), clamp(l.z, -20, 16)); }
    const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]), pad = 3, x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, z0 = Math.min(...zs) - pad, z1 = Math.max(...zs) + pad;
    return { S: clamp(Math.min(W / (x1 - x0), H / (z1 - z0)), 7.5, 19), x: (x0 + x1) / 2, z: (z0 + z1) / 2 };
  }
  GW.drawTop = function (ctx, sc, o) {
    const W = o.W, H = o.H, m = moment(sc, o), { w, G, P, t } = m, HW = G.HW, lay = w.layout; ctx._W = W; ctx._H = H;
    const a = topFit(m, sc, W, H, false), b = o.frame ? topFit(m, sc, W, H, true) : a, k = o.frame ? ease(o.frame.t / .7) : 0;
    const S = lerp(a.S, b.S, k), cx = W / 2 - lerp(a.x, b.x, k) * S, cy = H / 2 + lerp(a.z, b.z, k) * S, F = 70, lk = o.label || 1;
    const X = (x) => cx + x * S, Y = (z) => cy - z * S;
    const rect = (x0, z0, x1, z1, f) => { ctx.fillStyle = f; ctx.fillRect(X(x0), Y(z1), (x1 - x0) * S, (z1 - z0) * S); };
    const seg = (x1, z1, x2, z2, c, wd, d) => { ctx.beginPath(); ctx.setLineDash(d ? d.map((q) => q * S) : []); ctx.strokeStyle = c; ctx.lineWidth = Math.max(1.2, wd * S); ctx.moveTo(X(x1), Y(z1)); ctx.lineTo(X(x2), Y(z2)); ctx.stroke(); ctx.setLineDash([]); };
    const circ = (x, z, r, f) => { ctx.fillStyle = f; ctx.beginPath(); ctx.arc(X(x), Y(z), r * S, 0, 7); ctx.fill(); };
    const poly = (p, f) => { ctx.fillStyle = f; ctx.beginPath(); p.forEach((q, i) => (i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])))); ctx.closePath(); ctx.fill(); };

    ctx.fillStyle = P.top; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) circ(((i * 37) % 80) - 40, ((i * 53) % 80) - 40, .35 + (i % 3) * .16, P.tuft);
    const Z1 = lay === 'tee' ? HW : F, arm = { cross: [-F, F], tee: [-F, F], roundabout: [-F, F], 'tee-left': [-F, 0], 'tee-right': [0, F] }[lay];
    const kb = .32, fp = w.houses || w.schoolzone || !straightish(w) ? 1.7 : 0;
    if (w.gravel) rect(-HW - 2.4, -F, HW + 2.4, F, w.night ? '#4B4640' : '#CDB99A');
    // Footpath, kerb, then road: three layers, widest first.
    [[fp + kb, P.path], [kb, P.kerb], [0, P.road]].forEach(([g, c]) => {
      if (g > 1 && !fp) return;
      rect(-HW - g, -F, HW + g, Z1 + (lay === 'tee' ? g : 0), c); if (arm) rect(arm[0] - (arm[0] ? 0 : g), -HW - g, arm[1] + (arm[1] ? 0 : g), HW + g, c);
      if (lay === 'roundabout') circ(0, 0, G.RR + g, c);
      if (w.slip) poly([[-3.5, -16 - g], [-6.8 - g, -10.4 - g * .4], [-10.4 - g * .4, -6.8 - g], [-16 - g, -3.5], [-3.5, -3.5]], c);
    });
    if (arm && lay !== 'roundabout') { // cover the inside edges of the kerbs where the roads meet
      rect(-HW, -HW - 2.2, HW, HW + (lay === 'tee' ? 0 : 2.2), P.road); rect(Math.max(arm[0], -HW - 2.2), -HW, Math.min(arm[1], HW + 2.2), HW, P.road);
    }
    if (w.freeway) poly([[-HW, 2], [-HW - 3.6, 13], [-HW - 9, 44], [-HW - 5, 44], [-HW, 20]], P.road);
    if (w.slip) { poly([[-4, -7.6], [-7.6, -4], [-4, -4]], P.kerb); poly([[-4.4, -6.7], [-6.7, -4.4], [-4.4, -4.4]], P.top); }

    // Lines
    const cen = w.centre || 'broken', dash = [2.4, 2], lw = .16;
    const centre = (z0, z1) => { if (cen === 'double') { seg(-.22, z0, -.22, z1, P.line, lw); seg(.22, z0, .22, z1, P.line, lw); } else if (cen === 'single') seg(0, z0, 0, z1, P.line, lw); else if (cen === 'combo-broken-yours') { seg(.22, z0, .22, z1, P.line, lw); seg(-.22, z0, -.22, z1, P.line, lw, dash); } else if (cen === 'combo-cont-yours') { seg(-.22, z0, -.22, z1, P.line, lw); seg(.22, z0, .22, z1, P.line, lw, dash); } else seg(0, z0, 0, z1, P.line, lw, dash); };
    const E = lay === 'roundabout' ? G.RR + .3 : HW + .7, runs = straightish(w) ? [[-F, F]] : lay === 'tee' ? [[-E, -F]] : [[-E, -F], [E, F]];
    runs.forEach(([z0, z1]) => { centre(z0, z1); [-1, 1].forEach((d) => { if (!(w.freeway && d < 0) && straightish(w)) seg(d * (HW - .3), z0, d * (HW - .3), z1, P.edge, .1); if (G.multi) seg(d * 3.5, z0, d * 3.5, z1, P.line, .13, [1.6, 2.4]); }); });
    if (arm) { if (arm[0]) seg(-E, 0, -F, 0, P.line, lw, dash); if (arm[1]) seg(E, 0, F, 0, P.line, lw, dash); }
    if (w.bikelane) { rect(-HW, -F, -HW + 2, -HW - .7, '#3E9B7A'); rect(-HW, HW + .7, -HW + 2, F, '#3E9B7A'); seg(-HW + 2, -F, -HW + 2, -HW - .7, P.line, .12); seg(-HW + 2, HW + .7, -HW + 2, F, P.line, .12); }
    if (w.yellowline) seg(-HW + .3, -F, -HW + .3, F, '#FFC42E', .24);
    if (lay === 'roundabout') {
      ctx.strokeStyle = P.line; ctx.lineWidth = .14 * S; if (G.multi) { ctx.setLineDash([1.4 * S, 1.8 * S]); ctx.beginPath(); ctx.arc(X(0), Y(0), 8.5 * S, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
      const gap = Math.asin(HW / G.RR); // give way lines across each way in
      ctx.setLineDash([.6 * S, .5 * S]); ctx.lineWidth = .3 * S; [0, 1, 2, 3].forEach((q) => { const c = q * PI / 2 + PI / 2; ctx.beginPath(); ctx.arc(X(0), Y(0), (G.RR + .1) * S, c, c + gap); ctx.stroke(); }); ctx.setLineDash([]);
      circ(0, 0, G.RR - 5, P.kerb); circ(0, 0, G.RR - 5.35, P.top); [[-1.2, .9, 1.1], [1, -.8, .9], [.9, 1.3, .7]].forEach(([x, z, r]) => { circ(x, z, r, P.tree[0]); circ(x - .15, z + .2, r * .7, P.tree[1]); });
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = .2 * S; // which way round: clockwise
      [-.7, PI - .7].forEach((q) => { const r = (G.multi ? 7.25 : 6.5) * S; ctx.beginPath(); ctx.arc(X(0), Y(0), r, q, q + .5); ctx.stroke(); ctx.save(); ctx.translate(X(0), Y(0)); ctx.rotate(q + .5); ctx.beginPath(); ctx.moveTo(r - .55 * S, 0); ctx.lineTo(r + .55 * S, 0); ctx.lineTo(r, .95 * S); ctx.fill(); ctx.restore(); });
    }
    const stopZ = straightish(w) ? -2 : -HW - .7;
    if (w.control === 'stop' || w.crossing === 'children' || w.control === 'signals') seg(-HW + (w.bikelane ? 2 : .3), stopZ, -.25, stopZ, P.line, .4);
    if (w.control === 'giveway') seg(-HW + .3, stopZ, -.25, stopZ, P.line, .4, [.6, .4]);
    if (w.arrows === 'right') { const x = G.YL; seg(x, -11.5, x, -7.6, P.line, .26); seg(x - .1, -7.7, x + 1, -7.7, P.line, .26); poly([[x + .9, -7], [x + 1.9, -7.7], [x + .9, -8.4]], P.line); }
    if (w.crossing) { const n = 7, st = (2 * HW - .8) / n; for (let i = 0; i < n; i++) rect(-HW + .4 + i * st, -.2, -HW + .4 + i * st + st * .55, 3.8, P.line); }
    if (w.keepclear) { [[-3.4], [3.4]].forEach(([z]) => seg(-HW + .3, z, -.3, z, P.line, .22)); ctx.save(); ctx.translate(X(-HW / 2), Y(0)); signText(ctx, ['KEEP', 'CLEAR'], 0, 0, 1.15 * S, P.line); ctx.restore(); }
    if (lay === 'railway') {
      rect(-F, -.5, F, 3.2, w.night ? '#4A4552' : '#A79C94'); rect(-HW, -2.6, HW, 5.2, P.road);
      ctx.save(); ctx.beginPath(); ctx.rect(X(-HW), Y(5.2), 2 * HW * S, 7.8 * S); ctx.clip(); for (let i = -8; i < 14; i++) { seg(-HW - 4 + i, -2.6, -HW + 3.8 + i, 5.2, '#FFC42E', .13); seg(HW + 4 - i, -2.6, HW - 3.8 - i, 5.2, '#FFC42E', .13); } ctx.restore();
      for (let x = -40; x < 40; x += 1) if (Math.abs(x) > HW) rect(x, .1, x + .35, 2.6, '#7A5A40'); [.55, 2.05].forEach((z) => seg(-F, z, F, z, '#E8EDF6', .16));
      if (w.boom !== 'none') seg(-HW + .3, -3.1, -.25, -3.1, P.line, .4);
    }
    if (w.flood) { rect(-F, -2, F, 7, w.night ? '#2C4F7C' : '#7FB9DB'); for (let i = 0; i < 9; i++) seg(-20 + i * 5, -1 + (i * 3) % 7, -18 + i * 5, -1 + (i * 3) % 7, 'rgba(255,255,255,.65)', .16); }

    // Trees and houses
    const tree = (x, z, r) => { circ(x + .5, z - .5, r, P.shadow); circ(x, z, r, P.tree[0]); circ(x - r * .16, z + r * .18, r * .76, P.tree[1]); circ(x - r * .3, z + r * .34, r * .4, P.tree[2]); };
    TREES.forEach(([x, z], i) => { if (clearOf(m, x, z, 2.6)) tree(x, z, 1.7 + (i % 3) * .3); });
    if (w.houses || w.schoolzone) HOUSES.forEach(([x, z, q]) => { const hx = Math.sign(x) * Math.max(Math.abs(x), HW + 8); if (!clearOf(m, hx, z, 4.6)) return; rect(hx - 3.6, z - 4.1, hx + 4.4, z + 3.4, P.shadow); rect(hx - 4, z - 3.6, hx + 4, z + 3.8, shadeAny(P.roof[q], .88)); rect(hx - 4, z + .1, hx + 4, z + 3.8, P.roof[q]); });
    if (w.hydrant) { circ(-HW - 1, 4, .42, '#fff'); circ(-HW - 1, 4, .32, COL.red); }

    // The way you want to go
    if (!o.frame && !(m.ask && m.ask !== 'indicator')) {
      const pts = yourPath(w, G, m.ys), M = measure(pts), far = { straight: straightish(w) ? 9 : lay === 'roundabout' ? 99 : 14, park: 0 }[w.yourIntent]; let end = Math.min(M.len - .1, far === undefined ? (lay === 'roundabout' ? 99 : 17) : far); if (lay === 'roundabout') end = M.len - 8;
      if (end > 1) { ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; [['#fff', .62], [COL.you, .36]].forEach(([c, wd]) => { ctx.strokeStyle = c; ctx.lineWidth = wd * S; ctx.setLineDash([.9 * S, 1 * S]); ctx.beginPath(); for (let d = 2.6; d < end; d += .4) { const q = along(M, d); d === 2.6 ? ctx.moveTo(X(q.x), Y(q.z)) : ctx.lineTo(X(q.x), Y(q.z)); } ctx.stroke(); ctx.setLineDash([]); });
        ctx.lineCap = 'butt'; const q = poseOn(M, end, .5); ctx.save(); ctx.translate(X(q.x), Y(q.z)); ctx.rotate(q.h); ctx.beginPath(); ctx.moveTo(0, -1.1 * S); ctx.lineTo(.85 * S, .5 * S); ctx.lineTo(-.85 * S, .5 * S); ctx.closePath(); ctx.fillStyle = COL.you; ctx.strokeStyle = '#fff'; ctx.lineWidth = .16 * S; ctx.fill(); ctx.stroke(); ctx.restore(); }
    }
    // Cars
    const tags = [];
    const car = (x, z, h, type, c, you, ind, ghost) => {
      const [L, B] = sizeOf(type), s = S * (type === 'bike' || type === 'moto' ? 1.35 : 1.12); ctx.save(); ctx.translate(X(x), Y(z)); if (ghost) ctx.globalAlpha = .45;
      ctx.save(); ctx.translate(.25 * S, .25 * S); ctx.rotate(h); ctx.fillStyle = P.shadow; rr(ctx, -B / 2 * s, -L / 2 * s, B * s, L * s, .4 * s); ctx.fill(); ctx.restore(); ctx.rotate(h);
      if (type === 'bike' || type === 'moto') {
        ctx.fillStyle = '#1b1f33'; [-L / 2, L / 2 - .5].forEach((y) => { rr(ctx, -.09 * s, y * s, .18 * s, .5 * s, .09 * s); ctx.fill(); }); ctx.fillStyle = c; rr(ctx, -.14 * s, -.6 * s, .28 * s, 1.2 * s, .14 * s); ctx.fill();
        rr(ctx, -.34 * s, -.32 * s, .68 * s, .6 * s, .25 * s); ctx.fill(); ctx.strokeStyle = '#1b1f33'; ctx.lineWidth = .09 * s; ctx.beginPath(); ctx.moveTo(-.36 * s, -.55 * s); ctx.lineTo(.36 * s, -.55 * s); ctx.stroke(); ctx.fillStyle = type === 'moto' ? '#1b1f33' : '#fff'; ctx.beginPath(); ctx.arc(0, -.1 * s, .24 * s, 0, 7); ctx.fill(); ctx.strokeStyle = '#1b1f33'; ctx.lineWidth = .05 * s; ctx.stroke();
      } else {
        const big = type === 'bus' || type === 'truck' || type === 'ambulance' || type === 'train';
        ctx.fillStyle = c; rr(ctx, -B / 2 * s, -L / 2 * s, B * s, L * s, (big ? .25 : .5) * s); ctx.fill(); ctx.strokeStyle = you ? '#fff' : 'rgba(29,37,80,.55)'; ctx.lineWidth = you ? .2 * s : .08 * s; ctx.stroke();
        const glass = '#26315F';
        if (type === 'truck') { ctx.fillStyle = '#5E6F97'; rr(ctx, -B / 2 * s, -L / 2 * s, B * s, 2 * s, .25 * s); ctx.fill(); ctx.fillStyle = glass; ctx.fillRect(-.95 * s, (-L / 2 + .4) * s, 1.9 * s, .55 * s); ctx.strokeStyle = 'rgba(29,37,80,.3)'; ctx.lineWidth = .06 * s; ctx.strokeRect(-1.05 * s, (-L / 2 + 2.3) * s, 2.1 * s, (L - 2.6) * s); }
        else if (big) { ctx.fillStyle = glass; rr(ctx, -B * .42 * s, (-L / 2 + .3) * s, B * .84 * s, .7 * s, .12 * s); ctx.fill(); ctx.fillStyle = type === 'ambulance' ? COL.red : type === 'train' ? '#1E7A4E' : '#2F6F9E'; ctx.fillRect(-B / 2 * s, (-L / 2 + 1.6) * s, .22 * s, (L - 2.2) * s); ctx.fillRect((B / 2 - .22) * s, (-L / 2 + 1.6) * s, .22 * s, (L - 2.2) * s); if (type === 'ambulance') { ctx.fillRect(-.16 * s, -.2 * s, .32 * s, 1.5 * s); ctx.fillRect(-.75 * s, .38 * s, 1.5 * s, .32 * s); } else { ctx.fillStyle = 'rgba(29,37,80,.14)'; ctx.fillRect(-.6 * s, -.8 * s, 1.2 * s, 2.4 * s); } }
        else { ctx.fillStyle = glass; ctx.beginPath(); ctx.moveTo(-.74 * s, -.75 * s); ctx.quadraticCurveTo(0, -1.15 * s, .74 * s, -.75 * s); ctx.lineTo(.6 * s, -.15 * s); ctx.lineTo(-.6 * s, -.15 * s); ctx.fill(); ctx.beginPath(); ctx.moveTo(-.6 * s, 1.15 * s); ctx.lineTo(.6 * s, 1.15 * s); ctx.lineTo(.7 * s, 1.55 * s); ctx.lineTo(-.7 * s, 1.55 * s); ctx.fill(); ctx.fillRect(-.78 * s, -.05 * s, .12 * s, 1.1 * s); ctx.fillRect(.66 * s, -.05 * s, .12 * s, 1.1 * s); }
        ctx.fillStyle = '#FFF3B8'; [-1, 1].forEach((d) => { rr(ctx, (d * B * .33 - .22) * s, (-L / 2 + .06) * s, .44 * s, .2 * s, .08 * s); ctx.fill(); }); ctx.fillStyle = '#E8293F'; [-1, 1].forEach((d) => { rr(ctx, (d * B * .33 - .22) * s, (L / 2 - .24) * s, .44 * s, .18 * s, .08 * s); ctx.fill(); });
        if (type === 'police' || type === 'ambulance') { const on = blink(t, 1); [[-.42, '#2F7BFF', on], [.42, '#FF3348', !on]].forEach(([dx, cc, lit]) => { ctx.fillStyle = lit ? cc : shade(cc, .5); rr(ctx, (dx - .36) * s, (type === 'ambulance' ? -1.5 : .25) * s, .72 * s, .36 * s, .1 * s); ctx.fill(); }); }
        const flash = type === 'breakdown' ? 'both' : ind; if (flash && blink(t)) { ctx.fillStyle = '#FFA51F'; [-1, 1].forEach((d) => { if (flash === 'both' || flash === (d < 0 ? 'left' : 'right')) [-L / 2 + .35, L / 2 - .35].forEach((y) => { ctx.beginPath(); ctx.arc(d * B * .5 * s, y * s, .3 * s, 0, 7); ctx.fill(); }); }); }
      }
      ctx.restore();
    };
    (o.frame ? o.frame.trains : []).forEach((tr) => { for (let i = 0; i < 4; i++) car(tr.x - Math.sin(tr.h) * i * 20.6 * 1.12, tr.z, tr.h, 'train', '#E9EEF6'); });
    m.cars.forEach(({ c, x, z, h }) => { const cc = col(c.color); if (!o.frame && !['stopped', 'circ', undefined].includes(c.intent)) { const L = sizeOf(c.type)[0] / 2 + .5, s = Math.sin(h), q = Math.cos(h); const n = c.type === 'bike' || c.type === 'moto' ? 2.2 : 3.4; ctx.lineCap = 'round'; [['rgba(29,37,80,.55)', .5], ['#fff', .28]].forEach(([k2, wd]) => { ctx.strokeStyle = k2; ctx.lineWidth = wd * S; const px = X(x + s * L), py = Y(z + q * L), ex = c.intent === 'right' ? 1.4 : 0; ctx.beginPath(); ctx.moveTo(px, py); const tx = X(x + s * (L + n) + q * ex), ty = Y(z + q * (L + n) - s * ex); ctx.lineTo(tx, ty); const A = Math.atan2(ty - py, tx - px); ctx.moveTo(tx - Math.cos(A - .6) * .9 * S, ty - Math.sin(A - .6) * .9 * S); ctx.lineTo(tx, ty); ctx.lineTo(tx - Math.cos(A + .6) * .9 * S, ty - Math.sin(A + .6) * .9 * S); ctx.stroke(); }); ctx.lineCap = 'butt'; }
      car(x, z, h, c.type, cc, false, c.intent === 'right' ? 'right' : null); if (c.label) tags.push([x, z, h, c, cc]); });
    m.peds.forEach((p) => { ctx.save(); ctx.translate(X(p.x), Y(p.z)); ctx.rotate(p.h); const s = S * 1.35, st = o.frame ? Math.sin(t * 9) * .16 : .1; ctx.fillStyle = P.shadow; ctx.beginPath(); ctx.ellipse(.15 * s, .15 * s, .46 * s, .3 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#2B3A78'; [-1, 1].forEach((d) => { rr(ctx, (d * .16 - .09) * s, (-.2 + d * st) * s, .18 * s, .36 * s, .08 * s); ctx.fill(); }); ctx.fillStyle = '#E8553D'; ctx.beginPath(); ctx.ellipse(0, 0, .44 * s, .24 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#5A3A28'; ctx.beginPath(); ctx.arc(0, -.02 * s, .21 * s, 0, 7); ctx.fill(); ctx.restore(); });
    if (m.animal) { const s = S * 1.2; ctx.save(); ctx.translate(X(m.animal.x), Y(m.animal.z + m.animal.y)); ctx.rotate(-PI / 2); ctx.fillStyle = '#9A6A3C'; ctx.beginPath(); ctx.ellipse(0, 0, .42 * s, .8 * s, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -1 * s, .26 * s, .36 * s, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#9A6A3C'; ctx.lineWidth = .22 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, .7 * s); ctx.quadraticCurveTo(.1 * s, 1.5 * s, .5 * s, 1.9 * s); ctx.stroke(); [-1, 1].forEach((d) => { ctx.beginPath(); ctx.ellipse(d * .16 * s, -1.3 * s, .08 * s, .22 * s, d * .3, 0, 7); ctx.fill(); }); ctx.restore(); ctx.lineCap = 'butt'; }
    const person = (x, z, c) => { circ(x + .15, z - .15, .55, P.shadow); circ(x, z, .55, c); circ(x, z, .3, COL.skin); };
    if (w.officer) { person(1.2, 1.2, '#1E4FA8'); seg(1.2, 1, -.6, .6, COL.skin, .28); circ(-.7, .6, .26, '#fff'); tags.push([1.2, 1.2, 0, { label: 'Officer' }, '#7FB0FF']); }
    if (w.worker) person(-HW - 1.4, 6, '#FF7A2F');
    if (w.controller) { person(-HW - .9, 1, '#FF7A2F'); ctx.save(); ctx.translate(X(-HW + .6), Y(1.4)); signFace(ctx, 'stop', S * 1.3); ctx.restore(); }
    if (w.powerline) { ctx.lineCap = 'round'; seg(-HW - 2.4, 12, -HW + .5, 4.5, P.trunk, .5); ctx.strokeStyle = '#1b1f33'; ctx.lineWidth = .2 * S; ctx.beginPath(); ctx.moveTo(X(-HW + .4), Y(4.7)); ctx.bezierCurveTo(X(-1), Y(7), X(0), Y(1), X(HW + 1), Y(3)); ctx.stroke(); ctx.lineCap = 'butt'; if (blink(t, .8) || o.still) { circ(HW + 1, 3, .5, COL.yellow); circ(HW + 1, 3, .25, '#fff'); } }
    if (m.signals) [[-HW - 1.4, -HW - 1.6, 1], [HW + 1.4, HW + 1.4, 0]].forEach(([x, z, near]) => { if (straightish(w)) { z = near ? -2.4 : 4.8; } topSignal(ctx, X(x), Y(z), S, m.signals, t); });
    signsFor(m).forEach(([x, z, kind, text]) => { ctx.save(); ctx.translate(X(x - (kind === 'text' ? .6 : 0)), Y(z)); signFace(ctx, kind, S * (kind === 'text' || kind === 'flag' ? .85 : 1.25), text); ctx.restore(); });
    if (lay === 'railway' && w.boom !== 'none') { const len = lerp(HW + .4, .8, m.boomUp); [[-HW - .7, -2.9, 1], [HW + .7, 5.5, -1]].forEach(([x, z, d]) => { circ(x, z, .42, '#fff'); for (let i = 0; i < 6; i++) seg(x + d * len * i / 6, z, x + d * len * (i + 1) / 6, z, i % 2 ? '#fff' : COL.red, .34); if (m.flashing) { const on = blink(t, .9); circ(x - .55 * d, z - .9, .38, on ? '#FF2D45' : '#5A1822'); circ(x + .55 * d, z - .9, .38, on ? '#5A1822' : '#FF2D45'); } }); }

    // You, last, so nothing hides you
    if (m.ask === 'lane') [-5.25, -1.75].forEach((x) => { car(x, m.ys.z, 0, 'car', COL.you, true, null, true); }); else car(m.you.x, m.you.z, m.you.h, 'car', COL.you, true, o.frame ? o.frame.ind : null);
    tags.forEach(([x, z, h, c, cc]) => { const L = sizeOf(c.type)[0] / 2; const side = Math.abs(Math.sin(h)) > .7; side ? tag(ctx, X(x), Y(z) - 1.75 * S - 6 * lk, name(c.label), cc, lk) : tag(ctx, X(x) + (x < -HW + 2 && !G.multi ? -1 : 1) * (2 * S + 18 * lk), Y(z), name(c.label), cc, lk); });
    if (m.ask === 'lane') { tag(ctx, X(-5.25) - 1.6 * S - 22 * lk, Y(m.ys.z), 'You?', '#fff', lk, true); tag(ctx, X(-1.75) + 2 * S + 16 * lk, Y(m.ys.z), 'You?', '#fff', lk, true); } else { const s = Math.abs(Math.sin(m.you.h)) > .7; tag(ctx, X(m.you.x) + (s ? 0 : -1.4 * S - 20 * lk), Y(m.you.z) + (s ? 1.7 * S + 6 * lk : 0), 'You', '#fff', lk, true); }
    if (w.hazard && m.haz.show) ring(ctx, X(w.hazard.x), Y(w.hazard.z), 2.3 * S, m.haz.ok, w.hazard.label, lk);
  };
  const name = (l) => (/^[A-Z]$/.test(l) && l !== 'Q' ? 'Car ' + l : l === 'Q' ? 'Queue' : l);
  const shadeAny = (c, f) => shade(c, f);
  function ring(ctx, x, y, r, ok, label, k) { ctx.lineWidth = 7 * k; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.lineWidth = 4 * k; ctx.strokeStyle = ok ? '#1E7A4E' : COL.you; ctx.stroke(); }
  function topSignal(ctx, x, y, S, sig, t) {
    const u = S * 1.15; ctx.save(); ctx.translate(x, y); const on = (k) => sig.main === k || (sig.main === 'flash' && k === 'amber' && blink(t, .8));
    ctx.fillStyle = '#1b1f33'; ctx.strokeStyle = '#fff'; ctx.lineWidth = .1 * u; rr(ctx, -.55 * u, -1.55 * u, 1.1 * u, 3.1 * u, .3 * u); ctx.fill(); ctx.stroke();
    [['red', -1, '#FF3348'], ['amber', 0, '#FFB703'], ['green', 1, '#2FD67B']].forEach(([k, dy, c]) => { ctx.fillStyle = on(k) ? c : '#414866'; ctx.beginPath(); ctx.arc(0, dy * .95 * u, .36 * u, 0, 7); ctx.fill(); });
    if (sig.arrow) { const L = /^left/.test(sig.arrow), g = /green$/.test(sig.arrow), d = L ? -1 : 1, y0 = g ? .95 : -.95; ctx.fillStyle = '#1b1f33'; rr(ctx, (d * 1.18 - .55) * u, (y0 - .6) * u, 1.1 * u, 1.2 * u, .3 * u); ctx.fill(); ctx.stroke(); ctx.fillStyle = ctx.strokeStyle = g ? '#2FD67B' : '#FF3348'; ctx.lineWidth = .16 * u; const ax = d * 1.18 * u, ay = y0 * u; ctx.beginPath(); ctx.moveTo(ax - d * .32 * u, ay); ctx.lineTo(ax + d * .1 * u, ay); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ax + d * .38 * u, ay); ctx.lineTo(ax, ay - .32 * u); ctx.lineTo(ax, ay + .32 * u); ctx.fill(); }
    ctx.restore();
  }

  /* ==== FROM YOUR SEAT ==================================================== */
  const V = { W: 600, H: 420, x: 0, y: 2.7, z: 0, f: 260, pitch: .2, yaw: 0 };
  const cam = (x, y, z) => { const a = x - V.x, b = y - V.y, c = z - V.z, cy = Math.cos(V.yaw), sy = Math.sin(V.yaw), X = a * cy - c * sy, Z = a * sy + c * cy, cp = Math.cos(V.pitch), sp = Math.sin(V.pitch); return [X, b * cp + Z * sp, -b * sp + Z * cp]; };
  const scr = (q) => { const k = V.f / Math.max(.35, q[2]); return { x: V.W / 2 + q[0] * k, y: V.H * .47 - q[1] * k, s: k, d: q[2] }; };
  const proj = (x, y, z) => scr(cam(x, y, z));
  const horizon = () => V.H * .47 - V.f * Math.tan(V.pitch);
  function face(ctx, pts, fill, stroke, lw) {
    const N = .7, c = pts.map((p) => cam(p[0], p[1], p[2])), out = [];
    for (let i = 0; i < c.length; i++) { const a = c[i], b = c[(i + 1) % c.length], ia = a[2] > N, ib = b[2] > N; if (ia) out.push(a); if (ia !== ib) { const k = (N - a[2]) / (b[2] - a[2]); out.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k), N]); } }
    if (out.length < 3) return; ctx.beginPath(); out.forEach((q, i) => { const s = scr(q); i ? ctx.lineTo(s.x, s.y) : ctx.moveTo(s.x, s.y); }); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); if (!stroke) { ctx.strokeStyle = fill; ctx.lineWidth = .6; ctx.stroke(); } } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }
  // A solid with a flat bottom and top (the top may be smaller, for car cabins). Only the sides you can see are drawn.
  function solid(ctx, o) {
    const s = Math.sin(o.h || 0), c = Math.cos(o.h || 0), at = (r, f, y) => [o.x + c * r + s * f, y, o.z - s * r + c * f], i = o.in || [0, 0, 0], b = o.w / 2, l = o.l / 2, y0 = o.y, y1 = o.y + o.t, m = o.off || 0;
    const B = [[-b, -l + m], [b, -l + m], [b, l + m], [-b, l + m]].map(([r, f]) => at(r, f, y0)), T = [[-b + i[0], -l + i[1] + m], [b - i[0], -l + i[1] + m], [b - i[0], l - i[2] + m], [-b + i[0], l - i[2] + m]].map(([r, f]) => at(r, f, y1));
    const sides = [[0, 1, -s, -c, 'back'], [1, 2, c, -s, 'right'], [2, 3, s, c, 'front'], [3, 0, -c, s, 'left']];
    sides.forEach(([a, d, nx, nz, id]) => { const mx = (B[a][0] + B[d][0]) / 2, mz = (B[a][2] + B[d][2]) / 2; if (nx * (V.x - mx) + nz * (V.z - mz) <= 0) return; const lit = .8 + .14 * (nx * -.5 - nz * .6); const cc = (o.faces && o.faces[id]) || o.c; face(ctx, [B[a], B[d], T[d], T[a]], shade(cc, lit * o.k)); if (o.on) o.on(ctx, id, B[a], B[d], T[d], T[a]); });
    if (V.y > y1) face(ctx, T, shade(o.top || o.c, 1.04 * o.k)); return { at };
  }
  const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // A patch on a side: u runs along it, v runs up it.
  const patch = (ctx, A, B, C, D, u0, u1, v0, v1, f) => face(ctx, [mix(mix(A, B, u0), mix(D, C, u0), v0), mix(mix(A, B, u1), mix(D, C, u1), v0), mix(mix(A, B, u1), mix(D, C, u1), v1), mix(mix(A, B, u0), mix(D, C, u0), v1)], f);

  function drawCar(ctx, m, e) {
    const { P, t } = m, type = e.type, c = e.color, k = P.k, [L, B, T] = sizeOf(type), glass = shade('#2B3768', k), night = m.w.night;
    const wheels = (rad, ys, half) => { const s = Math.sin(e.h), q = Math.cos(e.h); [-1, 1].forEach((sd) => { const nx = q * sd, nz = -s * sd; if (nx * (V.x - e.x) + nz * (V.z - e.z) <= half) return; ys.forEach((f) => { const p = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, ff = f + Math.cos(a) * rad; p.push([e.x + q * sd * (half + .02) + s * ff, rad + Math.sin(a) * rad, e.z - s * sd * (half + .02) + q * ff]); } face(ctx, p, shade('#1b1f33', k)); face(ctx, p.map((v) => mix([e.x + q * sd * (half + .03) + s * f, rad, e.z - s * sd * (half + .03) + q * f], v, .5)), shade('#AEB9CF', k)); }); }); };
    const shadow = () => { const s = Math.sin(e.h), q = Math.cos(e.h), b = B / 2 + .2, l = L / 2 + .2; face(ctx, [[-b, -l], [b, -l], [b, l], [-b, l]].map(([r, f]) => [e.x + q * r + s * f, .02, e.z - s * r + q * f]), P.shadow); };
    const lamps = (id, A, D, C, E, v0, v1) => { const f = id === 'front' ? '#FFF3B8' : '#E8293F'; if (id !== 'front' && id !== 'back') return; patch(ctx, A, D, C, E, .06, .27, v0, v1, f); patch(ctx, A, D, C, E, .73, .94, v0, v1, f); const fl = e.ind || (type === 'breakdown' ? 'both' : null); if (fl && blink(t)) { const Lh = id === 'back' ? [0, .1] : [.9, 1], Rh = id === 'back' ? [.9, 1] : [0, .1]; if (fl !== 'right') patch(ctx, A, D, C, E, ...Lh, v0 - .12, v1 + .1, '#FFA51F'); if (fl !== 'left') patch(ctx, A, D, C, E, ...Rh, v0 - .12, v1 + .1, '#FFA51F'); } if (id === 'front' && night) { const g = scr(cam(...mix(A, D, .5))); if (g.d > 1) { const r = g.s * 1.8, y = g.y - g.s * .4, gr = ctx.createRadialGradient(g.x, y, 0, g.x, y, r); gr.addColorStop(0, 'rgba(255,244,200,.85)'); gr.addColorStop(1, 'rgba(255,244,200,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(g.x, y, r, 0, 7); ctx.fill(); } } };
    shadow();
    if (type === 'bike' || type === 'moto') {
      const s = Math.sin(e.h), q = Math.cos(e.h), R = type === 'moto' ? .32 : .34, at = (r, f, y) => proj(e.x + q * r + s * f, y, e.z - s * r + q * f), g = at(0, 0, .9); if (g.d < 1) return;
      [-.6, .6].sort((a, b) => at(0, b, 0).d - at(0, a, 0).d).forEach((f) => { const o = at(0, f, R), wide = Math.max(.12, Math.abs(Math.sin(e.h - V.yaw))); ctx.strokeStyle = '#1b1f33'; ctx.lineWidth = Math.max(1.5, o.s * (type === 'moto' ? .13 : .07)); ctx.beginPath(); ctx.ellipse(o.x, o.y, o.s * R * wide, o.s * R, 0, 0, 7); ctx.stroke(); });
      solid(ctx, { x: e.x, z: e.z, h: e.h, y: .4, t: .4, w: type === 'moto' ? .4 : .14, l: 1, c, k }); solid(ctx, { x: e.x, z: e.z, h: e.h, y: .8, t: .7, w: .5, l: .42, in: [.08, .05, .1], c: type === 'moto' ? '#26315F' : '#F2A33A', k });
      const hd = at(0, .1, 1.72); ctx.fillStyle = shade(type === 'moto' ? c : '#ffffff', k); ctx.beginPath(); ctx.arc(hd.x, hd.y, hd.s * .19, 0, 7); ctx.fill(); if (type === 'moto' && Math.cos(e.h - V.yaw) < 0) { const f = at(0, .8, .85); ctx.fillStyle = '#FFF3B8'; ctx.beginPath(); ctx.arc(f.x, f.y, f.s * .13, 0, 7); ctx.fill(); } else { const f = at(0, -.75, .7); ctx.fillStyle = '#E8293F'; ctx.beginPath(); ctx.arc(f.x, f.y, f.s * .08, 0, 7); ctx.fill(); } return;
    }
    if (type === 'train') { solid(ctx, { ...e, y: .4, t: T - .4, w: B, l: L, c: '#E9EEF6', k, on: (g, id, A, D, C, E) => { if (id === 'left' || id === 'right') { patch(g, A, D, C, E, 0, 1, .08, .3, shade('#1E7A4E', k)); for (let i = 0; i < 9; i++) patch(g, A, D, C, E, .03 + i * .108, .03 + i * .108 + .085, .45, .78, glass); } else patch(g, A, D, C, E, .1, .9, .45, .85, glass); } }); return; }
    if (type === 'truck') { solid(ctx, { ...e, y: .55, t: T - .55, w: B, l: L - 2.3, off: -1.15, c, k, on: (g, id, A, D, C, E) => { if (id === 'back') { patch(g, A, D, C, E, .49, .51, .04, .96, 'rgba(29,37,80,.45)'); lamps(id, A, D, C, E, .02, .09); } } }); solid(ctx, { ...e, y: .55, t: 1.9, w: B * .96, l: 2.1, off: L / 2 - 1.05, in: [0, 0, .3], c: '#5E6F97', k, on: (g, id, A, D, C, E) => { if (id === 'back') return; patch(g, A, D, C, E, .12, .88, .5, .92, glass); lamps(id, A, D, C, E, .05, .18); } }); wheels(.5, [-3.2, -2, 3.1], B / 2); return; }
    if (type === 'bus' || type === 'ambulance') { const amb = type === 'ambulance'; solid(ctx, { ...e, y: .35, t: T - .35, w: B, l: L, c, k, in: amb ? [0, 0, .5] : [0, 0, .1], on: (g, id, A, D, C, E) => { if (id === 'left' || id === 'right') { patch(g, A, D, C, E, 0, 1, .16, .3, shade(amb ? COL.red : '#2F6F9E', k)); if (amb) patch(g, A, D, C, E, id === 'right' ? .72 : .08, id === 'right' ? .92 : .28, .5, .85, glass); else for (let i = 0; i < 7; i++) patch(g, A, D, C, E, .03 + i * .138, .03 + i * .138 + .118, .45, .82, glass); } else { patch(g, A, D, C, E, .08, .92, id === 'front' ? .42 : .52, .88, glass); lamps(id, A, D, C, E, .08, .18); if (!amb && id === 'back') { const q = scr(cam(...mix(mix(A, D, .5), mix(E, C, .5), .34))); if (q.s > 8) { g.save(); g.translate(q.x, q.y); signFace(g, 'giveway', q.s * .62); g.restore(); } } } } }); wheels(.45, [-L * .3, L * .3], B / 2); }
    else { solid(ctx, { ...e, y: .28, t: .62, w: B, l: L, c, k, in: [.05, .05, .1], on: (g, id, A, D, C, E) => { lamps(id, A, D, C, E, .5, .82); if (id === 'back' || id === 'front') { patch(g, A, D, C, E, .36, .64, .28, .5, shade('#ffffff', k)); patch(g, A, D, C, E, 0, 1, 0, .16, shade('#2B3150', k)); } } });
      solid(ctx, { ...e, y: .88, t: .58, w: B * .92, l: 2.5, off: -.25, in: [.2, .45, .62], c, k, top: c, on: (g, id, A, D, C, E) => { if (id === 'back' || id === 'front') patch(g, A, D, C, E, .06, .94, .1, .9, glass); else { patch(g, A, D, C, E, .08, .48, .12, .86, glass); patch(g, A, D, C, E, .53, .9, .12, .86, glass); } } }); wheels(.34, [-1.35, 1.35], B / 2); }
    if (type === 'police' || type === 'ambulance') { const on = blink(t, 1), y = type === 'police' ? 1.62 : T + .15, s = Math.sin(e.h), q = Math.cos(e.h), f0 = type === 'police' ? -.2 : 1.4; [[-.42, '#2F7BFF', on], [.42, '#FF3348', !on]].forEach(([r, cc, lit]) => { const p = proj(e.x + q * r + s * f0, y, e.z - s * r + q * f0); ctx.fillStyle = lit ? cc : shade(cc, .55); rr(ctx, p.x - p.s * .33, p.y - p.s * .12, p.s * .66, p.s * .26, p.s * .1); ctx.fill(); }); }
  }
  function drawPerson(ctx, m, x, z, h, coat, o = {}) {
    const k = m.P.k, p = proj(x, 0, z), kid = o.s || 1; if (p.d < 1) return; const u = p.s * kid, st = m.f ? Math.sin(m.t * 8) * .18 : .12; ctx.lineCap = 'round';
    ctx.fillStyle = m.P.shadow; ctx.beginPath(); ctx.ellipse(p.x, p.y, u * .36, u * .1, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = shade(o.legs || '#2B3A78', k); ctx.lineWidth = u * .17; [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(p.x + d * u * .08, p.y - u * .8); ctx.lineTo(p.x + d * u * (.08 + st), p.y - u * .06); ctx.stroke(); });
    ctx.fillStyle = shade(coat, k); rr(ctx, p.x - u * .25, p.y - u * 1.42, u * .5, u * .72, u * .16); ctx.fill(); if (o.vis) { ctx.fillStyle = shade('#FFF06B', k); ctx.fillRect(p.x - u * .25, p.y - u * 1.12, u * .5, u * .1); }
    ctx.strokeStyle = shade(o.arm ? COL.skin : coat, k); ctx.lineWidth = u * .13; ctx.beginPath(); ctx.moveTo(p.x - u * .22, p.y - u * 1.3); ctx.lineTo(p.x - u * (o.arm ? .75 : .3), p.y - u * (o.arm ? 1.5 : .85)); ctx.moveTo(p.x + u * .22, p.y - u * 1.3); ctx.lineTo(p.x + u * .3, p.y - u * .85); ctx.stroke();
    if (o.arm) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x - u * .78, p.y - u * 1.52, u * .14, 0, 7); ctx.fill(); }
    ctx.fillStyle = shade(COL.skin, k); ctx.beginPath(); ctx.arc(p.x, p.y - u * 1.6, u * .19, 0, 7); ctx.fill(); ctx.fillStyle = shade(o.hat || '#4A3024', k); ctx.beginPath(); ctx.arc(p.x, p.y - u * 1.64, u * .2, PI, 0); ctx.fill(); if (o.hat) ctx.fillRect(p.x - u * .26, p.y - u * 1.67, u * .52, u * .06); ctx.lineCap = 'butt';
  }

  GW.drawSeat = function (ctx, sc, o) {
    const W = o.W, H = o.H, m = moment(sc, o), { w, G, P, t } = m, HW = G.HW, lay = w.layout, lk = o.label || 1; ctx._W = W; ctx._H = H;
    const yx = m.ask === 'lane' ? -3.5 : m.you.x, back = 2.4, mirrorOnly = (e) => e.z < m.you.z - 1 && !m.f;
    V.W = W; V.H = H; V.x = yx - Math.sin(m.you.h) * back; V.z = m.you.z - Math.cos(m.you.h) * back; V.y = 2.7; V.pitch = .19;
    // Turn your head towards whatever matters, and zoom so it is easy to see.
    const see = []; m.cars.forEach((c, n) => { const p = carPose(w.cars[n], G); if (p.z > m.ys.z + 1) see.push([p.x, 1, p.z, sizeOf(w.cars[n].type)[0] / 2 * Math.abs(Math.sin(p.h)) + 1.2]); }); (w.peds || []).forEach((p) => { const q = pedAt(p, p.t, G); see.push([q.x, 1, q.z, 1]); });
    if (w.hazard) see.push([w.hazard.x, w.hazard.y, w.hazard.z, 1]); signsFor({ ...m, flags: w.flags }).forEach((s) => { if (['stop', 'giveway', 'school', 'warn', 'text', 'work', 'exit'].includes(s[2])) see.push([s[0], 2.6, s[1], 1.2]); }); if (w.controller) see.push([-HW - .9, 1, 1, 1]); if (w.officer) see.push([1.2, 1, 1.2, 1]); if (m.signals) see.push([-HW - 1.3, 4.2, straightish(w) ? -2.4 : -HW - .9, .9]);
    const base = { x: m.ask === 'lane' ? -3.5 : m.ys.x, z: m.ys.z - back }, ang = see.map((s) => { const d = Math.max(1.5, s[2] - base.z), a = Math.atan2(s[0] - base.x, d), e = Math.atan2(s[3], d); return [a - e, a + e]; });
    const lo = Math.min(-.12, ...ang.map((a) => a[0])), hi = Math.max(.12, ...ang.map((a) => a[1])), look = clamp((lo + hi) / 2, -.5, .5), half = clamp(Math.max(hi - look, look - lo) + .05, .62, 1.02), fStill = clamp(W / 2 / Math.tan(half), 175, 420);
    const kk = m.f ? ease(Math.min(1, Math.hypot(m.you.x - m.ys.x, m.you.z - m.ys.z) / 9)) : 0;
    V.yaw = m.you.h + look * (1 - kk) + (o.look || 0); V.f = lerp(fStill, 300, kk);
    const hz = horizon(), F = 90;

    // Sky, sun, clouds, hills. They slide sideways as you turn.
    const g = ctx.createLinearGradient(0, 0, 0, hz); P.sky.forEach((c, i) => g.addColorStop(i / 2, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz + 2);
    const slide = (a) => { let d = a - V.yaw; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return W / 2 + d * V.f * 1.1; };
    if (w.night) { ctx.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { ctx.globalAlpha = .25 + ((i * 37) % 10) / 16; ctx.fillRect(slide(((i * 83) % 628) / 100 - PI), (i * 29) % Math.max(20, hz - 26), 1.6, 1.6); } ctx.globalAlpha = 1; }
    if (P.sun && !w.fog) { ctx.fillStyle = P.sun; ctx.beginPath(); ctx.arc(slide(.62), Math.max(20, hz - 74), w.night ? 13 : 20, 0, 7); ctx.fill(); }
    if (!w.night) { ctx.fillStyle = P.cloud; for (let i = 0; i < 9; i++) { const x = slide(-PI + i * .7 + .2), y = hz * (.18 + (i * 7 % 5) * .1), s = 18 + (i * 5 % 4) * 7; ctx.beginPath(); ctx.ellipse(x, y, s * 1.7, s * .34, 0, 0, 7); ctx.ellipse(x - s * .4, y - s * .22, s * .7, s * .38, 0, 0, 7); ctx.ellipse(x + s * .45, y - s * .16, s * .6, s * .32, 0, 0, 7); ctx.fill(); } }
    [[P.hill[0], 26, .9, 0], [P.hill[1], 13, 1.7, 2]].forEach(([c, h, q, ph]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, hz + 2); for (let x = 0; x <= W; x += 12) { const a = V.yaw + (x - W / 2) / V.f; ctx.lineTo(x, hz - h * (.55 + .3 * Math.sin(a * 3 * q + ph) + .15 * Math.sin(a * 9 * q + ph))); } ctx.lineTo(W, hz + 2); ctx.fill(); });
    const gg = ctx.createLinearGradient(0, hz, 0, H); gg.addColorStop(0, P.ground[0]); gg.addColorStop(1, P.ground[1]); ctx.fillStyle = gg; ctx.fillRect(0, hz, W, H - hz);

    // Ground
    const flat = (x0, z0, x1, z1, c, y = .01) => face(ctx, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], c), pol = (p, c) => face(ctx, p.map((q) => [q[0], .012, q[1]]), c);
    const disc = (r, c, stroke, y = .015) => { const p = []; for (let i = 0; i < 44; i++) { const a = i / 44 * 2 * PI; p.push([Math.cos(a) * r, y, Math.sin(a) * r]); } face(ctx, p, c); };
    const arm = { cross: [-F, F], tee: [-F, F], roundabout: [-F, F], 'tee-left': [-F, 0], 'tee-right': [0, F] }[lay], Z1 = lay === 'tee' ? HW : F, fp = w.houses || w.schoolzone || !straightish(w) ? 1.7 : 0, kb = .3;
    if (w.gravel) flat(-HW - 2.4, -F, HW + 2.4, F, w.night ? '#4B4640' : '#CDB99A');
    [[fp + kb, P.path], [kb, P.kerb], [0, P.road]].forEach(([q, c]) => { if (q > 1 && !fp) return; flat(-HW - q, -F, HW + q, Z1 + (lay === 'tee' ? q : 0), c); if (arm) flat(arm[0] - (arm[0] ? 0 : q), -HW - q, arm[1] + (arm[1] ? 0 : q), HW + q, c); if (lay === 'roundabout') disc(G.RR + q, c); if (w.slip) pol([[-3.5, -16 - q], [-6.8 - q, -10.4 - q * .4], [-10.4 - q * .4, -6.8 - q], [-16 - q, -3.5], [-3.5, -3.5]], c); });
    if (arm && lay !== 'roundabout') { flat(-HW, -HW - 2.2, HW, HW + (lay === 'tee' ? 0 : 2.2), P.road); flat(Math.max(arm[0], -HW - 2.2), -HW, Math.min(arm[1], HW + 2.2), HW, P.road); }
    if (w.freeway) pol([[-HW, 2], [-HW, 20], [-HW - 5, 44], [-HW - 9, 44], [-HW - 3.6, 13]], P.road);
    if (w.slip) { pol([[-4, -7.6], [-7.6, -4], [-4, -4]], P.kerb); pol([[-4.4, -6.7], [-6.7, -4.4], [-4.4, -4.4]], P.ground[0]); }
    const strip = (x, z0, z1, c, hw) => flat(x - hw, Math.min(z0, z1), x + hw, Math.max(z0, z1), c, .03), dashes = (x, a, b, c, hw) => { const s = Math.min(a, b), e = Math.max(a, b); for (let z = Math.ceil(s / 5) * 5; z < e; z += 5) strip(x, z, Math.min(z + 2.7, e), c, hw); }, across = (z, x0, x1, c, hw) => flat(x0, z - hw, x1, z + hw, c, .03);
    const cen = w.centre || 'broken', E = lay === 'roundabout' ? G.RR + .3 : HW + .7, runs = straightish(w) ? [[-F, F]] : lay === 'tee' ? [[-F, -E]] : [[-F, -E], [E, F]];
    runs.forEach(([a, b]) => { if (cen === 'double') { strip(-.2, a, b, P.line, .08); strip(.2, a, b, P.line, .08); } else if (cen === 'single') strip(0, a, b, P.line, .09); else if (cen === 'combo-broken-yours') { strip(.2, a, b, P.line, .08); dashes(-.2, a, b, P.line, .08); } else if (cen === 'combo-cont-yours') { strip(-.2, a, b, P.line, .08); dashes(.2, a, b, P.line, .08); } else dashes(0, a, b, P.line, .08); [-1, 1].forEach((d) => { if (!(w.freeway && d < 0) && straightish(w)) strip(d * (HW - .3), a, b, P.edge, .06); if (G.multi) dashes(d * 3.5, a, b, P.line, .06); }); });
    if (arm) for (let x = E; x < F; x += 5) { if (arm[0]) flat(-x - 2.7, -.08, -x, .08, P.line, .03); if (arm[1]) flat(x, -.08, x + 2.7, .08, P.line, .03); }
    if (w.bikelane) { flat(-HW, -F, -HW + 2, -HW - .7, shade('#3E9B7A', P.k), .02); flat(-HW, HW + .7, -HW + 2, F, shade('#3E9B7A', P.k), .02); strip(-HW + 2, -F, -HW - .7, P.line, .07); strip(-HW + 2, HW + .7, F, P.line, .07); }
    if (w.yellowline) strip(-HW + .3, -F, F, '#FFC42E', .12);
    const sz = straightish(w) ? -2 : -HW - .7; if (w.control === 'stop' || w.crossing === 'children' || w.control === 'signals') across(sz, -HW + (w.bikelane ? 2 : .3), -.25, P.line, .2); if (w.control === 'giveway') for (let x = -HW + .3; x < -.4; x += 1) flat(x, sz - .2, x + .6, sz + .2, P.line, .03);
    if (lay === 'roundabout') { if (G.multi) for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * PI, b = a + .12; face(ctx, [[a, 8.42], [b, 8.42], [b, 8.58], [a, 8.58]].map(([q, r]) => [Math.cos(q) * r, .03, Math.sin(q) * r]), P.line); } for (let x = -HW + .3; x < -.4; x += 1) { const z = -Math.sqrt(G.RR * G.RR - x * x); flat(x, z - .2, x + .6, z + .2, P.line, .03); } }
    if (w.arrows === 'right') { const x = G.YL; strip(x, -5.6 - 2.6, -5, P.line, .13); flat(x - .13, -5.26, x + 1, -5, P.line, .03); pol([[x + .9, -5.7], [x + 1.8, -5.13], [x + .9, -4.5]], P.line); }
    if (w.crossing) { const n = 7, st = (2 * HW - .8) / n; for (let i = 0; i < n; i++) flat(-HW + .4 + i * st, -.2, -HW + .4 + i * st + st * .55, 3.8, P.line, .03); }
    if (w.keepclear) { across(-3.4, -HW + .3, -.3, P.line, .11); across(3.4, -HW + .3, -.3, P.line, .11); const q = proj(-HW / 2, 0, -.2); ctx.save(); ctx.translate(q.x, q.y); ctx.scale(1, .42); signText(ctx, ['KEEP', 'CLEAR'], 0, 0, q.s * 1.15, P.line); ctx.restore(); }
    if (lay === 'railway') { flat(-F, -.5, F, 3.2, w.night ? '#4A4552' : '#A79C94', .02); flat(-HW, -2.6, HW, 5.2, P.road, .025); for (let i = 0; i < 9; i++) { const x = -HW + i * (2 * HW / 9); face(ctx, [[x, .035, -2.6], [x + .16, .035, -2.6], [Math.min(HW, x + 3.3), .035, 5.2], [Math.min(HW, x + 3.1), .035, 5.2]], '#FFC42E'); face(ctx, [[-x, .035, -2.6], [-x - .16, .035, -2.6], [Math.max(-HW, -x - 3.3), .035, 5.2], [Math.max(-HW, -x - 3.1), .035, 5.2]], '#FFC42E'); } for (let x = -36; x < 36; x += 1.2) if (Math.abs(x) > HW + .3) flat(x, .1, x + .4, 2.6, shade('#7A5A40', P.k), .03); [.55, 2.05].forEach((z) => flat(-F, z - .08, F, z + .08, '#E8EDF6', .06)); if (w.boom !== 'none') across(-3.1, -HW + .3, -.25, P.line, .2); }
    if (w.flood) { flat(-F, -2, F, 7, w.night ? '#2C4F7C' : '#7FB9DB', .05); for (let i = 0; i < 14; i++) { const x = -16 + (i * 7) % 32, z = -1.4 + (i * 3) % 8; flat(x, z, x + 2.2, z + .1, 'rgba(255,255,255,.6)', .06); } }

    // Things that stand up, furthest first
    const L = [], put = (x, z, draw) => { const d = cam(x, 0, z)[2]; if (d > .9) L.push([d, draw]); };
    if (lay === 'roundabout') put(0, 0, () => { const n = 30, p = [], q = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, r = G.RR - 5; p.push([Math.cos(a) * r, .2, Math.sin(a) * r]); q.push([Math.cos(a) * (r - .35), .22, Math.sin(a) * (r - .35)]); } for (let i = 0; i < n; i++) { const j = (i + 1) % n; face(ctx, [[p[i][0], 0, p[i][2]], [p[j][0], 0, p[j][2]], p[j], p[i]], shade(P.kerb.startsWith('#') ? P.kerb : '#BCC6D6', .8)); } face(ctx, p, P.kerb); face(ctx, q, P.ground[0]); [[-1.1, 1, 1.1], [1.2, .8, .9], [0, -.9, 1]].forEach(([x, z, s]) => { const c = proj(x, s * .55, z); [[0, 0, 1, 0], [-.18, -.2, .72, 1], [-.3, -.36, .38, 2]].forEach(([dx, dy, r, n2]) => { ctx.fillStyle = P.tree[n2]; ctx.beginPath(); ctx.ellipse(c.x + dx * c.s * s, c.y + dy * c.s * s, c.s * s * r, c.s * s * .72 * r, 0, 0, 7); ctx.fill(); }); }); });
    TREES.forEach(([x, z], i) => { if (!clearOf(m, x, z, 2.4)) return; put(x, z, () => { const s = 1 + (i % 3) * .16, a = proj(x, 0, z), b = proj(x, 3.4 * s, z); ctx.fillStyle = P.shadow; ctx.beginPath(); ctx.ellipse(a.x, a.y, a.s * 1.6, a.s * .34, 0, 0, 7); ctx.fill(); ctx.strokeStyle = P.trunk; ctx.lineWidth = a.s * .36; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); [[0, 0, 1.75, 0], [1, .45, 1.1, 0], [-1, .4, 1.15, 0], [-.3, -.4, 1.35, 1], [-.65, -.75, .75, 2]].forEach(([dx, dy, r, n]) => { ctx.fillStyle = P.tree[n]; ctx.beginPath(); ctx.arc(b.x + dx * b.s * s, b.y + dy * b.s * s, r * b.s * s, 0, 7); ctx.fill(); }); }); });
    if (w.houses || w.schoolzone) HOUSES.forEach(([x, z, q]) => { const hx = Math.sign(x) * Math.max(Math.abs(x), HW + 8); if (!clearOf(m, hx, z, 4.4)) return; put(hx, z, () => { const k = P.k > .8 ? 1 : 1, lit = w.night ? '#FFD98A' : '#5E86AE', on = (g2, id, A, D, C, E2) => { patch(g2, A, D, C, E2, .14, .36, .36, .74, lit); patch(g2, A, D, C, E2, .64, .86, .36, .74, lit); patch(g2, A, D, C, E2, .43, .57, 0, .7, P.roof[(q + 1) % 3]); }; solid(ctx, { x: hx, z, y: 0, t: 3, w: 7, l: 7, c: P.wall[q], k, on }); solid(ctx, { x: hx, z, y: 3, t: 1.9, w: 8, l: 8, in: [2.6, 3.3, 3.3], c: P.roof[q], k }); }); });
    if (w.hydrant) put(-HW - 1, 4, () => { solid(ctx, { x: -HW - 1, z: 4, y: 0, t: .75, w: .34, l: .34, c: COL.red, k: P.k }); solid(ctx, { x: -HW - 1, z: 4, y: .75, t: .16, w: .46, l: .46, in: [.1, .1, .1], c: '#F4D35E', k: P.k }); });
    if (m.animal) put(m.animal.x, m.animal.z, () => { const p = proj(m.animal.x, m.animal.y, m.animal.z), u = p.s, c = shade('#9A6A3C', Math.max(.8, P.k)), X = (a) => p.x - a * u, Yy = (a) => p.y - a * u; ctx.fillStyle = P.shadow; const gp = proj(m.animal.x, 0, m.animal.z); ctx.beginPath(); ctx.ellipse(gp.x, gp.y, u * .7, u * .15, 0, 0, 7); ctx.fill(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineCap = 'round'; ctx.lineWidth = u * .16; ctx.beginPath(); ctx.moveTo(X(-.35), Yy(.6)); ctx.quadraticCurveTo(X(-.75), Yy(.3), X(-1.25), Yy(.08)); ctx.stroke(); ctx.beginPath(); ctx.ellipse(X(-.1), Yy(.78), u * .4, u * .52, .45, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(X(.16), Yy(1.2), u * .2, u * .42, .3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(X(.4), Yy(1.62), u * .24, u * .14, -.2, 0, 7); ctx.fill(); [.24, .36].forEach((a) => { ctx.beginPath(); ctx.ellipse(X(a), Yy(1.86), u * .06, u * .18, .1, 0, 7); ctx.fill(); }); ctx.lineWidth = u * .12; ctx.beginPath(); ctx.moveTo(X(-.05), Yy(.4)); ctx.lineTo(X(.12), Yy(.12)); ctx.lineTo(X(.42), Yy(.05)); ctx.moveTo(X(.3), Yy(1.15)); ctx.lineTo(X(.46), Yy(.92)); ctx.stroke(); ctx.fillStyle = '#1b1f33'; ctx.beginPath(); ctx.arc(X(.44), Yy(1.66), u * .03, 0, 7); ctx.fill(); ctx.lineCap = 'butt'; });
    if (w.powerline) { put(-HW - 1.5, 10, () => { const a = proj(-HW - 2.4, 0, 12), b = proj(-HW + .3, 1.1, 5); ctx.lineCap = 'round'; ctx.strokeStyle = P.trunk; ctx.lineWidth = a.s * .4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.lineWidth = b.s * .16; ctx.beginPath(); ctx.moveTo(b.x - b.s * .6, b.y - b.s * .5); ctx.lineTo(b.x + b.s * .5, b.y + b.s * .4); ctx.stroke(); }); put(0, 3, () => { const b = proj(-HW + .3, 1.1, 5), e = proj(HW + 1.2, .05, 3), q = proj(0, .02, 2); ctx.strokeStyle = '#1b1f33'; ctx.lineWidth = Math.max(2.5, q.s * .11); ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.bezierCurveTo(b.x + 30, q.y + 14, q.x, q.y - 14, e.x, e.y); ctx.stroke(); if (blink(t, .8) || o.still) { ctx.fillStyle = COL.yellow; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = e.s * (i % 2 ? .28 : .7); ctx.lineTo(e.x + Math.cos(a) * r, e.y + Math.sin(a) * r); } ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(e.x, e.y, e.s * .2, 0, 7); ctx.fill(); } ctx.lineCap = 'butt'; }); }
    signsFor(m).forEach(([x, z, kind, text]) => put(x, z, () => { const y = kind === 'school' ? 2.5 : kind === 'text' ? 2.8 : 2.4, a = proj(x, 0, z), b = proj(x, y, z); ctx.strokeStyle = shade('#9AA6BF', P.k); ctx.lineWidth = Math.max(2, a.s * .1); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.save(); ctx.translate(b.x, b.y); signFace(ctx, kind, b.s, text); ctx.restore(); }));
    if (m.signals) (straightish(w) ? [[-HW - 1.3, -2.4], [HW + 1.3, 4.8]] : [[-HW - 1.3, -HW - .9], [HW + 1.3, HW + .9]]).forEach(([x, z]) => put(x, z, () => { const a = proj(x, 0, z), b = proj(x, 3.9, z); ctx.strokeStyle = shade('#6E7A98', P.k); ctx.lineWidth = Math.max(2, a.s * .14); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); topSignal(ctx, b.x, b.y, b.s * .48, m.signals, t); }));
    if (lay === 'railway' && w.boom !== 'none') [[-HW - .7, -2.9, 1], [HW + .7, 5.5, -1]].forEach(([x, z, d]) => put(x, z, () => { const a = proj(x, 0, z), b = proj(x, 1.15, z); ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(3, a.s * .22); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); const A = m.boomUp * 1.35, len = HW + .4; for (let i = 0; i < 7; i++) { const p = [i, i + 1].map((q) => [x + d * Math.cos(A) * len * q / 7, 1.1 + Math.sin(A) * len * q / 7]); face(ctx, [[p[0][0], p[0][1], z], [p[1][0], p[1][1], z], [p[1][0], p[1][1] + .2, z], [p[0][0], p[0][1] + .2, z]], i % 2 ? '#fff' : COL.red); } const on = blink(t, .9); [[-.42, on], [.42, !on]].forEach(([dx, lit]) => { const c = proj(x + dx - d * .1, 2, z); ctx.fillStyle = '#1b1f33'; ctx.beginPath(); ctx.arc(c.x, c.y, c.s * .32, 0, 7); ctx.fill(); ctx.fillStyle = m.flashing && lit ? '#FF2D45' : '#5A1822'; ctx.beginPath(); ctx.arc(c.x, c.y, c.s * .23, 0, 7); ctx.fill(); }); }));
    (m.f ? m.f.trains : []).forEach((tr) => { for (let i = 0; i < 4; i++) { const x = tr.x - Math.sin(tr.h) * i * 20.6; if (Math.abs(x) < 80) put(clamp(x, V.x - 6, V.x + 6), tr.z, () => drawCar(ctx, m, { x, z: tr.z, h: tr.h, type: 'train', color: '#E9EEF6' })); } });
    m.cars.forEach(({ c, x, z, h }) => put(x, z, () => drawCar(ctx, m, { x, z, h, type: c.type, color: col(c.color), ind: c.intent === 'right' ? 'right' : null })));
    m.peds.forEach((p, n) => put(p.x, p.z, () => drawPerson(ctx, m, p.x, p.z, p.h, n % 2 ? '#2CA5B8' : '#E8553D', { s: w.peds[n].leg === 'emerge' || w.crossing === 'children' ? .74 : 1 })));
    if (w.officer) put(1.2, 1.2, () => drawPerson(ctx, m, 1.2, 1.2, 0, '#1E4FA8', { legs: '#12224E', hat: '#12224E', arm: true }));
    if (w.worker) put(-HW - 1.4, 6, () => drawPerson(ctx, m, -HW - 1.4, 6, 0, '#FF7A2F', { vis: true, hat: '#FFD23F' }));
    if (w.controller) put(-HW - .9, 1, () => { drawPerson(ctx, m, -HW - .9, 1, 0, '#FF7A2F', { vis: true, hat: '#FFD23F' }); const a = proj(-HW, 0, 1), b = proj(-HW, 1.9, 1); ctx.strokeStyle = '#E8EDF6'; ctx.lineWidth = a.s * .07; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.save(); ctx.translate(b.x, b.y); signFace(ctx, 'stop', b.s * .8); ctx.restore(); });
    L.sort((a, b) => b[0] - a[0]).forEach((e) => e[1]());

    // Weather
    if (w.fog) { const q = ctx.createLinearGradient(0, 0, 0, H * .86); const c = o.dim ? '150,160,196' : '226,232,240'; q.addColorStop(0, `rgba(${c},.96)`); q.addColorStop(hz / (H * .86), `rgba(${c},.95)`); q.addColorStop(1, `rgba(${c},.1)`); ctx.fillStyle = q; ctx.fillRect(0, 0, W, H * .86); }
    if (w.glare) { const c = m.cars[0], q = proj(c.x, .8, c.z), r = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, W * .6); r.addColorStop(0, 'rgba(255,252,232,1)'); r.addColorStop(.16, 'rgba(255,246,200,.8)'); r.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H); }
    if (w.rain) { ctx.strokeStyle = 'rgba(235,243,255,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < 90; i++) { const x = (i * 137 + t * 90) % W, y = (i * 89 + t * 520) % H; ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 13); } ctx.stroke(); }

    // Name tags sit on top of everything outside the car
    m.cars.forEach(({ c, x, z, h }) => { if (!c.label) return; const T = sizeOf(c.type)[2], q = proj(x, T + (c.type === 'bike' || c.type === 'moto' ? 1.4 : .9), z); if (q.d < 2.2 || q.x < -20 || q.x > W + 20) return; tag(ctx, q.x, Math.max(q.y - 8 * lk, 14 * lk), name(c.label), col(c.color), lk); });
    if (w.hazard) { const q = proj(m.f && w.animal ? m.animal.x : w.hazard.x, w.hazard.y || 1, w.hazard.z), r = Math.max(30 * lk, (w.hazard.r || 1.5) * q.s); GW.hit = { x: q.x, y: q.y, r }; if (m.haz.show && !m.f) { ring(ctx, q.x, q.y, r, m.haz.ok, '', lk); tag(ctx, q.x, q.y - r - 14 * lk, w.hazard.label, m.haz.ok ? '#7FE0AE' : '#EDAFDA', lk); } } else GW.hit = null;
    if (m.haz.miss) { const { x, y } = m.haz.miss; [['#fff', 9], [COL.red, 5]].forEach(([c, l]) => { ctx.strokeStyle = c; ctx.lineWidth = l * lk; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 11 * lk, y - 11 * lk); ctx.lineTo(x + 11 * lk, y + 11 * lk); ctx.moveTo(x + 11 * lk, y - 11 * lk); ctx.lineTo(x - 11 * lk, y + 11 * lk); ctx.stroke(); }); ctx.lineCap = 'butt'; }

    // Your car: dash, wheel, signal, mirror
    const dy = H * .87, d = ctx.createLinearGradient(0, dy - 14, 0, H); d.addColorStop(0, P.dash2); d.addColorStop(.35, P.dash); d.addColorStop(1, P.dash);
    ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, dy + 12); ctx.quadraticCurveTo(W / 2, dy - 22, W, dy + 12); ctx.lineTo(W, H); ctx.fill();
    ctx.save(); ctx.translate(W / 2, H + 52); ctx.rotate(m.f ? clamp(m.f.turn * 4, -1.6, 1.6) : 0); ctx.strokeStyle = '#0B0F2A'; ctx.lineWidth = 17; ctx.beginPath(); ctx.arc(0, 0, 88, 0, 7); ctx.stroke(); ctx.strokeStyle = '#5868AE'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, 88, 0, 7); ctx.stroke(); ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-84, 6); ctx.lineTo(84, 6); ctx.stroke(); ctx.restore();
    const ind = m.f ? m.f.ind : lay === 'roundabout' || (sc.ask && !o.done) ? null : { left: 'left', right: 'right', lanechange: 'right', pullout: 'right', uturn: 'right' }[w.yourIntent]; [-1, 1].forEach((s) => { const on = ind === (s < 0 ? 'left' : 'right') && (o.still || blink(t)), x = W / 2 + s * 34, y = H - 13; ctx.fillStyle = on ? '#3DDC84' : '#3A4682'; ctx.beginPath(); ctx.moveTo(x + s * 11, y); ctx.lineTo(x - s * 1, y - 9); ctx.lineTo(x - s * 1, y - 4); ctx.lineTo(x - s * 9, y - 4); ctx.lineTo(x - s * 9, y + 4); ctx.lineTo(x - s * 1, y + 4); ctx.lineTo(x - s * 1, y + 9); ctx.fill(); });
    if (w.lplate) { ctx.save(); ctx.translate(W * .82, dy - 14); ctx.rotate(-.05); ctx.fillStyle = COL.yellow; rr(ctx, -19, -19, 38, 38, 4); ctx.fill(); signText(ctx, ['L'], 0, 2, 32, '#1b1b1b'); ctx.restore(); }
    if (w.mirror) {
      const mw = Math.min(W * .36, 220), mh = mw * .27, mx = W / 2 - mw / 2, my = 10; ctx.fillStyle = '#0B0F2A'; rr(ctx, mx - 5, my - 5, mw + 10, mh + 10, 14); ctx.fill(); ctx.save(); rr(ctx, mx, my, mw, mh, 10); ctx.clip(); const q = my + mh * .42; ctx.fillStyle = P.sky[1]; ctx.fillRect(mx, my, mw, mh); ctx.fillStyle = P.ground[0]; ctx.fillRect(mx, q, mw, mh); ctx.fillStyle = P.road; const lx = (x, dd) => mx + mw / 2 - (x - m.you.x) * mw * .55 / dd; ctx.beginPath(); ctx.moveTo(lx(-HW, 40), q); ctx.lineTo(lx(HW, 40), q); ctx.lineTo(lx(HW, 3), my + mh * 1.6); ctx.lineTo(lx(-HW, 3), my + mh * 1.6); ctx.fill();
      m.cars.map((e) => ({ ...e, dd: m.you.z - e.z })).filter((e) => e.dd > 1.5 && e.dd < 60).sort((a, b) => b.dd - a.dd).forEach((e) => { const k = 1 / Math.max(5, e.dd), cw = mw * 2.2 * k * sizeOf(e.c.type)[1] / 1.85, ch = cw * (e.c.type === 'moto' ? 1.7 : e.c.type === 'ambulance' ? 1.05 : .72), x = mx + mw / 2 - (e.x - m.you.x) * mw * .9 * k, y = q + mh * 2.6 * k, c = col(e.c.color); ctx.fillStyle = shade(c, P.k); rr(ctx, x - cw / 2, y - ch, cw, ch, cw * .12); ctx.fill(); ctx.fillStyle = '#26315F'; rr(ctx, x - cw * .38, y - ch * .92, cw * .76, ch * .4, cw * .06); ctx.fill(); ctx.fillStyle = '#FFF3B8'; [-.36, .22].forEach((f) => ctx.fillRect(x + f * cw, y - ch * .34, cw * .14, ch * .16)); if (e.c.type === 'ambulance') { const on = blink(t, 1); ctx.fillStyle = on ? '#2F7BFF' : '#FF3348'; ctx.fillRect(x - cw * .3, y - ch * 1.08, cw * .6, ch * .12); } }); ctx.restore();
    }
  };

  // What the picture shows, in words, for anyone who cannot see it.
  GW.describe = function (sc) {
    const w = sc.world, place = { cross: 'a crossroads', tee: 'a T intersection where your road ends', 'tee-left': 'a road with a side street on the left', 'tee-right': 'a road with a side street on the right', roundabout: w.multi ? 'a two lane roundabout' : 'a roundabout', straight: w.multiLane ? 'a road with two lanes each way' : 'a straight road', railway: 'a rail crossing' }[w.layout];
    const bits = (w.cars || []).filter((c) => c.label).map((c) => (/^[A-Z]$/.test(c.label) ? (c.label === 'Q' ? 'a queue of cars is' : 'car ' + c.label + ' is') : 'a ' + c.label.toLowerCase() + ' is') + ' ' + (c.ring !== undefined ? 'on the roundabout' : c.from === 'east' ? 'on your right' : c.from === 'west' ? 'on your left' : c.from === 'north' ? 'coming towards you' : c.d < youStart(w, geom(w)).z ? 'behind you' : 'ahead of you') + (c.intent === 'stopped' ? ', stopped' : ''));
    if ((w.peds || []).length) bits.push(w.peds.length > 1 ? 'people are crossing' : 'a person is near the road'); if (w.night) bits.push('it is night'); if (w.rain) bits.push('it is raining'); if (w.fog) bits.push('it is foggy');
    return 'Picture of ' + place + (bits.length ? '. ' + bits.join('. ') : '') + '.';
  };
  GW.kit = { COL, col, rr, FONT, clamp, lerp, ease, blink, geom, youStart, yourPath, measure, along, poseOn, moment, topFit, signsFor, signFace, sizeOf, straightish, name, tag, carPose, pedAt, shade };
})(window.GW);
