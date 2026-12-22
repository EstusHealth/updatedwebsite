import { Link } from 'react-router-dom'
import SEO, { breadcrumb } from '../components/SEO'
import { Btn, CTABand, Faq, SecIntro, Ticks } from '../components/Bits'
import { CLIENT_PORTAL, EMAIL, BOOK_PATH } from '../lib/site'

/*
  For current clients: how to use the PracSuite client portal to book,
  reschedule and cancel without messaging the team. Matches PracSuite's
  Login Portal features (view upcoming, book, reschedule, cancel, shared
  family bookings). The notice window is set in PracSuite, so the copy
  points to it rather than stating a number.
*/
const ACTIONS = [
  { id: 'book', h: 'Book a session', steps: ['Sign in to the client portal.', 'Choose Book Appointment.', 'Pick your OT, a session type and a time.', 'Confirm. It goes straight into the calendar.'] },
  { id: 'move', h: 'Move a session', steps: ['Sign in and open your upcoming appointments.', 'Choose the session you want to move.', 'Choose Reschedule and pick a new time.', 'Confirm. Your old time is released.'] },
  { id: 'cancel', h: 'Cancel a session', steps: ['Sign in and open your upcoming appointments.', 'Choose the session.', 'Choose Cancel and confirm.', 'Want another time? Book a new one straight away.'] },
]

const SETUP = [
  { h: 'Open the portal', p: 'Use the button on this page. Save it to your phone home screen if that helps.' },
  { h: 'Register once', p: 'Use the same email address you gave us, so your appointments link to you.' },
  { h: 'Check your email', p: 'PracSuite sends a link to confirm your email and create a password.' },
  { h: "You're in", p: 'Sign in any time to see what is coming up, and book, move or cancel.' },
]

const FAQ = [
  { q: 'Can I cancel or move a session at short notice?', a: 'The portal lets you change sessions up to our notice cut-off. Inside that window the option is not shown, so email us and we will sort it out with you.' },
  { q: 'I book for my child. How does that work?', a: 'Email us once and we will link your family in PracSuite. After that, when you book, the portal asks who the appointment is for and you can pick your child. You will see their sessions alongside yours.' },
  { q: "I can't see any times that suit.", a: 'The portal only shows open times. Email us and we will look at what else we can do, including the waitlist.' },
  { q: 'Can I see a different OT?', a: 'Usually yes. Email us first so we can hand over properly. Then you can book with them in the portal.' },
  { q: "I can't sign in.", a: `Check you are using the email address we have on file. Still stuck? Email ${EMAIL} and we will fix it.` },
  { q: 'Do I have to use the portal?', a: 'No. It is there so you never have to call or text if you would rather not. Email still works for everything.' },
]

export default function Clients() {
  return (
    <>
      <SEO
        title="Client Portal: Book, Move or Cancel | Estus Health"
        description="Current Estus Health clients can book, reschedule and cancel sessions themselves in the PracSuite client portal, any time, without calling or texting."
        path="/clients"
        schema={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Client portal', path: '/clients' }])}
      />

      <section className="hero hero--page" aria-labelledby="page-title">
        <div className="wrap hero-split">
          <div>
            <h1 id="page-title">Your sessions, your way.</h1>
            <p className="sub" style={{ marginTop: 24 }}>Book, move or cancel your own sessions, day or night. No calls, no texts, no waiting on us.</p>
            <div className="hero-cta">
              <Btn href={CLIENT_PORTAL} big>Open the client portal</Btn>
              <Btn href="#setup" variant="btn--ghost" big>First time here</Btn>
            </div>
            <p style={{ margin: '20px 0 0' }}>Not a client yet? <Link className="text-link" to={BOOK_PATH}>Start here</Link></p>
          </div>
          <div className="book">
            <h2>In the portal you can</h2>
            <div style={{ marginTop: 14 }}><Ticks items={['See your upcoming sessions', 'Book a new session', 'Move a session to another time', 'Cancel a session', "Book for your child, once we've linked you"]} /></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-title">
        <div className="wrap">
          <SecIntro title="Book, move or cancel" id="how-title">A few taps each. Button names can differ slightly on your device.</SecIntro>
          <div className="grid grid-3" style={{ gap: '40px 48px' }}>
            {ACTIONS.map((a) => (
              <div key={a.id} id={a.id} className="jump-target prose">
                <h3 style={{ margin: '0 0 14px', fontSize: '1.625rem' }}>{a.h}</h3>
                <ol style={{ margin: 0 }}>{a.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="setup" className="tint-section jump-target" aria-labelledby="setup-title">
        <div className="wrap">
          <SecIntro title="Set up your login, once" id="setup-title" />
          <ol className="seq">{SETUP.map((s) => <li key={s.h}><h3>{s.h}</h3><p>{s.p}</p></li>)}</ol>
        </div>
      </section>

      <section aria-labelledby="family-title">
        <div className="wrap hero-split" style={{ alignItems: 'center' }}>
          <div>
            <h2 className="sec-head" id="family-title">Booking for your child</h2>
            <p style={{ margin: '18px 0 0' }}>Your child doesn't need their own login. Email us once and we'll link your family. After that, the portal asks who each session is for, and you'll see everyone's sessions in one place.</p>
          </div>
          <div>
            <Btn href={`mailto:${EMAIL}?subject=Please%20link%20my%20family%20in%20the%20portal`} variant="btn--ghost" big>Ask us to link your family</Btn>
            <p className="small" style={{ margin: '14px 0 0' }}>Or email {EMAIL} with your name and your child's name.</p>
          </div>
        </div>
      </section>

      <section className="tint-teal" aria-labelledby="faq-title">
        <div className="wrap wrap--narrow">
          <SecIntro title="Good to know" id="faq-title" />
          <Faq items={FAQ} />
        </div>
      </section>

      <CTABand title="The portal is open 24/7." body="Email us any time for anything it can't do."
        buttons={<><Btn href={CLIENT_PORTAL} big>Open the client portal</Btn><Btn href={`mailto:${EMAIL}`} variant="btn--ghost" big>Email us</Btn></>} />
    </>
  )
}
