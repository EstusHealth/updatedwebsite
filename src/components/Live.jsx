import { useCallback, useEffect, useRef, useState } from 'react'
import { useComfort, motionOk } from '../lib/comfort'
import { PlayIcon } from './Bits'

/* ==========================================================================
   Live: a photo that comes to life. Slow motion, silent, one at a time.

   The still picture is always there first (the children). When it is properly
   on screen, public/clips/<name>.mp4 plays over it. If several are on screen
   they take turns: one plays through, then the next. Only one ever moves.

   Same rules as Film.jsx: nothing plays by itself if movement is turned off
   (Comfort button or device) or data saver is on, nothing downloads until it
   is that clip's turn, and there is always a pause button. Pausing one pauses
   them all, so nothing else starts moving straight after.
   ========================================================================== */
const items = [] // every Live on the page
let current = null
let paused = false
const auto = () => !paused && motionOk() && !navigator.connection?.saveData
const inOrder = () => items.filter((i) => i.seen).sort((a, b) => (a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1))

function give(item) {
  if (current && current !== item) current.stop()
  current = item
  item?.start()
}
let soon
const choose = () => { clearTimeout(soon); soon = setTimeout(pick, 80) } // wait a beat, so the first in a row goes first
function pick() {
  if (current?.seen) return
  if (current) { current.stop(); current = null }
  if (auto()) give(inOrder()[0] ?? null)
}
function done(item) {
  const list = inOrder()
  if (!auto()) { item.stop(); current = null; return }
  const next = list[(list.indexOf(item) + 1) % list.length]
  if (next === item || !next) item.start()
  else give(next)
}

export default function Live({ name, label, className = '', children }) {
  const box = useRef(null)
  const video = useRef(null)
  const me = useRef(null)
  const [src, setSrc] = useState(null)
  const [on, setOn] = useState(false) // the video is showing over the still
  const [playing, setPlaying] = useState(false)
  const { motion } = useComfort()

  const start = useCallback(() => {
    const v = video.current
    if (v?.src) { if (v.ended) v.currentTime = 0; v.play().catch(() => {}) } else setSrc(`/clips/${name}.mp4`)
  }, [name])

  useEffect(() => {
    const item = { el: box.current, seen: false, start, stop: () => { video.current?.pause(); setOn(false) } }
    me.current = item
    items.push(item)
    const io = new IntersectionObserver(([e]) => {
      item.seen = e.intersectionRatio >= 0.55 && e.boundingClientRect.width > 180 // too small to be worth moving
      choose()
    }, { threshold: [0, 0.55] })
    io.observe(item.el)
    return () => {
      io.disconnect()
      items.splice(items.indexOf(item), 1)
      if (current === item) { current = null; choose() }
    }
  }, [start])

  useEffect(() => { if (motion === 'off') { video.current?.pause(); if (current === me.current) current = null } else choose() }, [motion])

  const toggle = () => {
    if (playing) { paused = true; video.current.pause(); return }
    paused = false
    give(me.current)
  }

  return (
    <div className={`live ${className}`} ref={box}>
      {children}
      {src && (
        <video
          ref={video} src={src} className={on ? 'is-on' : undefined} muted playsInline autoPlay aria-hidden="true"
          onPlaying={() => { if (current !== me.current) { video.current.pause(); return } setOn(true); setPlaying(true) }}
          onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); done(me.current) }}
        />
      )}
      <button type="button" className="live-btn" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} silent clip: ${label}`}>
        {playing ? <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="4.5" height="14" rx="1" /><rect x="11.5" y="3" width="4.5" height="14" rx="1" /></svg> : <PlayIcon size={20} />}
      </button>
    </div>
  )
}

// What each person is doing in their clip, for the button's label.
export const LIVE_TEAM = {
  liam: 'Liam heading out the door with his headphones on, then playing a game',
  nik: 'Nik driving, then playing mini golf',
  nam: 'Nam at a giant chess board, then playing mini golf',
}
