import { Link } from 'react-router-dom'
import { latestWebinars, ytThumb } from '../lib/webinars'

/* A quiet strip of our newest recorded workshops: small thumbnail, title, one
   line of meta. Used on the home page and the resources hub. It reads from the
   webinar catalogue (src/lib/webinars.js), so adding a webinar there updates
   this automatically. Kept deliberately small so it never competes with the
   main call to action on the page. */
export default function LatestWebinars({ count = 2 }) {
  const items = latestWebinars(count).filter((w) => w.videoId)
  if (!items.length) return null
  return (
    <div className="ruled latest-webinars">
      {items.map((w) => (
        <Link key={w.slug} to={w.path} aria-label={`Watch: ${w.title}`}>
          <span className="latest-thumb">
            <img
              src={ytThumb(w.videoId)}
              alt=""
              loading="lazy"
              width="320" height="180"
              onError={(e) => {
                if (!e.currentTarget.dataset.fallback) {
                  e.currentTarget.dataset.fallback = '1'
                  e.currentTarget.src = ytThumb(w.videoId, 'hqdefault')
                }
              }}
            />
          </span>
          <span className="latest-text">
            <span className="label c-plum">{w.tag} · {w.duration}</span>
            <span className="latest-title">{w.title}</span>
            <span className="small">{w.subtitle}</span>
            <span className="cell-link c-navy">Watch free ▸</span>
          </span>
        </Link>
      ))}
    </div>
  )
}
