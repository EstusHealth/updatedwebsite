/* ==========================================================================
   The rooms on the home page. One entry per problem.

   To add one: write it here, draw it in scenes.jsx under the same id, and
   pick the matching `need` from src/components/Finder.jsx. A link such as
   /?room=mornings opens the site on that room, so an ad or a short can land
   people on the problem it was about.

   Each switch says what the room is doing (`why`), what changes (`gain`) and
   what that looks like at home (`real`). `thought` is the bubble it clears:
   16 characters at most, so it stays readable on a phone. Keep every reason
   clinically true. `now` is the short opener used on phones, where the room
   plays one thought at a time. Evening light keeps people up; morning light helps.
   ========================================================================== */
export const SCENARIOS = [
  {
    id: 'sleep',
    tab: 'Sleep',
    need: 'sleep',
    ask: "Can't sleep at night?",
    now: '8:30pm. Tired, but wide awake.',
    start: "8:30pm. Tired, but wide awake. Here's what's keeping them up.",
    done: 'Asleep.',
    help: 'Get help with sleep',
    themeSwitch: 'light', // this one is the site's real dim mode
    switches: [
      { id: 'light', label: 'Dim the big light', thought: 'is it daytime?', why: "Bright light at night tells the body it's still daytime.", gain: 'Now the body can tell it is night.', real: 'At home: lamps only after dinner. This whole site just dimmed too.' },
      { id: 'noise', label: 'Turn off the TV', thought: 'what was that?', why: 'A busy screen keeps the brain listening.', gain: 'Nothing left to listen out for.', real: 'At home: screens out of the bedroom, or a steady sound like a fan.' },
      { id: 'bag', label: "Pack tomorrow's bag", thought: "where's my hat?", why: 'Loose ends turn into bedtime worries.', gain: 'Tomorrow is sorted, so there is less to worry about.', real: 'At home: one hook by the door, packed before dinner.' },
      { id: 'list', label: 'Write the list down', thought: 'sign the form!', why: "The brain keeps repeating things so it won't forget.", gain: "It's on paper, so the brain can let go.", real: 'At home: a notepad next to the bed.' },
    ],
  },
  {
    id: 'mornings',
    tab: 'Mornings',
    need: 'mornings',
    ask: 'Mornings a mess?',
    now: '8:05am. Time to go, and nobody is moving.',
    start: "8:05am. Time to go, and nobody is moving. Here's what's in the way.",
    done: 'Out the door.',
    help: 'Get help with mornings',
    switches: [
      { id: 'light', label: 'Open the curtains', thought: 'still sleepy...', why: "A dark room tells the body it's still night.", gain: 'Morning light helps the body wake up.', real: 'At home: curtains first, then breakfast near a window.' },
      { id: 'noise', label: 'Turn off the TV', thought: 'one more show', why: "It's hard to leave something fun halfway through.", gain: 'Nothing to be dragged away from.', real: 'At home: save the show for after school, when it can be finished.' },
      { id: 'bag', label: 'Put it all by the door', thought: "where's my shoe?", why: 'Hunting for things burns energy before the day starts.', gain: 'Everything is in one spot.', real: 'At home: one hook and one basket, packed the night before.' },
      { id: 'list', label: 'Shorten the list', thought: 'too many things!', why: 'Nine jobs at once is hard to start.', gain: "Two jobs. It's clear what comes next.", real: 'At home: two pictures on the door, shoes and bag.' },
    ],
  },
  {
    id: 'homework',
    tab: 'Homework',
    need: 'starting',
    ask: 'Homework a battle?',
    now: '4:30pm. Book open, nothing happening.',
    start: "4:30pm. The book is open and nothing is happening. Here's why.",
    done: 'Started.',
    help: 'Get help with homework',
    switches: [
      { id: 'desk', label: 'Clear the desk', thought: "ooh, what's this?", why: 'Everything in view is asking to be picked up.', gain: 'One thing in view, one thing to do.', real: "At home: a tray for anything that isn't homework." },
      { id: 'phone', label: 'Move the phone', thought: 'who messaged?', why: 'Each buzz pulls them out, and getting back in is slow.', gain: 'No buzz to pull them out.', real: 'At home: it charges in the kitchen until the break.' },
      { id: 'step', label: 'Write one small step', thought: "it's too big", why: 'A big job has no clear place to start.', gain: 'Step one is tiny, so starting is easier.', real: 'At home: a sticky note that says "write the date".' },
      { id: 'feet', label: 'Add a footrest', thought: "can't sit still", why: 'Dangling feet make the body work just to stay upright.', gain: 'Feet down, body steady, hands free.', real: 'At home: a sturdy box or a step stool under the desk.' },
    ],
  },
  {
    id: 'switching-off',
    tab: 'Switching off',
    short: 'Unwinding',
    need: 'shutdown',
    ask: "Can't switch off?",
    now: "6:30pm. Work's done. Their head isn't.",
    start: "6:30pm. Work finished an hour ago. Their head hasn't noticed.",
    done: 'Switched off.',
    help: 'Get help switching off',
    switches: [
      { id: 'laptop', label: 'Shut the laptop away', thought: 'one more email', why: "An open laptop looks like a job that isn't finished.", gain: 'Work is shut, so the day has an end.', real: 'At home: lid down, out of sight, same time each day.' },
      { id: 'phone', label: 'Silence work pings', thought: 'was that work?', why: 'Every ping pulls you back to your desk.', gain: 'Work has to wait until tomorrow.', real: 'At home: work apps muted after 6pm.' },
      { id: 'list', label: 'Write tomorrow down', thought: 'call them back!', why: 'Loose jobs keep looping until they have a place to go.', gain: "It's on paper, so the brain can let go.", real: 'At home: three lines on a notepad, then stop.' },
      { id: 'badge', label: 'Hang up the lanyard', thought: 'still on duty', why: 'Still dressed for work? Nothing says the day is over.', gain: 'A clear signal: this is home time.', real: 'At home: change clothes, or do one lap of the block.' },
    ],
  },
]
