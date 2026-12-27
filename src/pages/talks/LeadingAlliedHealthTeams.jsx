import TalkPage from '../../components/TalkPage'

export default function LeadingAlliedHealthTeams() {
  return <TalkPage slug="ep-09" talk={TALK} />
}

const TALK = {
  pros: true,
  h1: 'How to lead an allied health team without burning people out',
  seoTitle: 'Leading an allied health team | Estus Health',
  description: 'What sports clubs can teach a clinic about purpose, clear roles, fair measures and keeping good people. With consultant Trystan Conway.',
  short: [
    "Treat your clinicians the way a good club treats its players. Give them a clear purpose, a clear role and the support to do it well. Then measure more than billable hours.",
    'Being a great clinician does not make you a great leader. Leading is its own skill, and it can be learned.',
  ],
  ideas: [
    { h: "Good clinicians aren't born leaders", t: '6:55', p: ['Many people are made team leader in their twenties with no training. Then they are left to work it out.', 'Teach leadership the way you teach clinical skills: with practice, feedback and time to reflect.'] },
    { h: "Own what you can control", t: '13:58', p: ['Staff leaving is easy to blame on recruiters or the NDIS. Trystan asks a harder question. What could you change so people want to stay?'] },
    { h: 'Purpose protects people', t: '18:22', p: ['Work that only pays the bills wears people out. Can everyone on your team say who you serve, and why?', "This works for contractors too. You can't make them come to meetings, but they still want to be part of something good."] },
    { h: "Measure more than hours", t: '32:18', p: ['If hours are the only number, nobody knows what a good job looks like.', 'Check in on workload, learning, mood and growth, and do it on a regular rhythm.'] },
    { h: 'Warmth and high standards go together', t: '44:28', p: ["You can't please everyone all the time. You can't be a dictator either. The answer is usually in the middle."] },
    { h: "Point the way, don't take over", t: '51:45', p: ["Trystan is a physio who led speech pathologists, OTs and psychologists. He didn't know their fields. He could find out what they needed and get it for them."] },
  ],
  tryIt: [
    'Write one sentence on who your practice serves and why. Ask a team member to do the same. Compare.',
    'Add one measure that is not billable hours.',
    'In your next supervision session, ask "what do you need?" before giving an answer.',
    'Book 30 minutes a week to reflect on how you led.',
  ],
  read: [
    { h: 'Left to work it out alone', t: '8:14', say: [
      ['Trystan', "You're a really good new grad, and then in your early to mid 20s you get thrown into becoming a leader. There's no training, there's no support. You're in a small, growing clinic, and now you're a team leader, and you're just left to figure it out yourself."],
    ] },
    { h: 'Taking responsibility', t: '13:55', say: [
      ['Trystan', "If you're the head of an allied health organisation, or the coach of a sporting team, you should take ultimate responsibility. It's so common in our space to just blame everything else. It's the NDIS's fault. It's that company's fault for poaching my clinician."],
      ['Trystan', "What can I do within my organisation to make this a better place to work? Good teams retain their players."],
    ] },
    { h: 'Purpose and burnout', t: '18:25', say: [
      ['Trystan', "Clinicians, just like athletes, just like anyone, want purpose. They want direction. They want a shared vision."],
      ['Trystan', "Not enough allied health organisations know why they exist. Who do they serve? A lot of clinicians don't know it either. If you're just doing a job because it pays the bills, you're not going to get much satisfaction. You are going to burn out."],
    ] },
    { h: 'Beyond billable hours', t: '32:15', say: [
      ['Trystan', "In sport, everything's measured. A player knows if they're doing a good job or if they need to improve. With our clinicians, the only thing they have is, how many hours am I billing?"],
      ['Trystan', "How does a clinician know that they're doing well? How can you tell them what they need to improve on if you're not measuring performance?"],
      ['Liam', "We don't have billable hour targets, but we do have service level agreements for everything else."],
    ] },
    { h: 'Talent, skill and effort', t: '46:28', say: [
      ['Trystan', "Talent times effort equals skill. If you think of leadership as a skill, you have some amount of talent towards it. But if you put in more effort, you can get better at it. Then skill times effort equals achievement."],
      ['Trystan', "We practise reflection so much on our clinical skill. We don't do it as leaders. We just sort of make it up."],
    ] },
    { h: 'Setting people up to succeed', t: '51:45', say: [
      ['Trystan', "Because we're good at our job, we lean towards micromanaging. If a supervisee needs help, we'll just give them the answer. I was a physio managing speechies, OTs and psychs. I didn't know those disciplines, but I could lead them. I'd point them in the right direction and give them the resources they need."],
      ['Liam', "One of my former bosses said the same thing to me. I don't need to do your job for you. I need to make sure that you have all the resources, the training and the support to do your job as well as possible."],
    ] },
  ],
  guest: { name: 'Trystan Conway', about: 'Trystan is a management consultant who specialises in allied health. He started out as a physiotherapist and went on to lead a large multidisciplinary team.' },
  related: [
    ['Finding referrals', '/events/allied-health-referrals', 'Laura Maguire on trust, follow-up and simple marketing.'],
    ['Building a practice that lasts', '/events/building-an-ot-practice', 'Alyce Svensk on why she closed hers.'],
    ['Mentors and networking', '/events/ot-mentors-and-networking', 'Karen Jacobs on leading without feeling alone.'],
  ],
}
