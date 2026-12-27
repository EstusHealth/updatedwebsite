import { useRef, useState } from 'react'
import { BOOK_PATH, SOCIALS } from '../lib/site'
import { HOME_EPISODES as EPISODES } from '../lib/episodes'
import { Btn, PlayIcon } from './Bits'

/* ==========================================================================
   The home hero. What we do and one button, next to the latest from our
   podcast. The logo's four colours are the four episodes: pick one and the
   whole hero turns that colour. Press play and it plays right there.

   Episodes live in lib/episodes.js. Nothing loads from YouTube until someone
   presses play.
   ========================================================================== */
const YOUTUBE = SOCIALS.find((s) => s.icon === 'youtube').href

export default function LatestMedia() {
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const show = useRef(null)
  const e = EPISODES[at]

  const pick = (i) => {
    setAt(i)
    // On a phone the episodes sit below the picture, so bring it back into view.
    if (show.current?.getBoundingClientRect().top < 70) show.current.scrollIntoView({ block: 'start' })
  }

  return (
    <section className={`stage on-fill stage--${at + 1}`} aria-labelledby="hero-title">
      <div className="wrap stage-in">
        <div className="stage-copy">
          <h1 id="hero-title">Neuroaffirming occupational therapy for kids, teens and adults</h1>
          <p>Help with routines, school, anxiety, sensory needs and social skills. Based in Perth, online Australia-wide.</p>
          <div className="hero-cta"><Btn to={BOOK_PATH} variant="btn--white" big>Get started</Btn><a className="text-link" href="#start">Where do I start?</a></div>
        </div>

        <div className="stage-show" ref={show}>
          {playing ? (
            <>
              <iframe
                key={e.videoId} src={`https://www.youtube-nocookie.com/embed/${e.videoId}?autoplay=1&rel=0`}
                title={`${e.title}, with ${e.guest}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
              />
              <button type="button" className="stage-close" onClick={() => setPlaying(false)}>Close the video</button>
            </>
          ) : (
            <>
              <button type="button" className="stage-thumb" key={at} onClick={() => setPlaying(true)} aria-label={`Play ${e.title}, with ${e.guest}, ${e.mins} minutes`}>
                <img
                  src={`/img/episode-${e.ep}.webp`} srcSet={`/img/episode-${e.ep}-720.webp 720w, /img/episode-${e.ep}.webp 1280w`}
                  sizes="(max-width: 760px) 94vw, 540px" alt="" width="1280" height="720"
                />
                <span className="disc"><PlayIcon size={40} /></span>
              </button>
              <p className="stage-note">With {e.guest}, {e.mins} min</p>
            </>
          )}
        </div>
      </div>

      <div className="stage-rail">
        <div className="wrap">
          <div className="stage-head">
            <h2 id="pick-title">Pick an episode</h2>
            <a className="text-link" href={`${YOUTUBE}/videos`} target="_blank" rel="noopener">
              All episodes on YouTube
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
            </a>
          </div>
          <div className="stage-picks" role="group" aria-labelledby="pick-title">
            {EPISODES.map((x, i) => (
              <button key={x.videoId} type="button" aria-pressed={i === at} onClick={() => pick(i)}>
                <img src={`/img/episode-${x.ep}-360.webp`} alt="" width="360" height="203" />
                <span><b>{x.title}</b><span>{i === at ? 'Showing now' : `${x.mins} min`}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
