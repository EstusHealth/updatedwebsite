import { Link } from 'react-router-dom'
import { latestWebinars } from '../lib/webinars'
import { PlayIcon } from './Bits'

/* Newest recorded workshops, from src/lib/webinars.js. Stills are hosted here,
   so nothing loads from YouTube until someone opens a recording. */
export function Thumb({ w }) {
  return (
    <span className="thumb">
      <img src={w.still} alt="" loading="lazy" width="960" height="540" />
      <span className="play-badge"><PlayIcon size={30} /></span>
    </span>
  )
}

export default function LatestWebinars({ count = 2, heading: H = 'h3' }) {
  const items = latestWebinars(count).filter((w) => w.videoId)
  if (!items.length) return null
  return (
    <div className="watch">
      {items.map((w) => (
        <Link key={w.slug} to={w.path}>
          <Thumb w={w} />
          <H>{w.title}</H>
          <p>{w.subtitle}. {w.duration.replace('~', 'About ')}.</p>
        </Link>
      ))}
    </div>
  )
}
