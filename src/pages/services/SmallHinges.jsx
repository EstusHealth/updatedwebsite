import { useState } from 'react'
import SEO, { breadcrumb, service } from '../../components/SEO'
import { PageHero, Btn, CTABand, BookButton, SecIntro } from '../../components/Bits'
import { ClipVideo } from '../../components/Clip'
import { HINGES } from '../../lib/facts'

/* Tap a hinge and its door swings open on to real footage. Closed doors load
   a small still only; the clip loads when its door opens. */
const LOOK = {
  sleep: { clip: 'couch', door: '#344982' },
  morning: { clip: 'leaving', door: '#8E3F7A' },
  energy: { clip: 'floor', door: '#1E7C8B' },
  load: { clip: 'kitchen', door: '#2F6F9E' },
  transitions: { clip: 'frontdoor', door: '#AB5C95' },
  shutdown: { clip: 'laptop', door: '#1D2550' },
}

const DESC = 'Single-session OT on the small things that make everything else easier: sleep, mornings, energy, mental load, transitions and switching off. Pick one or several, up to six sessions.'

function Picker() {
  const [picked, setPicked] = useState([])
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const plan = HINGES.filter((h) => picked.includes(h.id))
  const n = plan.length

  return (
    <div className="hinges">
      <div className="hinge-list">
        {HINGES.map((h) => {
          const on = picked.includes(h.id)
          return (
            <button key={h.id} type="button" className="hinge" aria-pressed={on} onClick={() => toggle(h.id)}>
              <span className="leaf" aria-hidden="true" style={{ '--door': LOOK[h.id].door }}>
                <ClipVideo name={LOOK[h.id].clip} playing={on} />
                <span className="panel" />
              </span>
              <b>{h.h}</b>
              <span>{h.p}</span>
              <span className="out"><b style={{ font: 'inherit', fontWeight: 700 }}>You leave with:</b> {h.out.charAt(0).toLowerCase() + h.out.slice(1)}</span>
            </button>
          )
        })}
      </div>

      <aside className="book book--tint hinge-sum" aria-live="polite">
        <h2>{n === 0 ? 'Open a door' : `${n} ${n === 1 ? 'session' : 'sessions'}`}</h2>
        <div className="book-body">
          {n === 0
            ? <p style={{ margin: 0 }}>Tap the hinges you want to work on. Pick one, a few or all six.</p>
            : <ul className="rows">{plan.map((h) => <li key={h.id} className="row"><b>{h.h}</b><span>1 session</span></li>)}</ul>}
          <BookButton big />
          <p className="small" style={{ margin: 0 }}>List your picks in the referral form. Not sure? Bring your best guess to the free call.</p>
        </div>
      </aside>
    </div>
  )
}

export default function SmallHinges() {
  return (
    <>
      <SEO
        title="Small Hinges Programs | Estus Health"
        description={DESC}
        path="/services/small-hinges"
        schema={[
          service({ name: 'Small Hinges Programs', description: DESC, path: '/services/small-hinges' }),
          breadcrumb([{ name: 'Home', path: '/' }, { name: 'Small Hinges Programs', path: '/services/small-hinges' }]),
        ]}
      />
      <PageHero title="Small hinges swing big doors." sub="Six small things that make everything else easier. Each one is a single session. Pick the ones you want."
        photo={{ src: '/clips/frontdoor.webp', alt: 'Someone standing at an open front door at the bottom of the stairs', w: 540, h: 720, style: { maxHeight: 440 } }}>
        <Btn href="#pick" big>Pick your hinges</Btn>
        <Btn to="/services/occupational-therapy" variant="btn--ghost" big>I need ongoing OT</Btn>
      </PageHero>

      <section id="pick" className="jump-target" aria-labelledby="pick-title">
        <div className="wrap">
          <SecIntro title="Which door first?" id="pick-title" />
          <Picker />
        </div>
      </section>

      <section className="tint-section" aria-labelledby="how-title">
        <div className="wrap">
          <SecIntro title="Short on purpose" id="how-title" />
          <ol className="seq">
            <li><h3>Referral, then a free call</h3><p>Send a referral form with your picks, then book a free call. We check the fit and the order.</p></li>
            <li><h3>One session per hinge</h3><p>By telehealth. Each session tackles one hinge and ends with something you use that week.</p></li>
            <li><h3>Stop or add</h3><p>After each one, keep going, add another hinge, or stop. Six is the most.</p></li>
            <li><h3>A clear finish</h3><p>You leave with a plan for each hinge. Ongoing OT is there if you want it.</p></li>
          </ol>
        </div>
      </section>

      <CTABand title="Got your hinges?" body="Send a short referral form with your picks, then book a free 15 minute call. Camera optional, no pressure." buttons={<BookButton big />} />
    </>
  )
}
