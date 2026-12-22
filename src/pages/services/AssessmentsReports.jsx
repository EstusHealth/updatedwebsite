import SEO, { breadcrumb, service } from '../../components/SEO'
import { PageHero, CTABand, Btn, BookButton, Portrait, SecIntro } from '../../components/Bits'

const OFFER = [
  ['Functional capacity assessments', 'Comprehensive assessment of your ability to perform daily activities, manage self-care, participate in work or study, and engage in community life. We assess what you can actually do on good days, bad days, and everything in between.', 'Often requested for NDIS applications, plan reviews, or other funding bodies.'],
  ['NDIS reports', 'Reports written specifically for NDIS purposes, using the language and evidence base that reviewers need to see. We understand what the NDIA looks for and how to present information effectively.', 'For access requests, plan reviews, or supporting specific funding items.'],
  ['OT progress reports', 'Documentation of ongoing therapy: goals, progress, barriers, and recommendations. Useful for NDIS reporting, sharing with other providers, or just having a clear record of the work.', null],
  ['Home and environment assessments', 'Assessment of physical and sensory environments, identifying barriers, modifications, and supports that could improve daily functioning. Particularly useful for sensory profiles and executive function challenges.', null],
]

const APPROACH = [
  ['Low-demand process', 'We structure assessments to minimise overwhelm. No marathon sessions or unnecessary questioning.'],
  ['Accurate capacity representation', "We don't just assess you on a good day. We explore the full range of your capacity, including what happens when you're depleted or flaring."],
  ['Strengths alongside challenges', "Our reports include what's working, not just what's difficult. A full picture leads to better recommendations."],
  ['Practical recommendations', 'Every report ends with clear, actionable recommendations. Not generic suggestions, but specific next steps tailored to your situation.'],
]

const STEPS = [
  ['Initial conversation', 'We discuss what you need the assessment for, gather background information, and plan how to structure sessions to work for you.'],
  ['Assessment sessions', 'Usually 2 to 3 sessions depending on complexity. We combine conversation, observation, and standardised tools as appropriate. Breaks are always okay.'],
  ['Report writing', 'We compile findings into a clear, professional report. Turnaround is typically 2 to 3 weeks depending on current workload.'],
  ['Feedback session', "We talk through the report with you before finalising. You can ask questions, request clarifications, or flag anything that doesn't feel accurate."],
]

export default function AssessmentsReports() {
  return (
    <>
      <SEO
        title="Functional Capacity & NDIS Reports | Estus Health"
        description="Functional capacity assessments, NDIS reports and OT documentation from neuroaffirming occupational therapists in Perth. Clear and practical."
        path="/services/assessments-reports"
        schema={[
          service({
            name: 'Assessments & Reports',
            description: 'Functional capacity assessments, NDIS reports, OT progress reports, and home and environment assessments, written with a low-demand process and practical recommendations.',
            path: '/services/assessments-reports',
          }),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Assessments & Reports', path: '/services/assessments-reports' },
          ]),
        ]}
      />
      <PageHero title="OT assessments and reports that get used"
        sub="A functional capacity assessment, an NDIS report, or documentation for something else. We write clear, practical reports that capture the full picture and turn into real recommendations."
        sub2="All assessments are with Nik.">
        <BookButton big />
        <Btn to="/contact#pros" variant="btn--ghost" big>I'm referring a client</Btn>
      </PageHero>

      <section aria-labelledby="offer-title">
        <div className="wrap">
          <SecIntro title="What we write" id="offer-title" />
          <div className="grid grid-2" style={{ gap: '48px 64px' }}>
            {OFFER.map(([h, p, note]) => (
              <div key={h}>
                <h3 style={{ fontSize: '1.625rem', marginBottom: 10 }}>{h}</h3>
                <p style={{ color: 'var(--text-soft)', margin: 0 }}>{p}</p>
                {note && <p style={{ margin: '12px 0 0' }}><b>{note}</b></p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="approach-title">
        <div className="wrap hero-split">
          <div>
            <h2 className="sec-head" id="approach-title">We don't just assess you on a good day.</h2>
            <div className="who" style={{ marginTop: 36 }}>
              <Portrait id="nik" name="Nik Peshwani" sizes="120px" />
              <div className="txt"><span className="nm" style={{ color: '#fff' }}>Nik Peshwani</span><span style={{ color: 'var(--on-dark-soft)' }}>Does every Estus assessment and report</span></div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 28 }}>
            {APPROACH.map(([h, p]) => <div key={h}><h3 style={{ fontSize: '1.4375rem', marginBottom: 6 }}>{h}</h3><p style={{ margin: 0 }}>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-title" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <SecIntro title="What to expect" id="steps-title" />
          <ol className="seq">{STEPS.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
        </div>
      </section>

      <CTABand
        title="Need an assessment?"
        body="Get in touch to discuss what you need and we'll let you know how we can help."
        buttons={<><BookButton big /><Btn to="/contact#pros" variant="btn--ghost" big>I'm referring a client</Btn></>}
      />
    </>
  )
}
