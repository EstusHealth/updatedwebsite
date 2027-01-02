import { Eye, Brain, PersonStanding, Milestone, MessageCircle, ShoppingCart, ArrowRight } from 'lucide-react'
import SEO, { breadcrumb, service } from '../../components/SEO'
import { CTABand, Btn, Faq, SecIntro } from '../../components/Bits'
import DrivingHero from '../../components/DrivingHero'
import { GIVEWAY_APP, DRIVING_WAITLIST, EMAIL } from '../../lib/site'

/* ==========================================================================
   Driving OT: what the two driving assessments look at. Launching 2027.

   KEEP THIS PAGE SHORT. Liam cut it hard on 2 January 2027 because too many
   words killed the impact. Labels and pictures do the work. Anything longer
   than a line goes behind a question or a "see more", never on the page.

   Scope note for future edits: formal fitness-to-drive and occupational
   therapy driver assessments require a credentialled OT driver assessor, so
   until bookings open everything here must say "coming soon". We recommend;
   the Department of Transport and Major Infrastructure decides on licences.
   ========================================================================== */

const LUNCH_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Lunch and learn: fitness to drive')}`

const CHECKS = [
  [Eye, 'Vision', 'Six checks, not just a letter chart'],
  [Brain, 'Thinking', 'Focus, speed and switching tasks'],
  [PersonStanding, 'Movement', 'Head turns, strength, coordination'],
  [Milestone, 'Road rules', 'Who goes first, and what\'s a hazard'],
  [MessageCircle, 'Your story', 'Your health, and where you want to go'],
  [ShoppingCart, 'Life skills', 'For Potential to drive'],
]

/* Plain name, clinical name, why it matters. All six are screens: anything
   unusual goes to an optometrist. */
const VISION = [
  ['Sharpness', 'visual acuity', 'Reading signs in time'],
  ['Side vision', 'visual fields', 'Noticing what comes from the side'],
  ['Quick looks', 'saccades', 'Road, mirror, speed, and back'],
  ['Smooth tracking', 'visual pursuits', 'Following a moving car or bike'],
  ['Eyes working together', 'convergence', 'One clear picture, near and far'],
  ['Eyes guiding hands', 'visual motor', 'Steering to match the bend'],
]

/* Operational, tactical and strategic skills (Michon), in plain words. */
const LIFE = [
  ['Steer a full trolley', 'Steer, brake, stay in your lane'],
  ['Swap a missing ingredient', 'Deal with a closed road'],
  ['Plan the weekly shop', 'Plan the trip'],
]

const WATCH = ['Pedals and steering', 'Mirrors and head checks', 'Speed and lane position', 'Gaps and hazards', 'Staying calm and focused']

const ANSWERS = [
  ['Potential to drive', ['Ready now', 'Ready with support', 'Not yet', 'Not driving']],
  ['Fitness to drive', ['Keep driving', 'Drive with conditions', 'Lessons or equipment first', 'Not safe right now']],
]

const FAQS = [
  { q: 'Do I need my Ls or a licence?', a: 'Not for Potential to drive. For Fitness to drive, you need to be licensed to drive on the day.' },
  { q: 'Can I drive if I\'m autistic or have ADHD?', a: 'Plenty of autistic people and ADHDers drive. We look at how you drive, or how you learn to, not at the name of a diagnosis.' },
  { q: 'Can I bring someone?', a: 'Yes. For Potential to drive, bring a parent, carer or someone who knows you well. They fill in a life skills checklist before the day. For Fitness to drive, you can bring someone to the first part, before the drive.' },
  { q: 'What if I get overwhelmed?', a: 'Tell us, and we\'ll stop. Knowing what overwhelms you, and what helps, goes into the plan. Both parts can be on the same day.' },
  {
    q: 'What happens with my licence?',
    a: <>The Department of Transport and Major Infrastructure decides, not us. We write a report with what we saw and what we recommend. In WA, you have to report a condition if it is permanent or long term and likely to affect your driving, even on your Ls. <a className="text-link" href="https://www.transport.wa.gov.au/licensing/report-a-medical-condition.asp" target="_blank" rel="noopener">Read the rules on the Department's website</a>. Not sure if yours counts? Ask your doctor.</>,
  },
  {
    q: 'I\'m a support coordinator. Can I refer someone?',
    a: <>Yes. Ask them to join the waitlist, or email <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> and we'll tell you when bookings open.</>,
  },
]

/* The car from above, front at the top. Driver on the right, as in Australia. */
function SeatMap() {
  const seat = (x, y, c) => <g className={c}><rect x={x} y={y} width="56" height="54" rx="14" /><rect x={x + 4} y={y + 46} width="48" height="18" rx="9" /></g>
  return (
    <svg className="seat-map" viewBox="0 0 440 400" role="img" aria-label="The car from above. You are in the driver's seat, the driving instructor is beside you, and your OT is in the back seat.">
      <rect className="car-tyre" x="122" y="72" width="18" height="58" rx="8" /><rect className="car-tyre" x="300" y="72" width="18" height="58" rx="8" />
      <rect className="car-tyre" x="122" y="282" width="18" height="58" rx="8" /><rect className="car-tyre" x="300" y="282" width="18" height="58" rx="8" />
      <path className="car-body" d="M170 14 h100 q40 0 42 46 v282 q0 44 -40 44 h-104 q-40 0 -40 -44 v-282 q2 -46 42 -46 z" />
      <path className="car-glass" d="M150 122 q70 -32 140 0 l-8 28 q-62 -16 -124 0 z" />
      <circle className="car-wheel" cx="256" cy="164" r="13" />
      {seat(156, 178, 'seat-instructor')}{seat(228, 178, 'seat-you')}
      {seat(156, 276, 'seat-ot')}{seat(228, 276, 'seat-empty')}
      <path className="car-line" d="M284 205 H336 M156 205 H112 M156 303 H112" />
      <text x="344" y="212">You</text>
      <text x="104" y="212" textAnchor="end">Instructor</text>
      <text x="104" y="310" textAnchor="end">Your OT</text>
    </svg>
  )
}

export default function DrivingOT() {
  return (
    <>
      <SEO
        title="OT Driving Assessments Perth | Estus Health"
        description="OT driving assessments in Perth, launching 2027. See what we check off the road and in the car, for learners and for fitness to drive. Join the waitlist."
        path="/resources/driving-ot"
        schema={[
          service({
            name: 'Occupational therapy driving assessments',
            description: 'In-person driving assessments in Perth, launching 2027: Potential to drive, for learners and people deciding whether to learn, and Fitness to drive, for drivers whose health has changed. Waitlist open.',
            path: '/resources/driving-ot',
          }),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Driving OT', path: '/resources/driving-ot' },
          ]),
        ]}
      />
      <DrivingHero />

      <section id="assess" className="jump-target" aria-labelledby="off-title">
        <div className="wrap">
          <SecIntro title="First, off the road" id="off-title" />
          <ul className="drive-checks">
            {CHECKS.map(([Icon, h, p]) => <li key={h}><Icon size={40} strokeWidth={1.75} aria-hidden="true" /><h3>{h}</h3><p>{p}</p></li>)}
          </ul>
          <div className="faq drive-more">
            <details>
              <summary>See the six vision checks<span className="plus" aria-hidden="true" /></summary>
              <dl>{VISION.map(([n, term, why]) => <div key={n}><dt>{n} <span>({term})</span></dt><dd>{why}</dd></div>)}</dl>
            </details>
          </div>
        </div>
      </section>

      <section id="life-skills" className="tint-section jump-target" aria-labelledby="life-title">
        <div className="wrap">
          <SecIntro title="Life skills are driving skills" id="life-title">If you're learning, we look at what you can already do at home.</SecIntro>
          <ul className="drive-pairs">
            {LIFE.map(([home, road]) => <li key={home}><span>{home}</span><ArrowRight size={32} aria-hidden="true" /><strong>{road}</strong></li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="car-title">
        <div className="wrap drive-seats">
          <div>
            <h2 className="sec-head" id="car-title">Then, in the car</h2>
            <p className="lead">You drive a dual control car. We watch:</p>
            <ul>{WATCH.map((w) => <li key={w}>{w}</li>)}</ul>
            <p className="drive-nols"><strong>No Ls yet?</strong> Ride as a passenger and call out what you see.</p>
          </div>
          <SeatMap />
        </div>
      </section>

      <section className="band" aria-labelledby="answer-title">
        <div className="wrap">
          <SecIntro title="You get an honest answer" id="answer-title">In writing, with what to do next.</SecIntro>
          <div className="grid grid-2 drive-answers">
            {ANSWERS.map(([h, list]) => <div key={h}><h3>{h}</h3><ul>{list.map((a) => <li key={a}>{a}</li>)}</ul></div>)}
          </div>
        </div>
      </section>

      <section id="gps" className="tint-section jump-target" aria-labelledby="gp-title">
        <div className="wrap drive-gp">
          <div>
            <h2 className="sec-head" id="gp-title">GPs: not sure if your patient is safe to drive?</h2>
            <p className="lead">That's what Fitness to drive is for. We'll bring lunch to your practice and show you when to refer.</p>
          </div>
          <Btn href={LUNCH_MAIL} big>Book a lunch and learn</Btn>
        </div>
      </section>

      <section aria-labelledby="faq-title">
        <div className="wrap">
          <SecIntro title="Good questions" id="faq-title" />
          <Faq items={FAQS} />
        </div>
      </section>

      <section id="free-tools" className="tint-section jump-target" aria-labelledby="tools-title">
        <div className="wrap hero-split" style={{ alignItems: 'center' }}>
          <a href={GIVEWAY_APP}>
            <img src="/giveway/img/poster.webp" width="1280" height="800" loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 'var(--r-l)', display: 'block' }}
              alt="Give Way! seen from the driver's seat: a 3D street with a car crossing from the right and a queue ahead" />
          </a>
          <div>
            <h2 className="sec-head" id="tools-title">Practise now, for free</h2>
            <p className="lead" style={{ marginTop: 16 }}>112 WA road scenes in 3D. No timer, no sign up.</p>
            <div className="hero-cta">
              <Btn href={GIVEWAY_APP} big>Play Give Way!</Btn>
              <Btn to="/resources/learner-driver-quiz" variant="btn--ghost" big>Learner Driver Quiz</Btn>
            </div>
            <p style={{ color: 'var(--text-soft)', margin: '20px 0 0' }}>Practice only. They can't tell you if you're safe to drive.</p>
          </div>
        </div>
      </section>

      <CTABand
        title="Be the first to know."
        body="Launching 2027, in person in Perth."
        buttons={<Btn href={DRIVING_WAITLIST} variant="btn--white" big>Join the waitlist</Btn>}
      />
    </>
  )
}
