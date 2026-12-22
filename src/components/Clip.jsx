import { useEffect, useRef } from 'react'
import { PlayIcon } from './Bits'

/* Real Estus footage from public/clips. Nothing moves until it is pressed:
   an autoplaying wall of video is exactly the sort of room we would change.
   (The one film on the home page is the exception: see Film.jsx for its rules.)
   Each clip is a <name>.mp4 (silent) and a <name>.webp still. */
export function ClipVideo({ name, playing }) {
  const ref = useRef(null)
  useEffect(() => { if (playing) ref.current?.play?.().catch(() => {}) }, [playing])
  return (
    <>
      <img src={`/clips/${name}.webp`} alt="" loading="lazy" width="540" height="720" />
      {playing && <video ref={ref} src={`/clips/${name}.mp4`} muted loop playsInline aria-hidden="true" />}
    </>
  )
}

export default function Clip({ name, label, playing, onToggle }) {
  return (
    <button type="button" className="clip" aria-pressed={playing} aria-label={`${playing ? 'Stop' : 'Play'} silent clip: ${label}`} onClick={onToggle}>
      <ClipVideo name={name} playing={playing} />
      <span className="pp" aria-hidden="true">
        {playing ? <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="3" width="4.5" height="14" rx="1" /><rect x="11.5" y="3" width="4.5" height="14" rx="1" /></svg> : <PlayIcon size={26} />}
      </span>
    </button>
  )
}
