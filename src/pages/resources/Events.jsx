import { Link } from 'react-router-dom'
import SEO, { breadcrumb } from '../../components/SEO'
import { PageHero, CTABand, Btn, SecIntro } from '../../components/Bits'
import { Thumb } from '../../components/LatestWebinars'
import { PODCASTS, INSTAGRAM } from '../../lib/site'
import { WEBINARS } from '../../lib/webinars'

const EVENTBRITE = 'https://www.eventbrite.com.au/o/estus-health'

export default function Events() {
  return (
    <>
      <SEO
        title="Events & Media | Estus Health"
        description="Live events, a growing archive of recordings, our podcasts (Performance Lab: Protocols and OT and Yap), and the weekly Journal Club on Instagram."
        path="/events"
        schema={breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Events & Webinars', path: '/events' },
        ])}
      />
      <PageHero title="Come along, or catch up."
        sub="Live events, full recordings, two podcasts and a weekly Journal Club. Nothing disappears after the live date.">
        <Btn href={EVENTBRITE} big>See what's coming up</Btn>
      </PageHero>

      <section aria-labelledby="archive-title">
        <div className="wrap">
          <SecIntro title="Watch it back" id="archive-title">Every past event keeps its own page, with the full recording, chapters and tools you can use.</SecIntro>
          <div className="watch">
            {WEBINARS.map((w) => (
              <Link key={w.slug} to={w.path}>
                <Thumb w={w} />
                <h3>{w.title}</h3>
                <p><b style={{ color: 'var(--text)' }}>{w.subtitle}</b></p>
                <p style={{ margin: '6px 0 12px' }}>With {w.presenter}. {w.dateLabel}. {w.duration.replace('~', 'About ')}.</p>
                <p>{w.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="tint-plum" aria-labelledby="pods-title">
        <div className="wrap">
          <SecIntro title="Two podcasts, one team" id="pods-title" />
          <div className="grid grid-2" style={{ gap: '48px 64px' }}>
            <div>
              <h3 style={{ fontSize: '1.75rem' }}>{PODCASTS.performanceLab.name}</h3>
              <p>Conversations at the intersection of allied health, gaming, AI and behavioural science. Leadership, retention, burnout, chronic pain, tech in therapy. With clinicians who are actually doing the work. Hosted by Liam.</p>
              <Btn href={PODCASTS.performanceLab.url}>Listen on Spotify</Btn>
            </div>
            <div>
              <h3 style={{ fontSize: '1.75rem' }}>{PODCASTS.otAndYap.name}</h3>
              <p>Honest, curious conversations about occupational therapy, neurodivergence, and everything in between. Less lecture, more yap. Hosted by Nik.</p>
              <Btn href={PODCASTS.otAndYap.url}>Listen on Spotify</Btn>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="journal-title" style={{ paddingBottom: 0 }}>
        <div className="wrap hero-split" style={{ alignItems: 'center' }}>
          <h2 className="sec-head" id="journal-title">Journal Club, every week on Instagram</h2>
          <div>
            <p style={{ margin: 0 }}>It runs on Open Loops, our free journaling tool. Read the week's prompt, then work through your own loops.</p>
            <div className="hero-cta">
              <Btn href={INSTAGRAM}>Follow on Instagram</Btn>
              <Btn to="/resources/open-loops" variant="btn--ghost">Try Open Loops</Btn>
            </div>
          </div>
        </div>
      </section>

      <CTABand title="Want support, not just resources?" body="Our events are free and open to everyone. When you're ready for one-on-one support, we're here."
        buttons={<Btn to="/contact" big>Get started</Btn>} />
    </>
  )
}
