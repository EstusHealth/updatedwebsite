import TalkPage from '../../components/TalkPage'

export default function MinecraftServerForTherapy() {
  return <TalkPage slug="minecraft-third-space" talk={TALK} />
}

const TALK = {
  pros: true,
  h1: 'How to set up a safe Minecraft server for neurodivergent kids',
  seoTitle: 'A safe Minecraft server for therapy | Estus Health',
  description: 'Java or Bedrock, what it costs, rules kids help write, and how to keep it safe. A walkthrough for therapists, schools and parent groups.',
  short: [
    'Pick the version your kids already play. Start with a plain server and no add-ons. Let only approved players in. Write the rules with the kids, and have a trusted adult watching.',
    'The point is a third space: somewhere that is not home or school, where kids who feel alone can be with others like them.',
  ],
  ideas: [
    { h: 'Choose Java or Bedrock first', t: '4:28', p: ['Java is for computers and has more add-ons and safety tools. Bedrock works on iPads, phones and consoles, so more kids can join.', "Choose with care. Kids put a lot of time into what they build, so closing a server or starting again can really hurt."] },
    { h: 'Keep it plain', t: '7:16', p: ["You don't need mods. A plain survival server is enough to start, and there is less to go wrong."] },
    { h: 'Only let in people you know', t: '16:13', p: ['Turn on the whitelist. Only usernames you have added can join. Add them after they agree to the rules.'] },
    { h: 'Make the rules together', t: '8:52', p: ['On our server, Liam suggested rules and the kids voted. Each rule says why it exists and what happens if it is broken.', "Rules feel fair when you helped make them."] },
    { h: 'Think hard about voice chat', t: '20:46', p: ["We turned off voice chat between nearby players. An adult can't hear it unless they are standing right there, so it can hide bullying."] },
    { h: 'Expect some conflict', t: '26:32', p: ["Someone will break something. With support, sorting it out is where the learning is.", 'Older kids can take on small moderator jobs, which builds confidence and responsibility.'] },
  ],
  tryTitle: 'Your first hour',
  tryIt: [
    'Ask your kids what they play on. That decides Java or Bedrock.',
    'Choose a host and the smallest plan. Check prices, as they change.',
    'Turn on the whitelist before you share the address.',
    'Write three rules together. Add more only when you need them.',
    'Decide who is watching, and when the server is open.',
  ],
  read: [
    { h: 'Why a third space', t: '1:02', say: [
      ['Reuben', "So many of the clients that I see are often feeling socially isolated and disconnected, and don't have safe spaces to connect with other people."],
      ['Reuben', "It's such a valuable thing to provide spaces where clients can feel safe, and they can implement some of the skills that maybe they're doing in the one-to-one therapy, in a medium that's more comfortable for them."],
    ] },
    { h: 'Java or Bedrock?', t: '5:03', say: [
      ['Liam', "Java will have the most options for mods and customisable environments. But it's PC only. This will exclude the kids that are using an iPad or console."],
      ['Liam', "If you close down a server, that's a pretty big deal. A lot of these kids will be investing a tremendous amount of time into their builds. So who is your key demographic that's going to be using this?"],
      ['Reuben', "A lot of the younger children that I see will use an iPad or PlayStation. Oftentimes they're the ones that are needing a lot more support compared to some of my older teenagers."],
    ] },
    { h: 'Safe, but somewhere they want to be', t: '8:52', say: [
      ['Liam', "Do you create an environment that's a very safe space to be, that no one wants to be on? It's a very hard balancing act. I ended up just going with a vanilla Minecraft server, no mods whatsoever."],
      ['Liam', "We went through a process to come up with the rules as well. I didn't just impose them. I suggested different ones, and then we did a group vote."],
      ['Reuben', 'Excellent democratic process.'],
    ] },
    { h: 'Why no voice chat', t: '20:46', say: [
      ['Liam', "I've disabled proximity voice chat, because that excludes me from being a moderator in that environment. I'd have to be near them to be able to monitor what they're actually saying. That creates an opportunity for cyberbullying."],
    ] },
    { h: 'Giving older kids a job', t: '24:40', say: [
      ['Liam', "We've got some of our older kids who have limited moderator capabilities, to be able to help when I'm not there as well."],
      ['Liam', "The responsibility that comes with running a Minecraft server can be a great introduction to gaining confidence, independence and assertive communication."],
    ] },
    { h: 'No growth without conflict', t: '26:32', say: [
      ['Reuben', "I've seen people go, oh, we'll run a gaming group, but then everybody just plays separately. To me, that's such a loss. There's so much opportunity for conflict, but that is a good thing if it's supported appropriately. There's no growth without conflict."],
    ] },
  ],
  note: 'Prices and menus in the video are from when it was filmed. It shows a Java server. Our own server now runs on Bedrock, so kids can join from more devices.',
  guest: { name: 'Reuben Seah', about: 'Reuben works with neurodivergent children and teenagers, and has run Minecraft groups of his own.' },
  related: [
    ['Gaming-informed therapy workshop', '/events/gaming-informed-therapy', 'The full workshop, with a list of games to try.'],
    ['Therapy through games', '/services/gaming-informed-therapy', 'How our sessions and server work.'],
    ['What gaming is doing for your child', '/events/gaming-and-kids', 'With Andrew Kinch of GameAware.'],
  ],
}
