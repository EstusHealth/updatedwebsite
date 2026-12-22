/* CommCard. The phrases live in index.html; this makes them tappable. */
(() => {
  'use strict'
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]
  const root = document.documentElement

  /* c: solid colour, tint: pale background, ink: words on the pale background */
  const LOOKS = {
    'right-now': { name: 'Plum', c: '#8E3F7A', tint: '#F7E6F1', ink: '#5A1F4B' },
    'low-battery': { name: 'Gold', c: '#8A5A00', tint: '#FFF0CC', ink: '#573800' },
    'setting-the-scene': { name: 'Teal', c: '#1B6F7D', tint: '#DDF1F4', ink: '#0D4550' },
    'out-in-the-world': { name: 'Blue', c: '#2F6F9E', tint: '#DCEBF6', ink: '#17405F' },
    'explaining-me': { name: 'Navy', c: '#344982', tint: '#E2E8F6', ink: '#1D2550' },
    'at-appointments': { name: 'Green', c: '#2F7050', tint: '#DDF0E6', ink: '#17442E' },
  }
  const paint = (el, l) => { el.style.setProperty('--c', l.c); el.style.setProperty('--tint', l.tint); el.style.setProperty('--ink-c', l.ink) }

  // --- Settings: kept on this device only ----------------------------------
  const KEY = 'commcard'
  const params = new URLSearchParams(location.search)
  let saved = {}
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {} } catch { /* private mode */ }
  const num = (v, lo, hi, d) => { const n = parseFloat(v); return n >= lo && n <= hi ? n : d }
  Voice.opts.uri = params.get('voice') || saved.voice || ''
  Voice.opts.rate = num(params.get('rate') ?? saved.rate, 0.5, 1.5, 0.85)
  Voice.opts.volume = num(params.get('vol') ?? saved.vol, 0, 1, 1)
  const keep = (patch) => {
    saved = { ...saved, ...patch }
    try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch { /* works until closed */ }
  }

  const setTheme = (t, save) => {
    root.dataset.theme = t
    $('meta[name="theme-color"]').content = { light: '#FFFFFF', dark: '#1A2147' }[t] ?? '#000000'
    $$('#themes button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.theme === t))
    if (save) keep({ theme: t })
  }
  const themes = ['light', 'dark', 'high-contrast']
  setTheme(themes.includes(root.dataset.theme) ? root.dataset.theme : 'light')
  $$('#themes button').forEach((b) => b.addEventListener('click', () => setTheme(b.dataset.theme, true)))
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', (e) => { if (!saved.theme) setTheme(e.matches ? 'dark' : 'light') })

  root.classList.toggle('no-speech', !Voice.ok)

  // --- Saying it -----------------------------------------------------------
  /* Each speak button turns into a stop button while it is talking. */
  const say = (btn, text) => {
    if (btn.classList.contains('is-on')) return Voice.stop()
    const use = $('use', btn)
    const label = $('span', btn)
    const was = label?.textContent
    const set = (on) => {
      btn.classList.toggle('is-on', on)
      use.setAttribute('href', on ? '#i-stop' : '#i-speak')
      if (label) label.textContent = on ? 'Stop' : was
    }
    Voice.speak(text, () => set(false))
    set(true)
  }

  // --- The phrases ---------------------------------------------------------
  const groups = $$('.group')
  groups.forEach((g) => {
    const look = LOOKS[g.id]
    paint(g, look)
    paint($(`.cat[data-cat="${g.id}"]`), look)
    $$('li', g).forEach((li) => {
      const text = li.textContent.trim()
      const show = document.createElement('button')
      show.type = 'button'
      show.className = 'phrase'
      show.textContent = text
      show.addEventListener('click', () => open(text, look))
      li.replaceChildren(show)
      if (!Voice.ok) return
      const talk = document.createElement('button')
      talk.type = 'button'
      talk.className = 'talk'
      talk.setAttribute('aria-label', `Say out loud: ${text}`)
      talk.innerHTML = '<svg aria-hidden="true"><use href="#i-speak"/></svg>'
      talk.addEventListener('click', () => say(talk, text))
      li.append(talk)
    })
  })

  const make = $('#make')
  const pick = (id, move) => {
    Voice.stop()
    make.hidden = true
    document.body.classList.remove('making')
    groups.forEach((g) => { g.hidden = g.id !== id })
    $$('.cat').forEach((b) => (b.dataset.cat === id ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')))
    if (move) { const p = new URLSearchParams(location.search); p.set('cat', id); try { history.replaceState(null, '', `?${p}`) } catch { /* embedded */ } }
  }
  $$('.cat').forEach((b) => b.addEventListener('click', () => pick(b.dataset.cat, true)))
  pick(LOOKS[params.get('cat')] ? params.get('cat') : 'right-now')

  // --- Showing it big ------------------------------------------------------
  const show = $('#show')
  const words = $('#show-text')
  let now = null
  let lock = null

  const fit = () => {
    if (!show.open) return
    let size = Math.min(innerWidth * 0.17, innerHeight * 0.2, 150)
    const over = () => words.scrollHeight > words.clientHeight + 1 || words.scrollWidth > words.clientWidth + 1
    do { words.style.fontSize = `${size}px`; size -= 2 } while (size > 22 && over())
  }
  const open = (text, look) => {
    Voice.stop()
    now = { text, look }
    ;[$('#show-copy'), $('#show-save')].forEach((b) => { clearTimeout(b.timer); if (b.dataset.was) b.textContent = b.dataset.was })
    paint(show, look)
    words.textContent = text
    show.showModal()
    fit()
    document.fonts?.ready.then(fit)
    // Keep the screen awake while someone else reads it.
    navigator.wakeLock?.request('screen').then((l) => { if (show.open) lock = l; else l.release() }).catch(() => {})
  }
  addEventListener('resize', fit)
  show.addEventListener('close', () => { Voice.stop(); lock?.release().catch(() => {}); lock = null })
  $('#show-close').addEventListener('click', () => show.close())
  $('#show-speak').addEventListener('click', (e) => say(e.currentTarget, now.text))

  const flash = (btn, text) => {
    const was = btn.dataset.was ?? (btn.dataset.was = btn.textContent)
    btn.textContent = text
    clearTimeout(btn.timer)
    btn.timer = setTimeout(() => { btn.textContent = was }, 1800)
  }
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true } catch { /* older browsers */ }
    const t = document.createElement('textarea')
    t.value = text
    t.style.cssText = 'position:fixed;opacity:0'
    show.append(t)
    t.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { /* blocked */ }
    t.remove()
    return ok
  }
  $('#show-copy').addEventListener('click', async (e) => { const b = e.currentTarget; flash(b, (await copy(now.text)) ? 'Copied' : 'Copying is blocked here') })
  $('#show-save').addEventListener('click', async (e) => {
    const b = e.currentTarget
    try { await Picture.save(now.text, now.look); flash(b, 'Saved') } catch { flash(b, "That didn't work") }
  })

  // --- Make a card ---------------------------------------------------------
  const text = $('#make-text')
  let colour = 'right-now'
  const typed = () => text.value.trim()
  const swatches = $('#make-colours')
  Object.entries(LOOKS).forEach(([id, l]) => {
    const b = document.createElement('button')
    b.type = 'button'
    paint(b, l)
    b.setAttribute('aria-label', l.name)
    b.setAttribute('aria-pressed', id === colour)
    b.addEventListener('click', () => {
      colour = id
      paint(make, l)
      $$('button', swatches).forEach((s) => s.setAttribute('aria-pressed', s === b))
    })
    swatches.append(b)
  })
  paint(make, LOOKS[colour])
  text.addEventListener('input', () => { $('#make-show').disabled = $('#make-speak').disabled = !typed() })
  $('#make-show').addEventListener('click', () => open(typed(), LOOKS[colour]))
  $('#make-speak').addEventListener('click', (e) => say(e.currentTarget, typed()))
  $('#open-make').addEventListener('click', () => {
    Voice.stop()
    groups.forEach((g) => { g.hidden = true })
    $$('.cat').forEach((b) => b.removeAttribute('aria-current'))
    make.hidden = false
    document.body.classList.add('making')
    scrollTo(0, 0)
    text.focus()
  })
  $('#make-back').addEventListener('click', () => pick('right-now', true))

  // --- Settings panel ------------------------------------------------------
  const settings = $('#settings')
  const voice = $('#voice')
  const rate = $('#rate')
  const vol = $('#vol')
  const labels = () => { $('#rate-out').textContent = `${Math.round(rate.value * 100)}%`; $('#vol-out').textContent = `${Math.round(vol.value * 100)}%` }
  const fillVoices = () => {
    const vs = Voice.list()
    voice.replaceChildren(...(vs.length ? vs : [{ name: 'Default voice', voiceURI: '', lang: '' }]).map((v) => new Option(v.lang ? `${v.name} (${v.lang})` : v.name, v.voiceURI, false, v.voiceURI === Voice.opts.uri)))
  }
  rate.value = Voice.opts.rate
  vol.value = Voice.opts.volume
  labels()
  fillVoices()
  Voice.onVoices(fillVoices)
  voice.addEventListener('change', () => { Voice.opts.uri = voice.value; keep({ voice: voice.value }) })
  rate.addEventListener('input', () => { Voice.opts.rate = +rate.value; keep({ rate: +rate.value }); labels() })
  vol.addEventListener('input', () => { Voice.opts.volume = +vol.value; keep({ vol: +vol.value }); labels() })
  $('#voice-test').addEventListener('click', (e) => say(e.currentTarget, 'This is how I sound.'))
  $('#open-settings').addEventListener('click', () => settings.showModal())
  $('#settings-close').addEventListener('click', () => settings.close())
  settings.addEventListener('close', () => Voice.stop())
  settings.addEventListener('click', (e) => { if (e.target === settings) settings.close() }) // the dimmed area

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {})
})()
