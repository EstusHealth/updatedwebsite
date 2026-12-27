import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SEO, { article, breadcrumb, videoObject } from './SEO'
import { Btn, BookButton, CTABand, PlayIcon, Ticks } from './Bits'
import { CHAPTERS, toSeconds } from '../lib/chapters'
import { EPISODES } from '../lib/episodes'
import { WEBINARS } from '../lib/webinars'

/* ==========================================================================
   One page per podcast episode or webinar: the short answer first, then the
   video, the main ideas, something to try, and the best parts to read.

   The words live in src/pages/talks/*. Titles, times and pictures come from
   lib/episodes.js, lib/webinars.js and lib/chapters.js.

   Adding ?t=466 to the page address starts the video at that second.

   `read` holds parts of the conversation, edited for length and clarity.
   Never put in anything that could point to a client, even without a name.
   ========================================================================== */
const VIDEOS = [
  ...EPISODES.map((e) => ({
    ...e, kind: `Podcast, episode ${Number(e.ep)}`, img: `/img/episode-${e.ep}-720.webp`, w: 720, h: 405,
    blurb: `${e.line} With ${e.guest}.`, duration: `${e.mins} min`,
  })),
  ...WEBINARS.map((w) => ({
    ...w, kind: w.tag, guest: w.presenter.replace(/^Liam Fagan & /, ''), mins: Math.round(w.secs / 60), img: w.still, w: 960, h: 540,
  })),
]

export default function TalkPage({ slug, talk }) {
  const v = VIDEOS.find((x) => x.slug === slug)
  const chapters = CHAPTERS[v.videoId]
  const player = useRef(null)
  const { search } = useLocation()
  const [start, setStart] = useState(null)

  useEffect(() => {
    const t = parseInt(new URLSearchParams(search).get('t'), 10)
    if (t > 0) setStart(t)
  }, [search])

  const play = (t) => {
    setStart(toSeconds(t))
    player.current.scrollIntoView({ block: 'center' })
    player.current.focus({ preventScroll: true })
  }
  const Jump = ({ t, about }) => (
    <button type="button" className="talk-jump" onClick={() => play(t)}>
      <PlayIcon size={18} /><span>Watch this part<span className="sr">, {about},</span> at {t}</span>
    </button>
  )

  return (
    <>
      <SEO
        title={talk.seoTitle} description={talk.description} path={v.path} type="article"
        schema={[
          breadcrumb([{ name: 'Home', path: '/' }, { name: 'Podcasts and webinars', path: '/events' }, { name: v.title, path: v.path }]),
          article({ name: talk.h1, description: talk.description, path: v.path }),
          videoObject(v, chapters),
        ]}
      />

      <section className="hero hero--page" aria-labelledby="page-title">
        <div className="wrap wrap--narrow">
          <p className="talk-kind"><Link to="/events">Podcasts and webinars</Link></p>
          <h1 id="page-title" className="talk-title">{talk.h1}</h1>
          <div className="talk-short">
            <h2>The short answer</h2>
            {talk.short.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="talk-watch" aria-labelledby="watch-title">
        <div className="wrap wrap--narrow">
          <h2 className="sec-head" id="watch-title">Watch it</h2>
          <p className="talk-meta">{v.title}, with {v.guest}. {v.kind}, {v.mins} minutes.</p>
          <div className="talk-player" ref={player} tabIndex={-1}>
            {start === null ? (
              <button type="button" onClick={() => setStart(0)}>
                <img src={v.img} alt="" width={v.w} height={v.h} />
                <span className="mcard-play"><PlayIcon size={34} /></span>
                <span className="sr">Play {v.title}, {v.mins} minutes</span>
              </button>
            ) : (
              <iframe
                key={start} src={`https://www.youtube-nocookie.com/embed/${v.videoId}?autoplay=1&rel=0${start ? `&start=${start}` : ''}`}
                title={`${v.title}, with ${v.guest}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
              />
            )}
          </div>
          <div className="lib-index talk-index">
            <details>
              <summary><b>Jump to a part</b><span>{chapters.length} parts</span><span className="plus" aria-hidden="true" /></summary>
              <ol>{chapters.map(([t, label]) => <li key={t}><button type="button" onClick={() => play(t)}><span>{t}</span>{label}</button></li>)}</ol>
            </details>
          </div>
          {talk.note && <p className="small">{talk.note}</p>}
        </div>
      </section>

      <section className="tint-section" aria-labelledby="ideas-title">
        <div className="wrap wrap--narrow">
          <h2 className="sec-head" id="ideas-title">The main ideas</h2>
          <div className="talk-ideas">
            {talk.ideas.map((i) => (
              <div key={i.h}>
                <h3>{i.h}</h3>
                {i.p.map((p) => <p key={p}>{p}</p>)}
                <Jump t={i.t} about={i.h} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="try-title">
        <div className="wrap wrap--narrow">
          <h2 className="sec-head" id="try-title" style={{ marginBottom: 24 }}>{talk.tryTitle ?? 'Try this'}</h2>
          <Ticks items={talk.tryIt} />
        </div>
      </section>

      <section className="tint-teal" aria-labelledby="read-title">
        <div className="wrap wrap--narrow">
          <h2 className="sec-head" id="read-title">Read the best parts</h2>
          <p className="lead" style={{ marginTop: 14 }}>From the conversation, edited for length and clarity.</p>
          <div className="faq talk-read">
            {talk.read.map((r, n) => (
              <details key={r.t} open={n === 0}>
                <summary>{r.h}<span className="plus" aria-hidden="true" /></summary>
                <div className="ans">
                  {r.say.map(([who, text], k) => <p key={text}>{who !== r.say[k - 1]?.[0] && <strong>{who}: </strong>}{text}</p>)}
                  <Jump t={r.t} about={r.h} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="next-title">
        <div className="wrap wrap--narrow">
          <h2 className="sec-head" id="next-title">Keep going</h2>
          <ul className="talk-next">
            {talk.related.map(([name, to, line]) => <li key={to}><Link className="text-link" to={to}>{name}</Link><span>{line}</span></li>)}
          </ul>
          <div className="callout">
            <h3>About {talk.guest.name}</h3>
            <p style={{ margin: '8px 0 0' }}>{talk.guest.about}</p>
          </div>
          <p className="small">This is general information, not advice for one person. {talk.pros ? 'Check business, legal and money decisions with someone who knows your situation.' : 'If you are worried about yourself or your child, talk to someone who knows you, such as your GP or therapist.'}</p>
        </div>
      </section>

      {talk.pros
        ? <CTABand title="Want more like this?" body="Every episode and webinar is free. Search by topic and play from that moment."
            buttons={<><Btn to="/events" big>See all videos</Btn><Btn to="/contact#pros" variant="btn--ghost" big>Refer a client</Btn></>} />
        : <CTABand title="Want help with this at home?" body="Send a 5 minute form, then have a free 15 minute call with one of our OTs."
            buttons={<><BookButton big /><Btn to="/events" variant="btn--ghost" big>More to watch</Btn></>} />}
    </>
  )
}
