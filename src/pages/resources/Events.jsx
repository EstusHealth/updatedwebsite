import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import SEO, { breadcrumb, videoObject } from '../../components/SEO'
import { CTABand, Btn, SecIntro, PlayIcon } from '../../components/Bits'
import Theatre from '../../components/Theatre'
import { PODCASTS, INSTAGRAM, SOCIALS } from '../../lib/site'
import { WEBINARS } from '../../lib/webinars'
import { EPISODES } from '../../lib/episodes'
import { REELS } from '../../lib/reels'
import { CHAPTERS, toSeconds } from '../../lib/chapters'

/* ==========================================================================
   The media page: every podcast episode and webinar in one place.

   Nothing to edit here to add a video. Episodes come from lib/episodes.js,
   webinars from lib/webinars.js, and the search and index from
   lib/chapters.js. A link such as /events?watch=ep-14&t=460 opens that video
   at that moment, so shorts and emails can point straight at it.
   ========================================================================== */
const EVENTBRITE = 'https://www.eventbrite.com.au/o/estus-health'
const YOUTUBE = SOCIALS.find((s) => s.icon === 'youtube').href

const webinars = WEBINARS.map((w) => ({
  ...w, kind: 'Webinar', guest: w.presenter.replace('&', 'and'), mins: Math.round(w.secs / 60), img: w.still, page: w.path,
}))
const episodes = EPISODES.map((e) => ({
  ...e, kind: `Podcast, episode ${Number(e.ep)}`, img: `/img/episode-${e.ep}-720.webp`,
}))
const ALL = [...webinars, ...episodes]
const HOURS = Math.round(ALL.reduce((n, v) => n + v.secs, 0) / 3600)

const WHO = [
  { id: 'all', label: 'Everything' },
  { id: 'families', label: 'For clients and families' },
  { id: 'pros', label: 'For health professionals' },
]
const TOPICS = ['Sleep', 'Burnout', 'Boundaries', 'Parents', 'Kids', 'Minecraft', 'Leadership', 'Referrals', 'AI']

/* Search. Each word has to start a word in the text, so "sleep" finds "sleeper"
   but "ai" does not find "said". Plurals match too. */
const stem = (w) => (w.length > 4 ? w.replace(/(ies|y|s)$/, '') : w)
const clean = (t) => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ')
function find(q) {
  const words = clean(q).split(' ').filter(Boolean)
  if (!words.length) return null
  const hit = (text) => {
    const all = clean(text).split(' ')
    return words.every((w) => all.some((a) => (w.length < 3 ? a === w : a.startsWith(stem(w)))))
  }
  const out = []
  for (const v of ALL) {
    if (hit(`${v.title} ${v.guest} ${v.line}`)) out.push({ v, t: null, label: v.title })
    for (const [t, label] of CHAPTERS[v.videoId] ?? []) if (hit(label)) out.push({ v, t, label })
  }
  return out
}

function Card({ v, onPlay }) {
  return (
    <li className="mcard">
      <div className="mcard-pic">
        <img src={v.img} alt="" loading="lazy" width="720" height="405" />
        <span className="mcard-play"><PlayIcon size={26} /></span>
      </div>
      <div>
        <h3><button type="button" onClick={() => onPlay(v)}><span className="sr">Play </span>{v.title}</button></h3>
        <p className="mcard-who">{v.guest}, <span style={{ whiteSpace: 'nowrap' }}>{v.mins} min</span></p>
        <p className="mcard-line">{v.line}</p>
        {v.page && <Link className="text-link" to={v.page}><span className="sr">{v.title}: </span>{v.talk || v.ep ? 'Read the main ideas' : 'Notes and tools'}</Link>}
      </div>
    </li>
  )
}

function Results({ found, q, onPlay }) {
  const [more, setMore] = useState(false)
  useEffect(() => setMore(false), [q])
  const shown = more ? found : found.slice(0, 8)
  return (
    <div className="finds">
      <p role="status">{found.length ? `${found.length} ${found.length === 1 ? 'match' : 'matches'} for "${q.trim()}". Tap one to play from there.` : `Nothing for "${q.trim()}" yet. Try one word, like sleep or parents.`}</p>
      {found.length > 0 && (
        <ul>
          {shown.map(({ v, t, label }) => (
            <li key={`${v.slug}${t}`}>
              <button type="button" onClick={() => onPlay(v, t ? toSeconds(t) : 0)}>
                <img src={v.img} alt="" loading="lazy" width="720" height="405" />
                <span><b>{label}</b><span>{t ? `${v.title}, at ${t}` : `Whole video, ${v.mins} min`}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {found.length > shown.length && <button type="button" className="finds-more" onClick={() => setMore(true)}>Show all {found.length}</button>}
    </div>
  )
}

export default function Events() {
  const [q, setQ] = useState('')
  const [who, setWho] = useState('all')
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const found = useMemo(() => find(q), [q])

  const open = ALL.find((v) => v.slug === params.get('watch'))
  const start = Math.max(0, parseInt(params.get('t'), 10) || 0)

  const go = (v, t, opts) => setParams({ watch: v.slug, ...(t ? { t: String(t) } : {}) }, { preventScrollReset: true, ...opts })
  // The first play adds a step to the browser history, so Back closes the video.
  const play = (v, t = 0) => go(v, t, { state: { opened: true } })
  const close = () => {
    if (location.state?.opened) navigate(-1)
    else setParams({}, { replace: true })
  }

  const mine = (v) => who === 'all' || v.who.includes(who)
  const pods = episodes.filter(mine)
  const webs = webinars.filter(mine)

  return (
    <>
      <SEO
        title="Podcasts and Webinars, Free to Watch | Estus Health"
        description="Every Estus Health podcast episode and webinar in one place. Search by topic, from sleep and burnout to gaming, and jump to the part you need."
        path="/events"
        schema={[
          breadcrumb([{ name: 'Home', path: '/' }, { name: 'Podcasts and webinars', path: '/events' }]),
          ...webinars.map(videoObject),
          ...episodes.map((e) => videoObject({ ...e, blurb: `${e.line} With ${e.guest}.`, duration: `${e.mins} min` })),
        ]}
      />

      <section className="lib-hero on-fill" aria-labelledby="page-title">
        <div className="lib-wall" aria-hidden="true">
          {[episodes[1], webinars[0], episodes[3], webinars[2], episodes[5], webinars[1], episodes[4], episodes[2], episodes[6]].map((v) => <img key={v.slug} src={v.img} alt="" loading="lazy" width="720" height="405" />)}
        </div>
        <div className="wrap">
          <h1 id="page-title">Podcasts and webinars you can search.</h1>
          <p className="lib-sub">{ALL.length} videos, about {HOURS} hours, all free. Search a topic and play from that moment.</p>
          <form role="search" onSubmit={(e) => { e.preventDefault(); document.activeElement?.blur() }}>
            <label className="sr" htmlFor="lib-q">Search every episode and webinar</label>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>
            <input id="lib-q" type="search" autoComplete="off" enterKeyHint="search" placeholder="Try sleep, parents or NDIS" value={q} onChange={(e) => setQ(e.target.value)} />
          </form>
          <div className="lib-topics" role="group" aria-label="Popular topics">
            {TOPICS.map((t) => <button key={t} type="button" aria-pressed={q === t} onClick={() => setQ(q === t ? '' : t)}>{t}</button>)}
          </div>
          {found && <Results found={found} q={q} onPlay={play} />}
        </div>
      </section>

      <div className="lib-filter">
        <div className="wrap">
          <div role="group" aria-label="Who is it for?">
            {WHO.map((w) => <button key={w.id} type="button" aria-pressed={who === w.id} onClick={() => setWho(w.id)}>{w.label}</button>)}
          </div>
        </div>
      </div>

      <section className="lib-shelf" aria-labelledby="pod-title">
        <div className="wrap">
          <div className="lib-head">
            <div>
              <h2 className="sec-head" id="pod-title">The podcast</h2>
              <p className="lead">{PODCASTS.performanceLab.name}. Liam talks with people doing the work.</p>
            </div>
            <Btn href={PODCASTS.performanceLab.url} variant="btn--ghost">Listen on Spotify</Btn>
          </div>
          <ul className="mgrid mgrid--4">{pods.map((v) => <Card key={v.slug} v={v} onPlay={play} />)}</ul>
        </div>
      </section>

      <section className="lib-shelf tint-section" aria-labelledby="web-title">
        <div className="wrap">
          <div className="lib-head">
            <div>
              <h2 className="sec-head" id="web-title">Webinars</h2>
              <p className="lead">Full recordings of our free workshops.</p>
            </div>
            <Btn href={EVENTBRITE} variant="btn--ghost">See upcoming events</Btn>
          </div>
          <ul className="mgrid">{webs.map((v) => <Card key={v.slug} v={v} onPlay={play} />)}</ul>
        </div>
      </section>

      <section className="lib-shelf band" aria-labelledby="ig-title">
        <div className="wrap">
          <div className="lib-head">
            <div>
              <h2 className="sec-head" id="ig-title">On Instagram</h2>
              <p className="lead">Short, relatable videos from the team. @{INSTAGRAM.split('/')[3]}</p>
            </div>
            <Btn href={INSTAGRAM} variant="btn--white">Follow us</Btn>
          </div>
          <ul className="reels">
            {REELS.map((r) => (
              <li key={r.id}>
                <a href={`https://www.instagram.com/reel/${r.id}/`} target="_blank" rel="noopener">
                  <img src={`/img/reel-${r.img}.webp`} alt={`Watch on Instagram: ${r.text}`} loading="lazy" width="480" height="853" />
                  <span className="mcard-play"><PlayIcon size={24} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="index-title">
        <div className="wrap lib-index">
          <SecIntro title="The index" id="index-title">Everything we cover, and when. Open a video and pick a part.</SecIntro>
          <div>
            {ALL.map((v) => (
              <details key={v.slug}>
                <summary><b>{v.title}</b><span>{v.guest}</span><span className="plus" aria-hidden="true" /></summary>
                <ol>
                  {CHAPTERS[v.videoId].map(([t, label]) => <li key={t}><button type="button" onClick={() => play(v, toSeconds(t))}><span>{t}</span>{label}</button></li>)}
                </ol>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="tint-plum" aria-labelledby="more-title">
        <div className="wrap">
          <SecIntro title="More from the team" id="more-title" />
          <div className="grid grid-3 lib-more">
            <div>
              <h3>{PODCASTS.otAndYap.name}</h3>
              <p>Nik's podcast. Honest, curious chats about OT and neurodivergence. Less lecture, more yap.</p>
              <Btn href={PODCASTS.otAndYap.url}>Listen on Spotify</Btn>
            </div>
            <div>
              <h3>Journal Club</h3>
              <p>Every week on Instagram. Read the prompt, then work through your own open loops.</p>
              <Btn to="/resources/open-loops">Try Open Loops</Btn>
            </div>
            <div>
              <h3>Shorts and new episodes</h3>
              <p>New videos go up on YouTube first. Subscribe and they come to you.</p>
              <Btn href={YOUTUBE}>Subscribe on YouTube</Btn>
            </div>
          </div>
        </div>
      </section>

      <CTABand title="Want support, not just resources?" body="Send a 5 minute form, then have a free 15 minute call with one of our OTs."
        buttons={<Btn to="/contact" big>Get started</Btn>} />

      {open && <Theatre key={open.slug} video={open} start={start} onPart={(t) => go(open, t, { replace: true, state: location.state })} onClose={close} />}
    </>
  )
}
