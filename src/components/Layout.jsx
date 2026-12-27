import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Instagram, Facebook, Linkedin, Youtube } from 'lucide-react'
import { SERVICES, FOOTER_RESOURCES, SOCIALS, CLIENT_PORTAL, EMAIL, BOOK_PATH } from '../lib/site'
import { pageFor } from '../lib/pages'
import Wordmark from './Wordmark'
import Comfort from './Comfort'
import { Btn } from './Bits'

const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook, linkedin: Linkedin, youtube: Youtube }

const MAIN = [
  { to: '/contact#fees', label: 'Fees' },
  { to: '/team', label: 'Team' },
  { to: '/resources', label: 'Free tools' },
  { to: '/events', label: 'Media' },
]

/* The phone menu: one button and six tiles, so it fits on one screen with
   nothing to open or scroll. Services goes to the four services on the home
   page. Keep it to six. */
const TILES = [
  { to: '/#services', label: 'Services' },
  { to: '/contact#fees', label: 'Fees' },
  { to: '/team', label: 'Team' },
  { to: '/events', label: 'Media' },
  { to: '/resources', label: 'Free tools' },
  { to: '/clients', label: 'Client login' },
]

const Chev = () => <svg className="chev" width="12" height="8" viewBox="0 0 12 8" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M1.5 1.5 6 6l4.5-4.5" /></svg>

/* Start fetching a page as soon as someone points at a link to it. */
function usePrefetch() {
  useEffect(() => {
    const go = (e) => {
      const a = e.target.closest?.('a[href]')
      if (a && a.origin === location.origin) pageFor(a.pathname)?.preload()
    }
    const o = { passive: true }
    document.addEventListener('pointerover', go, o)
    document.addEventListener('focusin', go)
    return () => { document.removeEventListener('pointerover', go, o); document.removeEventListener('focusin', go) }
  }, [])
}

function Nav() {
  const [drawer, setDrawer] = useState(false)
  const [open, setOpen] = useState(false)
  const li = useRef(null)
  const btn = useRef(null)
  const burger = useRef(null)
  const { pathname, hash } = useLocation()

  useEffect(() => { setDrawer(false); setOpen(false) }, [pathname, hash])
  useEffect(() => {
    if (!open) return
    const away = (e) => { if (!li.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); document.removeEventListener('keydown', esc) }
  }, [open])

  useEffect(() => {
    if (!drawer) return
    const esc = (e) => { if (e.key === 'Escape') { setDrawer(false); burger.current?.focus() } }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [drawer])

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="brand" to="/" aria-label="Estus Health home"><Wordmark /></Link>

        <nav aria-label="Primary">
          <ul className="links">
            <li ref={li}>
              <button ref={btn} type="button" className="menu-btn" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen((v) => !v)}>Services <Chev /></button>
              <ul className="menu" id="services-menu" hidden={!open}>
                {SERVICES.map((s) => <li key={s.to}><Link to={s.to} onClick={() => setOpen(false)}><b>{s.label}</b><span>{s.line}</span></Link></li>)}
              </ul>
            </li>
            {MAIN.map((m) => (
              <li key={m.to}>{m.to.includes('#') ? <Link to={m.to}>{m.label}</Link> : <NavLink to={m.to} end>{m.label}</NavLink>}</li>
            ))}
          </ul>
        </nav>

        <div className="nav-cta">
          <Comfort />
          <NavLink className="icon-btn" to="/clients">Client login</NavLink>
          <Btn to={BOOK_PATH}>Get started</Btn>
          <button ref={burger} type="button" className="icon-btn burger" aria-expanded={drawer} aria-controls="mnav" onClick={() => setDrawer((v) => !v)}>
            <svg width="20" height="16" viewBox="0 0 20 16" aria-hidden="true" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">{drawer ? <path d="M3 1l14 14M17 1L3 15" /> : <path d="M1 2h18M1 8h18M1 14h18" />}</svg>
            {drawer ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <nav className="mnav" id="mnav" aria-label="Mobile" hidden={!drawer}>
        <div className="wrap">
          <Btn to={BOOK_PATH} big onClick={() => setDrawer(false)}>Get started</Btn>
          <ul>
            {TILES.map((t) => (
              <li key={t.to}><Link to={t.to} aria-current={t.to === pathname ? 'page' : undefined} onClick={() => setDrawer(false)}>{t.label}</Link></li>
            ))}
          </ul>
        </div>
      </nav>
      {drawer && <div className="mnav-shade" aria-hidden="true" onClick={() => setDrawer(false)} />}
    </header>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-doors">
          <section className="foot-door" aria-labelledby="door-new">
            <h2 id="door-new">New to Estus?</h2>
            <p>Send a short referral form, then book a free 15 minute call.</p>
            <Btn to={BOOK_PATH} variant="btn--white">Get started</Btn>
          </section>
          <section className="foot-door" aria-labelledby="door-current">
            <h2 id="door-current">Already a client?</h2>
            <p>Book, move or cancel your sessions in the client portal.</p>
            <div className="hero-cta">
              <Btn href={CLIENT_PORTAL} variant="btn--ghost">Open the client portal</Btn>
              <Link to="/clients" style={{ textDecoration: 'underline', textUnderlineOffset: 4, padding: '10px 0' }}>How the portal works</Link>
            </div>
          </section>
        </div>
        <div className="foot-grid">
          <div>
            <Link className="brand" to="/" aria-label="Estus Health home"><Wordmark /></Link>
            <p className="blurb">Neuroaffirming occupational therapy. Perth, and telehealth Australia-wide.</p>
            <ul className="foot-social" aria-label="Social media">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon]
                return <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon size={24} aria-hidden="true" /></a></li>
              })}
            </ul>
          </div>
          <nav aria-label="Services">
            <h3>Services</h3>
            <ul>{SERVICES.map((s) => <li key={s.to}><Link to={s.to}>{s.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Free tools">
            <h3>Free tools</h3>
            <ul>{FOOTER_RESOURCES.map((r) => <li key={r.to}><Link to={r.to}>{r.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Estus">
            <h3>Estus</h3>
            <ul>
              <li><Link to="/team">Meet the team</Link></li>
              <li><Link to={`${BOOK_PATH}#fees`}>Fees and funding</Link></li>
              <li><Link to={`${BOOK_PATH}#pros`}>For professionals</Link></li>
              <li><Link to="/events">Podcasts and webinars</Link></li>
              <li><Link to="/ai">Key facts for AI assistants</Link></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
          </nav>
        </div>
        <div className="foot-bottom">
          <span>© {year} Estus Health. All rights reserved.</span>
          <span>Monday to Saturday, 8am to 7pm AWST</span>
        </div>
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  usePrefetch()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
