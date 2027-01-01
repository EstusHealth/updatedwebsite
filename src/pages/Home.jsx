import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Film from '../components/Film'
import Finder from '../components/Finder'
import Clip from '../components/Clip'
import Journey from '../components/Journey'
import WatchListen from '../components/WatchListen'
import { Btn, BookButton, Crew, FactBand, SecIntro, TeamPhoto } from '../components/Bits'
import { CAPACITY, DRIVING_WAITLIST } from '../lib/site'
import { STAY } from '../lib/facts'

const MOMENTS = [
  { clip: 'kitchen', h: 'Walked into the kitchen. No idea why.' },
  { clip: 'keys', h: 'The keys were right here.' },
  { clip: 'dishes', h: "It's only the dishes. Still can't start." },
  { clip: 'floor', h: 'Home. Bag down. Floor.' },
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

/* Seven blocks, in the order a new person asks:
   what is this, can I use it, is this me, what do you do, who are you,
   can I trust you, what happens next. */
export default function Home() {
  return (
    <>
      <SEO
        title="Estus Health | Neuroaffirming Occupational Therapy Perth"
        description="Neuroaffirming occupational therapy for kids, teens and adults. Perth based, telehealth Australia-wide. NDIS and private. No GP referral needed."
        path="/"
      />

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
              <img src="/img/homework-900.webp" alt="" loading="lazy" width="900" height="675" />
              <h3>Short-term OT</h3>
              <p>New to OT? Pick one thing, like screen time, homework or mornings. One session.</p>
              <span className="go">See what we can help with</span>
            </Link>
            <Link to="/services/gaming-informed-therapy" className="door door--game">
              <img src="/clips/gaming-door.webp" alt="" loading="lazy" width="700" height="671" />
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

          <div id="start" className="start-box jump-target" role="group" aria-labelledby="start-title">
            <SecIntro title="Not sure which one?" id="start-title">Three taps. We'll point you to the right service, the right OT and the real cost.</SecIntro>
            <Finder />
          </div>
        </div>
      </section>

      <section className="tint-section" aria-labelledby="team-title">
        <div className="wrap">
          <div className="hero-split" style={{ alignItems: 'center', marginBottom: 72 }}>
            <TeamPhoto />
            <div>
              <h2 className="sec-head" id="team-title">You'll talk to one of these three.</h2>
              <p className="lead" style={{ marginTop: 20 }}>Not a call centre and not a waitlist robot. The OT on your free call is the OT you'd work with. {STAY.short}</p>
              <p style={{ margin: '18px 0 0' }}><b>{CAPACITY.heading}</b> Places go in the order referrals come in.</p>
              <div className="hero-cta"><Btn to="/team" variant="btn--ghost">Read their full bios</Btn></div>
            </div>
          </div>
          <Crew />
        </div>
      </section>

      <WatchListen />

      <section aria-labelledby="how-title">
        <div className="wrap">
          <div className="go-box on-fill">
            <div className="go-top">
              <div>
                <h2 className="sec-head" id="how-title">Start with a 5 minute form.</h2>
                <p>Then a free 15 minute call. Camera off is fine. If phone calls are hard, tell us and we'll use text, email or chat.</p>
              </div>
              <div className="hero-cta"><BookButton big /><Btn to="/contact#pros" variant="btn--ghost" big>I'm referring a client</Btn></div>
            </div>
            <Journey />
          </div>
          <p className="go-else">Not ready to talk? <Link className="text-link" to="/resources">Try our free quizzes, guides and tools</Link></p>
        </div>
      </section>
    </>
  )
}
