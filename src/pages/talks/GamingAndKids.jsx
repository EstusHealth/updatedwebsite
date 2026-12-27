import TalkPage from '../../components/TalkPage'

export default function GamingAndKids() {
  return <TalkPage slug="ep-14" talk={TALK} />
}

const TALK = {
  h1: 'What gaming is doing for your child, and how to get them off without a fight',
  seoTitle: 'Getting kids off games without a fight | Estus Health',
  description: "Why stopping a game is so hard, what gaming gives your child, and a simple buffer to try before dinner or homework. With Andrew Kinch of GameAware.",
  short: [
    'Going straight from a tense game to dinner or homework is a hard jump. Put something calmer in the middle. Andrew Kinch calls it the buffer. A walk, some movement or 20 minutes of a funny show all count.',
    'Then ask a bigger question. What job is gaming doing for your child? Once you know that, you can help them get the same thing in more places.',
  ],
  ideas: [
    { h: 'Use a buffer after gaming', t: '7:46', p: ["Gaming can be very stimulating. If your child has just lost the last round, maths homework is a big ask.", "The buffer is one calmer thing in between. It doesn't have to be quiet or worthy. Moving, laughing or a comedy show will do. Every family is different, so treat it as an experiment."] },
    { h: 'Plan the way in, not just the way out', t: '10:11', p: ["Most arguments are about stopping. The start matters too.", 'Try a real choice, such as a shower before the session or after it. Food and water before a game help them play better, so it makes sense to them.'] },
    { h: 'Ask what job gaming is doing', t: '4:55', p: ['Is your child running towards something, or away from something?', 'Andrew looks for three needs. Getting good at something. Being in control of your choices. Mattering to other people. If school gives them none of those and a game gives them all three, the game makes sense.'] },
    { h: 'Look at which game, and what has changed', t: '31:44', p: ['Playing one repetitive game over and over can be a sign of avoiding something, or of running low. Choosing to play with other people can be a sign there is more in the tank.', 'It is a clue, not a test. You know your child best.'] },
    { h: 'Some games have no natural end', t: '44:58', p: ["Many games come in rounds. Minecraft doesn't. There is always one more thing to build.", "So \"finish your game\" may not mean much. Agree on a stopping point together, such as finishing the roof."] },
    { h: 'Sleep, water and breaks make you better at games', t: '14:34', p: ["Kids who don't care about \"healthy habits\" often care about winning. Good sleep, water, food and breaks help both."] },
  ],
  tryIt: [
    'Pick one buffer together. Try it for a week.',
    'Ask what they like about the game, and listen.',
    'Agree on the stopping point before the game starts.',
    'Notice one place outside gaming where they feel good at something.',
  ],
  read: [
    { h: 'What job is gaming doing?', t: '4:55', say: [
      ['Andrew', "You've got to figure out what job gaming is doing for your young person. Are they running towards something, or are they running away from something? That's an oversimplification, of course."],
      ['Andrew', "If they're running towards it, there could be these intrinsic motivators. Competence, which is the need to get good at something and see progress. Autonomy, which is being in control of your choices. And relatedness, which is kind of like social connection, but it's really more being part of something bigger than yourself and mattering to other people."],
      ['Andrew', 'Gaming can be great until it\'s not. Then the conversation becomes, how do we show them why they don\'t want to play too much, not just why all the adults in their life want them to play less?'],
    ] },
    { h: 'The buffer', t: '7:46', say: [
      ['Andrew', "Everything's an experiment when it comes to strategies for families, because not everything works for everyone. For transitions, we've got this one called the buffer."],
      ['Andrew', "If you ask them to get off the game and come straight to dinner, or go do homework right after getting into the final circle in Fortnite and losing, I just don't think that is a very smooth transition into division problems and multiplication."],
      ['Andrew', "If gaming is stimulating, let's do something calming in the middle. Change your physiology. Have a laugh. Even watching a comedy for 20 minutes is a good buffer. We're not going to shoot straight for meditation as your post-game ritual. Good luck with that."],
      ['Liam', "If we're moving from one activity to the next, what does that transition period look like? That is absolutely key to so many arguments that you see with families. And it's not just a transition out of it. A transition into it can be effective as well."],
    ] },
    { h: 'What a game choice can tell you', t: '31:44', say: [
      ['Liam', "If they're just playing one game repetitively, trying to grind it out, that's possibly an indicator, if I know the kid well enough, that they're avoiding something, or that their anxiety is quite high."],
      ['Liam', "If they're playing a multiplayer game, or they're on our Minecraft server doing something cooperative, that's an indicator that their capacity is up. They're open to socialising."],
      ['Andrew', "If we see somebody grinding one specific game, that could mean escapism. It could also mean that the compulsion mechanics in that game are quite high. They're chasing cheap rewards instead of engaging with the value of the game itself."],
    ] },
    { h: 'Filling the bucket in real life', t: '38:22', say: [
      ['Andrew', "Say you get a student who is really struggling with school and doesn't feel competent. But man, they're good at Fortnite. Well, they're going to seek competence in Fortnite."],
      ['Andrew', 'If you understand the role that gaming is playing, then you can try to engage with them better in real life, and find suitable competing interests.'],
    ] },
    { h: 'Why Minecraft is hard to stop', t: '44:58', say: [
      ['Andrew', "When parents are concerned about Minecraft, it's not usually the content. It's usually a lack of understanding. It's just a never-ending well of learning. The problem is transitioning off, because there's always something else to do. It's like, oh, I just need to."],
      ['Andrew', "If they're playing something like Bedwars, there's a clear beginning and end. When parents understand that, they can figure out how you get somebody prepared to transition into something new."],
    ] },
    { h: "It doesn't have to be a crisis", t: '58:12', say: [
      ['Andrew', "It does not have to be doom and gloom gaming disorder. That is actually very, very rare. There's a middle ground where it's problematic and it's causing conflict."],
      ['Andrew', "There's also benefit for families where there's just a gaming console in the house, or an iPad. You want to prevent a problem by building good habits. It applies to general screen time too, like doom scrolling or too many YouTube shorts."],
    ] },
  ],
  guest: { name: 'Andrew Kinch', about: 'Andrew is the founder of GameAware, an Australian service that helps families, schools and players build healthy gaming habits. He has a background in teaching, student wellbeing and esports coaching.' },
  related: [
    ['Therapy through games', '/services/gaming-informed-therapy', 'How we use games in OT sessions.'],
    ['Gaming and wellbeing quiz', '/resources/gaming-quiz', 'Look at your own gaming habits.'],
    ['Understanding PDA', '/resources/understanding-pda', 'When everyday demands feel like threats.'],
  ],
}
