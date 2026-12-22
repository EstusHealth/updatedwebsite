import SEO, { breadcrumb, service } from '../../components/SEO'
import { PageHero, CTABand, Btn, BookButton, SecIntro, Ticks } from '../../components/Bits'
import { RATE } from '../../lib/facts'

const WHO = [
  'Autistic adults and teens seeking neuroaffirming support',
  "People with PDA profiles where traditional approaches haven't worked",
  'Anyone struggling with executive function, daily routines, or self-care',
  'People navigating late diagnosis and understanding their needs',
  'Those managing chronic conditions alongside neurodivergence',
]

const WORK = [
  ['Daily living', 'Morning routines, meals, running a house and personal care. Building systems that work for your brain.'],
  ['Executive function', 'Starting, planning, prioritising and managing time. Closing the gap between knowing and doing.'],
  ['Sensory regulation', 'Learning your sensory profile, spotting triggers, and building spaces and routines that support you.'],
  ['Work and study', 'Accommodations, workspace set-up, managing workload, and getting things done without burning out.'],
  ['Emotional regulation', 'Understanding emotional responses, building coping strategies, and setting up the conditions for stability.'],
  ['Life transitions', 'Moving out, starting work, a new diagnosis, or any major change.'],
]

export default function OccupationalTherapy() {
  return (
    <>
      <SEO
        title="Occupational Therapy | Estus Health"
        description="Neuroaffirming occupational therapy in Perth and telehealth Australia-wide. Executive function, sensory regulation, daily living, and work support that works with your brain."
        path="/services/occupational-therapy"
        schema={[
          service({
            name: 'Occupational Therapy',
            description: 'Neuroaffirming occupational therapy for autistic adults and teens, PDA profiles, and ADHD. Executive function, sensory regulation, daily living skills, and work or study support.',
            path: '/services/occupational-therapy',
          }),
          breadcrumb([{ name: 'Home', path: '/' }, { name: 'Occupational Therapy', path: '/services/occupational-therapy' }]),
        ]}
      />
      <PageHero title="Ongoing OT that works with your brain"
        sub="Occupational therapy helps you do the things you need and want to do each day. For neurodivergent people, that means working with your brain, not against it."
        photo={{ src: '/clips/headphones.webp', alt: 'A woman at her desk wearing noise-cancelling headphones', w: 540, h: 720, style: { maxHeight: 520, objectPosition: '50% 20%' } }}>
        <BookButton big />
        <Btn to="/contact#fees" variant="btn--ghost" big>See fees</Btn>
      </PageHero>

      <section aria-labelledby="work-title">
        <div className="wrap">
          <SecIntro title="What we can work on together" id="work-title" />
          <div className="grid grid-3" style={{ gap: '44px 48px' }}>
            {WORK.map(([h, p]) => <div key={h}><h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>{h}</h3><p style={{ color: 'var(--text-soft)', margin: 0 }}>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="tint-teal" aria-labelledby="who-title">
        <div className="wrap hero-split">
          <div>
            <h2 className="sec-head" id="who-title">Who this is for</h2>
            <div style={{ marginTop: 28 }}><Ticks items={WHO} /></div>
          </div>
          <div>
            <h2 className="sec-head">So what is OT?</h2>
            <p style={{ margin: '28px 0 0' }}>OT is about function: your ability to do the activities that matter to you, from self-care and housework to work, study and fun. An "occupation" is anything that fills your time and means something to you.</p>
            <p style={{ margin: '18px 0 0' }}>For autistic people and others with neurodivergent profiles, OT can help with sensory processing, executive function, daily routines, emotional regulation and taking part in life, all while respecting who you are.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="fee-title" style={{ paddingBottom: 0 }}>
        <div className="wrap hero-split" style={{ alignItems: 'center' }}>
          <h2 className="sec-head" id="fee-title">{RATE} an hour. Same rate for everyone.</h2>
          <div>
            <p style={{ margin: 0 }}>NDIS participants (Capacity Building: Improved Daily Living), self-managed, plan-managed and private clients all pay the same. Sessions are usually 1 hour, by telehealth, Australia-wide.</p>
            <Btn to="/contact#fees" variant="btn--ghost" style={{ marginTop: 22 }}>Work out your cost</Btn>
          </div>
        </div>
      </section>

      <CTABand
        title="Ready to get started?"
        body="Whether you're referring yourself or coming through a support coordinator, the first step is the same."
        buttons={<><BookButton big /><Btn to="/contact#pros" variant="btn--ghost" big>I'm referring a client</Btn></>}
      />
    </>
  )
}
