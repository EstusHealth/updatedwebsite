import TalkPage from '../../components/TalkPage'

export default function OTMentorsAndNetworking() {
  return <TalkPage slug="ep-02" talk={TALK} />
}

const TALK = {
  pros: true,
  h1: 'How to find mentors and build a network as an occupational therapist',
  seoTitle: 'Mentors and networking for OTs | Estus Health',
  description: 'How to meet people, find a mentor and lead without feeling alone. Advice for OT students and new graduates from Dr Karen Jacobs.',
  short: [
    'Tell people what you are hoping for, make it easy to reach you, and offer something back. A clear LinkedIn profile and a booking link do more than a stack of business cards.',
    'Look for mentors outside your own supervisor. And start mentoring someone else sooner than you think you should.',
  ],
  ideas: [
    { h: 'Say what you want out loud', t: '11:47', p: ["Karen wanted an international network, so she told people. She said what she could speak about and asked them to keep her in mind.", "People can't help with a goal they haven't heard."] },
    { h: 'Make it easy to meet you', t: '7:42', p: ["A booking link saves a week of emails. A short video makes a cold email feel like a person.", 'At events, Karen shows a QR code on her phone that opens her LinkedIn.'] },
    { h: 'Mentor, leader, supervisor', t: '13:48', p: ['A leader inspires people and sets a direction. A manager keeps the work running. You can be both.', "A mentor is a safe person to talk to, who isn't marking you. That is why it helps to have one who isn't your supervisor."] },
    { h: "Leading doesn't have to be lonely", t: '26:04', p: ['Karen has been president of the American Occupational Therapy Association. She says she was never lonely, because she built a team and listened to it.', 'If you run a solo practice, a regular group of peers can do that job.'] },
    { h: 'Business skills are OT skills', t: '19:38', p: ['Communication, marketing and money matter in any job. Learning them does not make you less caring.'] },
    { h: 'Balance is part of the work', t: '35:41', p: ["Karen's advice to new graduates: your career is one part of who you are. Set limits. Get enough sleep."] },
  ],
  tryIt: [
    'Rewrite the first two lines of your LinkedIn profile. Say who you help.',
    'Set up a free booking link and add it to your email signature.',
    'Tell three people one thing you are hoping to do this year.',
    'Offer one student or new graduate a 20 minute chat.',
  ],
  read: [
    { h: 'Be open to people unlike you', t: '2:23', say: [
      ['Karen', "We don't want each of us to be alone in what we're doing. It's very important, as we begin our careers and as we continue our careers, to find people that are like-minded, and to also stretch beyond those people that are similar, to ones we can really learn from."],
    ] },
    { h: 'Put your intention out there', t: '11:47', say: [
      ['Karen', "A long time ago, I had an intention that I wanted to have an international community. I was in a conversation with someone who had an international presence, and I just said to her, these are the topics that I can speak about. Keep me in mind."],
      ['Karen', "Communicate your intention to people. Share your stories. Be open to this exchange process."],
    ] },
    { h: 'What is a leader?', t: '14:10', say: [
      ['Karen', "I think a leader needs to be authentic. It means to show up with integrity. It needs to be someone who can inspire people. It's relationships, it's mentoring, it's creating a vision, it's building a community."],
      ['Karen', "Management, in contrast, involves more of an operational responsibility. I can look at myself and say I'm a manager and I'm a leader in different ways."],
    ] },
    { h: 'Supervisors who had no choice', t: '17:48', say: [
      ['Liam', "It's really interesting to think about the situations where those supervisors were placed in that spot without choice. They were instructed that they will be having a student."],
      ['Karen', "I do think it's every single one of our responsibilities to be there to help mentor the next generation of occupational therapy practitioners. So anybody who's reluctant, come talk to me."],
    ] },
    { h: 'Leading with a team', t: '26:18', say: [
      ['Karen', "I have been in some major leadership roles. I wasn't lonely, because one of the things that was really important to me was to have a team, and for us to be aligned with each other."],
      ['Karen', "A leader needs to hear from people. I don't think, to be successful, it makes any sense to be alone and feel alone in those roles."],
    ] },
    { h: 'Advice for new graduates', t: '35:55', say: [
      ['Karen', "Please find balance in your life. I want you to enjoy your career as an occupational therapist, but I want you to also think about how you can live your best life, and what that means."],
      ['Karen', "Setting limits is really important, and I am a total work in progress here. If you don't take care of yourself, it's going to be hard to be there fully to work with clients."],
      ['Karen', "Always understand what occupational therapy is, and be proud to communicate it to everyone. It's never too early to say, I'm an occupational therapist and this is what I do."],
    ] },
  ],
  guest: { name: 'Karen Jacobs', about: 'Dr Karen Jacobs is an occupational therapist, a clinical professor at Boston University and a past president of the American Occupational Therapy Association. She has been an OT since 1979.' },
  related: [
    ['Lead like a coach', '/events/leading-allied-health-teams', 'What sports clubs can teach a clinic.'],
    ['Saying no: boundary setting', '/events/boundary-setting', 'Scripts and steps for protecting your time.'],
    ['Meet the team', '/team', 'The OTs at Estus Health.'],
  ],
}
