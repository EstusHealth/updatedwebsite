import SEO, { breadcrumb, service } from '../../components/SEO'
import { PageHero, Btn, CTABand, BookButton, SecIntro } from '../../components/Bits'
import { QUICK_WINS, RATE } from '../../lib/facts'

/* Quick wins: the page for people who don't know what an OT does yet.
   Keep it calm: one list, one explanation, one button. */
const PIC = {
  screens: { src: '/img/quick-screens.webp', alt: 'A man on the couch, looking down at his phone', w: 900, h: 675 },
  homework: { src: '/img/quick-homework.webp', alt: 'Hands writing in a notebook at a wooden table', w: 900, h: 675 },
  house: { src: '/clips/dishes.webp', alt: 'A woman at the kitchen bench, looking down at a sink of dishes', w: 540, h: 720, at: '70% 30%' },
  mornings: { src: '/clips/frontdoor.webp', alt: 'Someone standing at an open front door at the bottom of the stairs', w: 540, h: 720, at: '40% 40%' },
  bedtime: { src: '/clips/couch.webp', alt: 'A man lying on a couch with his eyes shut and arms crossed', w: 540, h: 720, at: '30% 50%' },
  energy: { src: '/clips/kitchen.webp', alt: 'A man standing in his kitchen, staring at nothing', w: 540, h: 720, at: '40% 20%' },
}

const DESC = "Not sure what an OT does? Pick one thing that's hard at home, like screen time, homework or mornings. We work on it in one online session."

export default function QuickWins() {
  return (
    <>
      <SEO
        title="Quick Wins: One Thing, One OT Session | Estus Health"
        description={DESC}
        path="/services/small-hinges"
        schema={[
          service({ name: 'Quick wins: single-session OT', description: DESC, path: '/services/small-hinges' }),
          breadcrumb([{ name: 'Home', path: '/' }, { name: 'Quick wins', path: '/services/small-hinges' }]),
        ]}
      />
      <PageHero title="Not sure how an OT can help? Start with a quick win."
        sub="Pick one thing that's hard at home. We work on it together in one online session, and you leave with something to try that week."
        photo={{ src: '/img/golf-800.webp', alt: 'Nam and Nik in Estus Health shirts, working out a mini golf scorecard', w: 800, h: 1024, style: { maxHeight: 440, objectPosition: '50% 25%' } }}>
        <Btn href="#pick" big>See what we can help with</Btn>
        <Btn to="/services/occupational-therapy" variant="btn--ghost" big>I need ongoing OT</Btn>
      </PageHero>

      <section id="pick" className="jump-target" aria-labelledby="pick-title">
        <div className="wrap">
          <SecIntro title="Does this sound like your house?" id="pick-title" />
          <ul className="wins">
            {QUICK_WINS.map((q) => {
              const p = PIC[q.id]
              return (
                <li key={q.id}>
                  <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" style={p.at && { objectPosition: p.at }} />
                  <h3>{q.h}</h3>
                  <p className="say">{`"${q.say}"`}</p>
                  <p>{q.how}</p>
                </li>
              )
            })}
          </ul>
          <p className="wins-else"><b>Something else?</b> Just ask. We see adults too, for things like mental load and switching off after work.</p>
        </div>
      </section>

      <section className="tint-teal" aria-labelledby="ot-title">
        <div className="wrap hero-split">
          <div>
            <h2 className="sec-head" id="ot-title">So what does an OT do?</h2>
            <p className="lead" style={{ marginTop: 18 }}>An occupational therapist helps with everyday things. "Occupation" just means the things that fill your day, like getting dressed, doing homework or having a shower.</p>
          </div>
          <div>
            <p style={{ margin: 0 }}><b>We don't tell anyone to try harder.</b> We look at what's getting in the way, then change the set-up around it. That could be:</p>
            <ul className="rows" style={{ marginTop: 18 }}>
              <li className="row"><b>The space</b><span>Light, noise, where things live</span></li>
              <li className="row"><b>The order</b><span>What happens first, and next</span></li>
              <li className="row"><b>The timing</b><span>When you ask, and for how long</span></li>
              <li className="row"><b>The tools</b><span>Timers, lists, games, apps</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CTABand title="One session, with Nik or Nam."
          body={`${RATE} an hour. NDIS self-managed, plan-managed or private. No GP referral needed. Start with a 5 minute form, then a free 15 minute call.`}
          note="Want to work on another thing after? You can add more, up to six sessions."
          buttons={<BookButton big />} />
    </>
  )
}
