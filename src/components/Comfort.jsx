import { useEffect, useRef, useState } from 'react'
import { useComfort, setComfort, pointOf, DEFAULTS } from '../lib/comfort'

/* The Comfort button in the header. Change the room you are reading in. */
const ROWS = [
  { key: 'theme', legend: 'Light', opts: [['light', 'Bright'], ['dim', 'Dim']] },
  { key: 'size', legend: 'Text size', opts: [['1', 'Normal'], ['2', 'Large'], ['3', 'Largest']] },
  { key: 'space', legend: 'Spacing', opts: [['normal', 'Normal'], ['roomy', 'Roomy']] },
  { key: 'motion', legend: 'Movement', opts: [['on', 'On'], ['off', 'Off']] },
]

export default function Comfort() {
  const prefs = useComfort()
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const btn = useRef(null)

  useEffect(() => {
    if (!open) return
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [open])

  const changed = Object.keys(DEFAULTS).some((k) => prefs[k] !== DEFAULTS[k])
  return (
    <div className="comfort" ref={box}>
      <button ref={btn} type="button" className="icon-btn" aria-expanded={open} aria-controls="comfort-pop" onClick={() => setOpen((v) => !v)}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M2 6h8M16 6h2M2 14h2M10 14h8" /><circle cx="13" cy="6" r="2.6" /><circle cx="7" cy="14" r="2.6" /></svg>
        Comfort
      </button>
      {open && (
        <div className="comfort-pop" id="comfort-pop" role="group" aria-label="Comfort settings">
          <h2>Change this room</h2>
          <p>Set the site up so it's easy on you. Saved on this device only.</p>
          {ROWS.map((r) => (
            <fieldset key={r.key}>
              <legend>{r.legend}</legend>
              <div className="seg">
                {r.opts.map(([v, label]) => (
                  <button key={v} type="button" aria-pressed={prefs[r.key] === v} onClick={(e) => setComfort({ [r.key]: v }, pointOf(e))}>{label}</button>
                ))}
              </div>
            </fieldset>
          ))}
          {changed && <button type="button" className="reset" onClick={() => setComfort({ ...DEFAULTS })}>Put it all back</button>}
        </div>
      )}
    </div>
  )
}
