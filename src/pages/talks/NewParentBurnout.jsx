import TalkPage from '../../components/TalkPage'

export default function NewParentBurnout() {
  return <TalkPage slug="ep-05" talk={TALK} />
}

const TALK = {
  h1: 'Early signs of parent burnout, and how to get your routines back',
  seoTitle: 'Early signs of parent burnout | Estus Health',
  description: 'What to notice before you hit the wall, and small ways to protect time and energy with young kids. Two dads and OTs, Liam Fagan and Nic Voican.',
  short: [
    "Watch what you've stopped doing. When meals get random, the gym goes quiet or you only rewatch old shows, you may be running low. It often shows there before you can feel it.",
    "Then go small. Pick the least you can do to keep one good habit alive, and take one job off your plate.",
  ],
  ideas: [
    { h: 'Your routines notice first', t: '12:04', p: ["Ask yourself how you are and you may say \"fine\" right up until you're not. Your week is more honest.", 'Look at meals, showers, exercise, games, friends and what you watch. A change in the things you love is worth noticing.'] },
    { h: 'You can only run so many burners', t: '29:53', p: ["Picture a stove with four burners: work, family, money and health. You only have so much gas. A newborn takes most of it.", "So choose what gets turned down for now. That's a trade-off, not a failure."] },
    { h: 'Do the smallest version', t: '18:35', p: ["Big routines are easy to break and slow to rebuild. When life gets full, find the smallest version that still counts.", 'For Liam it was walking the baby each day. Everything else came later.'] },
    { h: 'Swap one draining job', t: '34:00', p: ['Liam moved the food shop online. That gave him back hours, plus the energy a loud, bright shop takes.', 'What is one job you could make smaller, share, or stop?'] },
    { h: 'Put it in the calendar', t: '36:34', p: ["Nic does one two-hour cleaning block a week, so he isn't switching tasks all day.", 'Liam blocks out five to seven every afternoon for dinner, bath and bed. Nobody can book it.'] },
    { h: 'Keep some time that is just yours', t: '17:32', p: ['In families with lots of appointments, parents can forget they are people too. A short weekly check-in between adults helps. So does time for your own interests.'] },
  ],
  tryIt: [
    "Write down three things you do when you're going well.",
    "Check that list each Sunday. If two have dropped off, ease up early.",
    'Pick the smallest version of one of them for this week.',
    'Choose one job to share, shrink or stop.',
  ],
  read: [
    { h: 'What your week can tell you', t: '12:07', say: [
      ['Liam', "If people checked in with me to see what my meal prep looked like that week, what gaming I was doing, what my exercise routine looked like, how often I was showering, they're really clear indicators of if something is overwhelming in my life."],
      ['Liam', "How often do we see that with parents with young kids? The priority becomes caring for somebody else, and your own self-care goes out the window."],
      ['Liam', "It could be some really basic stuff, like the type of TV shows that they're watching. They go from checking out new shows and going to the movies, and they revert back to comfort shows."],
      ['Nic', "That's a big one for me, listening to albums that I used to listen to when I was a kid. My screen time is usually really good, except in periods of stress."],
    ] },
    { h: 'The four burners', t: '29:53', say: [
      ['Nic', "You've got four burners, like a stove top. You've got work, you've got family, you've got finances and you've got health, and you've only got so much gas to cook with. If you turn one up all the way, then the others need to go down."],
      ['Nic', "When you have a newborn, all the gas is basically going to the family. The others tend to drop off dramatically, and you've got to decide which ones you're going to prioritise. There absolutely is a trade-off."],
    ] },
    { h: 'Being kind to yourself with a newborn', t: '28:17', say: [
      ['Nic', "Do the absolute best that you can, but also be compassionate towards yourself. Give yourself grace to make mistakes, give yourself grace to get frustrated."],
    ] },
    { h: 'Small hinges that swing big doors', t: '34:00', say: [
      ['Liam', "One of the small hinges that swing big doors for me is moving to online grocery orders. That cuts out multiple hours a week."],
      ['Liam', "I've always found going to the shops a big, overwhelming sensory environment. That's a solid hour and a half of my day, plus recovery time."],
      ['Liam', "Sometimes it is those very basic things that are holding you back from the high value tasks. It's so easy to just get on that treadmill of doing things automatically every day."],
    ] },
    { h: 'Blocking out time', t: '36:34', say: [
      ['Nic', "Set up one dedicated weekly cleaning block to prevent task switching. I have a recurring calendar appointment once a week, and I just do two hours of cleaning. It's usually enough to get pretty much all the big stuff done."],
      ['Liam', "Every afternoon, five to seven, it's dedicated time purely for parenting. That's when it's dinner time, bath time, taking the baby for a walk. There is no way you ever reach me between five and seven."],
    ] },
    { h: 'Consistent beats perfect', t: '1:05:36', say: [
      ['Liam', "The number one tennis player each year doesn't need to win a single tournament. They keep winning the majority of the games to get enough points. I think that says a lot about consistency over perfection."],
      ['Nic', "My focus is on that minimum effective dose and being consistent, rather than doing the absolute best you can but not sustaining it for a long time."],
    ] },
  ],
  guest: { name: 'Nic Voican', about: 'Nic is an occupational therapist and the founder of Kintsugi OT in Newcastle, where he works mostly with autistic adults. He is also a dad of two.' },
  related: [
    ['Autistic burnout quiz', '/resources/burnout-quiz', 'See where you are right now.'],
    ['Small Hinges', '/services/small-hinges', 'One session on one thing, such as sleep, mornings or mental load.'],
    ['Saying no: boundary setting', '/events/boundary-setting', 'The free workshop Liam and Nic ran together.'],
  ],
}
