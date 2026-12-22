/* ==========================================================================
   Post maker, for the Estus team. Open /giveway/?studio and start a round.
   It makes pictures and a short clip of whatever question is on screen,
   1080 x 1350, ready for Instagram.
   ========================================================================== */
(function () {
  'use strict';
  const W = 1080, H = 1350, M = 56, INK = '#1D2550', PLUM = '#8E3F7A', { rr, FONT } = GW.kit;
  const card = document.createElement('canvas'); card.width = W; card.height = H; const g = card.getContext('2d');
  const pic = document.createElement('canvas'); let busy = false, shown = '';
  const box = document.createElement('section'); box.className = 'studio';
  box.innerHTML = '<div><canvas id="st-prev" width="540" height="675"></canvas></div><div><h2>Post maker</h2><p>Makes a post from the question on screen.</p><p class="acts"><button type="button" class="btn btn--main" id="st-q">Question picture</button><button type="button" class="btn btn--line" id="st-both">Question and answer</button><button type="button" class="btn btn--line" id="st-clip">Clip with replay</button></p><p id="st-say" aria-live="polite"></p><label for="st-cap">Caption</label><textarea id="st-cap" spellcheck="false"></textarea><p class="acts"><button type="button" class="btn btn--line" id="st-copy">Copy caption</button></p></div>';
  document.getElementById('studio-here').append(box);
  const $ = (id) => document.getElementById(id), say = (t) => { $('st-say').textContent = t; };
  const lines = (t, w) => { const L = []; let l = ''; String(t).split(' ').forEach((x) => { const n = l ? l + ' ' + x : x; if (g.measureText(n).width > w && l) { L.push(l); l = x; } else l = n; }); L.push(l); return L; };
  const write = (t, x, y, w, px, wt, c, lh = 1.18) => { g.font = FONT(px, wt); g.fillStyle = c; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const L = lines(t, w); L.forEach((l, i) => g.fillText(l, x, y + px + i * px * lh)); return y + L.length * px * lh; };
  const fit = (t, w, h, px, wt) => { for (; px > 24; px -= 2) { g.font = FONT(px, wt); if (lines(t, w).length * px * 1.18 <= h) break; } return px; };
  function scene(sc, view, w, h, frame, t) {
    const flat = !GW.is3d, u = flat ? w / 600 : 1; pic.width = w; pic.height = h; const c = pic.getContext('2d'); c.setTransform(u, 0, 0, u, 0, 0);
    GW[view](c, sc, { W: w / u, H: h / u, t: t || 0, still: !frame, frame, dim: false, haz: {}, look: 0, label: 1.9 / u, done: !!frame });
  }
  function base(h) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); ['#344982', '#2F6F9E', '#2CA5B8', '#AB5C95'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * W / 4, 0, W / 4, 14); }); g.drawImage(pic, 0, 14, W, h); }
  function foot(t) { g.fillStyle = PLUM; g.fillRect(0, H - 92, W, 92); g.fillStyle = '#fff'; g.font = FONT(36, 600); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2, H - 44); }
  function question(sc, tail) {
    scene(sc, 'drawSeat', W, 640); base(640); const px = fit(sc.q, W - M * 2, 190, 48, 700); let y = write(sc.q, M, 676, W - M * 2, px, 700, INK) + 26; const room = H - 92 - y - 20, rh = Math.min(84, room / 4 - 12);
    sc.order = sc.order || [0, 1, 2, 3]; sc.order.forEach((o, i) => { rr(g, M, y, W - M * 2, rh, 18); g.fillStyle = '#EDF3F9'; g.fill(); const s = fit(sc.opts[o], W - M * 2 - 110, rh, 34, 600); g.font = FONT(s, 600); g.fillStyle = INK; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('ABCD'[i], M + 26, y + rh / 2 + 2); g.fillText(lines(sc.opts[o], W - M * 2 - 110)[0], M + 82, y + rh / 2 + 2); y += rh + 12; }); foot(tail);
  }
  function result(sc) {
    scene(sc, 'drawTop', W, 560, sc.play ? null : null); base(560); let y = 604; rr(g, M, y, W - M * 2, 138, 22); g.fillStyle = '#E2F4EA'; g.fill(); g.strokeStyle = '#1E7A4E'; g.lineWidth = 4; g.stroke(); const px = fit(sc.opts[0], W - M * 2 - 60, 112, 46, 700); g.font = FONT(px, 700); const L = lines(sc.opts[0], W - M * 2 - 60); write(sc.opts[0], M + 30, y + 69 - L.length * px * .59 - 4, W - M * 2 - 60, px, 700, INK); y += 172;
    const s = fit(sc.why, W - M * 2, H - 92 - y - 70, 40, 500); write(sc.why, M, y, W - M * 2, s, 500, INK, 1.26); g.font = FONT(26, 500); g.fillStyle = '#475073'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(sc.ref, M, H - 118, W - M * 2); foot('Play free: www.estushealth.com.au/giveway');
  }
  const caption = (sc) => [sc.q, '', ...(sc.order || [0, 1, 2, 3]).map((o, i) => 'ABCD'[i] + ') ' + sc.opts[o]), '', 'Pick one, then swipe for the rule.', '', 'Answer: ' + sc.opts[0] + '. ' + sc.why, '', 'Practise all 112 scenes free at www.estushealth.com.au/giveway', '', 'Source: ' + sc.ref + ' (WA). A study aid, not legal advice. Always check the current handbook.', '', '#wadriving #perth #learnerdriver #lplates #pplates #drivesafe #roadrules #roadsafety #occupationaltherapy #estushealth'].join('\n');
  const file = (b, n) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const png = (n) => new Promise((r) => card.toBlob((b) => { file(b, n); setTimeout(r, 600); }, 'image/png'));
  function preview() { if (busy) return; const { sc, on } = GW.now(); if (!on || shown === sc.id + GW.is3d) return; shown = sc.id + GW.is3d; question(sc, 'Swipe for the answer'); $('st-prev').getContext('2d').drawImage(card, 0, 0, 540, 675); $('st-cap').value = caption(sc); GW.redraw(); }
  setInterval(preview, 700);
  const guard = (f) => async () => { if (busy) return; if (!GW.now().on) return say('Start a round first.'); busy = true; try { await f(GW.now().sc); } finally { busy = false; shown = ''; GW.redraw(); } };
  $('st-q').onclick = guard(async (sc) => { question(sc, 'Tell us your answer'); await png('giveway-' + sc.id + '.png'); say('Saved.'); });
  $('st-both').onclick = guard(async (sc) => { question(sc, 'Swipe for the answer'); await png('giveway-' + sc.id + '-1.png'); result(sc); await png('giveway-' + sc.id + '-2.png'); say('Saved both.'); });
  $('st-clip').onclick = guard((sc) => new Promise((done) => {
    const kind = ['video/mp4;codecs=avc1.42E01E', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported(t)); if (!kind) { say('This browser cannot save video. Try Chrome or Safari.'); return done(); }
    const rec = new MediaRecorder(card.captureStream(30), { mimeType: kind, videoBitsPerSecond: 12e6 }), bits = [], sim = GW.sim(sc), ASK = 5, PLAY = sim ? sim.len : 0, END = 4; let t0 = 0, part = ''; rec.ondataavailable = (e) => e.data.size && bits.push(e.data);
    rec.onstop = () => { const mp4 = kind.includes('mp4'); file(new Blob(bits, { type: kind.split(';')[0] }), 'giveway-' + sc.id + (mp4 ? '.mp4' : '.webm')); say(mp4 ? 'Clip saved.' : 'Clip saved as WebM. Instagram needs MP4, so convert it or use Safari.'); done(); };
    question(sc, 'What would you do?'); rec.start();
    (function step(now) { t0 = t0 || now || performance.now(); const t = ((now || performance.now()) - t0) / 1000; say('Recording ' + Math.round(t) + ' of ' + Math.round(ASK + PLAY + END) + ' seconds');
      if (t < ASK) { if (part !== 'q') { part = 'q'; question(sc, 'What would you do?'); } g.fillStyle = INK; g.fillRect(0, H - 100, W * t / ASK, 8); } else if (t < ASK + PLAY) { const f = sim.at(t - ASK); scene(sc, 'drawSeat', W, 760, f, t); base(760); g.fillStyle = INK; g.fillRect(0, 774, W, H - 774); const px = fit(f.cap, W - M * 2, 300, 64, 700); g.font = FONT(px, 700); const n = lines(f.cap, W - M * 2).length; write(f.cap, M, 774 + (H - 92 - 774 - n * px * 1.18) / 2, W - M * 2, px, 700, '#fff'); foot('Play free: www.estushealth.com.au/giveway'); } else if (part !== 'a') { part = 'a'; result(sc); }
      if (t < ASK + PLAY + END) requestAnimationFrame(step); else rec.stop(); })();
  }));
  $('st-copy').onclick = async () => { try { await navigator.clipboard.writeText($('st-cap').value); say('Caption copied.'); } catch (e) { $('st-cap').select(); say('Press Ctrl and C to copy.'); } };
})();
