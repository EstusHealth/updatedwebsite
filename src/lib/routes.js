/*
  Single source of truth for every indexable URL on the site.

  Three things derive from this list, so adding a page here is the only step
  needed to get it crawled:
    - public/sitemap.xml            (scripts/generate-sitemap.mjs, pre-build)
    - the <noscript> nav in index.html   (vite.config.js transformIndexHtml)
    - the prerender route list      (scripts/prerender.mjs, via the sitemap)

  generate-sitemap.mjs also validates this list against the page list in
  src/lib/pages.js and against public/llms.txt, and fails the build on a mismatch.
  A route missing here is a route that never gets prerendered, so the drift is
  worth catching loudly.

  Fields:
    path      Absolute, origin-relative. Trailing slash only for the standalone
              static apps under public/, which are directories, not SPA routes.
    label     Link text in the <noscript> nav. Plain text; escaped at build.
    group     Heading the nav groups this under.
    priority  sitemap.xml <priority>.
    lastmod   sitemap.xml <lastmod>. Hand-edited when the page's content
              meaningfully changes. Do NOT bulk-stamp these to today's date:
              a sitemap where every URL changed at once carries no signal.
    prerender Set false for pages that are already static HTML and have no
              React #root for the prerenderer to wait on. Omitted means true.
    unlisted  Set true for pages reached only by a direct link (for example
              from a form confirmation). Kept out of sitemap.xml, llms.txt
              and the <noscript> nav. The page itself
              should render <SEO noindex />.
*/

export const ROUTES = [
  // Main
  { path: '/', label: 'Home', group: 'Main', priority: 1.0, lastmod: '2026-12-27' },
  { path: '/team', label: 'Meet the Team', group: 'Main', priority: 0.8, lastmod: '2026-12-22' },
  { path: '/clients', label: 'Client Portal: Book, Move or Cancel', group: 'Main', priority: 0.6, lastmod: '2026-12-22' },
  { path: '/contact', label: 'Book a Free Call & Referrals', group: 'Main', priority: 0.9, lastmod: '2026-12-22' },
  { path: '/what-to-expect', label: 'What to Expect on Your Free Call', group: 'Main', priority: 0.5, lastmod: '2026-12-22' },
  { path: '/ai', label: 'Key Facts for AI Assistants', group: 'Main', priority: 0.5, lastmod: '2026-11-24' },
  { path: '/book-your-call', label: 'Book Your Call', group: 'Main', priority: 0.1, lastmod: '2026-12-22', unlisted: true },

  // Services
  { path: '/services/occupational-therapy', label: 'Occupational Therapy', group: 'Services', priority: 0.8, lastmod: '2026-12-22' },
  { path: '/services/small-hinges', label: 'Small Hinges Programs', group: 'Services', priority: 0.8, lastmod: '2026-12-22' },
  { path: '/services/gaming-informed-therapy', label: 'Gaming-Informed Therapy', group: 'Services', priority: 0.8, lastmod: '2026-12-22' },
  { path: '/services/assessments-reports', label: 'Assessments & Reports', group: 'Services', priority: 0.8, lastmod: '2026-12-22' },

  // Events
  { path: '/events', label: 'Podcasts & Webinars', group: 'Events', priority: 0.8, lastmod: '2026-12-27' },
  { path: '/events/gaming-informed-therapy', label: 'Gaming-Informed Therapy Webinar', group: 'Events', priority: 0.7, lastmod: '2026-12-01' },
  { path: '/events/boundary-setting', label: 'Boundary Setting Webinar', group: 'Events', priority: 0.7, lastmod: '2026-12-01' },
  { path: '/events/gaming-and-kids', label: 'Getting Kids Off Games Without a Fight', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/building-independence', label: 'Helping Young People Build Independence', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/new-parent-burnout', label: 'Early Signs of Parent Burnout', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/spotting-stress-early', label: 'Spotting Stress Early', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/minecraft-server-for-therapy', label: 'Setting Up a Safe Minecraft Server', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/ot-mentors-and-networking', label: 'Mentors and Networking for OTs', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/leading-allied-health-teams', label: 'Leading an Allied Health Team', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/allied-health-referrals', label: 'Getting Allied Health Referrals', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },
  { path: '/events/building-an-ot-practice', label: 'Building an OT Practice That Lasts', group: 'Events', priority: 0.7, lastmod: '2026-12-27' },

  // Guides and tools
  { path: '/resources', label: 'Free Resources', group: 'Free Resources', priority: 0.7, lastmod: '2026-12-22' },
  { path: '/resources/understanding-pda', label: 'Understanding PDA', group: 'Free Resources', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/late-autism-diagnosis', label: 'Late Autism Diagnosis', group: 'Free Resources', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/executive-function-complex-health', label: 'Executive Function & Complex Health', group: 'Free Resources', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/eds-hsd', label: 'EDS & HSD', group: 'Free Resources', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/commcard', label: 'CommCard', group: 'Free Resources', priority: 0.6, lastmod: '2026-12-22' },
  { path: '/resources/lexicon', label: 'The Shared Lexicon', group: 'Free Resources', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/open-loops', label: 'Open Loops', group: 'Free Resources', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/second-brain', label: 'Second Brain', group: 'Free Resources', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/driving-ot', label: 'Driving OT', group: 'Free Resources', priority: 0.6, lastmod: '2026-12-22' },

  // Quizzes
  { path: '/resources/pda-quiz', label: 'PDA Profile Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/chronotype-quiz', label: 'Chronotype Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/energy-quiz', label: 'Energy Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/burnout-quiz', label: 'Autistic Burnout Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/gaming-quiz', label: 'Gaming & Wellbeing Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/rpg-character-quiz', label: 'RPG Character Build Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/eds-hsd-quiz', label: 'EDS/HSD Management Style Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/learner-driver-quiz', label: 'Learner Driver Style Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/sensory-profile', label: 'Sensory Profile Quiz', group: 'Quizzes', priority: 0.6, lastmod: '2026-07-12' },
  { path: '/resources/boundary-style-quiz', label: 'Boundary Style Quiz', group: 'Quizzes', priority: 0.7, lastmod: '2026-07-18' },

  // Standalone apps: plain static HTML in public/, not React routes.
  { path: '/commcard/', label: 'CommCard App', group: 'Apps', priority: 0.6, lastmod: '2026-12-22', prerender: false },
  { path: '/giveway/', label: 'Give Way! WA Road Rules Practice', group: 'Apps', priority: 0.6, lastmod: '2026-12-22', prerender: false },
]

/* Routes the prerenderer must skip: no #root, so its readiness gate never
   resolves and the build would fail on a 15s timeout. */
export const NO_PRERENDER = new Set(
  ROUTES.filter((r) => r.prerender === false).map((r) => r.path),
)

/* Nav groups in declaration order, for the <noscript> fallback nav. */
export const LISTED = ROUTES.filter((r) => !r.unlisted)

export function routesByGroup() {
  const groups = new Map()
  for (const r of LISTED) {
    if (!groups.has(r.group)) groups.set(r.group, [])
    groups.get(r.group).push(r)
  }
  return [...groups]
}
