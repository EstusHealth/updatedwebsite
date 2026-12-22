/* CommCard: says a phrase out loud with the voices built into the device.

   Only voices that run on the device are used, wherever it has any. Some
   browsers also list online voices, which send the words to a company's
   server, and this app promises that nothing you say is sent anywhere. */
const Voice = (() => {
  const synth = window.speechSynthesis
  const ok = !!synth && 'SpeechSynthesisUtterance' in window
  const opts = { uri: '', rate: 0.85, volume: 1 }
  let done = null

  const list = () => {
    if (!ok) return []
    const all = synth.getVoices()
    const local = all.filter((v) => v.localService !== false)
    const english = (local.length ? local : all).filter((v) => /^en/i.test(v.lang))
    const pool = english.length ? english : local.length ? local : all
    const rank = (v) => (/^en[-_]AU/i.test(v.lang) ? 0 : /^en[-_](GB|NZ)/i.test(v.lang) ? 1 : 2)
    return [...pool].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))
  }

  const stop = () => {
    if (!ok) return
    const cb = done
    done = null
    synth.cancel()
    cb?.()
  }

  const speak = (text, onDone) => {
    if (!ok || !text) return
    stop()
    const u = new SpeechSynthesisUtterance(text)
    const voices = list()
    const v = voices.find((x) => x.voiceURI === opts.uri) ?? voices[0]
    if (v) u.voice = v
    u.lang = v?.lang ?? 'en-AU'
    u.rate = opts.rate
    u.volume = opts.volume
    done = onDone ?? null
    const mine = done
    u.onend = u.onerror = () => { if (mine && done === mine) { done = null; mine() } }
    synth.resume() // iOS can be left paused
    synth.speak(u)
  }

  return { ok, opts, list, speak, stop, onVoices: (fn) => ok && synth.addEventListener?.('voiceschanged', fn) }
})()
