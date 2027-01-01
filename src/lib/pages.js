/* ==========================================================================
   Every page and the file that draws it. Each one is its own chunk, so a
   visitor only downloads the page they are on.

   Adding a page: add it here and to src/lib/routes.js. The build checks that
   the two lists match. Old URLs are redirected in vercel.json, and App.jsx
   reads the same file, so a redirect is only ever written once.
   ========================================================================== */
import { createElement } from 'react'

/* Like React.lazy, but once `preload()` has finished the page renders straight
   away. main.jsx preloads the first page, so there is no loading flash. */
function page(load) {
  let Loaded = null
  let pending = null
  const preload = () => (pending ??= load().then((m) => { Loaded = m.default }))
  function Page() {
    if (!Loaded) throw preload()
    return createElement(Loaded)
  }
  Page.preload = preload
  return Page
}

export const PAGES = {
  '/': page(() => import('../pages/Home')),
  '/team': page(() => import('../pages/Team')),
  '/contact': page(() => import('../pages/Contact')),
  '/what-to-expect': page(() => import('../pages/WhatToExpect')),
  '/clients': page(() => import('../pages/Clients')),
  '/book-your-call': page(() => import('../pages/BookYourCall')),
  '/ai': page(() => import('../pages/ForAI')),

  '/events': page(() => import('../pages/resources/Events')),
  '/events/gaming-informed-therapy': page(() => import('../pages/events/GamingInformedTherapyWebinar')),
  '/events/boundary-setting': page(() => import('../pages/events/BoundarySettingWebinar')),
  '/events/gaming-and-kids': page(() => import('../pages/talks/GamingAndKids')),
  '/events/building-independence': page(() => import('../pages/talks/BuildingIndependence')),
  '/events/new-parent-burnout': page(() => import('../pages/talks/NewParentBurnout')),
  '/events/spotting-stress-early': page(() => import('../pages/talks/SpottingStressEarly')),
  '/events/minecraft-server-for-therapy': page(() => import('../pages/talks/MinecraftServerForTherapy')),
  '/events/ot-mentors-and-networking': page(() => import('../pages/talks/OTMentorsAndNetworking')),
  '/events/leading-allied-health-teams': page(() => import('../pages/talks/LeadingAlliedHealthTeams')),
  '/events/allied-health-referrals': page(() => import('../pages/talks/AlliedHealthReferrals')),
  '/events/building-an-ot-practice': page(() => import('../pages/talks/BuildingAnOTPractice')),

  '/services/occupational-therapy': page(() => import('../pages/services/OccupationalTherapy')),
  '/services/gaming-informed-therapy': page(() => import('../pages/services/GamingInformedTherapy')),
  '/services/assessments-reports': page(() => import('../pages/services/AssessmentsReports')),
  '/services/small-hinges': page(() => import('../pages/services/ShortTermOT')),

  '/resources': page(() => import('../pages/resources/ResourcesHub')),
  '/resources/understanding-pda': page(() => import('../pages/resources/UnderstandingPDA')),
  '/resources/late-autism-diagnosis': page(() => import('../pages/resources/LateAutismDiagnosis')),
  '/resources/executive-function-complex-health': page(() => import('../pages/resources/ExecutiveFunction')),
  '/resources/eds-hsd': page(() => import('../pages/resources/EdsHsd')),
  '/resources/commcard': page(() => import('../pages/resources/CommCard')),
  '/resources/open-loops': page(() => import('../pages/resources/OpenLoops')),
  '/resources/lexicon': page(() => import('../pages/resources/Lexicon')),
  '/resources/second-brain': page(() => import('../pages/resources/SecondBrain')),
  '/resources/driving-ot': page(() => import('../pages/resources/DrivingOT')),

  '/resources/pda-quiz': page(() => import('../pages/quizzes/PDAQuiz')),
  '/resources/chronotype-quiz': page(() => import('../pages/quizzes/ChronotypeQuiz')),
  '/resources/energy-quiz': page(() => import('../pages/quizzes/EnergyQuiz')),
  '/resources/burnout-quiz': page(() => import('../pages/quizzes/BurnoutQuiz')),
  '/resources/gaming-quiz': page(() => import('../pages/quizzes/GamingQuiz')),
  '/resources/rpg-character-quiz': page(() => import('../pages/quizzes/RPGCharacterQuiz')),
  '/resources/eds-hsd-quiz': page(() => import('../pages/quizzes/EDSQuiz')),
  '/resources/learner-driver-quiz': page(() => import('../pages/quizzes/LearnerDriverQuiz')),
  '/resources/sensory-profile': page(() => import('../pages/quizzes/SensoryProfileQuiz')),
  '/resources/boundary-style-quiz': page(() => import('../pages/quizzes/BoundaryStyleQuiz')),
}

export const NotFoundPage = page(() => import('../pages/NotFound'))

export const cleanPath = (p) => p.replace(/\/+$/, '') || '/'
export const pageFor = (pathname) => PAGES[cleanPath(pathname)]
