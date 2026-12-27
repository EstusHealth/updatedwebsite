import { useRef, useState } from 'react'
import { BOOK_PATH, SOCIALS } from '../lib/site'
import { EPISODES } from '../lib/episodes'
import { Btn, PlayIcon } from './Bits'

/* ==========================================================================
   The home hero. What we do and one button, next to the people from the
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

        <div className={`stage-show${playing ? ' is-playing' : ''}`} ref={show}>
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
              <div className="stage-people" key={at} aria-hidden="true">
                <img className={e.photo ? 'liam' : 'liam is-solo'} src="/img/pod-liam.webp" alt="" width="552" height="513" />
                {e.photo && <img className="guest" src={`/img/${e.photo.src}.webp`} alt="" width={e.photo.w} height={e.photo.h} style={{ width: `${e.photo.show}%` }} />}
              </div>
              <button type="button" className="stage-play" onClick={() => setPlaying(true)}>
                <span className="disc"><PlayIcon size={34} /></span>
                <span><b><span className="sr">Play </span>{e.title}</b><span><span className="stage-who">Liam and {e.guest}, </span>{e.mins} minutes</span></span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="stage-rail" role="group" aria-label="Latest from our podcast">
        {EPISODES.map((x, i) => (
          <button key={x.videoId} type="button" aria-pressed={i === at} onClick={() => pick(i)}>
            <b>{x.title}</b><span>With {x.guest}</span>
          </button>
        ))}
        <a href={`${YOUTUBE}/videos`} target="_blank" rel="noopener"><b>All episodes</b><span>On YouTube</span></a>
      </div>
    </section>
  )
}
