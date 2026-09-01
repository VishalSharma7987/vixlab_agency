import { useRef } from 'react'
import { useReveal } from '../lib/motion'
import SplitHeading from './SplitText'
import ProcessTrail from './ProcessTrail'
const steps = [
  {
    number: '01',
    title: 'Discovery',
    desc: 'A couple of calls to understand the business, not just the brief. What are you selling, who to, and what has already been tried.',
    color: '#4f46e5',
  },
  {
    number: '02',
    title: 'Scope & estimate',
    desc: 'You get a written scope, a stack recommendation and a fixed price or a rate with a ceiling. If we think the scope is wrong, we say so here.',
    color: '#7c3aed',
  },
  {
    number: '03',
    title: 'Design',
    desc: 'Wireframes first, then full screens in Figma. You review a clickable prototype before a single line of production code is written.',
    color: '#be185d',
  },
  {
    number: '04',
    title: 'Build',
    desc: 'Two-week sprints with a working demo at the end of each one. You get a staging link on day one and it stays current throughout.',
    color: '#0e7490',
  },
  {
    number: '05',
    title: 'Launch',
    desc: 'Cross-browser testing, performance pass, analytics and a security review, then deployment. We handle DNS and hosting if you want us to.',
    color: '#047857',
  },
  {
    number: '06',
    title: 'Aftercare',
    desc: 'Thirty days of fixes included, then a retainer if you want one. Either way you own the code and the accounts from the start.',
    color: '#b45309',
  },
]

export default function Process() {
  const reveal = useReveal()
  const stepsRef = useRef(null)

  return (
    <section className="section process reveal-group" id="process" ref={reveal}>
      <div className="container">
        <div className="section-header reveal-head">
          <div className="section-label"><span>◈</span> How We Work</div>
          <h2 className="section-title">
            <SplitHeading
              parts={[
                'Six steps, ',
                { word: 'no surprises', className: 'gradient-text' },
              ]}
            />
          </h2>
          <p className="section-description">
            Nothing exotic here. It is the sequence we have settled on because it catches the expensive misunderstandings early, while they are still cheap to fix.
          </p>
        </div>

        <div className="process-steps" ref={stepsRef}>
          <ProcessTrail
            containerRef={stepsRef}
            markerSelector=".process-number"
            count={steps.length}
          />
          {steps.map((step, i) => (
            <div key={i} className="glass-card process-step reveal-item" id={`process-step-${i}`} style={{ '--i': i }}>
              <div
                className="process-number"
                style={{
                  background: `linear-gradient(135deg, ${step.color}, ${step.color}99)`,
                  boxShadow: `0 4px 20px ${step.color}40`,
                }}
              >
                {step.number}
              </div>
              <div className="process-step-title">{step.title}</div>
              <div className="process-step-desc">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
