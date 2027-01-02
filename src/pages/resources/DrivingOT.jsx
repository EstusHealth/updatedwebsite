import SEO, { breadcrumb } from '../../components/SEO'
import { PageHero, CTABand, Btn, ReferralButton, SecIntro } from '../../components/Bits'
import DrivingLaunch from '../../components/DrivingLaunch'
import { GIVEWAY_APP, DRIVING_WAITLIST } from '../../lib/site'

/* ==========================================================================
   Driving OT: the free driving resources hub. Scope note for future edits:
   this page is about learning and preparation only. Formal fitness-to-drive
   and occupational therapy driver assessments require a credentialled OT
   driver assessor, so nothing here should imply Estus performs them.
   ========================================================================== */

const WHY = [
  ['It is a whole-brain task', 'Driving asks you to scan, predict, decide, and move at the same time, while the scene keeps changing. Executive function, sensory processing, and motor planning all show up at once.'],
  ['Knowing the rule is not the skill', 'Plenty of learners can recite the give way rules and still freeze at a live intersection. Reading a page is nothing like reading a road.'],
  ['The load is invisible', 'Glare, engine noise, a talking passenger, an instructor watching. For a lot of neurodivergent drivers the sensory cost is the hard part, not the steering.'],
  ['It is a freedom task', 'A licence changes what work, study, and friendship look like. That is why it is worth practising properly, and why giving up on it costs so much.'],
]

const STEPS = [
  ['Look around', 'You sit in the driver\'s seat of a 3D street. Drag to look left and right, check the mirrors, or switch to the view from above.'],
  ['Choose', 'On some scenes you find the danger first. Then pick what you would do from four answers. There is no timer.'],
  ['Watch it happen', 'The scene plays out, so you see who goes first and why. Then you get the rule, and the Drive Safe page it comes from.'],
]

const WHO = [
  'Learner drivers working toward the WA theory test or a driving assessment',
  'Autistic and ADHD learners who want to rehearse the thinking before rehearsing the car',
  'Adults returning to driving after a break, a burnout, or a health change',
  'Parents and supervising drivers who want something to talk through together',
  'OTs, driving instructors, and support workers looking for a free teaching tool',
]

export default function DrivingOT() {
  return (
    <>
      <SEO
        title="Driving OT | Free Driving Resources | Estus Health"
        description="Free learner driver resources from Estus Health: 3D WA road rules practice, a learner driver quiz and neuroaffirming driving tips."
        path="/resources/driving-ot"
        schema={breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Free Resources', path: '/resources' },
          { name: 'Driving OT', path: '/resources/driving-ot' },
        ])}
      />
      <PageHero badge="Driving assessments launching 2027" title="Driving is an occupation." accent="Train it like one."
        sub2="Free driving resources, built by occupational therapists in Perth."
        sub="Reading a handbook and reading a road are two different skills. These tools work on the second one: seeing the scene, spotting the hazard, and choosing the safe move before you are doing it at 60km/h."
        photo={{ src: '/clips/tesla-live.webp', alt: 'A grey Tesla from above, with clouds and trees reflected in its glass roof', w: 900, h: 900, live: { name: 'tesla-live', label: 'drone footage of a Tesla as Liam gets in' } }}>
        <Btn href={GIVEWAY_APP} big>Play Give Way!</Btn>
        <Btn to="/resources/learner-driver-quiz" variant="btn--alt" big>Learner Driver Quiz</Btn>
        <Btn href={DRIVING_WAITLIST} variant="btn--ghost" big>Join the waitlist</Btn>
      </PageHero>

      {/* The launch */}
      <section>
        <div className="wrap"><DrivingLaunch as="h2" link={false} /></div>
      </section>

      {/* The game */}
      <section id="give-way" className="jump-target">
        <div className="wrap">
          <SecIntro title="Give Way! Learn the rules by seeing them">
            112 WA road scenes in 3D, seen from the driver's seat: give way rules, roundabouts, lights, signs and
            lines, sharing the road, speed, rail crossings, parking, overtaking and what to do when things go wrong.
          </SecIntro>
          <a href={GIVEWAY_APP} style={{ display: 'block', marginTop: 28 }}>
            <img src="/giveway/img/poster.webp" width="1280" height="800" loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 'var(--r-l)', display: 'block' }}
              alt="Give Way! seen from the driver's seat: a 3D street with a car crossing from the right and a queue ahead" />
          </a>
          <div className="numgrid" style={{ marginTop: 32 }}>
            {STEPS.map(([h, p], i) => (
              <article className="card" key={h}><div className="num" aria-hidden="true">{i + 1}</div><h3>{h}</h3><p>{p}</p></article>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
            <Btn href={GIVEWAY_APP} big>Play Give Way!</Btn>
          </div>
          <p style={{ color: 'var(--text-soft)', marginTop: 16 }}>
            Free, no sign up. Your progress stays on your own device. Works on a phone, a tablet or a computer.
          </p>
        </div>
      </section>

      {/* Why driving is an OT thing */}
      <section>
        <div className="wrap">
          <h2 className="sec-head">It is not just a car thing.</h2>
          <div className="grid grid-2" style={{ marginTop: 32 }}>
            {WHY.map(([h, p]) => (
              <article className="card" key={h}>
                <h3 style={{ color: 'var(--heading)', fontSize: '1.05rem', marginBottom: 8 }}>{h}</h3>
                <p style={{ color: 'var(--text-soft)', margin: 0 }}>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="tint-section">
        <div className="wrap wrap--narrow">
          <h2 className="sec-head">Anyone learning the road.</h2>
          <ul className="prose" style={{ marginTop: 20 }}>
            {WHO.map((w) => <li key={w}>{w}</li>)}
          </ul>
          <div className="callout">
            <p style={{ margin: 0 }}>
              These are learning tools, not an assessment. They will not tell you whether you are safe to drive,
              and they are not legal advice. A formal fitness-to-drive or on-road assessment is done by a
              credentialled occupational therapy driver assessor. If you are not sure whether you need one,
              ask us and we will point you in the right direction.
            </p>
          </div>
          <p style={{ color: 'var(--text-soft)' }}>
            Rules and page references come from Drive Safe, a handbook for Western Australian road users
            (Department of Transport and Major Infrastructure). Always check the current handbook and the
            Road Traffic Code 2000.
          </p>
        </div>
      </section>

      {/* Pair it with the quiz */}
      <section>
        <div className="wrap wrap--narrow" style={{ textAlign: 'center' }}>
          <h2 className="sec-head">What kind of learner driver are you?</h2>
          <p className="lead" style={{ margin: '14px auto 0' }}>
            Three quick sections reveal your driver type, your hazard radar and focus, and your sensory style on the
            road, plus practical tips to grow. It pairs well with Give Way!: the quiz tells you where your attention goes,
            and the game gives it something to do.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
            <Btn to="/resources/learner-driver-quiz" big>Take the quiz</Btn>
          </div>
        </div>
      </section>

      <CTABand
        title="Driving is one piece of a bigger picture."
        body="If getting on the road is part of a larger goal, independence, work, study, or just getting to the things you care about, that is occupational therapy work. We are here for it."
        buttons={<><ReferralButton big /><Btn to="/services/occupational-therapy" variant="btn--alt" big>Our OT Services</Btn></>}
      />
    </>
  )
}
