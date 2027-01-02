import useFilm from './useFilm'
import { Btn, PlayIcon } from './Bits'
import { BOOK_PATH } from '../lib/site'

/* ==========================================================================
   The home hero. Liam and the team in slow motion, silent, about 28 seconds,
   with what we do and one button on top. The words stay still while the film
   moves behind them, so nobody has to chase them.

   Two cuts of the same film, same timing: public/clips/film-wide.mp4 for
   wide screens and film-tall.mp4 for phones, each with a .webp still.
   The four colours of the logo bar are the four scenes: they wipe between
   shots, and they are the timeline.

   How it loads, plays and pauses is in useFilm.js.
   ========================================================================== */
const END = 27.6
const SCENES = [
  { at: 0, name: 'Getting out the door' },
  { at: 7.2, name: 'The three of us' },
  { at: 13.8, name: 'New places' },
  { at: 21.2, name: 'Under the tree' },
]
const FILES = { wide: '/clips/film-wide.mp4', tall: '/clips/film-tall.mp4' }

export function FilmPlay({ playing, onClick }) {
  return (
    <button type="button" className="film-play" onClick={onClick} aria-label={playing ? 'Pause the film' : 'Play the film'}>
      {playing ? <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="4.5" height="14" rx="1" /><rect x="11.5" y="3" width="4.5" height="14" rx="1" /></svg> : <PlayIcon size={26} />}
    </button>
  )
}

export default function Film() {
  const { box, bars, src, playing, scene, toggle, jump, videoProps } = useFilm({ scenes: SCENES, end: END, files: FILES })

  return (
    <section className="film on-fill" ref={box} aria-labelledby="hero-title">
      <picture>
        <source media="(max-width: 760px)" srcSet="/clips/film-tall.webp" />
        <img src="/clips/film-wide.webp" alt="" fetchpriority="high" width="1600" height="900" />
      </picture>
      {src && <video {...videoProps} />}
      <div className="film-shade" aria-hidden="true" />
      <div className="wrap film-in">
        <div className="film-words">
          <h1 id="hero-title">Neuroaffirming occupational therapy for kids, teens and adults</h1>
          <p>Help with routines, school, anxiety, sensory needs and social skills. Based in Perth, online Australia-wide.</p>
          <div className="hero-cta"><Btn to={BOOK_PATH} variant="btn--white" big>Get started</Btn><a className="text-link" href="#start">Where do I start?</a></div>
        </div>
        <div className="film-foot">
          <FilmPlay playing={playing} onClick={toggle} />
          <div className="film-bar">
            {SCENES.map((s, i) => (
              <button key={s.at} type="button" aria-label={`Go to scene ${i + 1}: ${s.name}`} aria-current={i === scene ? 'true' : undefined} onClick={() => jump(i)}><i ref={(el) => { bars.current[i] = el }} /></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
