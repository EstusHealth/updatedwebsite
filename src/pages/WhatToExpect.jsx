import { useLocation } from 'react-router-dom'
import SEO from '../components/SEO'
import { Btn, LivePortrait, SecIntro } from '../components/Bits'
import { CLINICIANS, EMAIL, BOOKING_PAGE } from '../lib/site'

/*
  Linked from the booking confirmation, not the menus. Add ?with=nik or
  ?with=nam to the link in each clinician's booking page to show their photo.
*/
const BY_NAME = { nik: CLINICIANS.nik, nam: CLINICIANS.nam }

const STEPS = [
  { h: 'Join the link', p: 'Phone or computer. Camera off is fine.' },
  { h: "Tell us what's going on", p: 'No need to prepare. Say as much or as little as you like.' },
  { h: 'We explain how we work', p: 'What sessions look like, fees, funding and when you could start.' },
  { h: 'You decide', p: 'Book, think it over, or we point you to someone better suited.' },
]

const HANDY = [
  ['Funding', 'NDIS or private'],
  ['NDIS plan', 'If you have one'],
  ['Reports', 'Optional'],
  ['Questions', 'Jot a few down'],
]

export default function WhatToExpect() {
  const { search } = useLocation()
  const pick = BY_NAME[(new URLSearchParams(search).get('with') || '').toLowerCase()]
  const people = pick ? [pick] : [CLINICIANS.nik, CLINICIANS.nam]

  return (
    <>
      <SEO
        title="What to Expect on Your Free Call | Estus Health"
        description="You're booked in. Here's what happens on your free 15 minute welcome call with Estus Health, and what's handy to have."
        path="/what-to-expect"
      />

      <section className="hero hero--page" aria-labelledby="page-title">
        <div className="wrap hero-split" style={{ alignItems: 'center' }}>
          <div>
            <h1 id="page-title">You're booked in. Here's how the call goes.</h1>
            <p className="sub" style={{ marginTop: 24 }}>15 minutes, free, camera optional. The time and the video link are in your confirmation email.</p>
          </div>
          <div className="grid" style={{ gridTemplateColumns: `repeat(${people.length}, minmax(0, 260px))`, justifyContent: 'center' }}>
            {people.map((p) => (
              <figure key={p.key} className="crew" style={{ display: 'block' }}>
                <LivePortrait id={p.key} name={p.full} sizes="260px" eager />
                <figcaption style={{ marginTop: 14 }}><b style={{ fontFamily: 'var(--f-head)', fontSize: '1.375rem' }}>{pick ? `You'll talk to ${p.first}` : p.full}</b><br /><span className="role">{p.tag}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-title">
        <div className="wrap">
          <SecIntro title="The call" id="steps-title" />
          <ol className="seq">{STEPS.map((s) => <li key={s.h}><h3>{s.h}</h3><p>{s.p}</p></li>)}</ol>
        </div>
      </section>

      <section className="tint-section" aria-label="Before the call">
        <div className="wrap hero-split">
          <div>
            <h2 className="sec-head" style={{ marginBottom: 24 }}>Handy to have, not required</h2>
            <ul className="rows">{HANDY.map(([k, v]) => <li className="row" key={k}><b>{k}</b><span>{v}</span></li>)}</ul>
          </div>
          <div>
            <h2 className="sec-head">Need to change something?</h2>
            <p style={{ margin: '20px 0 0' }}>New time, or rather do it by chat? Use the link in your confirmation email, or email us and we'll sort it.</p>
            <div className="hero-cta">
              <Btn href={`mailto:${EMAIL}?subject=Change%20my%20welcome%20call`}>Email {EMAIL}</Btn>
              <Btn to={BOOKING_PAGE} variant="btn--ghost">Back to booking</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
