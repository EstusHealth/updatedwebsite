import TalkPage from '../../components/TalkPage'

export default function BuildingAnOTPractice() {
  return <TalkPage slug="ep-15" talk={TALK} />
}

const TALK = {
  pros: true,
  h1: 'How to build an OT practice that lasts, from an OT who closed hers',
  seoTitle: 'Building an OT practice that lasts | Estus Health',
  description: 'What Alyce Svensk learned growing a 20 person OT practice and closing it: honest referrals, parent coaching, fixed costs and looking after yourself.',
  short: [
    'Start with what the person needs, not what the funding allows. Be honest when you are not the right fit. And know what every kindness in your business costs.',
    'Heart is why most of us start a practice. It needs numbers next to it to survive.',
  ],
  ideas: [
    { h: "Saying \"I can't help you\" builds trust", t: '22:35', p: ["Sending someone to a speech pathologist first can feel scary when you need clients. It also shows people you're not there to take their money.", 'That is how a good name spreads.'] },
    { h: 'Meet the parents first', t: '9:01', p: ["Alyce's practice began with a 60 minute session for parents only. It gave them a plan before the child came in."] },
    { h: 'Look at the whole day', t: '17:30', p: ["A strategy that doesn't fit the family won't last. An 8 o'clock bedtime is no use if sport runs past eight.", 'Ask about the daily routine before you give advice.'] },
    { h: 'A handout is not coaching', t: '18:49', p: ['Tips given on the way out the door rarely stick. Find out how much the parent has in the tank. Choose one thing. Check back.'] },
    { h: 'Know what kindness costs', t: '34:53', p: ["A training day with everyone off caseload is lovely, and expensive. Do it if you want to. Just do it on purpose, knowing the number."] },
    { h: 'Your health is not the back-up plan', t: '50:05', p: ["Alyce says her team could find other jobs. Her family and her health were the things at risk. Ask what the business needs, not how to keep everyone happy."] },
  ],
  tryIt: [
    'Work out what your last training day really cost.',
    'List every fixed cost and when you can get out of it.',
    'Visit three local providers and ask who you should refer to them.',
    'Decide what you would do if funding changed next year.',
  ],
  tryTitle: 'Try this in your practice',
  read: [
    { h: 'Trust and saying no', t: '22:39', say: [
      ['Alyce', "I remember being a new grad and it being really scary to ever say to somebody, I actually don't think I can help you. These days, I'm like, that is actually a really helpful thing. That's where you get trust."],
      ['Alyce', "I might say, actually, the priority right now is I want you to go see that speechie. That's where we get the community value. People go, you know what, that place, they're not out to rort us."],
    ] },
    { h: 'Getting known by other providers', t: '23:34', say: [
      ['Alyce', "I just went and doorknocked all the other providers. Tell me about your service. What do you do? Who would I refer to you? I'm not there spruiking myself. I'm finding out who they are."],
      ['Alyce', "You do it by being a great clinician who follows up and follows through. I call this the groundswell. We're consistent, we show up, we do what we need to do."],
    ] },
    { h: 'Start with the daily routine', t: '17:29', say: [
      ['Alyce', "I see lots of therapists who get caught in skills. So, morning routine. We have no context around what's happening in that morning routine. When we understand better what's happening across the day, our strategies make more sense."],
      ['Alyce', "You can't just give me a strategy and hope it will stick. That's a lifestyle change."],
    ] },
    { h: 'Coaching parents properly', t: '19:24', say: [
      ['Alyce', "You've got so many busy voices telling parents all these different things to do. If we're thinking about sleep as being our goal, but I've half told you this while I'm walking out the door, that's not setting them up."],
      ['Alyce', "Acknowledge where their capacity is, support them to understand why sleep is a priority for the moment, actually embed a strategy, check in to see if it works. That is so much more nuanced than, here's a sleep diary, off you go."],
    ] },
    { h: 'Heart and numbers', t: '34:18', say: [
      ['Alyce', "There's an element of being heart-led, but you need that strong business idea behind it, to go, what is viable and what's not? We would run training days, everybody off caseload. As we were moving towards shutdown, I went, that cost us so much money."],
      ['Alyce', "You can do these things if you've made a conscious decision around it. I was definitely not doing that as much as I probably should have been."],
      ['Liam', "If you want me to add in a fixed cost, you are going to have to convince me there's value for that long term."],
    ] },
    { h: 'Look after yourself first', t: '50:05', say: [
      ['Alyce', "Don't run yourself into the ground to support other people. My team can get jobs elsewhere. If I run out of money because of all the investment that I put into everybody else, my family and my health is the thing that's at risk."],
      ['Alyce', "What does the business need? Not what do I want to do, not what would I do to keep everybody happy, but what does the business need at this point in time?"],
    ] },
  ],
  note: 'If running a practice is getting on top of you, talk to your GP, or call Beyond Blue any time on 1300 22 4636.',
  guest: { name: 'Alyce Svensk', about: 'Alyce is a paediatric occupational therapist and the founder of The OT Coach, where she mentors OTs and practice owners. She grew a practice to about 20 people and closed it in 2024.' },
  related: [
    ['Lead like a coach', '/events/leading-allied-health-teams', 'Trystan Conway on purpose, roles and retention.'],
    ['Finding referrals', '/events/allied-health-referrals', 'Laura Maguire on trust and follow-up.'],
    ['Saying no: boundary setting', '/events/boundary-setting', 'Scripts and steps for protecting your time.'],
  ],
}
