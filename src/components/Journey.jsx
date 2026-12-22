/* The new-client journey. `current` marks where the person is now. Shown on
   the home page, /contact (step 1) and /book-your-call (step 3). */
export const JOURNEY = [
  { when: 'About 5 minutes', h: 'Send the referral form', p: "Who it's for, how you'll fund it, and what you'd like to change." },
  { when: 'Straight away', h: 'Get your booking link', p: 'We email it as soon as you submit. Check your spam if it is not there in 10 minutes.' },
  { when: 'When it suits you', h: 'Book your free call', p: 'Assessments are with Nik. Ongoing therapy is with Nik or Nam, whoever suits your times.' },
  { when: 'Free, 15 minutes', h: 'Talk, then decide', p: 'Video or phone, camera optional. If you want to go ahead, we book your first session.' },
]

export default function Journey({ current = 0 }) {
  return (
    <ol className="seq">
      {JOURNEY.map((s, i) => {
        const n = i + 1
        const state = current && (n < current ? 'done' : n === current ? 'now' : '')
        return (
          <li key={s.h} className={state ? `is-${state}` : undefined} aria-current={state === 'now' ? 'step' : undefined}>
            {state === 'now' && <span className="badge badge--mauve here">You are here</span>}
            <h3>{s.h}</h3>
            <span className="when">{s.when}</span>
            <p>{s.p}</p>
          </li>
        )
      })}
    </ol>
  )
}
