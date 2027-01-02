import useFilm from './useFilm'
import { FilmPlay } from './Film'
import { Btn } from './Bits'
import { DRIVING_WAITLIST } from '../lib/site'

/* ==========================================================================
   The Driving OT hero. One silent film in two halves, one for each
   assessment. Each panel's bar fills while its half plays, and pressing
   the bar jumps to that half. Plays by the same rules as the home film
   (useFilm.js).

   Footage: public/clips/driving-hero.mp4, with a .webp still of its first
   frame. If the film is recut, update the times below.

   The service has not launched. Keep "Coming soon" until bookings open.
   ========================================================================== */
const PARTS = [
  { at: 0, name: 'Potential to drive', body: 'For learners, and anyone still deciding if driving is for them. Off the road first, then in the car.' },
  { at: 9.7, name: 'Fitness to drive', body: 'For drivers whose health has changed, or whose doctor needs to know more before signing the form.' },
]
const FILES = { wide: '/clips/driving-hero.mp4' }

export default function DrivingHero() {
  const { box, bars, src, playing, scene, toggle, jump, videoProps } = useFilm({ scenes: PARTS, end: 20.6, files: FILES })
  return (
    <section className="film film--drive on-fill" ref={box} aria-labelledby="hero-title">
      <div className="film-pic">
        <img src="/clips/driving-hero.webp" alt="" fetchpriority="high" width="1600" height="900" />
        {src && <video {...videoProps} />}
        <div className="film-shade" aria-hidden="true" />
        <FilmPlay playing={playing} onClick={toggle} />
      </div>
      <div className="wrap film-in">
        <div className="film-words">
          <p className="drive-launch-tag">Coming soon. Launching 2027.</p>
          <h1 id="hero-title">Driving on the Spectrum</h1>
          <p>Occupational therapy driving assessments, in person in Perth.</p>
          <div className="hero-cta"><Btn href={DRIVING_WAITLIST} variant="btn--white" big>Join the waitlist</Btn><a className="text-link" href="#free-tools">Free driving tools</a></div>
        </div>
        <ul className="film-parts">
          {PARTS.map((p, i) => (
            <li key={p.name}>
              <button type="button" aria-label={`Go to the ${p.name.toLowerCase()} part of the film`} aria-current={i === scene ? 'true' : undefined} onClick={() => jump(i)}><i ref={(el) => { bars.current[i] = el }} /></button>
              <h2>{p.name}</h2>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
