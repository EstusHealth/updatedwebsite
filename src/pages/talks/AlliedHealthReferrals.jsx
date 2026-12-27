import TalkPage from '../../components/TalkPage'

export default function AlliedHealthReferrals() {
  return <TalkPage slug="ep-13" talk={TALK} />
}

const TALK = {
  pros: true,
  h1: 'How to get more allied health referrals by talking to fewer people',
  seoTitle: 'Getting allied health referrals | Estus Health',
  description: "Where referrals come from, what a CRM is for, and why following up beats chasing new leads. With Laura Maguire of Path Allied Health.",
  short: [
    'Pick who you most want to help, speak to them, and look after the people who already refer to you. A few strong relationships beat a big list.',
    "A CRM won't do this for you. It just helps you remember people and follow up.",
  ],
  ideas: [
    { h: 'Talk to everyone and you talk to no one', t: '11:57', p: ['A message for everyone is too weak to land with anyone.', 'Write one version for parents, one for support coordinators and one for other clinicians.'] },
    { h: 'One good relationship keeps giving', t: '32:00', p: ['Laura traced about 13 clients back to one coffee. Liam traced about 15 back to one referral.', 'Both came from staying in touch and doing the job well.'] },
    { h: "Tell people what's changed", t: '30:26', p: ["A support coordinator may know you for one thing and not know about the rest. If you've added a service or a new clinician, say so."] },
    { h: "Most people aren't ready yet", t: '17:34', p: ['Some families are still waiting on a diagnosis or a plan. They may need you in six months.', "Send something useful now and then, so they think of you when they're ready."] },
    { h: "Don't automate the trust", t: '7:31', p: ["Laura came from corporate marketing and tried to automate everything. It didn't work. People should make the decisions. Let software handle the admin."] },
    { h: 'A CRM is more than a spreadsheet', t: '9:37', p: ['CRM stands for customer relationship management. The important word is relationship. If you only store names in it, you are paying for a spreadsheet.'] },
  ],
  tryIt: [
    'List the five people who refer to you most. Contact one this week with a real update.',
    'Ask your last three clients how they heard about you.',
    'Write one sentence on who you help best.',
    'After each new referral, tell the referrer what happens next.',
  ],
  read: [
    { h: 'Trust comes first', t: '7:27', say: [
      ['Laura', "One of the mistakes that I made when I came into the sector was, let's automate everything from end to end. I quickly realised this is not going to work. There's so much nuance around taking care of participants and having those relationships."],
      ['Laura', "Trust is fragile. So it has to be people always making decisions and governing the processes. But you can certainly use automation and AI to support everything around that."],
    ] },
    { h: 'Who are you talking to?', t: '11:52', say: [
      ['Laura', "You talk to everyone, you talk to no one. In order to talk to everyone, your message has to be really diluted. You need to figure out who your customer is, and come up with a strategy which is going to target them with a specific message."],
      ['Laura', "People think, I've got to get a CRM. They pull together the one database, but they don't do anything with that. It's just one expensive spreadsheet. The real opportunity is using those data points to build a relationship."],
    ] },
    { h: 'The part most people skip', t: '17:35', say: [
      ['Laura', "People are getting pretty good with their lead capture on the website. They send a few emails and they're expecting to close. That is a mistake. There's the whole mid funnel. That's an opportunity to nurture and to educate."],
      ['Liam', "I've got so many clients that are just understanding that they're going down the diagnostic path for ADHD or autism. An NDIS plan is still six months or a year away. But that's still going to be a future relationship."],
    ] },
    { h: 'Fewer, better relationships', t: '30:26', say: [
      ['Laura', "I don't want to have lots and lots of relationships with different support coordinators. I want to have a good number of relationships, and we're front of mind. A lot of people focus on volume, but they're missing a lot of opportunities with those existing relationships."],
      ['Laura', "I talk to support coordinators and they're like, oh, I didn't know that you had a mental health OT as well. So you need to be constantly engaging and let them know where you're at."],
    ] },
    { h: 'One coffee', t: '32:00', say: [
      ['Liam', "I can trace probably 15 referrals from one single referral, because of the family connections and the local suburb networking."],
      ['Laura', "We see the same thing. We've received about 13 clients since January from one coffee catch-up. We touch base at least once a week, letting the support coordinators know how it's going, what's tracking, what the next steps are."],
    ] },
    { h: 'Is it the right time to start?', t: '1:07:49', say: [
      ['Liam', "I look at them as a person to see, are you ready for that level of responsibility? Not because you're not the right clinician, but to run the business is so big compared to just being the clinician."],
      ['Laura', "If the will is there and the passion is there, you will find a way. Sometimes it can be deeply uncomfortable and stressful."],
    ] },
  ],
  guest: { name: 'Laura Maguire', about: 'Laura runs Path Allied Health and Path Connect. She spent 15 years in corporate marketing and customer systems before moving into allied health.' },
  related: [
    ['Lead like a coach', '/events/leading-allied-health-teams', 'Trystan Conway on keeping good people.'],
    ['Building a practice that lasts', '/events/building-an-ot-practice', 'Alyce Svensk on costs, values and closing well.'],
    ['Refer a client to us', '/contact#pros', 'What we do, who we see and how to refer.'],
  ],
}
