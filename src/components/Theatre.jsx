import { useEffect, useRef } from 'react'
import { Btn } from './Bits'
import { CHAPTERS, toSeconds } from '../lib/chapters'

/* ==========================================================================
   The player on the media page. Opens over the page, so you keep your place
   in the list. Pick a part on the right and it plays from there.
   The browser's own <dialog> handles focus, the Escape key and screen readers.
   ========================================================================== */
export default function Theatre({ video, start, onPart, onClose }) {
  const box = useRef(null)
  const chapters = CHAPTERS[video.videoId] ?? []
  const now = chapters.findLast?.(([t]) => toSeconds(t) <= start)?.[0]

  useEffect(() => { if (!box.current.open) box.current.showModal() }, [])

  // Bring the part that is playing into view in the list, without moving the page.
  useEffect(() => {
    const list = box.current.querySelector('.theatre-parts ol')
    const on = list?.querySelector('[aria-current]')
    if (on && list.scrollHeight > list.clientHeight) list.scrollTop = on.offsetTop - list.offsetTop - 60
  }, [start, video])

  const close = () => box.current.close()

  return (
    <dialog className="theatre" ref={box} aria-labelledby="theatre-title" onClose={onClose} onClick={(e) => { if (e.target === box.current) close() }}>
      <div className="theatre-in">
        <div className="theatre-top">
          <p>{video.kind}</p>
          <button type="button" onClick={close}>Close <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
        </div>
        <div className="theatre-main">
          <iframe
            key={`${video.videoId}-${start}`} src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0${start ? `&start=${start}` : ''}`}
            title={`${video.title}, with ${video.guest}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          />
          <div className="theatre-words">
            <h2 id="theatre-title">{video.title}</h2>
            <p>{video.line}</p>
            <p className="theatre-meta">With {video.guest}. {video.mins} minutes.</p>
            <div className="hero-cta">
              {video.page && <Btn to={video.page}>{video.talk || video.ep ? 'Read the main ideas' : 'Open the notes and tools'}</Btn>}
              <Btn href={`https://www.youtube.com/watch?v=${video.videoId}`} variant="btn--ghost">Watch on YouTube</Btn>
            </div>
          </div>
        </div>
        <div className="theatre-parts">
          <h3>Jump to a part</h3>
          <ol>
            {chapters.map(([t, label]) => (
              <li key={t}><button type="button" aria-current={t === now ? 'true' : undefined} onClick={() => onPart(toSeconds(t))}><span>{t}</span>{label}</button></li>
            ))}
          </ol>
        </div>
      </div>
    </dialog>
  )
}
