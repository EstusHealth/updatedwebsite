/* ==========================================================================
   Every episode of Performance Lab: Protocols that is on YouTube, newest
   first. One list, two places:
     - the media page (/events) shows all of them
     - Watch and listen on the home page shows the ones with a `home` number, in that order.
       Four at a time, one per colour of the logo bar. Pick ones a parent or
       client would want to watch.

   To add an episode: put it at the top here and add its chapters to
   chapters.js. `ep` finds the pictures, saved in public/img from the YouTube
   thumbnail: episode-NN-720.webp, plus episode-NN.webp (1280 wide) and
   episode-NN-360.webp if it goes on the home page.
   `page` is the episode's own page, written in src/pages/talks. Copy one of
   those files to start a new one, then add it to pages.js, routes.js and
   public/llms.txt.
   `who`: families (clients, parents), pros (clinicians, practice owners).
   Only use both when it is a good watch for both, or the filter does nothing.
   ========================================================================== */
export const EPISODES = [
  { ep: '15', page: '/events/building-an-ot-practice', videoId: 'jgq70z4aleg', title: 'After the NDIS boom', guest: 'Alyce Svensk', mins: 54, secs: 3268, who: ['pros'], line: 'How to build an OT practice that lasts, and why Alyce closed hers.' },
  { ep: '14', page: '/events/gaming-and-kids', videoId: 'ZCMlTEt8LyQ', title: 'Gaming is the way in', guest: 'Andrew Kinch', mins: 68, secs: 4074, who: ['families', 'pros'], home: 1, line: "What a young person's games can tell you, and how to talk about them." },
  { ep: '13', page: '/events/allied-health-referrals', videoId: 'aNQDsyjTFTU', title: 'Stop talking to everyone', guest: 'Laura Maguire', mins: 78, secs: 4668, who: ['pros'], line: 'What a CRM really does, and where referrals come from.' },
  { ep: '12', page: '/events/building-independence', videoId: 'HuwnyP5wtvQ', title: 'Building independence', guest: 'Yosmerys Aparicio Cuencas', mins: 81, secs: 4856, who: ['families'], home: 2, line: 'Habits, sleep, late diagnosis and getting help before a crisis.' },
  { ep: '09', page: '/events/leading-allied-health-teams', videoId: 'OVPU5TPElps', title: 'Lead like a coach', guest: 'Trystan Conway', mins: 58, secs: 3467, who: ['pros'], line: 'What footy and NFL clubs can teach a clinic about its people.' },
  { ep: '05', page: '/events/new-parent-burnout', videoId: 'eZIELzzurF0', title: 'New dad energy', guest: 'Nic Voican', mins: 78, secs: 4681, who: ['families'], home: 3, line: 'Burnout, routines and doing just enough when a baby arrives.' },
  { ep: '04', page: '/events/spotting-stress-early', videoId: '9jKGOPxFdI4', title: 'The future of OT', guest: 'Arif Kamil', mins: 99, secs: 5965, who: ['families', 'pros'], home: 4, line: 'Two gamer OTs on Minecraft servers, wearables and AI in therapy.' },
  { ep: '02', page: '/events/ot-mentors-and-networking', videoId: 'Gv9TXWXC0PI', title: 'Find your people', guest: 'Karen Jacobs', mins: 42, secs: 2522, who: ['pros'], line: 'Networks, mentors and leading without feeling alone.' },
].map((e) => ({ ...e, slug: `ep-${e.ep}`, path: e.page, uploadISO: '2026-12-26' }))

export const HOME_EPISODES = EPISODES.filter((e) => e.home).sort((a, b) => a.home - b.home)
