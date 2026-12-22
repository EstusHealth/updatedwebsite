import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useComfort, setComfort, pointOf } from '../lib/comfort'
import { BOOK_PATH } from '../lib/site'
import { Btn } from './Bits'
import Scene from './room/scenes'
import { SCENARIOS } from './room/scenarios'

/* ==========================================================================
   The home hero. Pick what's hard, and the headline and the room change to
   match. Then one thought, one reason and one button at a time (Stepper).
   Clear all four thoughts and the moment goes well: asleep, out the door,
   started, switched off. Same on every screen: phones stack it, wider
   screens put the picture beside it, so the picture is always in view.

   Words live in room/scenarios.js. Drawings live in room/scenes.jsx.
   `data-nosnippet` keeps the game itself out of Google's previews and out of
   llms-full.txt, where it would read as nonsense.
   The step button is a real button. The drawing is hidden from screen readers
   and is only a bonus place to click.
   ========================================================================== */

function Stepper({ scenario, on, toggle, again, onHelp }) {
  // Small screens: if the button was half off screen, line the room up so the
  // picture and the next step are both in view.
  const box = useRef(null)
  const tap = (sid, e) => {
    toggle(sid, e)
    setTimeout(() => {
      const over = (box.current?.getBoundingClientRect().bottom ?? 0) + 14 - window.innerHeight
      if (over > 0) window.scrollBy({ top: over, behavior: getComputedStyle(document.documentElement).scrollBehavior === 'smooth' ? 'smooth' : 'auto' })
    }, 80)
  }
  const { switches } = scenario
  const at = switches.findIndex((s) => !on[s.id])
  const step = switches[at]
  const before = switches[at - 1]
  return (
    <div className="stepper" ref={box}>
      <div className="pips" role="img" aria-label={step ? `${at} of ${switches.length} thoughts cleared` : 'All thoughts cleared'}>
        {switches.map((s) => <i key={s.id} className={on[s.id] ? 'is-on' : undefined} />)}
      </div>
      <div aria-live="polite">
        {step ? (
          <>
            <p className="was">{before ? before.gain : scenario.now}</p>
            <h2>{step.why}</h2>
          </>
        ) : (
          <>
            <h2>{scenario.done} Same person, different room.</h2>
            <p>That's occupational therapy: find what's making it hard, then change the set-up with you.</p>
          </>
        )}
      </div>
      {step ? (
        <button type="button" className="btn btn--white btn--big" onClick={(e) => tap(step.id, e)}>{step.label}</button>
      ) : (
        <>
          <div className="ends">
            <Btn href="#start" variant="btn--white" big onClick={() => onHelp?.(scenario.need)}>{scenario.help}</Btn>
            <button type="button" className="again" onClick={again}>Play it again</button>
          </div>
          <details>
            <summary>What that looks like at home</summary>
            <ul>{switches.map((s) => <li key={s.id}>{s.real.replace('At home: ', '').replace(' This whole site just dimmed too.', '').replace(/^./, (c) => c.toUpperCase())}</li>)}</ul>
          </details>
        </>
      )}
    </div>
  )
}

export default function Room({ onHelp }) {
  const [params] = useSearchParams()
  const [id, setId] = useState(() => (SCENARIOS.find((s) => s.id === params.get('room')) ?? SCENARIOS[0]).id)
  const [flipped, setFlipped] = useState({})
  const dimmedHere = useRef(false)
  const { theme } = useComfort()

  const scenario = SCENARIOS.find((s) => s.id === id)
  const { switches, themeSwitch } = scenario
  const on = Object.fromEntries(switches.map((s) => [s.id, s.id === themeSwitch ? theme === 'dim' : !!flipped[s.id]]))
  const done = switches.every((s) => on[s.id])

  const toggle = (sid, e) => {
    const next = !on[sid]
    if (sid === themeSwitch) {
      dimmedHere.current = next
      setComfort({ theme: next ? 'dim' : 'light' }, pointOf(e))
    } else setFlipped((f) => ({ ...f, [sid]: next }))
  }

  const pick = (next, e) => {
    if (next === id) return
    // If the bedroom switch dimmed the site, turn the light back on when they
    // leave that room. If they chose dim themselves, leave it alone.
    if (dimmedHere.current) { dimmedHere.current = false; setComfort({ theme: 'light' }, pointOf(e)) }
    setId(next); setFlipped({})
  }

  const again = (e) => {
    if (themeSwitch && on[themeSwitch]) { dimmedHere.current = false; setComfort({ theme: 'light' }, pointOf(e)) }
    setFlipped({})
  }

  return (
    <>
      <section className="room" aria-labelledby="hero-title">
        <div className="wrap room-top">
          <div className="room-copy">
            <h2 className="hero-line" id="hero-title"><span>{scenario.ask}</span> <span>We change the room, not the person.</span></h2>
            <div className="picker" data-nosnippet="" role="group" aria-label="What's hard right now?">
              {SCENARIOS.map((s) => <button key={s.id} type="button" aria-pressed={s.id === id} onClick={(e) => pick(s.id, e)}>{s.short ? <><span className="wide">{s.tab}</span><span className="slim">{s.short}</span></> : s.tab}</button>)}
            </div>
          </div>
          <div className="room-scene" data-nosnippet=""><Scene key={id} scenario={scenario} on={on} done={done} toggle={toggle} /></div>
          <div className="room-step on-fill" data-nosnippet="" role="group" aria-label="Change the room"><Stepper scenario={scenario} on={on} toggle={toggle} again={again} onHelp={onHelp} /></div>
        </div>
      </section>
      <div className="room-after">
        <div className="wrap">
          {/* The page's one h1. The line in the room changes, so this is what
              tells search engines and AI what the practice is. */}
          <div>
            <h1>Neuroaffirming occupational therapy for kids, teens and adults</h1>
            <p>Help with routines, school, anxiety, sensory needs and social skills. Based in Perth, online Australia-wide.</p>
          </div>
          <Btn to={BOOK_PATH} big>Get started</Btn>
        </div>
      </div>
    </>
  )
}
