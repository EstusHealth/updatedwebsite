import { Link } from 'react-router-dom'
import { CAPACITY, BOOK_PATH } from '../lib/site'
import { FUNDING, RATE, TEAM, PORTRAIT_MAX } from '../lib/facts'
import Live, { LIVE_TEAM } from './Live'

/* Small shared building blocks used across the site. */

// Smart link: internal paths use <Link>, external (http / mailto) use <a>.
export function Btn({ to, href, children, variant = '', big, external, ...rest }) {
  const cls = `btn${variant ? ' ' + variant : ''}${big ? ' btn--big' : ''}`
  if (to) return <Link className={cls} to={to} {...rest}>{children}</Link>
  const ext = external || (href && /^https?:/.test(href))
  return (
    <a className={cls} href={href} {...(ext ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>
      {children}
    </a>
  )
}

// Standard page opening. `photo` is { src, alt, w, h } for the right-hand side.
// Add `live: { name, label }` to it and the photo moves (see Live.jsx).
export function PageHero({ title, accent, sub, sub2, badge, photo, children }) {
  const pic = photo && <img className="photo" src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} style={photo.style} />
  const copy = (
    <div>
      {badge && <span className="badge badge--mauve" style={{ marginBottom: 18 }}>{badge}</span>}
      <h1 id="page-title">{title}{accent && ` ${accent}`}</h1>
      {sub && <p className="sub" style={{ marginTop: 24 }}>{sub}</p>}
      {sub2 && <p className="sub sub--second" style={{ marginTop: 16 }}>{sub2}</p>}
      {children && <div className="hero-cta">{children}</div>}
    </div>
  )
  return (
    <section className="hero hero--page" aria-labelledby="page-title">
      <div className="wrap">
        {photo ? (
          <div className="hero-split" style={{ alignItems: 'center' }}>
            {copy}
            {photo.live ? <Live {...photo.live}>{pic}</Live> : pic}
          </div>
        ) : copy}
      </div>
    </section>
  )
}

export function SecIntro({ title, id, children }) {
  return (
    <div className="sec-intro">
      <h2 className="sec-head" id={id}>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </div>
  )
}

// The closing call to action, reused at the foot of most pages.
export function CTABand({ title, body, buttons, note }) {
  return (
    <section className="cta" aria-labelledby="cta-title" style={{ paddingTop: 88 }}>
      <div className="wrap">
        <div className="cta-box">
          <div>
            <h2 id="cta-title">{title}</h2>
            {body && <p>{body}</p>}
            {note && <p className="cta-note">{note}</p>}
          </div>
          <div className="hero-cta">{buttons}</div>
        </div>
      </div>
    </section>
  )
}

// Current intake capacity. Copy lives in lib/site.js.
export function CapacityNotice({ compact, style }) {
  return (
    <div className="callout callout--notice" style={style}>
      <h2 className="capacity-head" style={{ marginTop: 0 }}>{CAPACITY.heading}</h2>
      <p className="capacity-body">{CAPACITY.body}</p>
      {!compact && <p style={{ margin: '18px 0 0' }}><Btn to={BOOK_PATH}>{CAPACITY.cta}</Btn></p>}
    </div>
  )
}

// The site-wide primary action: start a referral, then book the free call.
export function BookButton({ children = 'Get started', big, variant }) {
  return <Btn to={BOOK_PATH} big={big} variant={variant}>{children}</Btn>
}
export const ReferralButton = BookButton

export function PlayIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: 3 }}>
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

export function Yes() {
  return <svg role="img" aria-label="Yes" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
}
export function No() {
  return <svg role="img" aria-label="No" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--mauve)" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
}

export function Ticks({ items }) {
  return (
    <ul className="rows">
      {items.map((t) => <li key={t} className="tick"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg><span>{t}</span></li>)}
    </ul>
  )
}

/* The words say yes or no as well as the icon: AI and search engines read
   text, not icons. */
export function FundingList() {
  return (
    <ul className="rows">
      {FUNDING.map((f) => <li key={f.label} className="tick">{f.yes ? <Yes /> : <No />}<span>{f.label}{!f.yes && ': not accepted'}</span></li>)}
    </ul>
  )
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}<span className="plus" aria-hidden="true" /></summary>
          <div className="ans">{f.a}</div>
        </details>
      ))}
    </div>
  )
}

export function Portrait({ id, name, sizes = '(max-width: 680px) 120px, 400px', eager }) {
  return (
    <img
      src={`/img/${id}-${PORTRAIT_MAX[id]}.webp`}
      srcSet={`/img/${id}-360.webp 360w, /img/${id}-${PORTRAIT_MAX[id]}.webp ${PORTRAIT_MAX[id]}w`}
      sizes={sizes} alt={`Portrait of ${name}`} width="400" height="500" loading={eager ? 'eager' : 'lazy'}
    />
  )
}

// The headshot, which comes to life when it is on screen.
export function LivePortrait(props) {
  return <Live name={`${props.id}-live`} label={LIVE_TEAM[props.id]}><Portrait {...props} /></Live>
}

export function Crew({ heading = 'h3' }) {
  const H = heading
  return (
    <ul className="crew">
      {TEAM.map((t) => (
        <li key={t.id}>
          <Live name={`${t.id}-live`} label={LIVE_TEAM[t.id]}>
            <Link to={`/team#${t.id}`} tabIndex={-1} aria-hidden="true"><Portrait id={t.id} name={t.name} /></Link>
          </Live>
          <div>
            <H><Link to={`/team#${t.id}`}>{t.name}</Link></H>
            <span className="role">{t.who}</span>
            <p>{t.blurb}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function TeamPhoto({ eager }) {
  return (
    <img className="crew-photo" src="/img/team-1100.webp" srcSet="/img/team-640.webp 640w, /img/team-1100.webp 1100w, /img/team-1800.webp 1800w" sizes="(max-width: 1000px) 94vw, 640px"
      alt="Liam, Nam and Nik standing together at an axe throwing venue. Liam and Nik are wearing Estus shirts." width="1100" height="689" loading={eager ? 'eager' : 'lazy'} />
  )
}

export function FactBand() {
  return (
    <section className="facts" aria-label="Key facts">
      <div className="wrap">
        <dl>
          <div><dt>Cost</dt><dd>{RATE} an hour<span>The first call is free</span></dd></div>
          <div><dt>Funding</dt><dd>NDIS or private<span>Self-managed or plan-managed</span></dd></div>
          <div><dt>Referral</dt><dd>Refer yourself<span>No GP referral needed</span></dd></div>
          <div><dt>Where</dt><dd>From home<span>Telehealth Australia-wide, camera optional</span></dd></div>
        </dl>
      </div>
    </section>
  )
}
