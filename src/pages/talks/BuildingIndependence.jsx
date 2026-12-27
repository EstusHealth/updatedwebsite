import TalkPage from '../../components/TalkPage'

export default function BuildingIndependence() {
  return <TalkPage slug="ep-12" talk={TALK} />
}

const TALK = {
  h1: 'How to help a young person become more independent, at their own pace',
  seoTitle: 'Helping young people build independence | Estus Health',
  description: 'Teach it with them instead of doing it for them, count the small wins, and talk side by side. With youth mentor Yosmerys Aparicio Cuencas.',
  short: [
    "Do it with them, not for them. Pick one real task, such as catching a bus. Break it into stages, repeat it, and count turning up as part of the win.",
    "Independence doesn't mean doing everything alone. Knowing when to ask for help, and how, counts too.",
  ],
  ideas: [
    { h: 'Do it with them, not for them', t: '37:50', p: ['Yosmerys worked in out-of-home care and saw young people learn that others would do everything for them.', "Her rule is simple. If you can make your bed, she won't make it for you. She will come and help you do it."] },
    { h: 'A bus trip is lots of skills in one', t: '46:47', p: ["Finding the right bus. Tapping on. Getting home again. Remembering your bag. Handling the noise and the people.", "If it looks easy to you, it may still be hard work for them. That is why it deserves credit."] },
    { h: 'Turning up is already part of the goal', t: '43:34', p: ['In her program, saying "I want to learn this" counts as progress. Finish the goal and you get a certificate.', 'Liam says it another way: the heaviest weight in the gym is the front door.'] },
    { h: 'Confidence comes after practice', t: '41:39', p: ["You don't feel confident the first time. You feel it the fifth or sixth time. Repeat the same task before you add a new one."] },
    { h: 'Talk side by side', t: '34:32', p: ["Eye contact can make talking harder. Try the car, a walk, or a game. Nobody has to look at anybody."] },
    { h: "School isn't the only path", t: '23:00', p: ['Liam left high school early. He found his way at university, studying part-time and online, in subjects he cared about. The setting had been the problem.'] },
  ],
  tryIt: [
    'Pick one everyday task they would like to own.',
    'Do it together this week. Next week, let them do one step alone.',
    'Say out loud what they managed, even if it was only turning up.',
    'Save the big chat for the car.',
  ],
  read: [
    { h: 'Teaching, not doing', t: '37:50', say: [
      ['Yosmerys', "I founded Supporting Communities Australia after I found a gap. Young people are not being supported in a way that they are able to safely transition from child services onto adult services."],
      ['Yosmerys', "The young people learn that people are going to do everything for them, instead of learning how to do it. So a lot of the time, I was the bad guy. I'm like, no, we're going to go and do it together."],
      ['Yosmerys', "If you can do your own food, I'm not going to do it for you. If you can do your own bed, I'm not going to do it for you. I'm going to come and help you do it, but I want you to learn how to do it too."],
    ] },
    { h: 'Where confidence comes from', t: '41:39', say: [
      ['Yosmerys', "You're only going to gain confidence once you have succeeded many times in a task. You do it one time and you're like, okay, I accomplished it. But can I replicate that? Then you do it again and it's easier. After you do it five or six times, you're confident that you can do it."],
    ] },
    { h: 'The heaviest weight in the gym', t: '43:34', say: [
      ['Yosmerys', "Say the goal is to learn how to use public transport. We say, okay, this is what we need to do, how often, and what the stages are going to look like. Showing up is 25% accomplishment already, because you are there telling me, I want to learn how to catch the bus."],
      ['Liam', 'The heaviest weight in the gym is the front door.'],
      ['Yosmerys', "There you go. If we don't recognise the achievement, it goes against everything that we do. Catching a bus might be simple for me, but it doesn't mean that it's a simple accomplishment for another person."],
    ] },
    { h: 'Side by side talking', t: '34:32', say: [
      ['Yosmerys', "We expect these young people to have a conversation with us, looking us in the eye. And the reality is that they have no capacity to do that. So you know what I do a lot? Put them in the car."],
      ['Yosmerys', "It feels casual. It doesn't look out of the ordinary. Even if they don't understand why that conversation feels easier, it does. You are removing that necessity to look at somebody in the eyes."],
    ] },
    { h: 'School burnout and what came next', t: '23:00', say: [
      ['Liam', "You can make your way through these environments, but the toll it takes is so high. I was the first of my year group to drop out of high school, at the end of year 10, very start of year 11. The social environment of a big high school was so intense."],
      ['Liam', "A lot of the kids I see are in school burnout or school refusal. Parents are talking to me, the kids are talking to me. What is the future? What is the alternative pathway? And I get to go, well, I've lived this."],
      ['Liam', "It wasn't until I got to uni that it all made sense. Online or part-time, I can manage my energy in between. I'm choosing what subjects I'm studying, so I get to use my very strong interest in different areas to my advantage."],
    ] },
    { h: 'Independence is different for everyone', t: '51:06', say: [
      ['Liam', "I don't care how small the goal is. If that gives you one level of independence, I'm going to take it."],
      ['Yosmerys', "Independence can mean accessing supports in the way that best fits your life. It doesn't mean that you need to do everything for yourself. You have that capacity to ask for help, say no, set boundaries and state preferences."],
    ] },
  ],
  guest: { name: 'Yosmerys Aparicio Cuencas', about: 'Yosmerys is the founder of Supporting Communities Australia and the Elevate Youth Lab, a youth mentoring program in Perth. She works with young people with disability and young people leaving out-of-home care.' },
  related: [
    ['Late autism diagnosis', '/resources/late-autism-diagnosis', 'Why autism gets missed, and what comes after.'],
    ['CommCard', '/resources/commcard', 'Tap-to-speak phrases for when words are hard.'],
    ['Ongoing OT', '/services/occupational-therapy', 'Regular sessions on routines, energy and getting started.'],
  ],
}
