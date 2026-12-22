import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Btn } from './Bits'
import { REFERRAL_FORM, DRIVING_WAITLIST, EMAIL } from '../lib/site'
import { RATE } from '../lib/facts'
import { motionOk } from '../lib/comfort'

/* ==========================================================================
   "Where do I start?" Three taps, one straight answer: which service, who
   with, what it costs, and notes ready to paste into the referral form.
   Runs in the page. Nothing is saved or sent.

   It routes people. It does not assess them, so keep the wording that way.
   ========================================================================== */
const WHO = [
  { id: 'me', label: 'Me' },
  { id: 'child', label: 'My child or teen' },
  { id: 'client', label: 'Someone I support' },
]

const OT = { service: 'Ongoing OT', to: '/services/occupational-therapy', withWho: 'Nik or Nam' }
const hinge = (name) => ({
  service: `Small Hinges: ${name}`, to: '/services/small-hinges', withWho: 'Nik or Nam',
  why: `One session on ${name.toLowerCase()}, with something to use that week. Add more hinges if you want them, or stop there.`,
  kidWhy: 'Regular sessions, working on it together one step at a time.',
})

const NEEDS = [
  { id: 'mornings', label: 'Getting out the door', ...hinge('Mornings') },
  { id: 'sleep', label: 'Sleep', ...hinge('Sleep'), tool: ['Chronotype quiz', '/resources/chronotype-quiz'] },
  { id: 'starting', label: 'Starting and finishing things', ...OT, why: 'Planning, starting and following through is everyday OT work. We build systems that fit your brain.', tool: ['Energy quiz', '/resources/energy-quiz'] },
  { id: 'sensory', label: 'Noise, light and clothes', ...OT, why: 'We work out what costs the most, then change the space and the routine around it.', tool: ['Sensory profile', '/resources/sensory-profile'] },
  { id: 'school', label: 'School, anxiety or friends', ...OT, why: 'Regular sessions on the parts of the week that feel hardest, at a pace that feels safe.' },
  { id: 'empty', label: 'Running on empty', ...OT, why: 'We look at where the energy goes, then take some of the load off.', tool: ['Burnout quiz', '/resources/burnout-quiz'] },
  { id: 'shutdown', label: 'Switching off after work', ...hinge('Shutdown') },
  { id: 'games', label: 'Games are the way in', service: 'Gaming-informed therapy', to: '/services/gaming-informed-therapy', withWho: 'Nik or Nam', why: 'OT through the games you already love, plus our private Minecraft server between sessions.' },
  { id: 'report', label: 'An assessment or report', service: 'Assessments and reports', to: '/services/assessments-reports', withWho: 'Nik', why: 'Functional capacity assessments, NDIS reports and OT documentation, done in a low-demand way.' },
  { id: 'driving', label: 'Learning to drive', service: 'Driving OT', to: '/resources/driving-ot', withWho: 'Liam', soon: true, why: 'In-person driving assessments in Perth are opening soon. Join the waitlist and we will tell you when.' },
]

const PAY = [
  { id: 'self', label: 'NDIS, self-managed', ok: true },
  { id: 'plan', label: 'NDIS, plan-managed', ok: true },
  { id: 'agency', label: 'NDIS, agency-managed', ok: false },
  { id: 'private', label: 'Private', ok: true },
  { id: 'unsure', label: 'Not sure yet', ok: true },
]

/* `later` hides a question until the one before it is answered. */
function Group({ legend, items, value, onPick, later }) {
  return (
    <fieldset className={later ? 'later' : undefined}>
      <legend>{legend}</legend>
      <div className="opts">
        {items.map((o) => (
          <button key={o.id} type="button" className="opt" aria-pressed={value === o.id} onClick={() => onPick(o.id)}>{o.label}</button>
        ))}
      </div>
    </fieldset>
  )
}

function Answer({ who, need, pay }) {
  const [copied, setCopied] = useState('')
  const pick = who.id === 'child' && need.kidWhy ? { ...need, ...OT, why: need.kidWhy } : need
  const notes = `Who it's for: ${who.label}\nMain thing: ${need.label}\nInterested in: ${pick.service}\nFunding: ${pay.label}`

  const copy = async () => {
    try { await navigator.clipboard.writeText(notes); setCopied('Copied. Paste it into the form.') }
    catch { setCopied('Copying is blocked here. Select the notes above instead.') }
  }

  if (!pay.ok) {
    return (
      <>
        <h3>We can't take agency-managed plans.</h3>
        <p>We can see you if the plan is self-managed or plan-managed, or if you pay privately. Your support coordinator or the NDIA can tell you if your plan can change.</p>
        <p>Not sure what to do next? Email <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> and we'll help you work it out.</p>
      </>
    )
  }

  return (
    <>
      <h3>{pick.service}</h3>
      <p>{pick.why}</p>
      <ul className="rows">
        <li className="row"><b>With</b><span>{pick.withWho}</span></li>
        <li className="row"><b>Cost</b><span>{pick.soon ? 'Confirmed when bookings open' : `${RATE} an hour`}</span></li>
        <li className="row"><b>First step</b><span>{pick.soon ? 'Join the waitlist' : '5 minute form, then a free call'}</span></li>
        {pick.tool && <li className="row"><b>Try now, free</b><Link className="profile-link" to={pick.tool[1]}>{pick.tool[0]}</Link></li>}
      </ul>
      {pick.soon ? (
        <Btn href={DRIVING_WAITLIST} big>Join the driving waitlist</Btn>
      ) : (
        <>
          <p className="label" style={{ margin: '0 0 8px' }}>Notes for your form</p>
          <div className="notes">{notes}</div>
          <button type="button" className="btn btn--ghost copy-btn" onClick={copy}>Copy my notes</button>
          <Btn href={REFERRAL_FORM} big>Start the referral form</Btn>
          <p className="small" role="status" style={{ margin: '10px 0 0' }}>{copied}</p>
        </>
      )}
      <Link className="text-link" to={pick.to}>More about {pick.service.split(':')[0]}</Link>
    </>
  )
}

/* `need` can be set from outside: the rooms at the top of the home page pass
   on the problem someone was just playing with. */
export default function Finder({ preset }) {
  const [who, setWho] = useState(null)
  const [need, setNeed] = useState(null)
  const [pay, setPay] = useState(null)
  useEffect(() => { if (preset) setNeed(preset) }, [preset])
  const by = (list, id) => list.find((x) => x.id === id)
  const left = [who, need, pay].filter((x) => !x).length
  const answer = useRef(null)

  // On a phone the answer sits below the questions, so bring it into view.
  useEffect(() => {
    if (left === 0 && answer.current?.getBoundingClientRect().top > innerHeight * 0.6) {
      answer.current.scrollIntoView({ behavior: motionOk() ? 'smooth' : 'auto', block: 'start' })
    }
  }, [left, who, need, pay])

  return (
    <div className="finder" data-nosnippet="">
      <div>
        <Group legend="Who is it for?" items={WHO} value={who} onPick={setWho} />
        <Group legend="What's the hardest bit right now?" items={NEEDS} value={need} onPick={setNeed} later={!who} />
        <Group legend="How will it be paid for?" items={PAY} value={pay} onPick={setPay} later={!who || !need} />
      </div>
      <div className={`answer jump-target${left ? ' is-empty' : ''}`} ref={answer} aria-live="polite">
        {left === 0
          ? <Answer key={`${who}${need}${pay}`} who={by(WHO, who)} need={by(NEEDS, need)} pay={by(PAY, pay)} />
          : (
            <div className="answer-empty">
              <h3>{left === 3 ? 'Three taps, one answer.' : left === 2 ? 'Two to go.' : 'One to go.'}</h3>
              <p>You'll get the service that fits, who you'd see, what it costs, and notes to paste into the referral form.</p>
              <p className="small">Nothing you tap is saved or sent. Pick the closest one. You can change it on the call.</p>
            </div>
          )}
      </div>
    </div>
  )
}
