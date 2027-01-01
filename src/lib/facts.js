/* ==========================================================================
   Practice facts shown on more than one page: fee, funding, team, FAQ and
   Small Hinges. Change them here and every page follows, including /ai.
   ========================================================================== */
export const RATE = '$193.99'
export const RATE_NUMBER = 193.99

export const FUNDING = [
  { label: 'NDIS self-managed', yes: true },
  { label: 'NDIS plan-managed', yes: true },
  { label: 'Private, pay as you go', yes: true },
  { label: 'NDIS agency-managed', yes: false },
  { label: 'Medicare plans', yes: false },
]

export const TEAM = [
  { id: 'nik', name: 'Nik Peshwani', who: 'Assessments and ongoing therapy', blurb: 'Helps with getting started, sleep and late diagnosis. Tries it on himself first.', img: '/img/nik' },
  { id: 'nam', name: 'Nam Lang', who: 'Ongoing therapy', blurb: 'Works through the anime, games and stories people already love.', img: '/img/nam' },
  { id: 'liam', name: 'Liam Fagan', who: 'Founder and clinical supervisor', blurb: 'Runs Estus and supervises the team. Came to OT from accounting and libraries.', img: '/img/liam' },
]
// Staff retention. Shown on the home page, the team page and the AI page.
// Check it is still true whenever someone joins or leaves, and each new year.
export const STAY = {
  head: 'Our OTs stay.',
  short: 'Every OT who has joined Estus is still here.',
  dates: 'Liam founded Estus in May 2025. Nam joined that same month as a founding OT, and Nik joined in September 2025. All three are here for 2027.',
}
// Largest size available for each portrait, for srcset.
export const PORTRAIT_MAX = { nik: 564, nam: 589, liam: 720 }

export const FAQ = [
  { q: 'Why a form before the call?', a: 'So the OT you talk to already knows a bit about you. The 15 minutes is spent on you and your goals, not on paperwork. It takes about 5 minutes, and we email you a booking link as soon as you submit.' },
  { q: 'Do I need a GP referral?', a: 'No. You can refer yourself or a family member. Reports from a GP or other professional help, but they are optional.' },
  { q: 'How much does it cost?', a: `Occupational therapy is ${RATE} per hour, in line with the NDIS price guide. Private clients pay the same rate. The welcome call is free.` },
  { q: 'Are you taking new clients?', a: 'Yes, in limited numbers. Bookings are open for ongoing therapy over the summer school holidays and Term 1 2027, offered in the order people get in touch. We will give you a start date on the call.' },
  { q: 'Who will I see?', a: 'It depends on what you need, not your age. Assessments and reports are with Nik. Ongoing therapy is with Nik or Nam, whoever suits your times. Driving assessments with Liam are coming soon.' },
  { q: 'What happens on the welcome call?', a: '15 minutes. We ask what is going on and what you would like to change, explain how we work and our fees, and answer your questions. Then you decide.' },
  { q: 'Do I need my camera on?', a: 'No. Camera off is fine, for the call and for sessions.' },
  { q: 'Phone calls are hard for me. Can we do this another way?', a: 'Yes. Say so in the referral form or the booking notes, or email us. We can use text, email or chat, and we will stick to it.' },
  { q: 'Do you work with PDA profiles?', a: 'Yes. We keep demands low, offer choices and adjust how sessions run so they feel safe.' },
  { q: 'Is it all telehealth?', a: 'Most therapy is by telehealth, Australia-wide. Driving assessments are coming soon and will be in person in Perth.' },
  { q: 'What if we are not the right fit?', a: 'We will say so honestly and help you find someone who is.' },
]

/* Small Hinges: six single-session OT hinges. Each hinge is one session.
   People pick one, a few or all six, so a program is 1 to 6 sessions. */
export const HINGES = [
  { id: 'sleep', h: 'Sleep', p: 'A wind-down that suits your brain and a sleep window you can actually keep.', out: 'A wind-down routine and a set bedtime window' },
  { id: 'morning', h: 'Mornings', p: 'Up and out the door without burning your energy before the day starts.', out: 'A morning sequence with the decisions taken out' },
  { id: 'energy', h: 'Energy', p: 'Spend energy on purpose, with rest built in rather than earned.', out: 'A weekly energy budget' },
  { id: 'load', h: 'Mental load', p: 'Fewer things held in your head, so the important ones get done.', out: 'One place for everything, and a way to empty your head' },
  { id: 'transitions', h: 'Transitions', p: 'Easier switches between tasks, places and parts of the day.', out: 'A switch routine for your hardest change of the day' },
  { id: 'shutdown', h: 'Shutdown', p: 'A clear end to the work day, so your brain can clock off.', out: 'A five minute end-of-day ritual' },
]
