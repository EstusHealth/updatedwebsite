/* Furniture and people shared by the rooms. All drawn in one 760 x 620 view,
   floor at y 500, head near (380, 322), so the thought bubbles always fit. */
export const INK = '#1D2550'
export const show = (yes) => `fade${yes ? '' : ' off'}`
export const move = (x, y, r = 0) => ({ transform: `translate(${x}px, ${y}px) rotate(${r}deg)` })

export function Floor({ rug = true }) {
  return (
    <>
      {/* Runs off both edges so the drawing has no frame */}
      <rect className="sc-floor" x="-3000" y="506" width="7000" height="200" />
      <rect className="sc-floor2" x="-3000" y="494" width="7000" height="14" />
      {rug && <><ellipse cx="380" cy="556" rx="300" ry="42" fill="#AB5C95" /><ellipse cx="380" cy="556" rx="246" ry="31" fill="#8E3F7A" /></>}
    </>
  )
}

export function Window({ sky, children }) {
  return (
    <>
      <rect x="16" y="56" width="138" height="168" rx="12" fill="#fff" />
      <clipPath id="pane"><rect x="26" y="66" width="118" height="148" rx="6" /></clipPath>
      <g clipPath="url(#pane)"><rect x="26" y="66" width="118" height="148" fill={sky} />{children}</g>
      <rect x="82" y="66" width="6" height="148" fill="#fff" />
      <rect x="6" y="220" width="158" height="12" rx="4" fill="#fff" />
    </>
  )
}

export const Hills = () => <path d="M26 196 q32 -20 60 -6 t58 -8 v36 H26 Z" fill="#1E7C8B" />

export function Door({ open }) {
  return (
    <>
      <rect x="650" y="150" width="104" height="346" fill="#fff" />
      <rect x="660" y="160" width="84" height="336" fill="#FFE08A" />
      <path d="M660 440 h84 v56 h-84 Z" fill="#7CCBA2" /><circle cx="716" cy="222" r="17" fill="#fff" />
      <g className="swing" style={{ transform: open ? 'scaleX(.2)' : 'scaleX(1)' }}>
        <rect x="660" y="160" width="84" height="336" fill="#2CA5B8" />
        <rect x="670" y="174" width="64" height="124" rx="4" fill="#1E7C8B" /><rect x="670" y="340" width="64" height="136" rx="4" fill="#1E7C8B" />
        <circle cx="672" cy="320" r="7" fill="#fff" />
      </g>
    </>
  )
}

export function Note({ x, y, lines, w = 70, size = 21, h = 22 + lines.length * 28 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#fff" /><rect x={x + w / 2 - 13} y={y - 7} width="26" height="13" rx="3" fill="#AB5C95" />
      <g fontFamily="var(--f-display)" fontWeight="600" fontSize={size} fill={INK}>{lines.map((t, i) => <text key={t} x={x + 9} y={y + 33 + i * 28}>{t}</text>)}</g>
    </g>
  )
}

export function TV({ off, ...rest }) {
  return (
    <g {...rest}>
      <rect x="14" y="446" width="150" height="52" rx="6" fill={INK} /><rect x="28" y="462" width="122" height="6" rx="3" fill="#434E86" />
      <rect x="76" y="424" width="26" height="24" fill={INK} />
      <rect x="8" y="318" width="162" height="110" rx="10" fill={INK} /><rect x="17" y="327" width="144" height="92" rx="4" fill="#33406F" />
      <g className={show(!off)}>
        <rect x="17" y="327" width="144" height="92" rx="4" fill="#FFD36B" />
        <path d="M17 419 L58 362 L84 392 L116 344 L161 410 V419 Z" fill="#E0567E" /><circle cx="52" cy="348" r="10" fill="#fff" />
        <g fill="none" stroke="#E0567E" strokeWidth="6" strokeLinecap="round"><path d="M180 346 q12 26 0 52" /><path d="M194 334 q18 38 0 76" /></g>
      </g>
    </g>
  )
}

export const Shoe = ({ fill = '#E0567E' }) => <><path d="M0 0 h17 q5 9 20 10 q7 2 7 10 H0 Z" fill={fill} /><rect x="-2" y="19" width="48" height="6" rx="3" fill="#fff" /></>
export const Bag = () => <><path d="M20 6 q0 -22 17 -22 t17 22" fill="none" stroke={INK} strokeWidth="7" /><rect width="74" height="80" rx="18" fill="#FFD36B" /><rect x="12" y="40" width="50" height="28" rx="8" fill="#F2A65E" /></>

/* Bag, hat and shoes: loose on the floor, or packed at the door.
   `worn` hides them once the person has put them on. */
export function Stuff({ packed, worn, ...rest }) {
  return (
    <g {...rest}>
      <g className={show(!worn)}>
        <g className="slide" style={packed ? move(666, 384) : move(690, 522, 70)}><Bag /></g>
        {[packed ? [662, 486, 0] : [112, 546, -22], packed ? [708, 486, 0] : [186, 572, 14]].map((p, i) => <g key={i} className="slide" style={move(...p)}><Shoe /></g>)}
      </g>
      <g className={show(!packed)}><path d="M524 594 q2 -32 27 -32 t27 32 Z" fill="#2CA5B8" /><path d="M528 583 h46" stroke="#fff" strokeWidth="6" /><rect x="508" y="590" width="86" height="9" rx="4.5" fill="#2CA5B8" /></g>
    </g>
  )
}

export function Phone({ quiet }) {
  return (
    <>
      <rect width="34" height="58" rx="7" fill={INK} /><rect x="4" y="5" width="26" height="48" rx="3" fill={quiet ? '#434E86' : '#8BDAE6'} />
      <g className={show(!quiet)}><circle cx="30" cy="5" r="10" fill="#E0567E" /><g fill="none" stroke="#E0567E" strokeWidth="5" strokeLinecap="round"><path d="M-10 14 q-8 14 0 28" /><path d="M44 18 q8 12 0 24" /></g></g>
    </>
  )
}

export function Cat({ asleep }) {
  return (
    <>
      <path d="M0 46 q0 -38 40 -38 t40 38 Z" fill="#F2A65E" />
      <path d="M76 42 q18 2 14 -18" fill="none" stroke="#F2A65E" strokeWidth="10" strokeLinecap="round" />
      <g className="slide" style={{ transform: asleep ? 'translateY(16px)' : 'translateY(0px)' }}>
        <path d="M-6 0 l4 -21 13 11 h11 l13 -11 4 21 q0 23 -22 23 t-23 -23 Z" fill="#F2A65E" />
        <g className={show(!asleep)} fill={INK}><circle cx="8" cy="1" r="3.6" /><circle cx="26" cy="1" r="3.6" /></g>
        <g className={show(asleep)} fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round"><path d="M3 1 q5 4 9 0" /><path d="M21 1 q5 4 9 0" /></g>
      </g>
    </>
  )
}

const HAIR = {
  short: <path d="M-43 -4 q-8 -58 45 -58 q51 0 42 58 q-6 -26 -25 -32 q-33 13 -54 6 q-6 9 -8 26 Z" fill="#33254A" />,
  curly: <g fill="#B4532A">{[[-37, -18, 15], [-28, -36, 17], [-8, -46, 18], [14, -45, 18], [32, -32, 16], [40, -14, 13], [2, -34, 16], [-18, -30, 14], [20, -31, 14]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} />)}</g>,
  fringe: <path d="M-47 34 q-14 -98 47 -98 t47 98 q-9 4 -13 -4 q4 -36 -6 -50 q-32 14 -56 0 q-10 16 -6 50 q-4 8 -13 4 Z" fill="#1D1A2E" />,
  bun: <g fill="#7A4A2B"><circle cx="0" cy="-60" r="19" /><path d="M-43 0 q-8 -60 43 -60 t43 60 q-8 -32 -28 -38 q-16 8 -34 2 q-18 8 -24 36 Z" /></g>,
}

/* A head centred on 0,0. `face` is stuck, good or asleep. Only the face
   changes, and only at the end: the person is the same person throughout. */
export function Head({ hair, skin = '#C98B66', neck = '#B97C58', face, glasses }) {
  return (
    <>
      <rect x="-14" y="30" width="28" height="34" rx="12" fill={neck} />
      <ellipse cx="-41" cy="4" rx="8" ry="11" fill={skin} /><ellipse cx="41" cy="4" rx="8" ry="11" fill={skin} />
      <ellipse rx="41" ry="46" fill={skin} />
      {HAIR[hair]}
      <g className={show(face === 'stuck')}>
        <ellipse cx="-16" cy="4" rx="8.5" ry="9.5" fill="#fff" /><ellipse cx="16" cy="4" rx="8.5" ry="9.5" fill="#fff" />
        <circle cx="-15" cy="3" r="4.6" fill={INK} /><circle cx="17" cy="3" r="4.6" fill={INK} />
        <path d="M-9 27 h18" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <g className={show(face === 'good')}>
        <circle cx="-16" cy="4" r="5" fill={INK} /><circle cx="16" cy="4" r="5" fill={INK} />
        <path d="M-12 22 q12 13 24 0" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
      </g>
      <g className={show(face === 'asleep')} fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round"><path d="M-25 4 q9 8 18 0" /><path d="M7 4 q9 8 18 0" /><path d="M-8 25 q8 6 16 0" /></g>
      {glasses && <g fill="none" stroke={INK} strokeWidth="3.4"><circle cx="-16" cy="4" r="14" /><circle cx="16" cy="4" r="14" /><path d="M-2 4 h4" /></g>}
    </>
  )
}

/* Four thoughts, two each side of the head. Longer ones get wider bubbles. */
const SLOTS = [[272, 117], [282, 201], [536, 117], [523, 201]]
export function Thoughts({ switches, on, toggle }) {
  // Phones show only this one, larger. See section 24 of tokens.css.
  const next = switches.find((s) => !on[s.id])?.id
  return switches.map((s, i) => {
    const [cx, cy] = SLOTS[i]
    const w = s.thought.length * 12.4 + 46
    return (
      <g key={s.id} className={`thought at-${i}${on[s.id] ? ' is-gone' : ''}${s.id === next ? ' is-next' : ''}`} onClick={(e) => toggle(s.id, e)}>
        {i === 1 && <><circle cx="322" cy="250" r="7" fill="#fff" /><circle cx="334" cy="268" r="5" fill="#fff" /></>}
        {i === 3 && <><circle cx="456" cy="250" r="7" fill="#fff" /><circle cx="442" cy="268" r="5" fill="#fff" /></>}
        <rect x={cx - w / 2} y={cy - 29} width={w} height="58" rx="29" fill="#fff" />
        <text x={cx} y={cy + 9} textAnchor="middle" fontFamily="var(--f-display)" fontWeight="600" fontSize="27" fill={INK}>{s.thought}</text>
      </g>
    )
  })
}
