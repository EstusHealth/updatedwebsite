import { useState } from 'react'
import { useComfort, setComfort, pointOf } from '../lib/comfort'
import { Btn } from './Bits'
import { BOOK_PATH } from '../lib/site'

/* ==========================================================================
   The home hero: a room you can change.

   It has to make sense to someone who has never heard of OT, so each switch
   says three things: the hidden job the room gives you (`job`), what gets
   easier without it (`gain`), and what that looks like at home (`real`).

   The person on the couch is drawn once, with no state, on purpose: they
   never change. Only what the room asks of them does.

   The light switch is the site's real dim mode (src/lib/comfort.js), so the
   page goes with it. The switches are real buttons; the drawing is hidden
   from screen readers and is only a bonus place to click.
   ========================================================================== */
const SWITCHES = [
  { id: 'light', label: 'Dim the big light', job: 'Blocking out the glare', gain: 'Easier to look up and join in', real: 'At home that could be a lamp, a softer globe, or a hat for the shops.' },
  { id: 'noise', label: 'Turn off the TV', job: 'Tuning out the TV', gain: 'Easier to hear "time to go"', real: 'At home that could be a quiet first half hour, or headphones for the car.' },
  { id: 'shoes', label: 'Put shoes by the door', job: 'Hunting for shoes and a bag', gain: 'Out the door without the search', real: 'At home that could be one hook and one basket, packed the night before.' },
  { id: 'list', label: 'Shorten the list', job: 'Holding nine things in mind', gain: 'Easier to start, the next step is clear', real: 'At home that could be two steps on the fridge, and the rest done last night.' },
]
const WORDS = ['no', 'one', 'two', 'three', 'four']

const LONG = ['teeth', 'lunch box', 'HAT', 'sign the form', 'library bag', 'hair', 'sunscreen', 'shoes', 'get in the car']

function Scene({ on, toggle }) {
  const hot = (id) => ({ className: 'scene-hot', onClick: (e) => toggle(id, e) })
  const show = (yes) => `fade${yes ? '' : ' off'}`
  return (
    <svg viewBox="0 0 960 640" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="glow"><stop offset="0" stopColor="#FFD36B" stopOpacity=".62" /><stop offset=".45" stopColor="#FFC24D" stopOpacity=".2" /><stop offset="1" stopColor="#FFC24D" stopOpacity="0" /></radialGradient>
        <clipPath id="pane"><rect x="52" y="86" width="196" height="196" rx="8" /></clipPath>
      </defs>

      {/* Floor runs off both edges so the drawing has no frame */}
      <rect className="sc-floor" x="-3000" y="500" width="7000" height="200" />
      <rect className="sc-floor2" x="-3000" y="488" width="7000" height="14" />
      <ellipse cx="452" cy="566" rx="330" ry="46" fill="#AB5C95" />
      <ellipse cx="452" cy="566" rx="268" ry="35" fill="#8E3F7A" />

      {/* Window, with the striped Estus sun */}
      <rect x="40" y="74" width="220" height="220" rx="14" fill="#fff" />
      <g clipPath="url(#pane)">
        <rect x="52" y="86" width="196" height="196" fill={on.light ? '#4B4C8F' : '#8FD3EA'} />
        <circle cx="150" cy="206" r="74" fill={on.light ? '#F2A65E' : '#FFE08A'} />
        {[196, 218, 242].map((y, i) => <rect key={y} x="52" y={y} width="196" height={6 + i * 3} fill={on.light ? '#4B4C8F' : '#8FD3EA'} />)}
        <path d="M52 268 q50 -26 98 -8 t98 -10 v40 H52 Z" fill="#1E7C8B" />
      </g>
      <rect x="146" y="86" width="8" height="196" fill="#fff" />
      <rect x="30" y="290" width="240" height="14" rx="4" fill="#fff" />

      {/* The list on the wall */}
      <g {...hot('list')}>
        <rect x="560" y="62" width="150" height="196" rx="8" fill="#fff" />
        <rect x="608" y="52" width="54" height="18" rx="5" fill="#AB5C95" />
        <g className={show(!on.list)} fontFamily="var(--f-display)" fontSize="16.5" fill="#1D2550">
          {LONG.map((t, i) => <text key={t} x={576 + (i % 3) * 5} y={92 + i * 19} transform={`rotate(${(i % 2 ? 1 : -1) * 1.5} 630 ${90 + i * 19})`}>{t}</text>)}
        </g>
        <g className={show(on.list)} fontFamily="var(--f-display)" fontWeight="700" fontSize="36" fill="#1D2550">
          <text x="582" y="140">shoes</text>
          <text x="582" y="196">car</text>
        </g>
      </g>

      {/* Door and mat */}
      <rect x="766" y="130" width="170" height="360" fill="#fff" />
      <rect x="780" y="144" width="142" height="346" fill="#2CA5B8" />
      <rect x="798" y="166" width="106" height="124" rx="4" fill="#1E7C8B" />
      <rect x="798" y="316" width="106" height="146" rx="4" fill="#1E7C8B" />
      <circle cx="796" cy="304" r="8" fill="#fff" />
      <path d="M744 512 h210 l22 32 h-254 Z" fill="#DCE8F1" />

      {/* TV on its stand */}
      <g {...hot('noise')}>
        <rect x="34" y="456" width="214" height="40" rx="6" fill="#1D2550" />
        <rect x="126" y="436" width="30" height="24" fill="#1D2550" />
        <rect x="26" y="322" width="230" height="124" rx="10" fill="#1D2550" />
        <rect x="36" y="332" width="210" height="104" rx="4" fill="#33406F" />
        <g className={show(!on.noise)}>
          <rect x="36" y="332" width="210" height="104" rx="4" fill="#FFD36B" />
          <path d="M36 436 L92 366 L128 404 L176 344 L246 436 Z" fill="#E0567E" />
          <circle cx="82" cy="358" r="13" fill="#fff" />
          <rect x="150" y="410" width="84" height="16" rx="3" fill="#1D2550" />
        </g>
      </g>

      {/* Light sits behind the couch, so it never changes how the person looks */}
      <path className="fade" d="M376 80 L150 640 H718 L492 80 Z" fill="#FFF9D6" style={{ pointerEvents: 'none', opacity: on.light ? 0 : 0.55 }} />
      <circle className="fade" cx="686" cy="340" r="330" fill="url(#glow)" style={{ pointerEvents: 'none', opacity: on.light ? 1 : 0 }} />

      {/* Couch */}
      <rect x="296" y="318" width="322" height="150" rx="34" fill="#344982" />
      <rect x="322" y="398" width="270" height="72" rx="16" fill="#41589A" />
      <rect x="276" y="370" width="58" height="124" rx="24" fill="#2B3D70" />
      <rect x="580" y="370" width="58" height="124" rx="24" fill="#2B3D70" />
      <rect x="306" y="490" width="16" height="18" fill="#1D2550" /><rect x="592" y="490" width="16" height="18" fill="#1D2550" />

      {/* Cat: ears up while the TV shouts, asleep when it stops */}
      <g {...hot('noise')}>
        <path d="M536 402 q0 -44 38 -44 q36 0 36 44 Z" fill="#F2A65E" />
        <path d="M600 398 q26 2 22 -26" fill="none" stroke="#F2A65E" strokeWidth="11" strokeLinecap="round" />
        <g className="slide" style={{ transform: on.noise ? 'translateY(20px)' : 'translateY(0px)' }}>
          <path d="M526 340 l4 -24 15 13 h12 l15 -13 4 24 q0 26 -25 26 t-25 -26 Z" fill="#F2A65E" />
          <g className={show(!on.noise)} fill="#1D2550"><circle cx="541" cy="341" r="4" /><circle cx="561" cy="341" r="4" /></g>
          <g className={show(on.noise)} fill="none" stroke="#1D2550" strokeWidth="3" strokeLinecap="round"><path d="M536 341 q5 4 10 0" /><path d="M556 341 q5 4 10 0" /></g>
        </g>
      </g>

      {/* THE PERSON. No state in here. They do not change. */}
      <g>
        <path d="M400 424 q-10 44 -8 100" stroke="#1D2550" strokeWidth="38" strokeLinecap="round" fill="none" />
        <path d="M468 424 q12 44 8 100" stroke="#1D2550" strokeWidth="38" strokeLinecap="round" fill="none" />
        <path d="M372 540 q0 -20 20 -20 h20 v22 h-34 q-6 0 -6 -2 Z" fill="#fff" />
        <path d="M496 540 q0 -20 -20 -20 h-20 v22 h34 q6 0 6 -2 Z" fill="#fff" />
        <path d="M368 432 q-6 -108 66 -108 t66 108 Z" fill="#2CA5B8" />
        <path d="M380 360 q-26 36 -4 66 q22 16 44 4" stroke="#1E8C9D" strokeWidth="28" strokeLinecap="round" fill="none" />
        <path d="M488 360 q26 36 4 66 q-22 16 -44 4" stroke="#1E8C9D" strokeWidth="28" strokeLinecap="round" fill="none" />
        <circle cx="424" cy="430" r="13" fill="#C98B66" /><circle cx="446" cy="430" r="13" fill="#C98B66" />
        <rect x="420" y="298" width="28" height="36" rx="12" fill="#B97C58" />
        <ellipse cx="434" cy="264" rx="42" ry="48" fill="#C98B66" />
        <path d="M390 262 q-8 -62 46 -62 q52 0 44 62 q-6 -28 -26 -34 q-34 14 -56 6 q-6 10 -8 28 Z" fill="#33254A" />
        <circle cx="418" cy="268" r="4.4" fill="#1D2550" /><circle cx="450" cy="268" r="4.4" fill="#1D2550" />
        <path d="M424 290 q10 6 20 0" fill="none" stroke="#1D2550" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M388 262 q0 -74 46 -74 t46 74" fill="none" stroke="#AB5C95" strokeWidth="9" />
        <rect x="378" y="250" width="20" height="38" rx="10" fill="#8E3F7A" /><rect x="470" y="250" width="20" height="38" rx="10" fill="#8E3F7A" />
      </g>

      {/* TV noise */}
      <g className={show(!on.noise)} fill="none" stroke="#FF7FA3" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M272 338 l16 14 -12 16 20 14 -12 16 16 14" />
        <path d="M304 322 l20 18 -14 20 22 18 -14 20 18 18" />
        <path d="M338 306 l24 22 -16 24 26 22" opacity=".75" />
      </g>

      {/* Floor lamp */}
      <g {...hot('light')}>
        <rect x="682" y="352" width="8" height="150" fill="#1D2550" />
        <rect x="656" y="496" width="60" height="10" rx="5" fill="#1D2550" />
        <path d="M660 300 h52 l20 58 h-92 Z" fill={on.light ? '#FFD36B' : '#F4F7FB'} />
      </g>

      {/* Shoes and bag: one drawing each, two places */}
      <g {...hot('shoes')}>
        {[on.shoes ? [776, 512, 0] : [280, 578, -24], on.shoes ? [834, 512, 0] : [606, 588, 38]].map(([x, y, r], i) => (
          <g key={i} className="slide" style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg)` }}>
            <path d="M0 0 h20 q6 10 24 12 q8 2 8 12 H0 Z" fill="#E0567E" /><rect x="-2" y="22" width="56" height="7" rx="3" fill="#fff" />
          </g>
        ))}
        <g className="slide" style={{ transform: on.shoes ? 'translate(890px, 434px) rotate(0deg)' : 'translate(724px, 548px) rotate(74deg)' }}>
          <path d="M18 6 q0 -20 18 -20 t18 20" fill="none" stroke="#1D2550" strokeWidth="7" />
          <rect width="72" height="78" rx="18" fill="#FFD36B" /><rect x="12" y="38" width="48" height="28" rx="8" fill="#F2A65E" />
        </g>
      </g>

      {/* The big light */}
      <g {...hot('light')}>
        <rect x="431" y="-400" width="6" height="430" fill="#1D2550" />
        <path d="M374 76 q8 -52 60 -52 t60 52 Z" fill="#1D2550" />
        <ellipse cx="434" cy="76" rx="60" ry="9" fill={on.light ? '#434E86' : '#FFFDF0'} />
      </g>
    </svg>
  )
}

export default function Room() {
  const { theme } = useComfort()
  const [room, setRoom] = useState({ noise: false, shoes: false, list: false })
  const [last, setLast] = useState(null)
  const on = { ...room, light: theme === 'dim' }
  const count = SWITCHES.filter((s) => on[s.id]).length

  const toggle = (id, e) => {
    const next = !on[id]
    if (id === 'light') setComfort({ theme: next ? 'dim' : 'light' }, pointOf(e))
    else setRoom((r) => ({ ...r, [id]: next }))
    setLast(next ? id : 'undo')
  }

  const left = SWITCHES.length - count
  const jobs = `${WORDS[left]} extra ${left === 1 ? 'job' : 'jobs'}`
  let head = `8:05am. Time to go, but their brain is already doing ${jobs}.`
  let line = "You can't see it, but the room is handing out work. Flick a switch to take a job away."
  if (left === 0) {
    head = 'No extra jobs left. Same person, easier morning.'
    line = "That's occupational therapy. We find what's making your day hard, then change the set-up with you."
  } else if (last === 'undo') {
    head = `Back to ${jobs}.`
    line = "The person hasn't changed. Only what the room asks of them has."
  } else if (last) {
    head = `One job gone. ${jobs.charAt(0).toUpperCase() + jobs.slice(1)} to go.`
    line = SWITCHES.find((s) => s.id === last).real
  }

  return (
    <>
      <section className="room" aria-labelledby="hero-title">
        <div className="wrap room-top">
          <div className="room-copy">
            <h1 id="hero-title">We change the room, not the person.</h1>
            <p className="sub">Occupational therapy for kids, teens and adults. Neuroaffirming help with daily routines, school, anxiety, sensory needs and social skills.</p>
            <div className="hero-cta">
              <Btn to={BOOK_PATH} big>Get started</Btn>
              <Btn href="#start" variant="btn--white" big>Find my starting point</Btn>
            </div>
          </div>
          <div className="room-scene"><Scene on={on} toggle={toggle} /></div>
        </div>
      </section>
      <div className="room-floor on-fill" role="group" aria-label="Change the room">
        <div className="wrap">
          <div className="room-say" aria-live="polite">
            <div>
              <h2>{head}</h2>
              <p>{line}</p>
            </div>
            {left === 0 && <Btn href="#start" variant="btn--white">What would we change in yours?</Btn>}
          </div>
          <div className="switches">
            {SWITCHES.map((s) => (
              <button key={s.id} type="button" className="switch" aria-pressed={on[s.id]} onClick={(e) => toggle(s.id, e)}>
                <i aria-hidden="true" />
                <span>
                  <b>{s.label}</b>
                  <span className="job">{on[s.id] ? s.gain : <><span className="tag">Extra job:</span> {s.job.charAt(0).toLowerCase() + s.job.slice(1)}</>}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
