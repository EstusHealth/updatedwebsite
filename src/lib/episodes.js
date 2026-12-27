/* ==========================================================================
   Podcast episodes in the home page hero (src/components/LatestMedia.jsx).

   Four at a time, one per colour of the logo bar. The first one is showing
   when the page opens. To feature a new episode, put it at the top and drop
   the last one. Pick ones a parent or client would want to watch: the business
   and leadership episodes live on YouTube.

   `videoId` is the YouTube ID. `photo` is the guest with the background cut
   out, saved in public/img: file name, width, height, and how wide to show it
   (percent of the picture area). No photo? Liam stands there by himself.
   ========================================================================== */
export const EPISODES = [
  { videoId: 'ZCMlTEt8LyQ', title: 'Gaming is the way in', guest: 'Andrew Kinch', mins: 68, photo: { src: 'pod-andrew', w: 633, h: 465, show: 82 } },
  { videoId: 'HuwnyP5wtvQ', title: 'Building independence', guest: 'Yosmerys Aparicio Cuencas', mins: 81, photo: { src: 'pod-yosmerys', w: 711, h: 620, show: 84 } },
  { videoId: 'eZIELzzurF0', title: 'New dad energy', guest: 'Nic Voican', mins: 78, photo: { src: 'pod-nic', w: 900, h: 629, show: 100 } },
  { videoId: '9jKGOPxFdI4', title: 'The future of OT', guest: 'Arif Kamil', mins: 99 },
]
