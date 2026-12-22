import SEO, { breadcrumb, ORG_ID } from '../components/SEO'
import { PageHero, CapacityNotice, CTABand, Btn, No, Portrait, SecIntro } from '../components/Bits'
import { CAPACITY, PODCASTS } from '../lib/site'
import { ORIGIN } from '../lib/origin'

const PRINCIPLES = [
  { h: 'Lived experience matters', p: 'Several members of our team are neurodivergent ourselves. We understand this work from the inside: the struggles, the strengths, and what actually helps.' },
  { h: 'Strengths first', p: "We start with what's working, what brings joy, what you're already good at. Deficits-focused approaches miss the full picture of who someone is." },
  { h: 'Neuroaffirming, not normalising', p: "We don't try to make autistic people act less autistic. Stimming, special interests, and different communication styles aren't problems to fix. They're valid ways of being in the world." },
  { h: 'Safety first', p: 'Therapeutic progress requires feeling safe. We prioritise building trust and connection before asking anyone to do hard things. Regulation before expectation.' },
]

const DONT = [
  ['ABA or compliance-based approaches', "we don't use methods designed to extinguish autistic behaviours or prioritise obedience."],
  ['Masking as a goal', "we don't teach people to hide who they are. If someone chooses to mask in certain contexts for safety, we support that choice, but it's never our therapeutic goal."],
  ['Pathologising difference', "being autistic isn't a disorder to be cured. The challenges come from living in a world not designed for neurodivergent brains."],
  ['Pushing through at any cost', 'we don\'t believe in "no pain, no gain" approaches. Sustainable progress respects capacity limits.'],
]

const BIOS = [
  {
    id: 'nik', name: 'Nik Peshwani', img: '/team-nik.jpg', archetype: 'Experimenter',
    role: 'Occupational therapist. Clinical lead, executive function',
    status: CAPACITY.clinicianStatus, statusClosed: false,
    opening: "Nik tests it on himself before he'll ever suggest it to you, and he'll tell you straight when something isn't working.",
    approach: "Turned down a place in medical school, realising he wanted to improve quality of life, not just treat illness. Brings a gaming-informed, identity-respecting lens, particularly for high-masking people who've spent years being told they're fine. Leads with curiosity instead of labels.",
    interests: 'Currently deep into The Finals. Plays Minecraft, Dead by Daylight, and Rocket League ("badly," by his own admission, but his clients love teaching him). Catan is his all-time favourite board game. Big into fitness, macros, nutrition, and supplements. A lifelong learner who experiments on himself before recommending anything to clients. Speaks Hindi, Gujarati, English, and Sindhi.',
    works: ['Assessments & reports', 'Executive function', 'ADHD', 'Adolescents & adults', 'Sleep', 'Sensory profiles', 'Hypermobility & pain', 'Late diagnosis'],
    podcast: PODCASTS.otAndYap,
  },
  {
    id: 'nam', name: 'Nam Lang', img: '/team-nam.jpg', archetype: 'Storyteller',
    role: 'Occupational therapist. Clinical lead, gaming and anime-informed therapy',
    status: CAPACITY.clinicianStatus, statusClosed: false,
    opening: "Nam meets people through the story they're already inside of: anime, a game, a build. He works from there.",
    approach: "Specialises in autistic youth and young adults through the things they already care about. Anime, gaming, and storytelling aren't rewards in his sessions, they're the medium. Interests are windows into how someone thinks, what they value, and where they feel most themselves.",
    interests: 'Uses anime storylines as therapeutic tools. Keen sportsperson: football, gym, always training for something. PC and Xbox gamer (Minecraft, Roblox, Sea of Thieves, Repo), always open to co-op. Currently building a PC with a wood-grain CPU cooler. Speaks multiple languages, and brings a multicultural lens to his clinical work.',
    works: ['Anime-informed therapy', 'Gaming-informed therapy', 'Youth & young adults', 'Screen & gaming transitions', 'Daily living independence', 'Minecraft server', 'Paediatrics'],
    podcast: null,
  },
  {
    id: 'liam', name: 'Liam Fagan', img: '/team-liam.jpg', archetype: 'Systems & structure',
    role: 'Founder and clinical supervisor',
    status: 'Limited availability. Clinical supervision', statusClosed: true,
    opening: "The kind of person who gamifies his own laundry. If it can be tracked or turned into a system, Liam's tried it on himself first.",
    approach: 'Came to OT through accounting, finance, and university librarianship before realising he wanted to help people build systems that work for their brains. Sessions are direct, practical, and built around real life, not textbook goals.',
    interests: "Outside the clinic, Liam's interests run to lawn care, storm chasing, spreadsheets and engineering documentaries. He spends his downtime reading nutrition labels. Also holds a top-four world record speedrun in Tony Hawk's Pro Skater, and named the company after the healing item in Dark Souls.",
    works: ['PDA profiles', 'Gaming-informed therapy', 'Executive function', 'Late diagnosis', 'Complex health', 'Autism'],
    podcast: PODCASTS.performanceLab,
  },
]

function Bio({ b }) {
  return (
    <article className="bio jump-target" id={b.id}>
      <Portrait id={b.id} name={b.name} sizes="380px" />
      <div>
        <h3>{b.name}</h3>
        <p className="role" style={{ margin: '10px 0 4px', color: 'var(--mauve)' }}>{b.role}</p>
        <p className={`status${b.statusClosed ? ' status--closed' : ''}`} style={{ margin: 0 }}>{b.status}</p>
        <p className="opening">{b.opening}</p>
        <p>{b.approach}</p>
        <p>{b.interests}</p>
        <ul className="pills" aria-label={`${b.name.split(' ')[0]} works with`}>
          {b.works.map((w) => <li className="badge" key={w}>{w}</li>)}
        </ul>
        {b.podcast && <p style={{ margin: '24px 0 0' }}><Btn href={b.podcast.url} variant="btn--ghost">Listen to {b.podcast.name}</Btn></p>}
      </div>
    </article>
  )
}

export default function Team() {
  return (
    <>
      <SEO
        title="Meet the Team | Estus Health"
        description="A small team of neurodivergent occupational therapists in Perth. We don't fix people, we fix the environment. Neuroaffirming, strengths-based OT for autistic adults, PDA profiles, and complex health."
        path="/team"
        schema={[
          ...BIOS.map((b) => ({
            '@type': 'Person',
            name: b.name,
            jobTitle: b.role,
            image: `${ORIGIN}${b.img}`,
            description: b.opening,
            knowsAbout: b.works,
            worksFor: { '@id': ORG_ID },
            url: `${ORIGIN}/team#${b.id}`,
          })),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Meet the Team', path: '/team' },
          ]),
        ]}
      />
      <PageHero
        title="We don't fix people."
        sub="Traditional therapy often asks neurodivergent people to change who they are. We take a different view: when the environment is right, people thrive."
        sub2="We don't force change. We walk alongside until the next step feels possible."
        photo={{ src: '/img/team-1100.webp', alt: 'Liam, Nam and Nik standing together at an axe throwing venue', w: 1100, h: 689 }}
      >
        <Btn href="#bios" big>Meet the three of us</Btn>
      </PageHero>

      <section id="bios" className="jump-target" aria-labelledby="bios-title">
        <div className="wrap">
          <SecIntro title="Three OTs. Three very different brains." id="bios-title">
            All three of us are qualified occupational therapists. What's different is who we are as people, and that's what decides if we're the right fit for you.
          </SecIntro>
          <div>{BIOS.map((b) => <Bio key={b.id} b={b} />)}</div>
          <CapacityNotice />
        </div>
      </section>

      <section className="band" aria-labelledby="believe-title">
        <div className="wrap">
          <SecIntro title="What we believe" id="believe-title" />
          <div className="grid grid-2" style={{ gap: '40px 56px' }}>
            {PRINCIPLES.map((c) => <div key={c.h}><h3 style={{ fontSize: '1.625rem', marginBottom: 10 }}>{c.h}</h3><p style={{ margin: 0 }}>{c.p}</p></div>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="dont-title">
        <div className="wrap hero-split">
          <div>
            <h2 className="sec-head" id="dont-title">What we don't do</h2>
            <p className="lead" style={{ margin: '18px 0 32px' }}>Saying this clearly matters as much as saying what we offer.</p>
            <ul className="rows">
              {DONT.map(([h, p]) => <li key={h} className="tick" style={{ padding: '18px 0' }}><No /><span><b>{h}.</b> {p.charAt(0).toUpperCase() + p.slice(1)}</span></li>)}
            </ul>
          </div>
          <img className="photo" src="/img/golf-800.webp" alt="Nam and Nik in Estus Health shirts, working out a mini golf scorecard" width="800" height="1024" loading="lazy" />
        </div>
      </section>

      <CTABand
        title="Ready to work with us?"
        body="Whether you're self-referring, a parent, or a support coordinator, we're here to help find the right fit."
        buttons={<Btn to="/contact" big>Get started</Btn>}
      />
    </>
  )
}
