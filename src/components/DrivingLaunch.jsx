import { Link } from 'react-router-dom'
import Live from './Live'
import { DRIVING_WAITLIST } from '../lib/site'

/* ==========================================================================
   Driving on the Spectrum: the launch block. On the home page (in "Ways to
   work with us") and the Driving OT page.

   The footage is public/clips/driving-launch.mp4: 20 seconds, silent, cut
   down from the launch short. Same rules as every other moving photo on the
   site (see Live.jsx): still first, a pause button, and it stays still if
   movement is turned off. The subject sits on the right of the frame, so the
   words can sit on the left. The words are real text, never part of the video.

   The service has not launched. Keep "Coming soon" until bookings open.
   ========================================================================== */
export default function DrivingLaunch({ as: H = 'h3', link = true }) {
  return (
    <div className="drive-launch on-fill">
      <Live name="driving-launch" label="driving in Perth, a car from above, and Liam walking up a sunny lane">
        <img src="/clips/driving-launch.webp" alt="" loading="lazy" width="1600" height="680" />
      </Live>
      <div className="drive-launch-words">
        <p className="drive-launch-tag">Coming soon. Launching 2027.</p>
        <H>Driving on the Spectrum</H>
        <p>OT driving assessments, in person in Perth. For learners who want a clear path forward, and anyone still deciding if driving is for them.</p>
        <div className="hero-cta">
          <a className="btn btn--white" href={DRIVING_WAITLIST} target="_blank" rel="noopener">Join the waitlist</a>
          {link && <Link className="text-link" to="/resources/driving-ot">Try our free driving tools</Link>}
        </div>
      </div>
    </div>
  )
}
