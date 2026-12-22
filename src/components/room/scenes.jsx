import { Cat, Door, Floor, Head, Hills, INK, move, Note, Phone, Shoe, show, Stuff, Thoughts, TV, Window } from './parts'

/* One drawing per scenario. `on` says which switches are flipped and `done`
   is true when all four are. Things in the room move. The person stays the
   same person; the only thing that changes is how the moment ends. */

function Sleep({ on, done, hot }) {
  return (
    <>
      <Floor />
      <Window sky={INK}>
        <circle cx="98" cy="112" r="27" fill="#FFE7A3" /><circle cx="86" cy="104" r="24" fill={INK} />
        {[[44, 90, 3], [58, 150, 2.4], [118, 160, 3], [50, 186, 2.2], [130, 84, 2.2]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#FFE7A3" />)}
      </Window>
      <Door />
      <g className={show(on.list)}><Note x={668} y={180} lines={['form', 'hat', 'lunch']} /></g>
      <TV off={on.noise} {...hot('noise')} />

      {/* The light falls behind the bed, so the person never looks different */}
      <path className="fade" d="M340 62 L184 556 Q380 606 576 556 L420 62 Z" fill="#FFF9D6" style={{ pointerEvents: 'none', opacity: on.light ? 0 : 0.6 }} />
      <circle className="fade" cx="604" cy="372" r="280" fill="url(#glow)" style={{ pointerEvents: 'none', opacity: on.light ? 1 : 0 }} />
      <g {...hot('light')}>
        <rect x="566" y="424" width="74" height="74" rx="6" fill="#8E3F7A" /><rect x="576" y="444" width="54" height="6" rx="3" fill="#fff" opacity=".5" />
        <rect x="599" y="388" width="8" height="38" fill={INK} /><rect x="586" y="418" width="34" height="8" rx="4" fill={INK} />
        <path d="M584 340 h38 l14 50 h-66 Z" fill={on.light ? '#FFD36B' : '#F4F7FB'} />
      </g>

      <rect x="200" y="268" width="360" height="232" rx="26" fill="#344982" />
      <rect x="222" y="290" width="316" height="100" rx="14" fill="#41589A" />
      <rect x="286" y="318" width="188" height="86" rx="30" fill="#fff" />
      <path d="M304 426 q4 -52 76 -52 t76 52 Z" fill="#2CA5B8" />
      <g transform="translate(380 322)"><Head hair="short" face={done ? 'asleep' : 'stuck'} /></g>
      <clipPath id="quilt"><path d="M206 420 q0 -46 46 -46 h256 q46 0 46 46 v112 h-348 Z" /></clipPath>
      <g clipPath="url(#quilt)">
        <rect x="200" y="370" width="360" height="170" fill="#DCE8F1" /><rect x="200" y="370" width="360" height="26" fill="#fff" />
        {['#344982', '#2F6F9E', '#2CA5B8', '#AB5C95'].map((c, i) => <rect key={c} x="200" y={424 + i * 22} width="360" height="13" fill={c} />)}
      </g>
      <circle cx="318" cy="394" r="13" fill="#C98B66" /><circle cx="442" cy="394" r="13" fill="#C98B66" />
      <g transform="translate(462 424)"><Cat asleep={on.noise} /></g>
      <Stuff packed={on.bag} {...hot('bag')} />

      <g {...hot('light')}>
        <rect x="377" y="-1200" width="6" height="1220" fill={INK} /><path d="M326 60 q6 -46 54 -46 t54 46 Z" fill={INK} />
        <ellipse cx="380" cy="60" rx="54" ry="8" fill={on.light ? '#434E86' : '#FFFDF0'} />
      </g>
      <g className={show(done)} fontFamily="var(--f-display)" fontWeight="700" fill="#fff"><text x="430" y="272" fontSize="34">z</text><text x="456" y="236" fontSize="46">z</text><text x="492" y="188" fontSize="62">z</text></g>
    </>
  )
}

function Mornings({ on, done, hot }) {
  return (
    <>
      <Floor />
      <Window sky="#8FD3EA"><circle cx="92" cy="140" r="34" fill="#FFD36B" /><Hills /></Window>
      <path className="fade" d="M26 224 L144 224 L470 590 Q330 606 196 584 Z" fill="#FFF3B8" style={{ pointerEvents: 'none', opacity: on.light ? 0.75 : 0 }} />
      <Door open={done} />
      <g className={show(!on.list)} {...hot('list')}><rect x="664" y="176" width="76" height="136" rx="4" fill="#fff" /><rect x="689" y="169" width="26" height="13" rx="3" fill="#AB5C95" />{[...Array(9)].map((_, i) => <g key={i}><rect x="672" y={190 + i * 13} width="7" height="7" rx="1.5" fill="none" stroke="#8E3F7A" strokeWidth="1.6" /><rect x="684" y={191 + i * 13} width={[44, 34, 48, 40, 30, 46, 36, 48, 38][i]} height="5" rx="2.5" fill="#8A94B8" /></g>)}</g>
      <g className={show(on.list && !done)}><Note x={668} y={182} lines={['shoes', 'bag']} size={23} /></g>
      <TV off={on.noise} {...hot('noise')} />

      {/* Curtains and the gloom they make */}
      <rect className="fade" x="-3000" y="-1200" width="7000" height="1706" fill={INK} style={{ pointerEvents: 'none', opacity: on.light ? 0 : 0.14 }} />
      <g {...hot('light')}>
        <rect x="0" y="40" width="170" height="10" rx="5" fill={INK} />
        <g className="curtain" style={{ transform: on.light ? 'scaleX(.26)' : 'scaleX(1)', transformOrigin: '4px 0' }}><path d="M4 48 h82 v186 q-41 12 -82 0 Z" fill="#8E3F7A" /><path d="M24 50 v184 M46 50 v188 M68 50 v186" stroke="#75305F" strokeWidth="5" /></g>
        <g className="curtain" style={{ transform: on.light ? 'scaleX(.26)' : 'scaleX(1)', transformOrigin: '166px 0' }}><path d="M84 48 h82 v186 q-41 12 -82 0 Z" fill="#8E3F7A" /><path d="M104 50 v184 M126 50 v188 M148 50 v186" stroke="#75305F" strokeWidth="5" /></g>
      </g>
      <Stuff packed={on.bag} worn={done} {...hot('bag')} />

      {/* They end up at the door, bag on, shoes on */}
      <g className="slide slow" style={move(done ? 186 : 0, 0)}>
        <g className={show(done)}><rect x="334" y="372" width="92" height="88" rx="20" fill="#FFD36B" /></g>
        <path d="M362 456 v78 M398 456 v78" stroke="#344982" strokeWidth="28" strokeLinecap="round" />
        <g className={show(!done)}><path d="M344 556 q0 -16 16 -16 h16 v18 h-28 q-4 0 -4 -2 Z M416 556 q0 -16 -16 -16 h-16 v18 h28 q4 0 4 -2 Z" fill="#fff" /></g>
        <g className={show(done)}><g transform="translate(344 536)"><Shoe /></g><g transform="translate(388 536)"><Shoe /></g></g>
        <path d="M338 474 q-6 -104 42 -104 t42 104 Z" fill="#2CA5B8" />
        <path d="M346 392 q-20 40 -14 76 M414 392 q20 40 14 76" stroke="#1E8C9D" strokeWidth="22" strokeLinecap="round" fill="none" />
        <circle cx="332" cy="474" r="11" fill="#F0C3A0" /><circle cx="428" cy="474" r="11" fill="#F0C3A0" />
        <g className={show(done)}><path d="M356 374 v58 M404 374 v58" stroke="#F2A65E" strokeWidth="9" strokeLinecap="round" /></g>
        <g transform="translate(380 322)"><Head hair="curly" skin="#F0C3A0" neck="#E0AC86" face={done ? 'good' : 'stuck'} /></g>
      </g>
      <g className="slide" style={move(236, 516)}><Cat asleep={false} /></g>
    </>
  )
}

function Homework({ on, done, hot }) {
  return (
    <>
      <Floor />
      <Window sky="#8FD3EA"><circle cx="116" cy="106" r="22" fill="#FFE08A" /><Hills /></Window>

      {/* Shelf: where the phone goes to charge */}
      <g {...hot('phone')}>
        <rect x="622" y="180" width="130" height="318" rx="8" fill="#344982" /><rect x="634" y="192" width="106" height="84" fill="#26366A" /><rect x="634" y="288" width="106" height="84" fill="#26366A" /><rect x="634" y="384" width="106" height="100" fill="#26366A" />
        {[['#E0567E', 642, 60], ['#FFD36B', 658, 52], ['#2CA5B8', 674, 64], ['#DCE8F1', 690, 56]].map(([c, x, h]) => <rect key={x} x={x} y={276 - h} width="13" height={h} rx="2" fill={c} />)}
        {[['#2CA5B8', 646, 74], ['#AB5C95', 664, 84], ['#F2A65E', 684, 68]].map(([c, x, h]) => <rect key={x} x={x} y={484 - h} width="15" height={h} rx="2" fill={c} />)}
      </g>
      <g className={show(on.phone)}><path d="M696 346 q24 0 24 26" fill="none" stroke="#fff" strokeWidth="3.5" /><g transform="translate(662 308)"><Phone quiet /></g></g>

      {/* Tray for everything that isn't homework */}
      <g className={show(on.desk)}>
        <g transform="translate(26 412)"><Toys /></g>
        <path d="M14 452 h148 l-10 46 h-128 Z" fill="#AB5C95" /><rect x="8" y="446" width="160" height="12" rx="6" fill="#8E3F7A" />
      </g>

      {/* Person at the desk */}
      <rect x="330" y="470" width="100" height="16" rx="8" fill={INK} /><path d="M346 486 l-10 72 M414 486 l10 72" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <path d="M362 462 v52 M398 462 v52" stroke="#4A5273" strokeWidth="26" strokeLinecap="round" />
      <g transform="translate(340 512)"><Shoe fill="#2CA5B8" /></g><g transform="translate(386 512)"><Shoe fill="#2CA5B8" /></g>
      <g className={show(!on.feet)} fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round"><path d="M326 516 q-9 10 0 22" /><path d="M314 510 q-13 16 0 34" /><path d="M440 516 q9 10 0 22" /><path d="M452 510 q13 16 0 34" /></g>
      <g className={show(on.feet)}><rect x="318" y="538" width="132" height="30" rx="6" fill="#F2A65E" /><rect x="318" y="538" width="132" height="9" rx="4.5" fill="#FFD36B" /></g>
      <path d="M322 440 q-2 -72 58 -72 t58 72 Z" fill="#E0567E" />
      <g transform="translate(380 322)"><Head hair="fringe" skin="#E3AF84" neck="#CF9A70" glasses face={done ? 'good' : 'stuck'} /></g>

      {/* Desk */}
      <path d="M196 408 h368 l24 30 h-416 Z" fill="#F7D9A8" /><rect x="172" y="438" width="416" height="16" rx="4" fill="#E2B878" />
      <path d="M192 454 v112 M568 454 v112" stroke="#C99A58" strokeWidth="13" strokeLinecap="round" />
      <path d="M330 412 h100 l8 22 h-116 Z" fill="#fff" />
      <g className={show(done)} stroke="#2F6F9E" strokeWidth="3" strokeLinecap="round"><path d="M340 418 h44 M338 424 h70 M335 430 h56" /></g>
      <path d="M330 398 q-14 28 16 32 M430 398 q14 28 -16 30" stroke="#C83F68" strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="350" cy="430" r="10" fill="#E3AF84" /><circle cx="410" cy="428" r="10" fill="#E3AF84" />
      <path d="M408 432 l16 -36" stroke="#FFD36B" strokeWidth="6" strokeLinecap="round" />

      <g className={show(!on.desk)} {...hot('desk')}><g transform="translate(192 372)"><Toys /></g></g>
      <g className={show(!on.step)} {...hot('step')}>{[...Array(9)].map((_, i) => <rect key={i} x={454 + (i % 3) * 3} y={414 - i * 8} width="60" height="7" rx="1.5" fill={i % 2 ? '#DCE8F1' : '#fff'} />)}</g>
      <g className={show(on.step)}><g transform="rotate(4 490 380)"><rect x="450" y="348" width="98" height="72" rx="3" fill="#FFD36B" /><g fontFamily="var(--f-display)" fontWeight="600" fontSize="21" fill={INK}><text x="461" y="378">write</text><text x="461" y="403">the date</text></g></g></g>
      <g className={show(!on.phone)} {...hot('phone')}><g transform="translate(538 366)"><Phone /></g></g>
    </>
  )
}

const Toys = () => (
  <>
    <rect x="0" y="14" width="32" height="34" rx="5" fill="#2CA5B8" /><circle cx="10" cy="28" r="4" fill="#fff" /><circle cx="22" cy="28" r="4" fill="#fff" /><path d="M16 14 v-10" stroke={INK} strokeWidth="4" strokeLinecap="round" /><circle cx="16" cy="2" r="5" fill="#E0567E" />
    <path d="M40 48 q-2 -26 12 -26 h22 q14 0 12 26 q-6 4 -11 -8 h-24 q-5 12 -11 8 Z" fill="#8E3F7A" /><circle cx="54" cy="32" r="3.4" fill="#fff" /><circle cx="72" cy="32" r="3.4" fill="#FFD36B" />
    <rect x="94" y="22" width="24" height="26" rx="4" fill="#F2A65E" /><path d="M118 28 q10 0 10 8 t-10 8" fill="none" stroke="#F2A65E" strokeWidth="5" />
  </>
)

function SwitchingOff({ on, done, hot }) {
  return (
    <>
      <Floor />
      <Window sky="#7A6BB0">
        <circle cx="85" cy="146" r="46" fill="#F2A65E" />
        {[142, 158, 176].map((y, i) => <rect key={y} x="26" y={y} width="118" height={5 + i * 2} fill="#7A6BB0" />)}
        <Hills />
      </Window>
      <circle cx="672" cy="330" r="230" fill="url(#glow)" style={{ pointerEvents: 'none' }} />

      {/* Hook, lamp and side table */}
      <g transform="translate(30 -44)"><rect x="596" y="238" width="60" height="10" rx="5" fill="#fff" /><circle cx="626" cy="252" r="6" fill={INK} /></g>
      <rect x="702" y="336" width="8" height="160" fill={INK} /><rect x="678" y="490" width="56" height="10" rx="5" fill={INK} /><path d="M684 270 h44 l20 70 h-84 Z" fill="#FFD36B" />
      <rect x="560" y="420" width="96" height="10" rx="5" fill="#8E3F7A" /><path d="M576 430 v68 M640 430 v68" stroke="#8E3F7A" strokeWidth="9" />
      <g className={show(on.list)}><g transform="rotate(-3 604 392)"><Note x={586} y={350} w={66} lines={['call', 'back']} size={21} h={70} /></g></g>

      {/* Drawers, left: where the laptop goes */}
      <g {...hot('laptop')}><rect x="14" y="404" width="156" height="94" rx="8" fill="#344982" /><rect x="26" y="416" width="132" height="32" rx="4" fill="#41589A" /><rect x="26" y="454" width="132" height="32" rx="4" fill="#41589A" /><circle cx="92" cy="432" r="4" fill="#fff" /><circle cx="92" cy="470" r="4" fill="#fff" /></g>
      <g className={show(on.laptop)}><rect x="36" y="392" width="112" height="12" rx="5" fill="#8A94B8" /></g>

      {/* Couch */}
      <rect x="206" y="330" width="348" height="150" rx="34" fill="#1E7C8B" /><rect x="236" y="410" width="288" height="72" rx="16" fill="#2CA5B8" />
      <rect x="188" y="384" width="58" height="116" rx="24" fill="#176875" /><rect x="514" y="384" width="58" height="116" rx="24" fill="#176875" />

      {/* Person */}
      <path d="M352 452 q-8 40 -6 82 M408 452 q8 40 6 82" stroke={INK} strokeWidth="32" strokeLinecap="round" fill="none" />
      <path d="M326 552 q0 -18 18 -18 h18 v20 h-32 q-4 0 -4 -2 Z M434 552 q0 -18 -18 -18 h-18 v20 h32 q4 0 4 -2 Z" fill="#FFD36B" />
      <path d="M318 456 q-6 -92 62 -92 t62 92 Z" fill="#DCE8F1" />
      <path d="M334 392 q-22 34 2 58 M426 392 q22 34 -2 58" stroke="#B9CBE0" strokeWidth="24" strokeLinecap="round" fill="none" />
      <g className={show(!on.badge)} {...hot('badge')}><path d="M358 368 L380 416 L402 368" fill="none" stroke="#E0567E" strokeWidth="6" /><rect x="364" y="414" width="32" height="40" rx="4" fill="#fff" stroke={INK} strokeWidth="2.5" /><circle cx="380" cy="428" r="6" fill="#2F6F9E" /><rect x="371" y="440" width="18" height="4" rx="2" fill="#8A94B8" /></g>
      <g className={show(on.badge)} transform="translate(30 -44)"><path d="M612 256 L626 306 L640 256" fill="none" stroke="#E0567E" strokeWidth="6" /><rect x="610" y="304" width="32" height="40" rx="4" fill="#fff" stroke={INK} strokeWidth="2.5" /><circle cx="626" cy="318" r="6" fill="#2F6F9E" /><rect x="617" y="330" width="18" height="4" rx="2" fill="#8A94B8" /></g>
      <g transform="translate(380 322)"><Head hair="bun" skin="#F3CDB0" neck="#E2B493" face={done ? 'asleep' : 'stuck'} /></g>
      <g className={show(!on.laptop)} {...hot('laptop')}><path d="M322 454 h116 l10 14 h-136 Z" fill="#8A94B8" /><rect x="326" y="426" width="108" height="42" rx="5" fill="#5A659C" /><circle cx="380" cy="446" r="7" fill="#8BDAE6" /></g>
      <circle cx="338" cy="456" r="12" fill="#F3CDB0" /><circle cx="422" cy="456" r="12" fill="#F3CDB0" />

      <g className="slide slow" style={done ? move(346, 424) : move(150, 518)}><Cat asleep={done} /></g>
      <g className={show(!on.phone)} {...hot('phone')}><g transform="translate(526 330)"><Phone /></g></g>
      <g className={show(on.phone)}><rect x="48" y="462" width="88" height="17" rx="8.5" fill={INK} /><path d="M98 465 a6 6 0 1 0 4 10 a7 7 0 0 1 -4 -10" fill="#FFE7A3" /></g>
    </>
  )
}

const SCENES = { sleep: Sleep, mornings: Mornings, homework: Homework, 'switching-off': SwitchingOff }

export default function Scene({ scenario, on, done, toggle }) {
  const Drawing = SCENES[scenario.id]
  const hot = (id) => ({ onClick: (e) => toggle(id, e), style: { cursor: 'pointer' } })
  return (
    <svg viewBox="0 0 760 620" aria-hidden="true" focusable="false">
      <defs><radialGradient id="glow"><stop offset="0" stopColor="#FFD36B" stopOpacity=".7" /><stop offset=".4" stopColor="#FFC24D" stopOpacity=".22" /><stop offset="1" stopColor="#FFC24D" stopOpacity="0" /></radialGradient></defs>
      <Drawing on={on} done={done} hot={hot} />
      <Thoughts switches={scenario.switches} on={on} toggle={toggle} />
    </svg>
  )
}
