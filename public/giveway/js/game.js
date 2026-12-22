/* ==========================================================================
   Give Way! The game: rounds of a few questions, one thing on screen at once.
   Pictures come from scenes.js (flat) or three-d.js (3D, loaded when ready).
   ========================================================================== */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id), root = document.documentElement, body = document.body, S = GW.scenarios;
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const TOPICS = [['giveway', 'Give way'], ['roundabout', 'Roundabouts'], ['lights', 'Traffic lights'], ['signs', 'Signs and lines'], ['sharing', 'Sharing the road'], ['speed', 'Speed'], ['railway', 'Rail crossings'], ['parking', 'Parking'], ['overtaking', 'Overtaking'], ['defensive', 'Staying out of trouble'], ['emergency', 'When things go wrong'], ['spot', 'Spot the danger']];
  const inTopic = (s, t) => (t === 'spot' ? !!s.world.hazard : !t || s.cat === t);
  const query = new URLSearchParams(location.search);

  /* ---- settings and progress. Both stay in this browser. ----------------- */
  const saved = read('estus-giveway'); saved.right = saved.right || {}; saved.wrong = saved.wrong || {};
  const set = { look: root.dataset.look || 'light', text: root.dataset.text || '1', move: root.dataset.move || 'on', round: saved.round || '5', art: saved.art || '3d' };
  const calm = () => set.move === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const save = () => write('estus-giveway', { ...saved, round: set.round, art: set.art });
  function apply(k, v) {
    set[k] = v;
    if (k === 'look' || k === 'text' || k === 'move') { root.dataset[k] = v; write('estus-comfort', { ...read('estus-comfort'), theme: set.look, size: set.text, motion: set.move }); document.querySelector('meta[name="theme-color"]').content = set.look === 'dim' ? '#1A2147' : '#FFFFFF'; }
    if (k === 'art') { v === 'flat' ? GW.use2d && GW.use2d() : GW.use3d ? GW.use3d() : load3d(); }
    if (k === 'round') { $('start').textContent = 'Start ' + v + ' questions'; $('more').textContent = 'Another ' + v; }
    save(); marks(); dirty = true;
  }
  const marks = () => document.querySelectorAll('[data-set]').forEach((f) => f.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(set[f.dataset.set] === b.value))));

  /* ---- drawing ------------------------------------------------------------ */
  const seat = $('seat'), topv = $('topv'), cS = seat.getContext('2d'), cT = topv.getContext('2d');
  let sc = S[0], dirty = true, clock = 0, last = 0, play = null, look = 0, lookTo = 0, haz = {}, answered = false, view = 'seat', level = 3, slow = 0, ready = false, topDrawn = 0;
  const RATIO = [.75, 1, 1.4, 2];
  const lively = (w) => !!(w.rain || w.smoke || w.tired || w.powerline || w.flood || w.lights === 'flash' || (w.signals && w.signals.main === 'flash') || (w.cars || []).some((c) => /police|ambulance|breakdown/.test(c.type || '') || c.intent === 'right') || (['left', 'right', 'uturn', 'lanechange', 'pullout'].includes(w.yourIntent) && w.layout !== 'roundabout'));
  function draw(cv, ctx, fn, frame) {
    const b = cv.parentNode.getBoundingClientRect(); if (!b.width) return false;
    const r = Math.min(devicePixelRatio || 1, RATIO[level]), w = Math.round(b.width * r), h = Math.round(b.height * r); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const u = GW.is3d ? 1 : b.width / 600; // the flat drawings are laid out 600 wide
    ctx.setTransform(r * u, 0, 0, r * u, 0, 0);
    GW[fn](ctx, sc, { W: b.width / u, H: b.height / u, t: calm() && !play ? .1 : clock, still: calm() && !play, dim: set.look === 'dim', frame, haz: haz.miss ? { ...haz, miss: { x: haz.miss.x / u, y: haz.miss.y / u } } : haz, look, label: (b.width > 620 ? 1.15 : 1) / u, done: answered });
    if (fn === 'drawSeat') GW.unit = u; return true;
  }
  const wide = matchMedia('(min-width: 900px)');
  function paint() {
    if (!ready) return; const f = play ? GW.sim(sc).at(play.t) : null, home = body.dataset.screen !== 'play';
    if (view === 'seat' || wide.matches) draw(seat, cS, 'drawSeat', f);
    if (!home && (view === 'top' || wide.matches) && !(play && wide.matches && ++topDrawn % 2)) draw(topv, cT, 'drawTop', f);
  }
  function tick(now) {
    requestAnimationFrame(tick); if (document.hidden) { last = 0; return; }
    const dt = Math.min(.1, (now - (last || now)) / 1000); const live = !calm() && lively(sc.world) && !answeredStill();
    if (!last) { last = now; }
    if (live && !play && Math.abs(lookTo - look) < .002 && !dirty && now - last < 48) return; // small movements do not need 60 frames a second
    last = now;
    if (play && !play.paused) {
      if (calm()) { play.wait -= dt; if (play.wait <= 0) { play.k++; if (play.k >= play.stills.length) return stop(true); play.t = play.stills[play.k]; play.wait = 3; dirty = true; caption(); } }
      else { play.t += dt; clock += dt; dirty = true; caption(); if (play.t >= GW.sim(sc).len) { if (play.loop) return home(play.n + 1); stop(true); } }
    } else if (live) { clock += dt; dirty = true; }
    if (Math.abs(lookTo - look) > .002) { look = calm() ? lookTo : look + (lookTo - look) * Math.min(1, dt * 9); dirty = true; }
    if (!dirty) return; dirty = false; const a = performance.now(); paint();
    if (GW.is3d && !query.has('keep')) pace(dt * 1000, performance.now() - a);
  }
  const answeredStill = () => false;
  // If frames come slowly, make the picture a little softer until they do not.
  let count = 0;
  function pace(ms, work) { if (!play || play.paused || calm()) return; count++; if (count < 6) return; slow = slow * .9 + Math.max(ms, work) * .1; if (count < (slow > 150 ? 9 : 22) || slow < 42) return;
    const bad = slow > 150; count = 0; slow = 0; if (level > 0) { level = bad ? 0 : level - 1; GW.three.quality(Math.min(2, level)); } else if (bad && GW.use2d) { set.art = 'flat'; GW.use2d(); marks(); save(); } }
  GW.redraw = () => { dirty = true; };

  /* ---- replays ------------------------------------------------------------ */
  const caption = () => { const f = GW.sim(sc).at(play.t); if ($('cap').textContent !== f.cap) $('cap').textContent = f.cap; };
  function start(loop, n) {
    const m = GW.sim(sc); if (!m) return; lookTo = 0; play = { t: 0, loop, n, paused: false };
    if (calm()) { play.stills = []; let c = ''; m.frames.forEach((f, i) => { if (f.cap !== c) { c = f.cap; play.stills.push(Math.min(m.len - .1, f.t + (i ? 1.6 : 1.2))); } }); play.stills.push(m.len - .1); play.k = 0; play.t = play.stills[0]; play.wait = 3; }
    count = 0; caption(); if (loop) $('cap').textContent = ''; dirty = true;
  }
  function stop(end) { play = null; $('cap').textContent = ''; if (end) $('watch').textContent = 'Watch it again'; dirty = true; }

  /* ---- screens ------------------------------------------------------------ */
  let list = [], at = 0, topic = '', marksNow = [];
  function show(name) {
    body.dataset.screen = name; ['home', 'play', 'done'].forEach((id) => { $(id).hidden = id !== name; }); $('pause').hidden = name !== 'home' || calm(); scrollTo(0, 0); dirty = true;
  }
  const SHOW = ['uncontrolled-crossroads', 'entering-a-roundabout', 'bus-pulling-out-from-a-bus-stop', 'boom-gates-coming-down'];
  function home(n = 0) { sc = S.find((s) => s.id === SHOW[n % SHOW.length]); haz = {}; answered = false; look = lookTo = 0; view = 'seat'; body.dataset.view = 'seat'; play = null; $('cap').textContent = ''; if (!calm()) { start(true, n); $('cap').textContent = ''; } dirty = true; }
  function topics() {
    const missed = S.filter((s) => saved.wrong[s.id]).length; $('again-wrap').hidden = !missed; $('again').textContent = missed === 1 ? 'Go over the one you missed' : 'Go over the ' + missed + ' you missed';
    $('topic-list').innerHTML = TOPICS.map(([k, n]) => { const L = S.filter((s) => inTopic(s, k)), r = L.filter((s) => saved.right[s.id]).length; return `<button type="button" class="topic" data-topic="${k}" style="--p:${Math.round(r / L.length * 100)}%">${n}<span>${r ? r + ' of ' + L.length + ' right' : L.length + ' questions'}</span><i aria-hidden="true"></i></button>`; }).join('');
  }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function round(t, only) {
    topic = t || ''; let L = only || S.filter((s) => inTopic(s, topic));
    // New ones first, then ones you missed, then ones you know.
    const rank = (s) => (saved.wrong[s.id] ? 1 : saved.right[s.id] ? 2 : 0); L = shuffle(L.slice()).sort((a, b) => rank(a) - rank(b));
    list = L.slice(0, only ? L.length : +set.round); if (!only && !topic && list.length > 2) { const k = list.findIndex((s) => s.play && !s.world.hazard); if (k > 0) list.unshift(list.splice(k, 1)[0]); }
    at = 0; marksNow = []; show('play'); ask();
  }
  function dots() { $('dots').innerHTML = list.map((_, i) => `<li class="${marksNow[i] === true ? 'ok' : marksNow[i] === false ? 'no' : i === at ? 'now' : ''}"></li>`).join(''); $('dots').setAttribute('aria-label', 'Question ' + (at + 1) + ' of ' + list.length); }
  const plain = (t) => { const d = document.createElement('i'); d.textContent = t; return d.innerHTML; };
  function ask() {
    sc = list[at]; stop(); haz = sc.world.hazard ? { tries: 0 } : { done: true }; answered = false; look = lookTo = 0; clock = 0;
    $('question').textContent = sc.q; $('answer').hidden = true; seat.setAttribute('aria-label', GW.describe(sc) + ' Seen from your seat.'); topv.setAttribute('aria-label', GW.describe(sc) + ' Seen from above.');
    sc.order = shuffle([0, 1, 2, 3]); $('opts').innerHTML = sc.order.map((o) => `<button type="button" class="opt" data-o="${o}"><small hidden></small>${plain(sc.opts[o])}</button>`).join('');
    spot(); dots(); setView('seat'); $('question').focus({ preventScroll: true }); scrollTo(0, 0); dirty = true;
    if (!saved.nudged && !calm()) { $('nudge').classList.add('on'); setTimeout(() => $('nudge').classList.remove('on'), 4200); saved.nudged = 1; save(); }
  }
  function spot(msg) {
    const on = !haz.done; $('spot').hidden = !(on || haz.show); $('spot-skip').hidden = !on; $('opts').hidden = $('question').hidden = on; body.classList.toggle('aim', on);
    $('spot-msg').textContent = on ? msg || 'Find the danger first. Look around, then tap it.' : haz.ok ? 'You found it.' : 'Here it is.';
  }
  function found(ok) { haz = { done: true, show: true, ok }; lookTo = 0; spot(); $('question').focus({ preventScroll: true }); dirty = true; }
  function tap(x, y) {
    if (haz.done || !GW.hit) return; const u = GW.unit || 1, h = GW.hit;
    if (Math.hypot(x - h.x * u, y - h.y * u) <= Math.max(34, h.r * u * 1.15)) return found(true);
    haz.tries++; haz.miss = { x, y }; if (haz.tries > 2) return found(false); spot('Not there. Have another look.'); dirty = true; setTimeout(() => { if (haz.miss) { delete haz.miss; dirty = true; } }, 900);
  }
  function answer(o) {
    if (answered || !haz.done) return; answered = true; const ok = o === 0; marksNow[at] = ok; ok ? (saved.right[sc.id] = 1, delete saved.wrong[sc.id]) : (saved.wrong[sc.id] = 1, delete saved.right[sc.id]); save();
    $('opts').querySelectorAll('.opt').forEach((b) => { const k = +b.dataset.o, s = b.firstChild; b.disabled = true; if (k === 0) { b.classList.add('right'); s.textContent = ok ? 'Your answer' : 'The safe choice'; s.hidden = false; } else if (k === o) { b.classList.add('wrong'); s.textContent = 'You chose'; s.hidden = false; } else b.hidden = true; });
    if (sc.world.hazard) $('spot').hidden = true;
    $('verdict').textContent = ok ? 'That’s right.' : 'Not this time.'; $('why').textContent = sc.why; $('ref').textContent = 'Check it: ' + sc.ref; $('next').textContent = at === list.length - 1 ? 'See how you went' : 'Next'; $('watch').hidden = !sc.play; $('watch').textContent = 'Watch it again';
    $('answer').hidden = false; dots(); dirty = true; if (!wide.matches) scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); $('verdict').focus({ preventScroll: true });
    if (sc.play) { const now = sc; setTimeout(() => { if (now === sc && answered && !play) start(); }, 700); }
  }
  function next() { at++; if (at < list.length) return ask(); finish(); }
  function finish() {
    const n = marksNow.length, r = marksNow.filter(Boolean).length, miss = list.filter((_, i) => marksNow[i] === false); stop(); if (!n) { topics(); show('home'); return home(); }
    $('done-h').textContent = r + ' out of ' + n; $('done-p').textContent = r === n ? 'Every one right.' : r ? 'Here ' + (miss.length === 1 ? 'is the one' : 'are the ones') + ' to look at again.' : 'New rules take a few goes. Here they are again.';
    $('missed').innerHTML = miss.map((s) => `<div class="miss"><h3>${plain(s.title)}</h3><p>${plain(s.opts[0])}. <span class="soft">${plain(s.ref.replace(/.*(pp?\.[^,]*(, [\d–-]+)*)$/, 'Drive Safe $1'))}</span></p></div>`).join(''); topics(); show('done'); $('done-h').focus({ preventScroll: true }); answered = false;
  }
  function setView(v) { view = v; body.dataset.view = v; $('v-seat').setAttribute('aria-pressed', String(v === 'seat')); $('v-top').setAttribute('aria-pressed', String(v === 'top')); if (!wide.matches) $(v === 'seat' ? 'pic-seat' : 'pic-top').append($('cap')); dirty = true; }

  /* ---- hands on ----------------------------------------------------------- */
  const pic = $('pic-seat'), turn = (d) => { lookTo = Math.max(-1.7, Math.min(1.7, lookTo + d)); dirty = true; $('nudge').classList.remove('on'); }; let drag = null;
  pic.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || body.dataset.screen !== 'play') return; drag = { x: e.clientX, y: e.clientY, l: lookTo, far: 0 }; });
  addEventListener('pointermove', (e) => { if (!drag) return; const d = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.abs(d), Math.abs(e.clientY - drag.y)); if (Math.abs(d) > 6 && !(play && !play.paused && !calm())) { lookTo = Math.max(-1.7, Math.min(1.7, drag.l - d / pic.clientWidth * 1.9)); look = lookTo; dirty = true; $('nudge').classList.remove('on'); } });
  addEventListener('pointerup', (e) => { if (!drag) return; const d = drag; drag = null; if (d.far < 9) { const b = pic.getBoundingClientRect(); tap(e.clientX - b.left, e.clientY - b.top); } }); addEventListener('pointercancel', () => { drag = null; });
  $('look-l').onclick = () => turn(-.6); $('look-r').onclick = () => turn(.6); $('v-seat').onclick = () => setView('seat'); $('v-top').onclick = () => setView('top');
  $('start').onclick = () => round(); $('more').onclick = () => round(topic); $('again').onclick = () => round('', S.filter((s) => saved.wrong[s.id]).slice(0, 10)); $('next').onclick = next; $('leave').onclick = finish; $('spot-skip').onclick = () => found(false); $('watch').onclick = () => { stop(); start(); if (!wide.matches) scrollTo(0, 0); };
  $('to-topics').onclick = () => { $('topics').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); $('topic-list').firstChild.focus({ preventScroll: true }); };
  $('opts').onclick = (e) => { const b = e.target.closest('.opt'); if (b) answer(+b.dataset.o); }; $('topic-list').onclick = (e) => { const b = e.target.closest('.topic'); if (b) round(b.dataset.topic); };
  $('pause').onclick = () => { if (!play) return; play.paused = !play.paused; $('pause').textContent = play.paused ? 'Play' : 'Pause'; };
  $('open-settings').onclick = () => $('settings').showModal(); $('set-close').onclick = () => $('settings').close(); $('settings').onclick = (e) => { if (e.target === $('settings')) $('settings').close(); const b = e.target.closest('[data-set] button'); if (b) apply(b.closest('[data-set]').dataset.set, b.value); };
  $('clear').onclick = () => { saved.right = {}; saved.wrong = {}; save(); topics(); $('clear').textContent = 'Cleared'; setTimeout(() => { $('clear').textContent = 'Clear my progress'; }, 2000); };
  addEventListener('keydown', (e) => {
    if (body.dataset.screen !== 'play' || $('settings').open || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(), n = 'abcd'.includes(k) ? 'abcd'.indexOf(k) : '1234'.includes(k) ? '1234'.indexOf(k) : -1;
    if (n >= 0 && k.length === 1 && haz.done) { const b = $('opts').children[n]; if (b && !b.disabled) b.click(); } else if (e.key === 'ArrowLeft') turn(-.3); else if (e.key === 'ArrowRight') turn(.3);
  });
  new ResizeObserver(() => { dirty = true; }).observe(pic); wide.addEventListener('change', () => { if (wide.matches) $('pic-seat').append($('cap')); dirty = true; });

  /* ---- go ----------------------------------------------------------------- */
  const up = () => { if (!ready) { ready = true; root.classList.add('ready'); if (body.dataset.screen === 'home') home(); } dirty = true; };
  function load3d() { const s = document.createElement('script'); s.src = 'js/three-d.js'; s.onload = () => { if (set.art === 'flat') GW.use2d(); up(); }; s.onerror = up; document.head.append(s); }
  marks(); $('start').textContent = 'Start ' + set.round + ' questions'; $('more').textContent = 'Another ' + set.round; topics();
  const fonts = document.fonts ? Promise.all([document.fonts.load("700 20px Gabarito"), document.fonts.load("800 20px Gabarito")]).catch(() => {}) : Promise.resolve();
  fonts.then(() => { set.art === 'flat' ? up() : window.requestIdleCallback ? requestIdleCallback(load3d, { timeout: 400 }) : setTimeout(load3d, 60); });
  requestAnimationFrame(tick);
  GW.now = () => ({ sc, dim: set.look === 'dim', on: body.dataset.screen === 'play' });
  GW.debug = { go: (id) => { list = [S.find((s) => s.id === id) || S[id]]; at = 0; marksNow = []; show('play'); ask(); }, state: () => ({ level, play: play && play.t, is3d: GW.is3d, look, slow }) };
  if (query.has('studio')) { const s = document.createElement('script'); s.src = 'js/studio.js'; document.body.append(s); }
})();
