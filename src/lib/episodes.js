/* ==========================================================================
   Podcast episodes in the home page hero (src/components/LatestMedia.jsx).

   The first one is the big one. The next three sit underneath it. To feature
   a new episode, put it at the top. Pick ones a parent or client would want to
   watch: the business and leadership episodes live on YouTube.

   `videoId` is the YouTube ID. The still is its thumbnail, saved in public/img
   as episode-NN.webp (1280 wide) and episode-NN-480.webp, so nothing loads
   from YouTube until someone presses play.
   ========================================================================== */
export const EPISODES = [
  { ep: '14', videoId: 'ZCMlTEt8LyQ', title: 'Gaming is the way in', guest: 'Andrew Kinch, GameAware', mins: 68, line: 'Why kids who switch off from school or therapy light up when you talk about games.' },
  { ep: '12', videoId: 'HuwnyP5wtvQ', title: 'Building independence', guest: 'Yosmerys Aparicio Cuencas, Supporting Communities Australia', mins: 81, line: 'Helping young people build habits, sleep and skills of their own.' },
  { ep: '05', videoId: 'eZIELzzurF0', title: 'New dad energy', guest: 'Nic Voican, Kintsugi OT', mins: 78, line: 'Burnout, routines and doing just enough when a baby arrives.' },
  { ep: '04', videoId: '9jKGOPxFdI4', title: 'The future of OT', guest: 'Arif Kamil, occupational therapist', mins: 99, line: 'Two gamer OTs on Minecraft servers, wearables and AI in therapy.' },
]
