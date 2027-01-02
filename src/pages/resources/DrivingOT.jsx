import SEO, { breadcrumb, service } from '../../components/SEO'
import { CTABand, Btn, Faq, SecIntro } from '../../components/Bits'
import DrivingHero from '../../components/DrivingHero'
import { GIVEWAY_APP, DRIVING_WAITLIST, EMAIL } from '../../lib/site'

const LUNCH_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Lunch and learn: fitness to drive')}`

/* ==========================================================================
   Driving OT: what the two driving assessments look at, and how. Launching
   2027.

   The checks listed here match the report builders on the Estus Training Hub
   (Potential to Drive and Fitness to Drive). If a builder changes, change
   this page too.

   Scope note for future edits: formal fitness-to-drive and occupational
   therapy driver assessments require a credentialled OT driver assessor, so
   until bookings open everything here must say "coming soon". We recommend;
   the Department of Transport and Major Infrastructure decides on licences.
   ========================================================================== */

const WHICH = [
  {
    id: 'potential', h: 'Potential to drive', ask: 'Could I learn to drive, and what would help?',
    rows: [
      ['Good for', 'Learners who find lessons overwhelming, and anyone still deciding if driving is for them'],
      ['Ls needed?', 'No. You can do this with or without them'],
      ['Off the road', 'Vision, thinking, movement and road rules, plus your life skills'],
      ['In the car', 'On your Ls, you drive. No Ls yet, you ride as a passenger'],
      ['Who comes', 'Bring a parent, carer or someone who knows you well'],
    ],
  },
  {
    id: 'fitness', h: 'Fitness to drive', ask: 'Is it safe for me to drive, or to get back to driving?',
    rows: [
      ['Good for', 'Drivers with a new diagnosis, a stroke or injury, or a change in vision, thinking or movement'],
      ['Licence needed?', 'Yes. You need to be licensed to drive on the day'],
      ['Off the road', 'Vision, thinking, movement and road rules, plus your health'],
      ['In the car', 'You drive a dual control car. A driving instructor sits beside you, and your OT watches from the back seat'],
      ['Who comes', 'Just you. You can bring someone along for the first part, before the drive'],
    ],
  },
]

const STEPS = [
  ['Off the road', 'The pre-drive assessment. We talk, then check your vision, thinking, movement and road rules.'],
  ['In the car', 'Then we head out. It can be the same day. We start somewhere quiet and build up from there.'],
  ['Your answer', 'We tell you what we saw, what it means and what to do next. You get it in writing.'],
]

/* Plain name, then the clinical name. Every check here is a screen: anything
   unusual goes to an optometrist. */
const VISION = [
  [['Sharpness', 'Visual acuity'], 'You read a letter chart with each eye, then both together', 'Reading signs in time to act on them'],
  [['Side vision', 'Visual fields'], 'You look straight at us and say when you spot a finger moving in from each corner', 'Noticing a car or a person coming from the side'],
  [['Quick looks', 'Saccades'], 'Your eyes jump between two coloured pens while your head stays still', 'Going from the road, to the mirror, to your speed, and back'],
  [['Smooth tracking', 'Visual pursuits'], 'Your eyes follow a slow moving pen', 'Keeping track of a moving car, bike or person'],
  [['Eyes working together', 'Convergence'], 'You watch a target come towards your nose and say when it goes double', 'Seeing one clear picture when you look from the road to the dash'],
  [['Eyes guiding hands', 'Visual motor'], 'You copy shapes that get trickier as you go', 'Seeing a bend and steering the right amount to match it'],
]

const OFF_ROAD = [
  ['Thinking and attention', 'Timed puzzles on paper or a tablet. You tune out what doesn\'t matter, and switch between two things', 'Picking out what\'s important, and keeping up when a lot happens at once'],
  ['Movement', 'Turning your head, reach, strength, coordination, and the feeling in your hands and feet', 'Steering, moving between the pedals, and checking your blind spot'],
  ['Road rules', 'Diagrams of intersections, and photos of real hazards', 'Knowing who goes first without stopping to work it out'],
  ['Your story', 'A chat about your health, any medication, how you learn best, how you get around now, and where you want to drive', 'It tells us what to look for in the car, and what will help you'],
]

/* Operational, tactical and strategic skills (Michon), in plain words. */
const LIFE = [
  ['Doing', 'Following a simple recipe, running the washing machine, or steering a trolley around a busy supermarket', 'Steering, braking, and staying in your lane'],
  ['Adapting', 'Swapping an ingredient you\'ve run out of, or sorting it out when the bus doesn\'t come', 'Someone cuts in, a ball rolls out, or the road is closed'],
  ['Planning', 'Writing a shopping list, sticking to a budget, and getting out the door on time', 'Knowing the way, leaving enough time, and checking you have fuel'],
]

const LIFE_HOW = [
  ['Before the day', 'A parent, carer or someone who knows you well fills in a life skills checklist. It covers home, cooking, shopping, money and getting around. We use it to see which skills you already have, and which ones to build first.'],
  ['On the day', 'We teach you something, then you try it. Like how to spot what matters on the road: brake lights, side streets, people about to cross. You don\'t need to know it already. We\'re looking at what helps it stick.'],
  ['The bigger picture', 'We ask why you want to drive, and if it\'s your idea or someone else\'s. We also talk about how much time you have to practise, and what it costs to run a car.'],
]

const IN_CAR = [
  {
    id: 'car-potential', img: '/img/drive-passenger-1000.webp', alt: 'Liam getting into the front passenger seat of a grey car, seen from above',
    h: 'Potential to drive', p: 'Your seat depends on whether you have your Ls.',
    seats: [
      ['On your Ls', 'You drive a dual control car. A driving instructor sits beside you, and your OT watches from the back seat'],
      ['No Ls yet', 'You ride as a passenger while someone else drives. You tell us what you see and what you\'d do'],
    ],
    items: [
      ['Lane position', 'Telling us where the car is sitting in its lane, and why it moved'],
      ['Scanning', 'Spotting signs, brake lights, people and side streets. We start with one thing, then add more as you go'],
      ['Judging gaps', 'Knowing where to look at an intersection, and picking when it\'s safe to go'],
      ['Problem solving', 'What you\'d do if the car broke down right here: where to stop, what comes first, and who to call'],
      ['Learning', 'How you take on instructions, and what helps you stay calm when it gets stressful'],
    ],
    note: 'We do one thing at a time, so it doesn\'t pile up. It isn\'t a practice driving test.',
  },
  {
    id: 'car-fitness', img: '/img/drive-wheel-1000.webp', alt: 'A woman in sunglasses driving, both hands on the wheel',
    h: 'Fitness to drive', p: 'You drive a dual control car, with two people on board to keep it safe and see how you go.',
    seats: [
      ['You', 'In the driver\'s seat'],
      ['Driving instructor', 'In the front passenger seat, with their own set of controls. They can step in if they need to'],
      ['Your OT', 'In the back seat, watching how you use the pedals and wheel, and how you respond to the road, other people and the instructor'],
    ],
    items: [
      ['Car control', 'Steering, pedals, gears and indicators'],
      ['Looking', 'Mirrors, head checks, and noticing people and bikes'],
      ['Speed and position', 'Your speed, your lane, and your distance from the car in front'],
      ['Decisions', 'Choosing gaps, changing lanes, seeing hazards early, finding your way'],
      ['Road rules', 'Giving way, signs, signals and roundabouts'],
      ['Staying focused', 'Keeping it up for the whole drive, in traffic, without tiring'],
    ],
    note: 'If a change to the car could help, like a steering wheel knob or a left foot accelerator, we look at that too.',
  },
]

const ANSWERS = [
  ['Potential to drive', [
    ['Ready now', 'Get your Ls, or carry on with lessons.'],
    ['Ready with support', 'Lessons with an instructor who teaches the way you learn.'],
    ['Not yet', 'A plan for the skills to build first, at home and with your OT. Then we look again.'],
    ['Not driving', 'A plan for getting around your own way, like the bus, the train or rideshare.'],
  ]],
  ['Fitness to drive', [
    ['Keep driving', 'No changes needed.'],
    ['Keep driving, with conditions', 'Like automatic only, daylight only, or close to home.'],
    ['Lessons or equipment first', 'Then we check again.'],
    ['Not safe right now', 'We talk about what comes next, and how you\'ll get around.'],
  ]],
]

const FAQS = [
  { q: 'Can I drive if I\'m autistic or have ADHD?', a: 'Plenty of autistic people and ADHDers drive. We look at how you drive, or how you learn to, not at the name of a diagnosis.' },
  { q: 'Is it a pass or fail test?', a: 'No. It isn\'t the driving test you sit for your licence, and no single score decides it. We put everything together: the checks, your story, and what we see in the car.' },
  { q: 'What if I get overwhelmed?', a: 'Tell us, and we\'ll stop. You can ask for a break whenever you need one. Knowing what overwhelms you, and what helps, is useful. It goes into the plan.' },
  { q: 'Who decides about my licence?', a: 'The Department of Transport and Major Infrastructure. We write a report with what we saw and what we recommend. With your okay, we send a copy to your doctor.' },
  {
    q: 'Do I have to tell the Department about a health condition?',
    a: <>In WA, yes, if it is permanent or long term and likely to affect your driving. That includes people on their Ls. You can <a className="text-link" href="https://www.transport.wa.gov.au/licensing/report-a-medical-condition.asp" target="_blank" rel="noopener">read the rules and report it on the Department's website</a>. If you aren't sure whether yours counts, ask your doctor.</>,
  },
  {
    q: 'I\'m a support coordinator. Can I refer someone?',
    a: <>Yes. Ask them to join the waitlist, or email <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> and we'll tell you when bookings open.</>,
  },
]

function CheckTable({ heads, rows }) {
  return (
    <table className="assess">
      <thead><tr>{heads.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map(([what, how, why]) => {
          const [name, term] = [].concat(what)
          return (
            <tr key={name}>
              <th scope="row">{name}{term && <span className="assess-term">{term}</span>}</th>
              <td><span className="assess-label">{heads[1]}</span>{how}</td>
              <td><span className="assess-label">{heads[2]}</span>{why}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

const CHECK_HEADS = ['What we look at', 'How we check it', 'Why it matters on the road']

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

      <section aria-labelledby="which-title">
        <div className="wrap">
          <SecIntro title="Which one is for you?" id="which-title">
            Both look at how you see, think, move and make decisions around traffic. They answer different questions.
          </SecIntro>
          <div className="grid grid-2">
            {WHICH.map((w) => (
              <article className={`card drive-which drive-which--${w.id}`} key={w.id}>
                <h3>{w.h}</h3>
                <p className="drive-ask">{w.ask}</p>
                <dl>{w.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="assess" className="tint-section jump-target" aria-labelledby="how-title">
        <div className="wrap">
          <SecIntro title="How it works" id="how-title">Both assessments have the same three steps.</SecIntro>
          <ol className="seq seq--3">{STEPS.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
        </div>
      </section>

      <section aria-labelledby="off-title">
        <div className="wrap">
          <SecIntro title="Part one: off the road" id="off-title">This is the pre-drive assessment. Potential to drive and Fitness to drive both start here. We go one thing at a time, and breaks are fine.</SecIntro>
          <h3 className="assess-h">Vision</h3>
          <p className="assess-p">Much more than a letter chart. If you wear glasses or contacts, keep them on. If something needs a closer look, we'll point you to an optometrist.</p>
          <CheckTable heads={CHECK_HEADS} rows={VISION} />
          <h3 className="assess-h">Thinking, moving and knowing the road</h3>
          <CheckTable heads={CHECK_HEADS} rows={OFF_ROAD} />
        </div>
      </section>

      <section id="life-skills" className="tint-section jump-target" aria-labelledby="life-title">
        <div className="wrap">
          <SecIntro title="Potential to drive: your life skills count" id="life-title">
            Driving is doing, adapting and planning, all at once. You already practise those at home. So we look at the life
            skills you have now, and how they cross over to driving.
          </SecIntro>
          <CheckTable heads={['The skill', 'In everyday life', 'On the road']} rows={LIFE} />
          <div className="grid grid-3" style={{ marginTop: 40 }}>
            {LIFE_HOW.map(([h, p]) => <article className="card" key={h}><h3>{h}</h3><p style={{ margin: '8px 0 0' }}>{p}</p></article>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="car-title">
        <div className="wrap">
          <SecIntro title="Part two: in the car" id="car-title">Who sits where, and what we look at.</SecIntro>
          <div className="grid grid-2">
            {IN_CAR.map((c) => (
              <article className="card drive-car" key={c.id}>
                <img src={c.img} alt={c.alt} width="1000" height="626" loading="lazy" />
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                <h4>Who sits where</h4>
                <dl>{c.seats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <h4>What we look at</h4>
                <dl>{c.items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <p>{c.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="answer-title">
        <div className="wrap">
          <SecIntro title="Then you get an honest answer" id="answer-title">Each assessment has four possible answers. Every one comes with a next step, in writing.</SecIntro>
          <div className="grid grid-2 drive-answers">
            {ANSWERS.map(([h, list]) => (
              <div key={h}>
                <h3>{h}</h3>
                <dl>{list.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gps" className="jump-target" aria-labelledby="gp-title">
        <div className="wrap drive-gp">
          <div>
            <h2 className="sec-head" id="gp-title">Fitness to drive: for GPs</h2>
            <p className="lead">Not sure if your patient is safe to drive? That's what this assessment is for. With their okay, you get a written report with what we saw and what we recommend.</p>
            <h3>Think of us when</h3>
            <ul>
              <li>You can't say fit or unfit on their Medical Assessment Certificate (M107A). The form lets you ask for an occupational therapist assessment</li>
              <li>A stroke, brain injury or new diagnosis is changing what they can do</li>
              <li>Their vision, thinking, strength or coordination has changed</li>
              <li>They or their family are worried about near misses, getting lost or freezing in traffic</li>
            </ul>
          </div>
          <article className="card">
            <h3>Book a lunch and learn</h3>
            <p>We'll come to your practice in Perth, bring lunch, and talk for 30 minutes, questions included.</p>
            <p>We cover when to refer, what we check, and what you get back.</p>
            <Btn href={LUNCH_MAIL} big>Email us to book</Btn>
          </article>
        </div>
      </section>

      <section className="tint-section" aria-labelledby="faq-title">
        <div className="wrap">
          <SecIntro title="Good questions" id="faq-title" />
          <Faq items={FAQS} />
        </div>
      </section>

      <section id="free-tools" className="jump-target" aria-labelledby="tools-title">
        <div className="wrap hero-split" style={{ alignItems: 'center' }}>
          <a href={GIVEWAY_APP}>
            <img src="/giveway/img/poster.webp" width="1280" height="800" loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 'var(--r-l)', display: 'block' }}
              alt="Give Way! seen from the driver's seat: a 3D street with a car crossing from the right and a queue ahead" />
          </a>
          <div>
            <h2 className="sec-head" id="tools-title">Start now, for free</h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Give Way! has 112 WA road scenes in 3D. Look around, choose what you'd do, then watch what happens. There's no
              timer and no sign up. The quiz shows where your attention goes on the road.
            </p>
            <div className="hero-cta">
              <Btn href={GIVEWAY_APP} big>Play Give Way!</Btn>
              <Btn to="/resources/learner-driver-quiz" variant="btn--ghost" big>Learner Driver Quiz</Btn>
            </div>
            <p style={{ color: 'var(--text-soft)', margin: '20px 0 0' }}>
              These are for practice. They aren't an assessment and can't tell you if you're safe to drive. The rules come
              from WA's Drive Safe handbook, so check the current one.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        title="Be the first to know."
        body="Driving on the Spectrum launches in 2027, in person in Perth. Join the waitlist and we'll tell you as soon as bookings open."
        buttons={<Btn href={DRIVING_WAITLIST} variant="btn--white" big>Join the waitlist</Btn>}
      />
    </>
  )
}
