import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Journey from '../components/Journey'
import { Btn, Portrait, SecIntro } from '../components/Bits'
import { CLINICIANS, EMAIL, WHAT_TO_EXPECT } from '../lib/site'

/*
  Unlisted. Reached from the referral form's confirmation message and the
  email sequence sent after it, so people send a referral before
  they book with Nik or Nam. Not in the menus, the sitemap or llms.txt, and marked noindex. Anyone with the
  link can still open it: this keeps the calendars off the public site, it
  is not a lock.
*/
// Split by service, not age. Assessments always go to Nik.
// Ongoing therapy can go to either OT, so the person picks.
const NEEDS = [
  { key: 'therapy', label: 'Ongoing therapy', who: ['nik', 'nam'] },
  { key: 'assess', label: 'An assessment', who: ['nik'] },
]

function Booking() {
  const [need, setNeed] = useState('therapy')
  const [pick, setPick] = useState('nik')
  const options = NEEDS.find((n) => n.key === need).who
  const lane = options.includes(pick) ? pick : options[0]
  const who = CLINICIANS[lane]
  return (
    <div className="book" id="book">
      <h2>Book your free call</h2>
      <div className="book-body">
        <span className="label" id="need-label">What do you need?</span>
        <div className="seg" role="group" aria-labelledby="need-label">
          {NEEDS.map((n) => <button key={n.key} type="button" aria-pressed={n.key === need} onClick={() => setNeed(n.key)}>{n.label}</button>)}
        </div>
        {options.length > 1 ? (
          <>
            <span className="label" id="lane-label">Pick your OT. Go with whoever suits your times.</span>
            <div className="seg" role="group" aria-labelledby="lane-label">
              {options.map((k) => <button key={k} type="button" aria-pressed={k === lane} onClick={() => setPick(k)}>{CLINICIANS[k].label}</button>)}
            </div>
          </>
        ) : <span className="small">Assessments and reports are with Nik.</span>}
        <div className="who" aria-live="polite">
          <Portrait id={who.key} name={who.full} sizes="120px" eager />
          <div className="txt">
            <span className="nm">You'll talk to {who.first}</span>
            <span className="ln">{who.line}</span>
          </div>
        </div>
        <Btn href={who.href}>{who.cta}</Btn>
        <span className="small">Phone calls hard? Book anyway and say so in the notes. We can do it by chat or text instead.</span>
      </div>
    </div>
  )
}

export default function BookYourCall() {
  return (
    <>
      <SEO title="Book Your Free Call | Estus Health" description="Thanks for your referral. Book your free 15 minute welcome call." path="/book-your-call" noindex />
      <section className="hero hero--page" aria-labelledby="page-title">
        <div className="wrap hero-split">
          <div>
            <h1 id="page-title">Thanks. Now pick a time.</h1>
            <p className="sub" style={{ marginTop: 24 }}>We've got your referral. Book a free 15 minute call with the OT you'd actually work with.</p>
            <ul className="rows" style={{ marginTop: 32 }}>
              <li className="tick"><span><b>It opens in a new tab.</b> Pick any time in their calendar.</span></li>
              <li className="tick"><span><b>Check your inbox.</b> Google emails you the time and the video link.</span></li>
              <li className="tick"><span><b>Nothing to prepare.</b> Camera off is fine.</span></li>
            </ul>
            <p className="small" style={{ margin: '20px 0 0' }}>No times that suit? Email <a href={`mailto:${EMAIL}`} style={{ fontWeight: 700, textDecoration: 'underline' }}>{EMAIL}</a> and we'll find one.</p>
          </div>
          <Booking />
        </div>
      </section>

      <section aria-labelledby="where-title">
        <div className="wrap">
          <SecIntro title="Nearly there" id="where-title" />
          <Journey current={3} />
          <p style={{ margin: '56px 0 0', maxWidth: '62ch' }}><b>After the call:</b> if you want to go ahead, we book your first session and send the service agreement to sign online. If not, no problem. <Link className="text-link" to={WHAT_TO_EXPECT}>Read what to expect</Link></p>
        </div>
      </section>
    </>
  )
}
