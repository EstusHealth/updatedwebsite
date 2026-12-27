import { useRef, useState } from 'react'
import { BOOK_PATH, PODCASTS, SOCIALS } from '../lib/site'
import { EPISODES } from '../lib/episodes'
import { Btn, PlayIcon } from './Bits'

/* ==========================================================================
   The home hero. What we do and one button, next to the latest from the
   podcast. Tap any episode and it plays in the big spot.

   Episodes live in lib/episodes.js. Nothing loads from YouTube until someone
   presses play.
   ========================================================================== */
const YOUTUBE = SOCIALS.find((s) => s.icon === 'youtube').href

function Still({ e, big }) {
  return (
    <img
      src={`/img/episode-${e.ep}${big ? '' : '-480'}.webp`}
      srcSet={big ? `/img/episode-${e.ep}-480.webp 480w, /img/episode-${e.ep}.webp 1280w` : undefined}
      sizes={big ? '(max-width: 1000px) 94vw, 680px' : undefined}
      alt="" width={big ? 1280 : 480} height={big ? 720 : 270} loading={big ? 'eager' : 'lazy'}
    />
  )
}

export default function LatestMedia() {
  const [now, setNow] = useState(EPISODES[0])
  const [playing, setPlaying] = useState(false)
  const player = useRef(null)

  const play = (e) => {
    setNow(e); setPlaying(true)
    // On a phone the list sits below the player, so bring the player back.
    if (player.current?.getBoundingClientRect().top < 90) player.current.scrollIntoView({ block: 'start' })
  }

  return (
    <section className="media-hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="media-top">
          <div className="media-copy">
            <h1 id="hero-title">Neuroaffirming occupational therapy for kids, teens and adults</h1>
            <p>Help with routines, school, anxiety, sensory needs and social skills. Based in Perth, online Australia-wide.</p>
            <div className="hero-cta"><Btn to={BOOK_PATH} big>Get started</Btn><Btn href="#start" variant="btn--ghost" big>Where do I start?</Btn></div>
          </div>
          <div className="media-now jump-target" ref={player}>
            {playing ? (
              <div className="media-frame">
                <iframe
                  key={now.videoId} src={`https://www.youtube-nocookie.com/embed/${now.videoId}?autoplay=1&rel=0`}
                  title={`${now.title}, with ${now.guest}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
                />
              </div>
            ) : (
              <button type="button" className="media-frame" onClick={() => play(now)} aria-label={`Play ${now.title}, ${now.mins} minutes`}>
                <Still e={now} big />
                <span className="play-badge"><PlayIcon size={34} /></span>
              </button>
            )}
            <div aria-live="polite">
              <h2>{now.title}</h2>
              <p>{now.line}</p>
              <p className="media-meta">With {now.guest}. {now.mins} minutes.</p>
            </div>
          </div>
        </div>
        <div className="media-more">
          <div className="media-head">
            <h2>More from our podcast, {PODCASTS.performanceLab.name}</h2>
            <a className="text-link" href={`${YOUTUBE}/videos`} target="_blank" rel="noopener">All episodes on YouTube</a>
          </div>
          <ul>
            {EPISODES.filter((e) => e !== now).map((e) => (
              <li key={e.ep}>
                <button type="button" onClick={() => play(e)}>
                  <span className="media-thumb"><Still e={e} /></span>
                  <span><b>{e.title}</b><span className="media-meta">{e.mins} minutes</span></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
