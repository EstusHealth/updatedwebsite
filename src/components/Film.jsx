import { useCallback, useEffect, useRef, useState } from 'react'
import { useComfort, motionOk } from '../lib/comfort'
import { Btn, PlayIcon } from './Bits'
import Wordmark from './Wordmark'

/* ==========================================================================
   The film: Liam and the team in slow motion, silent, about 28 seconds.

   Two cuts of the same film, same timing: public/clips/film-wide.mp4 for
   wide screens and film-tall.mp4 for phones, each with a .webp still.
   The words are real text on top, so they stay sharp, readable by screen
   readers and easy to change here. The four colours of the logo bar are the
   four scenes: they wipe between shots, and they are the timeline.

   It only downloads and plays once it is on screen. It never plays by itself
   if someone has turned movement off (Comfort button or their device) or has
   data saver on. There is always a pause button.
   ========================================================================== */
const END = 27.6
const SCENES = [
  { at: 0, line: 'Getting out the door counts.' },
  { at: 7.2, line: "You don't have to work it out alone." },
  { at: 13.8, line: 'New places are easier with a plan.' },
  { at: 21.2, line: 'Occupational therapy that fits real life.', logo: true },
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
  const [words, setWords] = useState(true)
  const { motion } = useComfort()

  const load = useCallback(() => {
    setSrc((s) => s ?? (window.matchMedia('(max-width: 760px)').matches ? '/clips/film-tall.mp4' : '/clips/film-wide.mp4'))
  }, [])

  // Keep the words and the timeline in step with the picture.
  const sync = useCallback(() => {
    const t = video.current?.currentTime ?? 0
    const i = sceneAt(t)
    setScene(i)
    setWords(video.current?.paused || (t > SCENES[i].at + 0.45 && t < endOf(i) - 0.45))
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
    io.observe(box.current)
    return () => io.disconnect()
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
    <section className="film on-fill" ref={box} aria-label="Estus Health in slow motion">
      <picture>
        <source media="(max-width: 760px)" srcSet="/clips/film-tall.webp" />
        <img src="/clips/film-wide.webp" alt="" loading="lazy" width="1600" height="900" />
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
          {SCENES.map((s, i) => (
            <div key={s.at} className={i === scene && words ? 'is-on' : undefined}>
              {s.logo && <div className="film-logo"><Wordmark /></div>}
              <p>{s.line}</p>
            </div>
          ))}
        </div>
        <div className="film-foot">
          <button type="button" className="film-play" onClick={toggle} aria-label={playing ? 'Pause the film' : 'Play the film'}>
            {playing ? <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="4.5" height="14" rx="1" /><rect x="11.5" y="3" width="4.5" height="14" rx="1" /></svg> : <PlayIcon size={26} />}
          </button>
          <div className="film-bar">
            {SCENES.map((s, i) => (
              <button key={s.at} type="button" aria-label={`Go to: ${s.line}`} aria-current={i === scene ? 'true' : undefined} onClick={() => jump(i)}><i ref={(el) => { bars.current[i] = el }} /></button>
            ))}
          </div>
          <Btn to="/team" variant="btn--white">Meet the team</Btn>
        </div>
      </div>
    </section>
  )
}
