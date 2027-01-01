import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { HOME_EPISODES as EPISODES } from '../lib/episodes'
import { WEBINARS } from '../lib/webinars'
import { PlayIcon } from './Bits'

/* ==========================================================================
   Watch and listen, on the home page: the podcast and the free workshops in
   one block. The logo's four colours are the four episodes: pick one and the
   whole block turns that colour. Every picture opens its own page, where
   people can watch it or read the main ideas.

   Episodes live in lib/episodes.js and workshops in lib/webinars.js. Nothing
   here loads from YouTube.
   ========================================================================== */
const Arrow = ({ size = 18 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
)

const WORKSHOPS = WEBINARS.filter((w) => w.videoId).slice(0, 3)

export default function WatchListen() {
  const [at, setAt] = useState(0)
  const show = useRef(null)
  const e = EPISODES[at]

  const pick = (i) => {
    setAt(i)
    // On a phone the episodes sit below the picture, so bring it back into view.
    if (show.current?.getBoundingClientRect().top < 70) show.current.scrollIntoView({ block: 'start' })
  }

  return (
    <section id="watch" className={`stage on-fill jump-target stage--${at + 1}`} aria-labelledby="watch-title">
      <div className="wrap stage-in">
        <div className="stage-copy">
          <h2 className="sec-head" id="watch-title">Watch and listen</h2>
          <p>Liam talks with people doing the work. Free, and you can read the main ideas instead.</p>
          <div className="stage-now" key={at}>
            <h3>{e.title}</h3>
            <p>{e.line}</p>
            <p className="stage-who">With {e.guest}, {e.mins} min</p>
            <Link className="btn btn--white" to={e.path}>Watch or read it<span className="sr">: {e.title}</span></Link>
          </div>
        </div>

        <div className="stage-show" ref={show}>
          <Link className="stage-thumb" key={at} to={e.path} tabIndex={-1} aria-hidden="true">
            <img
              src={`/img/episode-${e.ep}.webp`} srcSet={`/img/episode-${e.ep}-720.webp 720w, /img/episode-${e.ep}.webp 1280w`}
              sizes="(max-width: 760px) 94vw, 620px" alt="" width="1280" height="720" loading="lazy"
            />
            <span className="disc"><Arrow size={38} /></span>
          </Link>
        </div>
      </div>

      <div className="stage-rail">
        <div className="wrap">
          <div className="stage-head">
            <h3 id="pick-title">Pick an episode</h3>
            <Link className="text-link" to="/events">See everything <Arrow /></Link>
          </div>
          <div className="stage-picks" role="group" aria-labelledby="pick-title">
            {EPISODES.map((x, i) => (
              <button key={x.videoId} type="button" aria-pressed={i === at} onClick={() => pick(i)}>
                <img src={`/img/episode-${x.ep}-360.webp`} alt="" width="360" height="203" loading="lazy" />
                <span><b>{x.title}</b><span>{i === at ? 'Showing now' : `${x.mins} min`}</span></span>
              </button>
            ))}
          </div>

          <h3 className="stage-sub">Full workshops, free</h3>
          <ul className="stage-shops">
            {WORKSHOPS.map((w) => (
              <li key={w.slug}>
                <Link to={w.path}>
                  <span className="shop-pic"><img src={w.still} alt="" width="960" height="540" loading="lazy" /><span className="shop-play"><PlayIcon size={18} /></span></span>
                  <span><b>{w.title}</b><span>{w.duration.replace('~', 'About ')}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
