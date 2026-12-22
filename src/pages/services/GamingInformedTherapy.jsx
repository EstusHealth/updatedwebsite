import { Link } from 'react-router-dom'
import SEO, { breadcrumb, service } from '../../components/SEO'
import { PageHero, CTABand, Btn, BookButton, Faq, SecIntro, Ticks } from '../../components/Bits'
import { Thumb } from '../../components/LatestWebinars'
import { webinarBySlug } from '../../lib/webinars'

const WORKSHOP = webinarBySlug('gaming-informed-therapy')

const WHO = [
  'Autistic youth and adults who already love gaming',
  'People with PDA profiles who find traditional therapy too demanding',
  'Anyone whose interests have been dismissed or pathologised',
  'People who struggle to engage in talk-based therapy',
  'Young people transitioning to adult services',
]

const HOW = [
  ['Building connection and trust', 'Playing together creates genuine connection without the pressure of face-to-face conversation. For PDA profiles especially, this parallel engagement feels safer than direct demands.'],
  ['Practising problem-solving', 'Games present problems to solve with immediate feedback. We can observe how someone approaches challenges, where they get stuck, and what strategies help, then translate this to real-world situations.'],
  ['Emotional regulation', 'Games can be regulating (Stardew Valley, Minecraft creative mode) or challenging (competitive games, harder difficulty levels). We use this range intentionally to practise managing different emotional states.'],
  ['Social skills in context', 'Multiplayer games provide natural opportunities to practise communication, cooperation, and conflict resolution. These are skills that can feel artificial when taught through worksheets.'],
]

// The Minecraft server, folded in from the old Minecraft Program page.
// One server now: Bedrock Edition only (October 2026).
const SERVER_FACTS = [
  ['Edition', 'Minecraft Bedrock'],
  ['Plays on', 'PC, Xbox, PlayStation, Switch, iPad, phone'],
  ['Setup', 'None. Vanilla, no mods'],
  ['PvP', 'Off'],
  ['Access', 'Private, whitelisted, clinician-moderated'],
  ['Cost', 'No separate fee'],
]

const SERVER_STEPS = [
  { n: 1, h: 'Start with an OT session', p: 'Your clinician checks the server is a good fit and sets goals it can support.' },
  { n: 2, h: 'Get whitelisted', p: 'We add your gamertag and send the server address, the rules and a short orientation.' },
  { n: 3, h: 'Build between sessions', p: 'Log on when you want. Join a group build or start your own.' },
]

const SERVER_FAQ = [
  ['Do we need to be Estus clients?', 'Yes. The server is part of gaming-informed therapy with an Estus clinician, not a standalone service.'],
  ['What do we need to play?', 'Minecraft Bedrock Edition on any supported device: Windows PC, Xbox, PlayStation, Nintendo Switch, iPad, iPhone or Android. Then just enter the server address.'],
  ['Why is PvP off?', 'The server is about building together. Turning PvP off removes the conflict and anxiety competitive play can bring. It is a deliberate clinical choice.'],
  ['Is it monitored?', 'Yes. Only approved players can join, clinicians moderate it, and the rules are clear. Anything that breaks them is raised with the player and their family.'],
  ['How is it funded?', 'It runs as part of your funded OT sessions (NDIS Capacity Building: Improved Daily Living, or private). Server access has no separate fee.'],
]

const SESSIONS = [
  'Playing Minecraft together while talking through a challenge they\'re facing',
  'Using a story-driven game to explore emotions and perspectives',
  'Practising frustration tolerance through progressively challenging games',
  'Co-op games to work on communication and turn-taking',
  'VR experiences for exposure therapy or sensory exploration',
  'Discussing their existing gaming interests as a way to understand their values and strengths',
]

export default function GamingInformedTherapy() {
  return (
    <>
      <SEO
        title="Gaming-Informed Therapy | Estus Health"
        description="Gaming-informed occupational therapy for neurodivergent people in Perth and telehealth Australia-wide. Games as a genuine therapeutic tool, plus a private, clinician-moderated Minecraft Bedrock server for clients."
        path="/services/gaming-informed-therapy"
        schema={[
          service({
            name: 'Gaming-Informed Therapy',
            description: 'Occupational therapy that uses games as a genuine clinical medium for autistic, ADHD, and PDA-profile clients, building connection, problem-solving, emotional regulation, and social skills in context.',
            path: '/services/gaming-informed-therapy',
          }),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Gaming-Informed Therapy', path: '/services/gaming-informed-therapy' },
          ]),
        ]}
      />
      <PageHero title="The controller belongs in the clinic room."
        sub="For many neurodivergent people, gaming isn't just a hobby. It's a space where they feel competent, connected and regulated. So we meet people there, and use games as a real therapeutic tool."
        photo={{ src: '/img/controllers-1200.webp', alt: 'A VR headset, Switch, PlayStation and Xbox controllers, a handheld console, a mouse and a headset on a wooden table', w: 1200, h: 1151, style: { aspectRatio: '1 / .86' } }}>
        <BookButton big />
        <Btn href="#minecraft" variant="btn--ghost" big>Our Minecraft server</Btn>
      </PageHero>

      <section aria-labelledby="how-title">
        <div className="wrap">
          <SecIntro title="How games do the work" id="how-title">Games aren't a reward here, and they aren't the problem. They give clear rules, quick feedback and a challenge you control. That's hard to find anywhere else.</SecIntro>
          <div className="grid grid-2" style={{ gap: '44px 64px' }}>
            {HOW.map(([h, p]) => <div key={h}><h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>{h}</h3><p style={{ color: 'var(--text-soft)', margin: 0 }}>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="tint-plum" aria-labelledby="look-title">
        <div className="wrap hero-split">
          <div>
            <h2 className="sec-head" id="look-title">A session might be</h2>
            <div style={{ marginTop: 28 }}><Ticks items={SESSIONS} /></div>
          </div>
          <div>
            <h2 className="sec-head">It suits</h2>
            <div style={{ marginTop: 28 }}><Ticks items={WHO} /></div>
            <div className="callout" style={{ background: 'var(--surface)', marginBottom: 0 }}><b>A note on evidence.</b> Gaming-informed therapy is an emerging area of practice. We draw on established principles of play therapy, occupational therapy and neuroaffirming practice.</div>
          </div>
        </div>
      </section>

      <section id="minecraft" className="jump-target" aria-labelledby="minecraft-title">
        <div className="wrap">
          <div className="two-col">
            <div>
              <h2 className="sec-head" id="minecraft-title">Our Minecraft server</h2>
              <div className="prose" style={{ marginTop: 24 }}>
                <p>Clients can join our private Minecraft server between sessions. It is a calm, shared space to build, plan and connect at their own pace, with clinicians in the background rather than running the show.</p>
                <p>Group builds like railways, towns and shared storage have natural decision points, so planning, negotiating and adapting when things go wrong get practised in a setting people actually want to be in. Your clinician can use what happens on the server as a starting point in sessions.</p>
                <p>We run one server on Bedrock Edition, so it works on almost any device, with nothing to install beyond the game.</p>
              </div>
            </div>
            <ul className="rows">
              {SERVER_FACTS.map(([k, v]) => <li className="row" key={k}><b>{k}</b><span>{v}</span></li>)}
            </ul>
          </div>

          <h3 style={{ fontSize: '1.75rem', margin: '64px 0 28px' }}>How to join</h3>
          <ol className="seq seq--3">{SERVER_STEPS.map((st) => <li key={st.n}><h3>{st.h}</h3><p>{st.p}</p></li>)}</ol>

          <h3 style={{ fontSize: '1.75rem', margin: '64px 0 20px' }}>Server questions</h3>
          <div style={{ maxWidth: 900 }}><Faq items={SERVER_FAQ.map(([q, a]) => ({ q, a }))} /></div>
        </div>
      </section>

      <section className="tint-section" aria-labelledby="workshop-title">
        <div className="wrap hero-split watch" style={{ alignItems: 'center' }}>
          <Link to={WORKSHOP.path} aria-label={`Watch: ${WORKSHOP.title}`}><Thumb w={WORKSHOP} /></Link>
          <div>
            <h2 className="sec-head" id="workshop-title">See it in action</h2>
            <p style={{ margin: '18px 0 0' }}>Liam ran a full workshop on gaming-informed therapy for clinicians, parents and peers. Watch the recording, jump to any chapter, and browse a library of therapist-tested co-op games.</p>
            <div className="hero-cta">
              <Btn to={WORKSHOP.path}>Watch the workshop</Btn>
              <Btn to={`${WORKSHOP.path}#game-library`} variant="btn--ghost">Browse the games</Btn>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Interested in gaming-informed therapy?"
        body="If you or someone you support might benefit from this approach, we'd love to chat about whether it's a good fit."
        buttons={<><BookButton big /><Btn to="/services/occupational-therapy" variant="btn--ghost" big>See ongoing OT</Btn></>}
      />
    </>
  )
}
