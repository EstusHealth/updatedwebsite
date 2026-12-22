import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useComfort, setComfort, pointOf } from '../lib/comfort'
import { BOOK_PATH } from '../lib/site'
import { Btn } from './Bits'
import Scene from './room/scenes'
import { SCENARIOS } from './room/scenarios'

/* ==========================================================================
   The home hero. Pick what's hard, and the headline, the room and the four
   switches change to match. Each switch clears one thought. Clear all four
   and the moment goes well: asleep, out the door, started, switched off.

   Phones get a calmer version of the same thing: one thought and one button
   at a time (Stepper), with the picture always in view.

   Words live in room/scenarios.js. Drawings live in room/scenes.jsx.
   The switches are real buttons. The drawing is hidden from screen readers
   and is only a bonus place to click.
   ========================================================================== */
const SUB = 'Neuroaffirming occupational therapy for kids, teens and adults: routines, school, anxiety, sensory needs and social skills.'
const CTAS = (
  <>
    <Btn to={BOOK_PATH} big>Get started</Btn>
    <Btn href="#start" variant="btn--white" big>Find my starting point</Btn>
  </>
)

function Stepper({ scenario, on, toggle, again, onHelp }) {
  // Small phones: if the button was half off screen, line the room up so the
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
          <Btn href="#start" variant="btn--white" big onClick={() => onHelp?.(scenario.need)}>{scenario.help}</Btn>
          <details>
            <summary>What that looks like at home</summary>
            <ul>{switches.map((s) => <li key={s.id}>{s.real.replace('At home: ', '').replace(' This whole site just dimmed too.', '').replace(/^./, (c) => c.toUpperCase())}</li>)}</ul>
          </details>
          <button type="button" className="again" onClick={again}>Play it again</button>
        </>
      )}
    </div>
  )
}

const WORDS = ['No', 'One', 'Two', 'Three', 'Four']

export default function Room({ onHelp }) {
  const [params] = useSearchParams()
  const [id, setId] = useState(() => (SCENARIOS.find((s) => s.id === params.get('room')) ?? SCENARIOS[0]).id)
  const [flipped, setFlipped] = useState({})
  const [last, setLast] = useState(null)
  const dimmedHere = useRef(false)
  const { theme } = useComfort()

  const scenario = SCENARIOS.find((s) => s.id === id)
  const { switches, themeSwitch } = scenario
  const on = Object.fromEntries(switches.map((s) => [s.id, s.id === themeSwitch ? theme === 'dim' : !!flipped[s.id]]))
  const left = switches.filter((s) => !on[s.id]).length
  const done = left === 0

  const toggle = (sid, e) => {
    const next = !on[sid]
    if (sid === themeSwitch) {
      dimmedHere.current = next
      setComfort({ theme: next ? 'dim' : 'light' }, pointOf(e))
    } else setFlipped((f) => ({ ...f, [sid]: next }))
    setLast(next ? sid : 'undo')
  }

  const pick = (next, e) => {
    if (next === id) return
    // If the bedroom switch dimmed the site, turn the light back on when they
    // leave that room. If they chose dim themselves, leave it alone.
    if (dimmedHere.current) { dimmedHere.current = false; setComfort({ theme: 'light' }, pointOf(e)) }
    setId(next); setFlipped({}); setLast(null)
  }

  const again = (e) => {
    if (themeSwitch && on[themeSwitch]) { dimmedHere.current = false; setComfort({ theme: 'light' }, pointOf(e)) }
    setFlipped({}); setLast(null)
  }

  let head = scenario.start
  let line = 'Every thought up there comes from something in the room. Flick a switch and watch it go.'
  if (done) {
    head = `${scenario.done} Same person, different room.`
    line = "Real life takes more than four switches, but that's occupational therapy: find what's making it hard, then change the set-up with you."
  } else if (last === 'undo') {
    head = 'And the thought is back.'
    line = 'Nothing changed about them. Only the room did.'
  } else if (last) {
    head = `That's quieter. ${WORDS[left]} ${left === 1 ? 'thought' : 'thoughts'} to go.`
    line = switches.find((s) => s.id === last).real
  }

  return (
    <>
      <section className="room" aria-labelledby="hero-title">
        <div className="wrap room-top">
          <div className="room-copy">
            <div className="picker" role="group" aria-labelledby="picker-label">
              <span id="picker-label">What's hard right now?</span>
              <div>
                {SCENARIOS.map((s) => <button key={s.id} type="button" aria-pressed={s.id === id} onClick={(e) => pick(s.id, e)}>{s.short ? <><span className="wide">{s.tab}</span><span className="slim">{s.short}</span></> : s.tab}</button>)}
              </div>
            </div>
            <h1 id="hero-title"><span>{scenario.ask}</span> <span>We change the room, not the person.</span></h1>
            <p className="sub wide">{SUB}</p>
            <div className="hero-cta wide">{CTAS}</div>
          </div>
          <div className="room-scene"><Scene key={id} scenario={scenario} on={on} done={done} toggle={toggle} /></div>
        </div>
      </section>
      <div className="room-floor on-fill" role="group" aria-label="Change the room">
        <div className="wrap slim"><Stepper scenario={scenario} on={on} toggle={toggle} again={again} onHelp={onHelp} /></div>
        <div className="wrap wide">
          <div className="room-say" aria-live="polite">
            <div>
              <h2>{head}</h2>
              <p>{line}</p>
            </div>
            {done && <Btn href="#start" variant="btn--white" onClick={() => onHelp?.(scenario.need)}>{scenario.help}</Btn>}
          </div>
          <div className="switches">
            {switches.map((s) => (
              <button key={`${id}-${s.id}`} type="button" className="switch" aria-pressed={on[s.id]} onClick={(e) => toggle(s.id, e)}>
                <i aria-hidden="true" />
                <span>
                  <b>{s.label}</b>
                  <span className="job">{on[s.id] ? s.gain : s.why}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="room-after slim">
        <div className="wrap">
          <p>{SUB}</p>
          <div className="hero-cta"><Btn to={BOOK_PATH} big>Get started</Btn></div>
        </div>
      </div>
    </>
  )
}
