import { useCallback, useEffect, useRef, useState } from 'react'
import { useComfort, motionOk } from '../lib/comfort'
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

   The still shows first. The film only downloads once the page has finished
   loading and it is on screen. It never plays by itself
   if someone has turned movement off (Comfort button or their device) or has
   data saver on. There is always a pause button.
   ========================================================================== */
const END = 27.6
const SCENES = [
  { at: 0, name: 'Getting out the door' },
  { at: 7.2, name: 'The three of us' },
  { at: 13.8, name: 'New places' },
  { at: 21.2, name: 'Under the tree' },
]
const endOf = (i) => SCENES[i + 1]?.at ?? END
const sceneAt = (t) => { let i = SCENES.length - 1; while (i > 0 && t < SCENES[i].at) i--; return i }

export default function Film() {
  const box = useRef(null)
  const video = useRef(null)
  const bars = useRef([])
  const inView = useRef(false)
  const stopped = useRef(false) // they pressed pause, so leave it paused
  const [src, setSrc] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [seen, setSeen] = useState(false)
  const [scene, setScene] = useState(0)
  const { motion } = useComfort()

  const load = useCallback(() => {
    setSrc((s) => s ?? (window.matchMedia('(max-width: 760px)').matches ? '/clips/film-tall.mp4' : '/clips/film-wide.mp4'))
  }, [])

  // Keep the timeline in step with the picture.
  const sync = useCallback(() => {
    const t = video.current?.currentTime ?? 0
    const i = sceneAt(t)
    setScene(i)
    bars.current.forEach((b, k) => b?.style.setProperty('--done', Math.max(0, Math.min(1, (t - SCENES[k].at) / (endOf(k) - SCENES[k].at)))))
  }, [])

  useEffect(() => {
    if (!playing) return undefined
    let id = requestAnimationFrame(function step() { sync(); id = requestAnimationFrame(step) })
    return () => cancelAnimationFrame(id)
  }, [playing, sync])

  useEffect(() => {
    const auto = () => motionOk() && !navigator.connection?.saveData && !stopped.current
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting
      if (!e.isIntersecting) video.current?.pause()
      else if (auto()) { load(); video.current?.play().catch(() => {}) }
    }, { threshold: 0.35 })
    // It is at the top of the page now, so let everything else load first.
    const begin = () => box.current && io.observe(box.current)
    if (document.readyState === 'complete') begin()
    else window.addEventListener('load', begin, { once: true })
    return () => { window.removeEventListener('load', begin); io.disconnect() }
  }, [load])

  useEffect(() => { if (motion === 'off') video.current?.pause() }, [motion])

  const toggle = () => {
    if (playing) { stopped.current = true; video.current.pause(); return }
    stopped.current = false
    if (src) video.current.play().catch(() => {})
    else load()
  }

  const jump = (i) => {
    if (!src) load()
    const go = () => { video.current.currentTime = SCENES[i].at + 0.8; sync() }
    if (video.current?.readyState) go()
    else setTimeout(() => video.current?.addEventListener('loadedmetadata', go, { once: true }))
  }

  return (
    <section className="film on-fill" ref={box} aria-labelledby="hero-title">
      <picture>
        <source media="(max-width: 760px)" srcSet="/clips/film-tall.webp" />
        <img src="/clips/film-wide.webp" alt="" fetchpriority="high" width="1600" height="900" />
      </picture>
      {src && (
        <video
          ref={video} src={src} className={seen ? 'is-on' : undefined} muted loop playsInline aria-hidden="true"
          autoPlay={!stopped.current}
          onPlaying={() => { setSeen(true); setPlaying(true) }}
          onPause={() => { setPlaying(false); sync() }}
          onSeeked={() => { setSeen(true); sync() }}
        />
      )}
      <div className="film-shade" aria-hidden="true" />
      <div className="wrap film-in">
        <div className="film-words">
          <h1 id="hero-title">Neuroaffirming occupational therapy for kids, teens and adults</h1>
          <p>Help with routines, school, anxiety, sensory needs and social skills. Based in Perth, online Australia-wide.</p>
          <div className="hero-cta"><Btn to={BOOK_PATH} variant="btn--white" big>Get started</Btn><a className="text-link" href="#start">Where do I start?</a></div>
        </div>
        <div className="film-foot">
          <button type="button" className="film-play" onClick={toggle} aria-label={playing ? 'Pause the film' : 'Play the film'}>
            {playing ? <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="4.5" height="14" rx="1" /><rect x="11.5" y="3" width="4.5" height="14" rx="1" /></svg> : <PlayIcon size={26} />}
          </button>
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
