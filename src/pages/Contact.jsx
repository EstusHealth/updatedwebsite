import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO, { breadcrumb, ORG_ID } from '../components/SEO'
import { Btn, CTABand, FundingList, Faq, SecIntro, Ticks } from '../components/Bits'
import Journey from '../components/Journey'
import Finder from '../components/Finder'
import { REFERRAL_FORM, EMAIL, DRIVING_WAITLIST, CAPACITY } from '../lib/site'
import { RATE, RATE_NUMBER, FAQ } from '../lib/facts'

const PRESETS = [
  { n: 1, label: 'One session' },
  { n: 5, label: 'Fortnightly for a 10 week term' },
  { n: 10, label: 'Weekly for a 10 week term' },
  { n: 26, label: 'Fortnightly for a year' },
]
const money = (n) => n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD' })

function Calculator() {
  const [n, setN] = useState(5)
  return (
    <div className="calc">
      <h3>What would it add up to?</h3>
      <label htmlFor="sessions">{n} one hour {n === 1 ? 'session' : 'sessions'}</label>
      <input id="sessions" type="range" min="1" max="52" value={n} onChange={(e) => setN(Number(e.target.value))} />
      <div className="opts" style={{ marginBottom: 26 }}>
        {PRESETS.map((p) => <button key={p.n} type="button" className="opt" aria-pressed={n === p.n} onClick={() => setN(p.n)}>{p.label}</button>)}
      </div>
      <output htmlFor="sessions">{money(n * RATE_NUMBER)}</output>
      <p className="small" style={{ margin: '14px 0 0' }}>Session time only, at {RATE} an hour. Need a report too? Ask on your free call and we'll tell you the cost before you commit.</p>
    </div>
  )
}

// The first step for every new client: the PracSuite referral form. Its
// confirmation message links to /book-your-call.
function StartReferral() {
  return (
    <div className="book" id="form">
      <h2>The referral form</h2>
      <div className="book-body" style={{ marginTop: 6 }}>
        <p style={{ margin: 0 }}>About 5 minutes. We'll ask:</p>
        <Ticks items={['Who the referral is for, and how to reach you', 'How it will be funded', "What's going on, and what you'd like to change", 'How you like to communicate']} />
        <Btn href={REFERRAL_FORM} big>Start the referral form</Btn>
        <p className="small" style={{ margin: 0 }}>Your link to book the free call is emailed as soon as you submit. Forms hard? Email <a href={`mailto:${EMAIL}`} style={{ fontWeight: 700, textDecoration: 'underline' }}>{EMAIL}</a> and we'll fill it in with you.</p>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <SEO
        title="Get Started, Fees & Referrals | Estus Health"
        description={`Send a short referral form, then book a free 15 minute call with the OT you would work with. ${RATE} an hour. NDIS and private. Self-referrals welcome, no GP referral needed.`}
        path="/contact"
        schema={[
          { '@type': 'FAQPage', about: { '@id': ORG_ID }, mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          breadcrumb([{ name: 'Home', path: '/' }, { name: 'Get started', path: '/contact' }]),
        ]}
      />

      <section className="hero hero--page" aria-labelledby="page-title">
        <div className="wrap hero-split">
          <div>
            <h1 id="page-title">Start with a short form. Then we talk.</h1>
            <p className="sub" style={{ marginTop: 24 }}>The form means your free 15 minute call is spent on you, not on paperwork. You can refer yourself. No GP needed.</p>
            <p style={{ margin: '24px 0 0' }}><b>{CAPACITY.heading}</b> Places go in the order referrals come in.</p>
            <p style={{ margin: '24px 0 0' }}>Already a client? <Link className="text-link" to="/clients">Book, move or cancel in the portal</Link><br />Referring someone? <a className="text-link" href="#pros">For professionals</a><br />Learning to drive? <a className="text-link" href={DRIVING_WAITLIST} target="_blank" rel="noopener">Join the driving waitlist</a></p>
          </div>
          <StartReferral />
        </div>
      </section>

      <section aria-labelledby="journey-title">
        <div className="wrap">
          <SecIntro title="Four steps, no surprises" id="journey-title" />
          <Journey current={1} />
        </div>
      </section>

      <section id="fees" className="tint-teal jump-target" aria-labelledby="fees-title">
        <div className="wrap">
          <SecIntro title="Fees and funding" id="fees-title">One rate for everyone, in line with the NDIS price guide.</SecIntro>
          <div className="hero-split">
            <div>
              <ul className="rows">
                <li className="row"><b>Welcome call</b><span className="price">Free</span></li>
                <li className="row"><b>Occupational therapy, per hour</b><span className="price">{RATE}</span></li>
                <li className="row"><b>Driving assessment</b><span>Coming soon</span></li>
              </ul>
              <h3 style={{ fontSize: '1.5rem', margin: '40px 0 12px' }}>Funding we take</h3>
              <FundingList />
            </div>
            <Calculator />
          </div>
        </div>
      </section>

      <section id="start" className="tint-plum jump-target" aria-labelledby="start-title">
        <div className="wrap">
          <SecIntro title="Not sure what to ask for?" id="start-title">Tap three answers and we'll write the notes for your form.</SecIntro>
          <Finder />
        </div>
      </section>

      <section id="pros" className="jump-target" aria-labelledby="pros-title">
        <div className="wrap">
          <SecIntro title="Referring a client" id="pros-title">For GPs, psychologists and support coordinators. Send it however suits your practice. A letter is fine. We take it from there and keep you in the loop.</SecIntro>
          <div className="hero-split">
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 12 }}>Please include</h3>
              <Ticks items={['Client name and contact', 'Reason for referral', 'Funding: private or NDIS', 'Relevant reports, if any']} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 12 }}>What you get back</h3>
              <Ticks items={['Receipt confirmed in 1 business day', 'Updates, with client consent', 'Reports once assessment or therapy is done', 'A direct line to the treating OT']} />
            </div>
          </div>
          <div className="hero-cta">
            <Btn href={REFERRAL_FORM} big>Refer online</Btn>
            <Btn href={`mailto:${EMAIL}?subject=Referral`} variant="btn--ghost" big>Email {EMAIL}</Btn>
          </div>
        </div>
      </section>

      <section id="faq" className="tint-section jump-target" aria-labelledby="faq-title">
        <div className="wrap wrap--narrow">
          <SecIntro title="Questions people ask us" id="faq-title" />
          <Faq items={FAQ} />
        </div>
      </section>

      <CTABand
        title="Ready when you are."
        body="About 5 minutes for the form. Then we email you a link to book your free call."
        buttons={<><Btn href={REFERRAL_FORM} big>Start the referral form</Btn><Btn href={`mailto:${EMAIL}`} variant="btn--ghost" big>Email us instead</Btn></>}
      />
    </>
  )
}
