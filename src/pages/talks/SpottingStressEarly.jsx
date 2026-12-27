import TalkPage from '../../components/TalkPage'

export default function SpottingStressEarly() {
  return <TalkPage slug="ep-04" talk={TALK} />
}

const TALK = {
  h1: 'How to spot stress early when "I\'m fine" is the only answer you get',
  seoTitle: 'How to spot stress and burnout early | Estus Health',
  description: "Some people can't feel stress building, or can't say it. Look at routines instead. Plus Minecraft, wearables and AI in OT, with Arif Kamil.",
  short: [
    'Look at what is happening, not only what is being said. Many autistic people find it hard to notice or name what their body is telling them. A change in sleep, meals, hobbies or games can show it sooner.',
    "Track one or two of those things in a quick weekly check. If they start to slide, ease the load before it becomes a crisis.",
  ],
  ideas: [
    { h: '"I\'m fine" isn\'t much of a measure', t: '48:57', p: ["People often say they're fine out of habit. Some can't tell until they are well past their limit.", 'Something you can see, such as a dropped routine, is easier to notice and easier to talk about.'] },
    { h: 'Capacity goes up and down', t: '46:38', p: ["Nobody improves in a straight line. Sleep, coffee, a big weekend or a flare-up all change what you can do today.", 'Plan for good days and low days, not one steady level.'] },
    { h: 'Sleep is one clue, not the whole story', t: '44:56', p: ['A watch or ring can show patterns in sleep and heart rate. Put that next to real life: meals, friends, school, games.', 'You can do this with a 30 second check once a week. No gadget needed.'] },
    { h: 'Good systems beat willpower', t: '1:18:56', p: ['Under stress, you fall back on whatever is already set up. So set things up while life is calm.', 'Clear roles at home and fewer decisions about dinner leave more energy for the things you like.'] },
    { h: 'Kids need safe places to get it wrong', t: '38:21', p: ['In a game world, a kid can upset someone, see what happens and put it right. An adult is there, and the world can be reset.', 'Arif says every conflict they sort out is earned.'] },
    { h: "OT isn't only for a crisis", t: '1:22:08', p: ['Early is easier. You can see an OT to make a good week run better, not just when things fall apart.'] },
  ],
  tryIt: [
    'Pick two things that change when stress builds. Sleep and meals are a good start.',
    'Give each one a score out of five every Sunday. Keep it under a minute.',
    "Decide now what you'll drop when the scores go down.",
    'Make one dinner decision for the whole week.',
  ],
  read: [
    { h: 'Past "I\'m fine"', t: '49:53', say: [
      ['Liam', "It's incredibly difficult to check in with people and get an honest answer. You ask somebody how they're doing and their initial response is going to be, I'm fine."],
      ['Liam', "But compared to their baseline, in different areas, we're seeing tremendous stress levels. There are so many interventions that come from having that early warning sign. If you're not travelling well, how do we react before burnout occurs?"],
      ['Liam', "There are limits to how good we are at checking in with our internal body systems. If there's an outside measure, you can communicate your needs a lot sooner, and other people can notice it as well."],
    ] },
    { h: 'Never a straight line', t: '47:31', say: [
      ['Arif', "Maybe we forgot to get a cup of coffee this morning, or maybe we didn't get enough sleep last night. You have infinite variables that all affect how we function."],
      ['Arif', "It's never just going to be a straight line of improvement, and I think that's the hardest part to accept."],
    ] },
    { h: 'Falling back on your systems', t: '1:18:56', say: [
      ['Liam', "Under stress, your willpower is extremely limited. It's like a muscle and it fatigues. So you're going to fall back on what your fundamental systems are."],
      ['Liam', "If I spoke to, say, a CEO, they're going to be very sure on roles and delegation. There's no reason why we can't apply those principles to the household as well. It reduces conflict."],
      ['Liam', "If we reduce the decision-making fatigue of what we're going to have for dinner, we're able to preserve energy for the things that we actually want to do."],
      ['Arif', "And the inevitable conflict of what to eat for dinner. What do you want to eat? I don't know, let's just go somewhere. And then you go to a Thai place, and, oh, I wanted pizza."],
    ] },
    { h: 'Every conflict resolved is earned', t: '36:57', say: [
      ['Arif', "You definitely have a lot more tools to control and set boundaries, and most importantly restore order, in the virtual world. What I wouldn't give to be able to hand some kid some dynamite, let them explode some stuff, and then reset the world with a wave of my hand."],
      ['Arif', "Every conflict resolved is earned. It's not overly engineered. Most parents will move heaven and earth trying to protect their kids from harm or from discomfort. But if you've been insulated from cause and effect, you just don't have the data to inform what you're going to do."],
    ] },
    { h: 'Not our opponents', t: '28:33', say: [
      ['Liam', "They could be oppositional, but they're not our opponents."],
      ['Arif', "Exactly. Maybe they're the antagonist of the day, but they might be the protagonist of their own story. It's easy to get excited about working with clients when you see them not as your adversary, but as somebody who's just having a bad day."],
    ] },
    { h: 'Come before the crisis', t: '1:18:22', say: [
      ['Arif', "Going to occupational therapy is not about fixing a problem per se. It doesn't reflect that you aren't able to cope."],
      ['Arif', "You should come to us when you think that you are maybe in the early stages of potentially having a problem, and not when you're already deep in the thick of it."],
      ['Liam', "We're so much more about setting up the environment for success, and having continual improvement, rather than trying to be in that crisis situation."],
    ] },
  ],
  guest: { name: 'Arif Kamil', about: 'Arif is an occupational therapist and researcher based in Newcastle, New South Wales, and a lifelong gamer.' },
  related: [
    ['Energy and executive function quiz', '/resources/energy-quiz', 'Find your energy pattern in about 3 minutes.'],
    ['Autistic burnout quiz', '/resources/burnout-quiz', 'See where you are right now.'],
    ['Executive function and complex health', '/resources/executive-function-complex-health', 'When your body changes what you can do day to day.'],
  ],
}
