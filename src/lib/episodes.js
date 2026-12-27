/* ==========================================================================
   Podcast episodes in the home page hero (src/components/LatestMedia.jsx).

   Four at a time, one per colour of the logo bar. The first one is showing
   when the page opens. To feature a new episode, put it at the top and drop
   the last one. Pick ones a parent or client would want to watch: the business
   and leadership episodes live on YouTube.

   `videoId` is the YouTube ID. `ep` is the episode number, and finds the
   picture: the YouTube thumbnail, saved in public/img as episode-NN.webp
   (1280 wide), episode-NN-720.webp and episode-NN-360.webp.
   ========================================================================== */
export const EPISODES = [
  { ep: '14', videoId: 'ZCMlTEt8LyQ', title: 'Gaming is the way in', guest: 'Andrew Kinch', mins: 68 },
  { ep: '12', videoId: 'HuwnyP5wtvQ', title: 'Building independence', guest: 'Yosmerys Aparicio Cuencas', mins: 81 },
  { ep: '05', videoId: 'eZIELzzurF0', title: 'New dad energy', guest: 'Nic Voican', mins: 78 },
  { ep: '04', videoId: '9jKGOPxFdI4', title: 'The future of OT', guest: 'Arif Kamil', mins: 99 },
]
