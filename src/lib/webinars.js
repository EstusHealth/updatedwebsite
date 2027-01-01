/* ==========================================================================
   Webinar catalogue. One source of truth for our recorded workshops, shared by
   the cards on the media page (/events) and the hero of each webinar's
   own dedicated page. The rich, interactive content for a webinar lives in its
   page component (src/pages/events/*); this file holds only the index metadata.

   `videoId` is a YouTube ID. `still` is its thumbnail, saved in public/img so
   pages do not call YouTube until someone presses play. `dateISO` is when the workshop ran; `uploadISO` is when the
   current recording went up on YouTube (used for the video schema). To publish
   a new webinar: add an entry here, create its page component, and wire the
   route in App.jsx. They also show in Watch and listen on the home page, and on the
   resources hub through <LatestWebinars />.

   `talk: true` means its page uses the shared design in
   src/components/TalkPage.jsx. Those stay out of <LatestWebinars />.
   ========================================================================== */

export const WEBINARS = [
  {
    slug: 'boundary-setting',
    path: '/events/boundary-setting',
    tag: 'Workshop',
    title: 'Saying No: Boundary Setting',
    subtitle: 'Boundaries for neurodivergent brains, without the burnout',
    presenter: 'Liam Fagan & Nic Voican',
    videoId: '5I4NgKs5Ci4',
    still: '/img/webinar-boundary-setting.webp',
    dateISO: '2026-07-16',
    uploadISO: '2026-11-30',
    dateLabel: 'July 2026',
    duration: '~56 min',
    secs: 3348,
    who: ['families'],
    line: 'What a boundary is, six steps to set one, and what to do when people push back.',
    blurb:
      'What a boundary actually is (and the four things people mistake for one), the porous to rigid spectrum, the eight domains of life boundaries touch, and a six-step way to set them. Work through interactive tools, copy-ready scripts, and a troubleshooting guide for when you get push-back.',
  },
  {
    slug: 'gaming-informed-therapy',
    path: '/events/gaming-informed-therapy',
    tag: 'Workshop',
    title: 'Gaming-Informed Therapy',
    subtitle: 'Why the controller belongs in the clinic room',
    presenter: 'Liam Fagan',
    videoId: '53yh4yEU20k',
    still: '/img/webinar-gaming.webp',
    dateISO: '2026-05-22',
    uploadISO: '2026-11-30',
    dateLabel: 'May 2026',
    duration: '~84 min',
    secs: 5040,
    who: ['families', 'pros'],
    line: 'How an OT uses games in therapy, the best ones to try, and live Q&A.',
    blurb:
      'How gaming, used with intention, becomes a bridge to communication, regulation and real-world goals for autistic, ADHD and PDA-profile clients. Watch the full workshop, browse a therapist-tested library of co-op games, and see the frameworks behind the play.',
  },
  {
    slug: 'minecraft-third-space',
    path: '/events/minecraft-server-for-therapy',
    talk: true,
    tag: 'Webinar',
    title: 'Minecraft as a Third Space',
    subtitle: 'Setting up a neuroaffirming server for clients',
    presenter: 'Liam Fagan & Reuben Seah',
    videoId: 'Z-f3WCRiVxM',
    still: '/img/webinar-minecraft.webp',
    uploadISO: '2026-12-01',
    duration: '~28 min',
    secs: 1671,
    who: ['pros'],
    line: 'Why a server helps kids connect between sessions, and how to set one up.',
    blurb:
      'Why a Minecraft server works as a third space for neurodivergent kids between therapy sessions, Java or Bedrock, setting the rules together with the kids, and a live walkthrough of creating and running a whitelisted server.',
  },
]

// Newest first, by the date the workshop ran.
export const latestWebinars = (n = 2) =>
  WEBINARS.filter((w) => !w.talk).sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, n)

export const webinarBySlug = (slug) => WEBINARS.find((w) => w.slug === slug)
