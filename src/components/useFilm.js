import { useCallback, useEffect, useRef, useState } from 'react'
import { useComfort, motionOk } from '../lib/comfort'

/* ==========================================================================
   How a hero film behaves. Used by Film.jsx (home) and DrivingHero.jsx.

   The still shows first. The film only downloads once the page has finished
   loading and it is on screen. It never plays by itself if someone has turned
   movement off (Comfort button or their device) or has data saver on. There is
   always a pause button. Each scene has a bar that fills as it plays.

   scenes: [{ at: seconds, name }]. end: where the last one stops.
   files: { wide, tall }. Leave tall out to use one file everywhere.
   ========================================================================== */
export default function useFilm({ scenes, end, files }) {
  const endOf = (i) => scenes[i + 1]?.at ?? end
  const sceneAt = (t) => { let i = scenes.length - 1; while (i > 0 && t < scenes[i].at) i--; return i }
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
    setSrc((s) => s ?? (files.tall && window.matchMedia('(max-width: 760px)').matches ? files.tall : files.wide))
  }, [files])

  // Keep the timeline in step with the picture.
  const sync = useCallback(() => {
    const t = video.current?.currentTime ?? 0
    const i = sceneAt(t)
    setScene(i)
    bars.current.forEach((b, k) => b?.style.setProperty('--done', Math.max(0, Math.min(1, (t - scenes[k].at) / (endOf(k) - scenes[k].at)))))
  }, [scenes, end])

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
    const go = () => { video.current.currentTime = scenes[i].at + 0.8; sync() }
    if (video.current?.readyState) go()
    else setTimeout(() => video.current?.addEventListener('loadedmetadata', go, { once: true }))
  }

  const videoProps = {
    ref: video, src, className: seen ? 'is-on' : undefined, muted: true, loop: true, playsInline: true, 'aria-hidden': 'true',
    autoPlay: !stopped.current,
    onPlaying: () => { setSeen(true); setPlaying(true) },
    onPause: () => { setPlaying(false); sync() },
    onSeeked: () => { setSeen(true); sync() },
  }

  return { box, bars, src, playing, scene, toggle, jump, videoProps }
}
