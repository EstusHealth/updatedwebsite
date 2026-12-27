import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO, { breadcrumb } from '../../components/SEO'
import { PageHero, CTABand, Btn, BookButton, SecIntro } from '../../components/Bits'
import { COMMCARD_APP, GIVEWAY_APP } from '../../lib/site'
import LatestWebinars from '../../components/LatestWebinars'

/* [name, path, topic, blurb] */
const QUIZZES = [
  ['The Estus Sensory Profile', '/resources/sensory-profile', 'Sensory', 'Map your sensory strengths and patterns in about 7 minutes. Free, private, and yours to keep as a beautifully branded PDF report. Kids and teen/adult versions.'],
  ['PDA Profile Quiz', '/resources/pda-quiz', 'Autism', 'Discover your PDA archetype and get personalised strategies for navigating demands.'],
  ['Boundary Style Quiz', '/resources/boundary-style-quiz', 'Boundaries', 'Are your boundaries porous, healthy or rigid? Find your boundary-setting style and the direction your growth edge points, with practical next steps.'],
  ['Chronotype Quiz', '/resources/chronotype-quiz', 'Sleep', "Find out whether you're a Lion, Bear, Wolf, or Dolphin sleeper, and learn how to align your schedule to your biology."],
  ['Energy & Executive Function Quiz', '/resources/energy-quiz', 'Executive Function', 'Map your energy patterns and executive function profile to understand when and why tasks feel impossible, and what actually helps.'],
  ['Autistic Burnout Quiz', '/resources/burnout-quiz', 'Burnout', 'Assess where you are on the burnout spectrum and get a clearer picture of what your nervous system needs right now.'],
  ['Gaming & Wellbeing Quiz', '/resources/gaming-quiz', 'Gaming', 'Explore the relationship between your gaming habits and your mental health, focus, and emotional regulation.'],
  ['RPG Character Build Quiz', '/resources/rpg-character-quiz', 'Gaming', 'Build your neurodivergent character sheet. Find out your stat distribution, class archetype, and innate abilities.'],
  ['EDS/HSD Management Style Quiz', '/resources/eds-hsd-quiz', 'EDS / HSD', 'Discover how you naturally manage hypermobility, fatigue, and pain. Four archetypes, practical tips, and strategies that actually fit a neurodivergent brain.'],
  ['Learner Driver Style Quiz', '/resources/learner-driver-quiz', 'Driving', 'Three quick sections reveal your driver type, your hazard radar and focus, and your sensory style on the road, plus practical tips to grow.'],
]

const GUIDES = [
  ['Understanding PDA', '/resources/understanding-pda', 'PDA', '8 min read', 'Pathological Demand Avoidance explained: what it is, how it shows up across different ages, and why traditional approaches often backfire.'],
  ['Late Autism Diagnosis', '/resources/late-autism-diagnosis', 'Autism', '7 min read', 'Why autism gets missed in adults, what the late-diagnosis experience is actually like, and how to move forward with self-understanding.'],
  ['Executive Function & Complex Health', '/resources/executive-function-complex-health', 'Executive Function', '10 min read', "Managing POTS, hEDS, MCAS, ME/CFS, or chronic pain alongside neurodivergence? Here's why executive function takes the hit."],
  ['EDS & Hypermobility', '/resources/eds-hsd', 'EDS / HSD', '9 min read', 'Ehlers-Danlos Syndromes and Hypermobility Spectrum Disorder: what they are, how they overlap with neurodivergence, and what OT support actually looks like.'],
]

const TOOLS = [
  { name: 'CommCard', tag: 'Augmented Communication App', desc: 'Ready-made phrases and custom cards for moments when speaking is hard. No signup, no data collected.', primary: { href: COMMCARD_APP, label: 'Open CommCard' }, secondary: { to: '/resources/commcard', label: 'Learn more' } },
  { name: 'The Shared Lexicon', tag: 'Interactive Glossary', desc: 'A family-friendly, neuroaffirming glossary across OT, neurodivergence, LGBTQIA+, gaming and Gen Z slang. Search any term, or expand a domain to explore.', primary: { to: '/resources/lexicon', label: 'Open the lexicon' } },
  { name: 'Open Loops', tag: 'Journaling Tool', desc: 'A private journaling tool for the unfinished threads your brain keeps running. Park them, give them a tiny next step, or close them.', primary: { to: '/resources/open-loops', label: 'Open the tool' } },
  { name: 'Second Brain Setup', tag: 'Free Guide', desc: 'Build a private second brain in Discord, so your actual brain can stop holding it all. A step-by-step setup you already have the app for.', primary: { to: '/resources/second-brain', label: 'Set it up' } },
]

const DRIVING = [
  { name: 'Give Way!', tag: 'Driving', desc: '112 WA road scenes in 3D, from the driver\'s seat. Look around, choose, then watch it happen. Every rule shows its Drive Safe page.', href: GIVEWAY_APP },
  { name: 'Why driving is an OT thing', tag: 'Driving', desc: 'Scanning, predicting, deciding and moving all at once, with the sensory load of a live road on top.', to: '/resources/driving-ot', guide: true },
]

/* Podcast episodes and webinars with a page of their own that suit clients and
   families. The ones for health professionals are on the media page. */
const VIDEOS = [
  ['Getting off games without a fight', '/events/gaming-and-kids', 'Gaming', 'Why stopping is so hard, and a simple buffer to try before dinner or homework.'],
  ['Helping a young person become independent', '/events/building-independence', 'Independence', 'Do it with them, not for them. How small wins add up.'],
  ['Early signs of parent burnout', '/events/new-parent-burnout', 'Burnout', 'What to notice before you hit the wall, and small ways to get routines back.'],
  ['Spotting stress when "I\'m fine" is the answer', '/events/spotting-stress-early', 'Stress', 'What to look at when someone can\'t feel stress building, or can\'t say it.'],
  ['A safe Minecraft server for kids', '/events/minecraft-server-for-therapy', 'Gaming', 'Java or Bedrock, rules kids help write, and how to keep it safe.'],
]

const ALL = [
  ...QUIZZES.map(([name, to, tag, desc]) => ({ kind: 'Quiz', name, to, tag, desc })),
  ...GUIDES.map(([name, to, tag, mins, desc]) => ({ kind: 'Guide', name, to, tag, mins, desc })),
  ...VIDEOS.map(([name, to, tag, desc]) => ({ kind: 'Video', name, to, tag, desc })),
  ...TOOLS.map((t) => ({ kind: 'Tool', name: t.name, tag: t.tag, desc: t.desc, ...t.primary })),
  ...DRIVING.map((d) => ({ kind: d.guide ? 'Guide' : 'Tool', ...d })),
]
const KINDS = [['', 'Everything'], ['Quiz', 'Quizzes'], ['Guide', 'Guides'], ['Video', 'Videos'], ['Tool', 'Tools']]

function Library() {
  const [kind, setKind] = useState('')
  const [q, setQ] = useState('')
  const found = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return ALL.filter((r) => (!kind || r.kind === kind) && words.every((w) => `${r.name} ${r.tag} ${r.desc} ${r.kind}`.toLowerCase().includes(w)))
  }, [kind, q])

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 24px', alignItems: 'center', marginBottom: 14 }}>
        <label className="sr" htmlFor="find">Search the free tools</label>
        <input id="find" className="search" type="search" placeholder="Try sleep, PDA or driving" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="seg seg--kinds" role="group" aria-label="Show" style={{ flex: '1 1 380px', maxWidth: 520 }}>
          {KINDS.map(([k, label]) => <button key={label} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{label}</button>)}
        </div>
      </div>
      <p className="small" aria-live="polite" style={{ margin: '0 0 24px' }}>{found.length === 1 ? '1 thing' : `${found.length} things`} to use</p>
      {found.length === 0 && <p>Nothing matches that yet. Try a shorter word, or <Link className="text-link" to="/contact">ask us directly</Link>.</p>}
      <div className="lib">
        {found.map((r) => {
          const inner = (
            <>
              <span className={`kind kind--${r.kind.toLowerCase()}`}>{r.kind}{r.mins ? `, ${r.mins}` : ''}</span>
              <h3>{r.name}</h3>
              <p>{r.desc}</p>
            </>
          )
          return r.to ? <Link key={r.name} to={r.to}>{inner}</Link> : <a key={r.name} href={r.href}>{inner}</a>
        })}
      </div>
    </>
  )
}

export default function ResourcesHub() {
  return (
    <>
      <SEO
        title="Free Resources | Estus Health"
        description="Free interactive quizzes and in-depth guides on PDA, autism, sleep, executive function, burnout, and gaming. Know your brain. Build your life."
        path="/resources"
        schema={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Free Resources', path: '/resources' }])}
      />
      <PageHero title="Know your brain. Build your life."
        sub="Free quizzes, guides and tools, written for people living this, not about them. No sign-up, no jargon." />

      <section id="library" className="jump-target" aria-label="Library">
        <div className="wrap"><Library /></div>
      </section>

      <section className="tint-section" aria-labelledby="watch-title">
        <div className="wrap">
          <SecIntro title="Rather watch?" id="watch-title" />
          <LatestWebinars />
          <div className="hero-cta"><Btn to="/events" variant="btn--ghost">All podcasts and webinars</Btn></div>
        </div>
      </section>

      <CTABand title="Want a person, not a quiz?" body="These are a starting point. If you want support that's built around you, we're here."
        buttons={<><BookButton big /><Btn to="/team" variant="btn--ghost" big>Meet the team</Btn></>} />
    </>
  )
}
