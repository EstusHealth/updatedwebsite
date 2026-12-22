import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Room from '../components/Room'
import Film from '../components/Film'
import Finder from '../components/Finder'
import Clip from '../components/Clip'
import Journey from '../components/Journey'
import LatestWebinars from '../components/LatestWebinars'
import { Btn, BookButton, Crew, CTABand, FactBand, SecIntro, TeamPhoto } from '../components/Bits'
import { CAPACITY, COMMCARD_APP, DRIVING_WAITLIST } from '../lib/site'

const MOMENTS = [
  { clip: 'kitchen', h: 'Walked into the kitchen. No idea why.' },
  { clip: 'keys', h: 'The keys were right here.' },
  { clip: 'dishes', h: "It's only the dishes. Still can't start." },
  { clip: 'floor', h: 'Home. Bag down. Floor.' },
]

const TOOLS = [
  { to: '/resources/sensory-profile', h: 'Sensory profile', p: 'Map what drains you and what helps. Keep it as a PDF. Kids and adult versions.', t: '7 minutes' },
  { to: '/resources/energy-quiz', h: 'Energy quiz', p: 'Find your pattern: sprinter, drifter, juggler or conserver.', t: '3 minutes' },
  { href: COMMCARD_APP, h: 'CommCard', p: 'Tap-to-speak phrases for when words are hard. No login.', t: 'App' },
  { to: '/resources/understanding-pda', h: 'Understanding PDA', p: "Why the usual advice backfires, and what to do instead.", t: '8 minute read' },
]

function Moments() {
  const [playing, setPlaying] = useState(null)
  return (
    <ul className="moments">
      {MOMENTS.map((m) => (
        <li key={m.clip}>
          <Clip name={m.clip} label={m.h} playing={playing === m.clip} onToggle={() => setPlaying((p) => (p === m.clip ? null : m.clip))} />
          <p>{m.h}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Home() {
  const [need, setNeed] = useState(null)
  return (
    <>
      <SEO
        title="Estus Health | Neuroaffirming Occupational Therapy Perth"
        description="Neuroaffirming occupational therapy for kids, teens and adults. We change the room, not the person. Perth based, telehealth Australia-wide. NDIS and private, no GP referral needed."
        path="/"
      />

      <Room onHelp={setNeed} />
      <Film />
      <FactBand />

      <section aria-labelledby="moments-title">
        <div className="wrap">
          <SecIntro title="Know one of these?" id="moments-title">
            That's really us, at home. It isn't laziness. The set-up is asking too much, and a set-up can change.
          </SecIntro>
          <Moments />
        </div>
      </section>

      <section id="start" className="tint-plum jump-target" aria-labelledby="start-title">
        <div className="wrap">
          <SecIntro title="Where do I start?" id="start-title">Three taps. We'll point you to the right service, the right OT and the real cost.</SecIntro>
          <Finder preset={need} />
        </div>
      </section>

      <section id="services" className="jump-target" aria-labelledby="services-title">
        <div className="wrap">
          <SecIntro title="Ways to work with us" id="services-title" />
          <div className="doors on-fill">
            <Link to="/services/occupational-therapy" className="door door--ot">
              <h3>Ongoing OT</h3>
              <p>Regular sessions on routines, energy, sensory needs and getting things started.</p>
              <span className="go">See how ongoing OT works</span>
              <img src="/clips/headphones.webp" alt="" loading="lazy" width="540" height="720" />
            </Link>
            <Link to="/services/small-hinges" className="door door--hinge">
              <h3>Small Hinges</h3>
              <p>One session, one thing: sleep, mornings, energy, mental load, transitions or switching off.</p>
              <span className="go">Pick your hinges</span>
            </Link>
            <Link to="/services/gaming-informed-therapy" className="door door--game">
              <img src="/img/controllers-700.webp" alt="" loading="lazy" width="700" height="671" />
              <h3>Therapy through games</h3>
              <p>Minecraft and other games as a way in, plus our own moderated server.</p>
              <span className="go">See how games help</span>
            </Link>
            <div className="door door--drive">
              <div>
                <h3>Driving OT is opening soon in Perth</h3>
                <p>Learner drivers and fitness to drive, in person. Get on the list and we'll tell you first.</p>
              </div>
              <a className="btn btn--alt" style={{ color: 'var(--navy)', borderColor: 'var(--navy)' }} href={DRIVING_WAITLIST} target="_blank" rel="noopener">Join the waitlist</a>
            </div>
          </div>
        </div>
      </section>

      <section className="tint-section" aria-labelledby="team-title">
        <div className="wrap">
          <div className="hero-split" style={{ alignItems: 'center', marginBottom: 72 }}>
            <TeamPhoto />
            <div>
              <h2 className="sec-head" id="team-title">You'll talk to one of these three.</h2>
              <p className="lead" style={{ marginTop: 20 }}>Not a call centre and not a waitlist robot. The OT on your free call is the OT you'd work with.</p>
              <p style={{ margin: '18px 0 0' }}><b>{CAPACITY.heading}</b> Places go in the order referrals come in.</p>
              <div className="hero-cta"><Btn to="/team" variant="btn--ghost">Read their full bios</Btn></div>
            </div>
          </div>
          <Crew />
        </div>
      </section>

      <section aria-labelledby="how-title">
        <div className="wrap">
          <SecIntro title="What happens after you press the button" id="how-title" />
          <Journey />
          <div className="hero-cta" style={{ marginTop: 48 }}><BookButton big /><Link className="text-link" to="/contact#faq">Read the common questions</Link></div>
        </div>
      </section>

      <section className="tint-teal" aria-labelledby="tools-title">
        <div className="wrap">
          <SecIntro title="Not ready to talk? Take something useful." id="tools-title">Free, no sign-up, and yours to keep.</SecIntro>
          <ul className="tools-list">
            {TOOLS.map((t) => {
              const inner = <><b>{t.h}</b><span>{t.p}</span><span className="mins">{t.t}</span></>
              return <li key={t.h}>{t.to ? <Link to={t.to}>{inner}</Link> : <a href={t.href}>{inner}</a>}</li>
            })}
          </ul>
          <div className="hero-cta"><Btn to="/resources" variant="btn--ghost">See all quizzes, guides and tools</Btn></div>
        </div>
      </section>

      <section aria-labelledby="webinars-title" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <SecIntro title="Watch a full workshop, free" id="webinars-title" />
          <LatestWebinars />
        </div>
      </section>

      <CTABand
        title="Start with a 5 minute form."
        body="Then a free 15 minute call. Camera off is fine. If phone calls are hard, tell us and we'll use text, email or chat."
        buttons={<><BookButton big /><Btn to="/contact#pros" variant="btn--ghost" big>I'm referring a client</Btn></>}
      />
    </>
  )
}
