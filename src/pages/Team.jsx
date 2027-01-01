import SEO, { breadcrumb, ORG_ID } from '../components/SEO'
import { PageHero, CapacityNotice, CTABand, Btn, No, LivePortrait, SecIntro, Ticks } from '../components/Bits'
import { BOOK_PATH, CAPACITY, DRIVING_WAITLIST, PODCASTS } from '../lib/site'
import { ORIGIN } from '../lib/origin'
import { STAY } from '../lib/facts'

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

/* Each profile answers three things, in this order: is this person for me,
   what are sessions like, and who are they outside work.

   Ahpra: no "specialist", "specialises" or "expert". OTs have no specialist
   registration. No promises about results, and no quotes from clients.
   No ages either: who someone sees depends on what they need. */
const BIOS = [
  {
    id: 'nik', name: 'Nik Peshwani', img: '/team-nik.jpg',
    role: 'Occupational therapist. Clinical lead, executive function',
    status: CAPACITY.clinicianStatus,
    opening: "Nik tests it on himself before he suggests it to you. If something isn't working, he'll tell you straight.",
    listTitle: 'Nik might suit you if',
    list: [
      "You know what to do, but you can't get started",
      "You found out late, or you've spent years being told you're fine",
      'You need an assessment or a report',
    ],
    story: 'He starts with curiosity, not labels, and games are welcome in the session. Nik turned down a place in medical school because he wanted to work on quality of life.',
    facts: [
      ['At Estus since', 'September 2025'],
      ['Playing', 'The Finals, Minecraft and Dead by Daylight. Rocket League too, badly. His clients love teaching him.'],
      ['Plays on', 'PC and PlayStation'],
      ['Board game', 'Catan'],
      ['Speaks', 'English, Hindi, Gujarati and Sindhi'],
    ],
    pc: {
      short: 'Ryzen 5 5600, RTX 2070, 32GB RAM. Lots of purple lights.',
      parts: [
        ['CPU', 'AMD Ryzen 5 5600'],
        ['GPU', 'Gigabyte RTX 2070 Windforce 8GB'],
        ['Motherboard', 'Asus Prime B550M-A WiFi II'],
        ['RAM', 'Corsair Vengeance LPX 32GB DDR4-3200'],
        ['Cooler', 'Thermalright Burst Assassin 120 SE'],
        ['Storage', 'Kingston NV3 1TB NVMe SSD'],
        ['Power supply', 'EVGA SuperNOVA G1+ 750W Gold'],
        ['Case', 'Montech XR'],
      ],
      photo: { src: '/img/nik-pc-720.webp', alt: "Nik's PC in a glass case, lit up blue and purple", w: 720, h: 727 },
    },
    works: ['Executive function', 'ADHD', 'Late diagnosis', 'Sleep', 'Sensory profiles', 'Hypermobility and pain', 'Assessments and reports'],
    podcast: PODCASTS.otAndYap,
    book: true,
  },
  {
    id: 'nam', name: 'Nam Lang', img: '/team-nam.jpg',
    role: 'Occupational therapist. Clinical lead, gaming and anime-informed therapy',
    status: CAPACITY.clinicianStatus,
    opening: 'Nam starts with what you already love: an anime, a game, a build. Then he works from there.',
    listTitle: 'Nam might suit you if',
    list: [
      'Talking about yourself is hard, but talking about your favourite game is easy',
      'Turning the game off is the hardest part of the day',
      'You want to do more for yourself at home',
    ],
    story: "Anime, games and stories aren't a reward for doing therapy. They are how the therapy happens. What you love shows how you think and what matters to you.",
    facts: [
      ['At Estus since', 'May 2025, as a founding OT'],
      ['Playing', 'Minecraft, Roblox, Sea of Thieves and Repo. Always up for co-op.'],
      ['Plays on', 'PC and Xbox'],
      ['Training', 'Football and gym'],
      ['Speaks', 'More than one language'],
    ],
    pc: {
      short: 'Ryzen 7 7800X3D, RX 9070 XT, 32GB RAM. He built it himself.',
      parts: [
        ['CPU', 'AMD Ryzen 7 7800X3D'],
        ['GPU', 'PowerColor Reaper Radeon RX 9070 XT 16GB'],
        ['Motherboard', 'Gigabyte B850M Force WiFi 6E V2'],
        ['RAM', 'Crucial Pro 32GB DDR5-6000'],
        ['Cooler', 'DeepCool AK620 G2'],
        ['Power supply', 'XPG Core Reactor II VE 850W Gold'],
        ['Case', 'Fractal Design North, charcoal black'],
      ],
      photo: { src: '/img/nam-pc-720.webp', alt: "Nam's PC being built, with the graphics card going in", w: 720, h: 644 },
    },
    works: ['Gaming-informed therapy', 'Anime-informed therapy', 'Screen and gaming transitions', 'Daily living', 'Minecraft server'],
    podcast: null,
    book: true,
  },
  {
    id: 'liam', name: 'Liam Fagan', img: '/team-liam.jpg',
    role: 'Founder and clinical supervisor',
    status: 'Small caseload. New therapy clients see Nik or Nam', statusClosed: true,
    opening: 'Liam gamifies his own laundry. He builds systems that fit your brain, not the other way around.',
    listTitle: 'What Liam does here',
    list: [
      'Sees a small caseload',
      'Busy with assessments, supervision and operations',
      'Hosts our podcast, Performance Lab: Protocols',
      'Driving assessments in Perth, opening soon',
    ],
    story: 'He came to OT from accounting, finance and university libraries, because he wanted to help people build systems that work for them. Direct, practical, and built around real life.',
    facts: [
      ['Playing', "Roblox, UFC 5, Elden Ring and GTA 6. Still Tony Hawk's Pro Skater, where he's ranked top four in the world for speedruns."],
      ['Plays on', 'PC and PlayStation'],
      ['Named Estus after', 'The healing item in Dark Souls'],
      ['Off the clock', 'Lawn care, storm chasing and engineering documentaries'],
    ],
    pc: {
      short: 'Ryzen 7 5700X3D, RTX 4070 Super, 32GB RAM. Noctua cooler and fans.',
      parts: [
        ['CPU', 'AMD Ryzen 7 5700X3D'],
        ['GPU', 'Nvidia GeForce RTX 4070 Super'],
        ['RAM', '32GB DDR4'],
        ['Cooler', 'Noctua NH-D15, with Noctua fans'],
        ['Case', 'Lian Li Lancool II'],
      ],
      photo: { src: '/img/liam-pc-720.webp', alt: "Liam's PC in a white case with a glass side, showing two beige Noctua cooler towers", w: 720, h: 675 },
    },
    works: ['PDA profiles', 'Executive function', 'Late diagnosis', 'Gaming-informed therapy', 'Complex health'],
    podcast: PODCASTS.performanceLab,
    waitlist: true,
  },
]

function Bio({ b }) {
  const first = b.name.split(' ')[0]
  return (
    <article className="bio jump-target" id={b.id}>
      <div className="bio-pic"><LivePortrait id={b.id} name={b.name} sizes="380px" /></div>
      <div className="bio-main">
        <h3>{b.name}</h3>
        <p className="role">{b.role}</p>
        <p className={`status${b.statusClosed ? ' status--closed' : ''}`}>{b.status}</p>
        <p className="opening">{b.opening}</p>
        <h4>{b.listTitle}</h4>
        <Ticks items={b.list} />
        <p className="bio-story">{b.story}</p>
        <ul className="pills" aria-label={`${first} works with`}>
          {b.works.map((w) => <li className="badge" key={w}>{w}</li>)}
        </ul>
        <div className="hero-cta">
          {b.book && <Btn to={BOOK_PATH}>Get started<span className="sr"> with {first}</span></Btn>}
          {b.waitlist && <Btn href={DRIVING_WAITLIST}>Join the driving waitlist</Btn>}
          {b.podcast && <Btn href={b.podcast.url} variant="btn--ghost">Listen to {b.podcast.name}</Btn>}
        </div>
      </div>
      <div className="bio-facts">
        <dl aria-label={`${first} outside work`}>
          {b.facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          {b.pc && <div><dt>PC specs</dt><dd>{b.pc.short}</dd></div>}
        </dl>
        {b.pc && (
          <details>
            <summary>See the full build<span className="sr">: {first}'s PC</span></summary>
            {b.pc.photo && <img src={b.pc.photo.src} alt={b.pc.photo.alt} width={b.pc.photo.w} height={b.pc.photo.h} loading="lazy" />}
            <ul>{b.pc.parts.map(([t, d]) => <li key={t}><b>{t}:</b> {d}</li>)}</ul>
          </details>
        )}
      </div>
    </article>
  )
}

export default function Team() {
  return (
    <>
      <SEO
        title="Meet the Team | Estus Health"
        description="Meet Nik Peshwani, Nam Lang and Liam Fagan, the occupational therapists at Estus Health in Perth. We don't fix people. We fix the environment."
        path="/team"
        schema={[
          ...BIOS.map((b) => ({
            '@type': 'Person',
            '@id': `${ORIGIN}/team#${b.id}`,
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
            Assessments are with Nik. Ongoing therapy is with Nik or Nam, whoever suits your times. Read both and see who sounds like your kind of person.
          </SecIntro>
          <div className="stay">
            <h3>{STAY.head}</h3>
            <p><b>{STAY.short}</b> {STAY.dates} It takes time to trust someone, and nobody wants to keep starting again.</p>
          </div>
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
