import { useState } from 'react'
import { useComfort, setComfort, pointOf } from '../lib/comfort'
import { Btn } from './Bits'
import { BOOK_PATH } from '../lib/site'

/* ==========================================================================
   The home hero: a bedroom at 8:30pm that is keeping someone awake.

   The headline names the problem first, then the idea. The line under it says
   sleep is one example, so the page does not read as a sleep clinic.

   It has to make sense to someone who has never heard of OT, so cause and
   effect are both on screen. Each switch is tied to one thought in the
   person's head. Fix the thing in the room and that thought goes. When all
   four are gone, they are asleep.

   For each switch: `thought` is the bubble, `why` is the reason it keeps
   them up, `gain` is what changes, `real` is what it looks like at home.
   Keep the reasons true: evening light and a busy screen push sleep later,
   and writing tomorrow down helps people drop off.

   It is set at night on purpose. In the morning, bright light helps.

   The light switch is the site's real dim mode (src/lib/comfort.js), so the
   page goes with it. The switches are real buttons; the drawing is hidden
   from screen readers and is only a bonus place to click.
   ========================================================================== */
const SWITCHES = [
  { id: 'light', label: 'Dim the big light', thought: 'is it daytime?', why: "Bright light at night tells the body it's still daytime.", gain: 'Now the body can tell it is night.', real: 'At home: lamps only after dinner. This whole site just dimmed too.' },
  { id: 'noise', label: 'Turn off the TV', thought: 'what was that?', why: 'A busy screen keeps the brain listening.', gain: 'Nothing left to listen out for.', real: 'At home: screens out of the bedroom, or a steady sound like a fan.' },
  { id: 'bag', label: "Pack tomorrow's bag", thought: "where's my hat?", why: 'Loose ends turn into bedtime worries.', gain: 'Tomorrow is sorted, so there is less to worry about.', real: 'At home: one hook by the door, packed before dinner.' },
  { id: 'list', label: 'Write the list down', thought: 'sign the form!', why: "The brain keeps repeating things so it won't forget.", gain: "It's on paper, so the brain can let go.", real: 'At home: a notepad next to the bed.' },
]
const WORDS = ['No', 'One', 'Two', 'Three', 'Four']

// Where each thought floats, and the dots that lead back to the head.
const BUBBLES = {
  light: { x: 170, y: 88, w: 206, dots: [] },
  noise: { x: 176, y: 172, w: 212, dots: [[322, 250, 7], [334, 268, 5]] },
  bag: { x: 424, y: 88, w: 222, dots: [] },
  list: { x: 416, y: 172, w: 212, dots: [[456, 250, 7], [442, 268, 5]] },
}

function Scene({ on, asleep, toggle }) {
  const hot = (id) => ({ className: 'scene-hot', onClick: (e) => toggle(id, e) })
  const show = (yes) => `fade${yes ? '' : ' off'}`
  return (
    <svg viewBox="0 0 760 620" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="glow"><stop offset="0" stopColor="#FFD36B" stopOpacity=".7" /><stop offset=".4" stopColor="#FFC24D" stopOpacity=".22" /><stop offset="1" stopColor="#FFC24D" stopOpacity="0" /></radialGradient>
        <clipPath id="pane"><rect x="26" y="66" width="118" height="148" rx="6" /></clipPath>
        <clipPath id="quilt"><path d="M206 420 q0 -46 46 -46 h256 q46 0 46 46 v112 h-348 Z" /></clipPath>
      </defs>

      {/* Floor runs off both edges so the drawing has no frame */}
      <rect className="sc-floor" x="-3000" y="506" width="7000" height="200" />
      <rect className="sc-floor2" x="-3000" y="494" width="7000" height="14" />
      <ellipse cx="380" cy="556" rx="300" ry="42" fill="#AB5C95" />
      <ellipse cx="380" cy="556" rx="246" ry="31" fill="#8E3F7A" />

      {/* Window. It is night outside in both states. */}
      <rect x="16" y="56" width="138" height="168" rx="12" fill="#fff" />
      <g clipPath="url(#pane)">
        <rect x="26" y="66" width="118" height="148" fill="#1D2550" />
        <circle cx="98" cy="112" r="27" fill="#FFE7A3" /><circle cx="86" cy="104" r="24" fill="#1D2550" />
        {[[44, 90, 3], [58, 150, 2.4], [118, 160, 3], [50, 186, 2.2], [130, 84, 2.2]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#FFE7A3" />)}
      </g>
      <rect x="82" y="66" width="6" height="148" fill="#fff" />
      <rect x="6" y="220" width="158" height="12" rx="4" fill="#fff" />

      {/* Door. The list and the bag end up here. */}
      <rect x="650" y="150" width="104" height="346" fill="#fff" />
      <rect x="660" y="160" width="84" height="336" fill="#2CA5B8" />
      <rect x="670" y="174" width="64" height="124" rx="4" fill="#1E7C8B" /><rect x="670" y="340" width="64" height="136" rx="4" fill="#1E7C8B" />
      <circle cx="672" cy="320" r="7" fill="#fff" />
      <g className={show(on.list)}>
        <rect x="668" y="180" width="70" height="104" rx="4" fill="#fff" /><rect x="690" y="173" width="26" height="13" rx="3" fill="#AB5C95" />
        <g fontFamily="var(--f-display)" fontWeight="600" fontSize="21" fill="#1D2550"><text x="677" y="213">form</text><text x="677" y="241">hat</text><text x="677" y="269">lunch</text></g>
      </g>

      {/* TV */}
      <g {...hot('noise')}>
        <rect x="14" y="446" width="150" height="52" rx="6" fill="#1D2550" /><rect x="28" y="462" width="122" height="6" rx="3" fill="#434E86" />
        <rect x="76" y="424" width="26" height="24" fill="#1D2550" />
        <rect x="8" y="318" width="162" height="110" rx="10" fill="#1D2550" /><rect x="17" y="327" width="144" height="92" rx="4" fill="#33406F" />
        <g className={show(!on.noise)}>
          <rect x="17" y="327" width="144" height="92" rx="4" fill="#FFD36B" />
          <path d="M17 419 L58 362 L84 392 L116 344 L161 410 V419 Z" fill="#E0567E" /><circle cx="52" cy="348" r="10" fill="#fff" />
          <g fill="none" stroke="#E0567E" strokeWidth="6" strokeLinecap="round"><path d="M180 346 q12 26 0 52" /><path d="M194 334 q18 38 0 76" /></g>
        </g>
      </g>

      {/* The light falls behind the bed, so the person never looks different */}
      <path className="fade" d="M340 62 L184 556 Q380 606 576 556 L420 62 Z" fill="#FFF9D6" style={{ pointerEvents: 'none', opacity: on.light ? 0 : 0.6 }} />
      <circle className="fade" cx="604" cy="372" r="280" fill="url(#glow)" style={{ pointerEvents: 'none', opacity: on.light ? 1 : 0 }} />

      {/* Bedside table, lamp */}
      <g {...hot('light')}>
        <rect x="566" y="424" width="74" height="74" rx="6" fill="#8E3F7A" /><rect x="576" y="444" width="54" height="6" rx="3" fill="#fff" opacity=".5" />
        <rect x="599" y="388" width="8" height="38" fill="#1D2550" /><rect x="586" y="418" width="34" height="8" rx="4" fill="#1D2550" />
        <path d="M584 340 h38 l14 50 h-66 Z" fill={on.light ? '#FFD36B' : '#F4F7FB'} />
      </g>

      {/* Bed */}
      <rect x="200" y="268" width="360" height="232" rx="26" fill="#344982" />
      <rect x="222" y="290" width="316" height="100" rx="14" fill="#41589A" />
      <rect x="286" y="318" width="188" height="86" rx="30" fill="#fff" />

      {/* THE PERSON. Same person throughout. Only their eyes close at the end. */}
      <g>
        <path d="M304 426 q4 -52 76 -52 t76 52 Z" fill="#2CA5B8" />
        <rect x="366" y="352" width="28" height="32" rx="12" fill="#B97C58" />
        <ellipse cx="380" cy="322" rx="41" ry="46" fill="#C98B66" />
        <ellipse cx="339" cy="326" rx="8" ry="11" fill="#C98B66" /><ellipse cx="421" cy="326" rx="8" ry="11" fill="#C98B66" />
        <path d="M337 318 q-8 -58 45 -58 q51 0 42 58 q-6 -26 -25 -32 q-33 13 -54 6 q-6 9 -8 26 Z" fill="#33254A" />
        <g className={show(!asleep)}>
          <ellipse cx="364" cy="326" rx="8.5" ry="9.5" fill="#fff" /><ellipse cx="396" cy="326" rx="8.5" ry="9.5" fill="#fff" />
          <circle cx="365" cy="325" r="4.6" fill="#1D2550" /><circle cx="397" cy="325" r="4.6" fill="#1D2550" />
          <path d="M371 349 h18" stroke="#1D2550" strokeWidth="3.4" strokeLinecap="round" />
        </g>
        <g className={show(asleep)} fill="none" stroke="#1D2550" strokeWidth="3.6" strokeLinecap="round">
          <path d="M355 326 q9 8 18 0" /><path d="M387 326 q9 8 18 0" /><path d="M372 347 q8 6 16 0" />
        </g>
      </g>

      {/* Quilt, in the Estus colours */}
      <g clipPath="url(#quilt)">
        <rect x="200" y="370" width="360" height="170" fill="#DCE8F1" />
        <rect x="200" y="370" width="360" height="26" fill="#fff" />
        {['#344982', '#2F6F9E', '#2CA5B8', '#AB5C95'].map((c, i) => <rect key={c} x="200" y={424 + i * 22} width="360" height="13" fill={c} />)}
      </g>
      <circle cx="318" cy="394" r="13" fill="#C98B66" /><circle cx="442" cy="394" r="13" fill="#C98B66" />

      {/* Cat, on the end of the bed */}
      <g {...hot('noise')}>
        <path d="M462 470 q0 -38 40 -38 t40 38 Z" fill="#F2A65E" />
        <path d="M538 466 q18 2 14 -18" fill="none" stroke="#F2A65E" strokeWidth="10" strokeLinecap="round" />
        <g className="slide" style={{ transform: on.noise ? 'translateY(16px)' : 'translateY(0px)' }}>
          <path d="M456 424 l4 -21 13 11 h11 l13 -11 4 21 q0 23 -22 23 t-23 -23 Z" fill="#F2A65E" />
          <g className={show(!on.noise)} fill="#1D2550"><circle cx="470" cy="425" r="3.6" /><circle cx="488" cy="425" r="3.6" /></g>
          <g className={show(on.noise)} fill="none" stroke="#1D2550" strokeWidth="2.8" strokeLinecap="round"><path d="M465 425 q5 4 9 0" /><path d="M483 425 q5 4 9 0" /></g>
        </g>
      </g>

      {/* Bag, hat and shoes: loose on the floor, or packed at the door */}
      <g {...hot('bag')}>
        <g className="slide" style={{ transform: on.bag ? 'translate(666px, 384px) rotate(0deg)' : 'translate(690px, 522px) rotate(70deg)' }}>
          <path d="M20 6 q0 -22 17 -22 t17 22" fill="none" stroke="#1D2550" strokeWidth="7" />
          <rect width="74" height="80" rx="18" fill="#FFD36B" /><rect x="12" y="40" width="50" height="28" rx="8" fill="#F2A65E" />
        </g>
        {[on.bag ? [662, 486, 0] : [112, 546, -22], on.bag ? [708, 486, 0] : [186, 572, 14]].map(([x, y, r], i) => (
          <g key={i} className="slide" style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg)` }}>
            <path d="M0 0 h17 q5 9 20 10 q7 2 7 10 H0 Z" fill="#E0567E" /><rect x="-2" y="19" width="48" height="6" rx="3" fill="#fff" />
          </g>
        ))}
        <g className={show(!on.bag)}><path d="M524 594 q2 -32 27 -32 t27 32 Z" fill="#2CA5B8" /><path d="M528 583 h46" stroke="#fff" strokeWidth="6" /><rect x="508" y="590" width="86" height="9" rx="4.5" fill="#2CA5B8" /></g>
      </g>

      {/* The big light */}
      <g {...hot('light')}>
        <rect x="377" y="-400" width="6" height="420" fill="#1D2550" />
        <path d="M326 60 q6 -46 54 -46 t54 46 Z" fill="#1D2550" />
        <ellipse cx="380" cy="60" rx="54" ry="8" fill={on.light ? '#434E86' : '#FFFDF0'} />
      </g>

      {/* The thoughts. One per thing in the room. */}
      {SWITCHES.map((s) => {
        const b = BUBBLES[s.id]
        return (
          <g key={s.id} className={`thought${on[s.id] ? ' is-gone' : ''}`} onClick={(e) => toggle(s.id, e)}>
            {b.dots.map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} fill="#fff" />)}
            <rect x={b.x} y={b.y} width={b.w} height="58" rx="29" fill="#fff" />
            <text x={b.x + b.w / 2} y={b.y + 38} textAnchor="middle" fontFamily="var(--f-display)" fontWeight="600" fontSize="27" fill="#1D2550">{s.thought}</text>
          </g>
        )
      })}

      <g className={show(asleep)} fontFamily="var(--f-display)" fontWeight="700" fill="#fff"><text x="430" y="272" fontSize="34">z</text><text x="456" y="236" fontSize="46">z</text><text x="492" y="188" fontSize="62">z</text></g>
    </svg>
  )
}

export default function Room() {
  const { theme } = useComfort()
  const [room, setRoom] = useState({ noise: false, bag: false, list: false })
  const [last, setLast] = useState(null)
  const on = { ...room, light: theme === 'dim' }
  const left = SWITCHES.filter((s) => !on[s.id]).length
  const asleep = left === 0

  const toggle = (id, e) => {
    const next = !on[id]
    if (id === 'light') setComfort({ theme: next ? 'dim' : 'light' }, pointOf(e))
    else setRoom((r) => ({ ...r, [id]: next }))
    setLast(next ? id : 'undo')
  }

  const thoughts = `${WORDS[left]} ${left === 1 ? 'thought' : 'thoughts'}`
  let head = "8:30pm. Tired, but wide awake. Here's what's keeping them up."
  let line = 'Every thought up there comes from something in the room. Flick a switch and watch it go.'
  if (asleep) {
    head = 'Asleep. Same person, different room.'
    line = "Real life takes more than four switches, but that's occupational therapy: find what's making it hard, then change the set-up with you."
  } else if (last === 'undo') {
    head = 'And the thought is back.'
    line = "Nothing changed about them. Only the room did."
  } else if (last) {
    head = `That's quieter. ${thoughts} to go.`
    line = SWITCHES.find((s) => s.id === last).real
  }

  return (
    <>
      <section className="room" aria-labelledby="hero-title">
        <div className="wrap room-top">
          <div className="room-copy">
            <h1 id="hero-title"><span>Can't sleep at night?</span> <span>We change the room, not the person.</span></h1>
            <p className="sub">Sleep is one example. We're neuroaffirming occupational therapists for kids, teens and adults, and we do the same for daily routines, school, anxiety, sensory needs and social skills.</p>
            <div className="hero-cta">
              <Btn to={BOOK_PATH} big>Get started</Btn>
              <Btn href="#start" variant="btn--white" big>Find my starting point</Btn>
            </div>
          </div>
          <div className="room-scene"><Scene on={on} asleep={asleep} toggle={toggle} /></div>
        </div>
      </section>
      <div className="room-floor on-fill" role="group" aria-label="Change the room">
        <div className="wrap">
          <div className="room-say" aria-live="polite">
            <div>
              <h2>{head}</h2>
              <p>{line}</p>
            </div>
            {asleep && <Btn href="#start" variant="btn--white">What's hard in your day?</Btn>}
          </div>
          <div className="switches">
            {SWITCHES.map((s) => (
              <button key={s.id} type="button" className="switch" aria-pressed={on[s.id]} onClick={(e) => toggle(s.id, e)}>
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
    </>
  )
}
