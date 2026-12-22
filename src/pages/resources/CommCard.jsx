import SEO, { breadcrumb } from '../../components/SEO'
import { PageHero, CTABand, Btn, SecIntro } from '../../components/Bits'
import { COMMCARD_APP, EMAIL } from '../../lib/site'

const FEATURES = [
  ['Show it big', 'Tap a phrase and it fills the screen, so you can hold it up or hand your phone over. The screen stays awake while they read.'],
  ['Say it out loud', 'Tap the speaker and your device says it for you. Pick the voice, speed and volume. It only talks when you ask it to.'],
  ['Ready-made phrases', 'Six kinds of moments: right now, low battery, setting the scene, out in the world, explaining me, and at appointments.'],
  ['Make your own', 'Type your own words, pick a colour, then show it, say it or save it as a picture.'],
]

const QUOTES = [
  "I can think the words but I can't say them right now.",
  "I need to tell someone how I'm feeling but I don't know where to start.",
  "I'm at a medical appointment and I'm too overwhelmed to explain.",
  "I want to order coffee but verbal communication isn't available to me today.",
]

const USES = [
  "Put it on a client's phone together, as part of a session",
  'Use it alongside AAC devices, as one more way to communicate',
  'Use it in appointments so clients can say what they need',
  'Share the link with families and support workers',
  'Add it to resource packs and discharge summaries',
]

const STEPS = [
  { h: 'Open CommCard', p: 'Nothing to download, no sign-up, no login.' },
  { h: 'Find your phrase', p: 'Pick from six kinds of moments, or type your own.' },
  { h: 'Show it or say it', p: 'Big on the screen, or out loud. You can also copy the words into a text.' },
]

export default function CommCard() {
  return (
    <>
      <SEO
        title="CommCard | Words When You Have None"
        description="Free communication cards for when speaking is hard. Show a phrase big on your screen or say it out loud. No login, and nothing you type is stored."
        path="/resources/commcard"
        schema={breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Free Resources', path: '/resources' },
          { name: 'CommCard', path: '/resources/commcard' },
        ])}
      />
      <PageHero title="CommCard: words when you have none"
        sub="Ready-made phrases you can show on your screen or say out loud, for the moments when speaking is hard. Free, private and no login."
        photo={{ src: '/img/commcard-phone.webp', alt: 'CommCard on two phones. One lists phrases such as Please text me instead. The other shows I can hear you, I just can\'t talk right now, in huge letters.', w: 1000, h: 1000 }}>
        <Btn href={COMMCARD_APP} big>Open CommCard</Btn>
        <Btn href="#features" variant="btn--alt" big>See what it does</Btn>
      </PageHero>

      <section id="features" className="jump-target" aria-labelledby="features-title">
        <div className="wrap">
          <SecIntro title="What it does" id="features-title">It stays out of your way when you need it most.</SecIntro>
          <div className="grid grid-2">
            {FEATURES.map(([h, p]) => (
              <article className="card" key={h}><h3>{h}</h3><p style={{ color: 'var(--text-soft)', margin: '8px 0 0' }}>{p}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="tint-section" aria-labelledby="who-title">
        <div className="wrap wrap--narrow">
          <SecIntro title="Who it's for" id="who-title" />
          <div className="prose">
            <p>CommCard is for neurodivergent adults whose speech comes and goes. That includes autistic adults, people with ADHD who have verbal shutdowns, selective mutism, burnout, or anyone who sometimes needs words on a screen instead of in their mouth.</p>
            <p>It doesn't try to fix how you communicate. It gives you another way to do it when you need one.</p>
          </div>
          <div style={{ display: 'grid', gap: 12, marginTop: 20 }}>
            {QUOTES.map((q) => <p className="pullquote" key={q} style={{ margin: 0 }}>{q}</p>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="how-title">
        <div className="wrap">
          <SecIntro title="How it works" id="how-title" />
          <div className="numgrid">
            {STEPS.map(({ h, p }, i) => (
              <article className="card" key={h}><div className="num" aria-hidden="true">{i + 1}</div><h3>{h}</h3><p>{p}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="tint-section" aria-labelledby="pros-title">
        <div className="wrap wrap--narrow">
          <SecIntro title="For clinicians and support workers" id="pros-title">Free to recommend to anyone who finds speaking hard some of the time.</SecIntro>
          <ul className="prose">
            {USES.map((u) => <li key={u}>{u}</li>)}
          </ul>
          <div className="hero-cta">
            <Btn href={COMMCARD_APP}>Open CommCard</Btn>
            <Btn href={`mailto:${EMAIL}?subject=CommCard%20phrase`} variant="btn--ghost">Suggest a phrase</Btn>
          </div>
        </div>
      </section>

      <section aria-labelledby="private-title">
        <div className="wrap wrap--narrow">
          <SecIntro title="Your words stay yours" id="private-title">Nothing you type or say in CommCard is stored or sent to anyone. Your settings, such as the voice you picked, stay on your own device. Once you've opened it, it works without internet too.</SecIntro>
        </div>
      </section>

      <CTABand
        title="Try CommCard now."
        body="Free, private and no login. Works on any phone, tablet or computer."
        buttons={<><Btn href={COMMCARD_APP} big>Open CommCard</Btn><Btn href={`mailto:${EMAIL}`} variant="btn--alt" big>Suggest a phrase</Btn></>}
      />
    </>
  )
}
