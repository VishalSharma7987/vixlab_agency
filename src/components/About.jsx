import { scrollToEl } from '../lib/smoothScroll'
import { useReveal } from '../lib/motion'
import SplitHeading from './SplitText'

export default function About() {
  const reveal = useReveal()

  const values = [
    'Direct communication',
    'Proven, boring tech',
    'Weekly demos',
    'Design that ships',
    'Honest timelines',
    'Support after launch',
  ]

  const skills = ['AI Agents', 'Web Apps', 'Mobile', 'Automation']

  const milestones = [
    { year: '2024', text: 'VixLabs founded' },
    { year: '2024', text: 'First web and mobile builds delivered' },
    { year: '2025', text: 'Moved into AI agents, RAG and voice' },
    { year: '2026', text: 'AI and automation, most of what we build' },
  ]

  return (
    <section className="section about reveal-group" id="about" ref={reveal}>
      <div className="container">
        <div className="about-grid">
          {/* Visual Side */}
          <div className="about-visual">
            <div className="about-img-container">
              <div className="about-img-bg">
                <div className="about-card">
                  <div className="about-avatar">VL</div>

                  <div className="about-card-id">
                    <div className="about-card-name">VixLabs Agency</div>
                    <div className="about-card-role">AI &amp; Software Development</div>
                  </div>

                  <div className="about-skills">
                    {skills.map(skill => (
                      <span key={skill} className="about-skill">{skill}</span>
                    ))}
                  </div>

                  {/* Timeline */}
                  <ul className="about-timeline">
                    {milestones.map((m, i) => (
                      <li key={i} className="about-tl-item">
                        <span className="about-tl-dot" aria-hidden="true"></span>
                        <p className="about-tl-copy">
                          <span className="about-tl-year">{m.year}</span>
                          <span className="about-tl-text">{m.text}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="about-exp-badge">
                <div className="about-exp-number">2024</div>
                <div className="about-exp-text">Building<br />since</div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="about-text">
            <div>
              <div className="section-label">
                <span>◈</span> About VixLabs
              </div>
              <h2 className="section-title">
                <SplitHeading parts={['Turning ideas into']} />
                <SplitHeading
                  parts={[{ word: 'working products', className: 'gradient-text' }]}
                />
              </h2>
            </div>

            <p className="about-description">
              VixLabs started in 2024 with a shared frustration: too much agency work was slow, over-promised and thin once you looked under the hood. That is still the thing we try hardest not to become.
            </p>

            <p className="about-description">
              We work with startups, businesses and founders who need a reliable technology partner rather than a vendor. We start by understanding the problem, then pick the technology, whether that turns out to be an AI agent, a web app, a mobile build or an automation workflow. You talk to the people writing the code, you see progress every week, and nothing ships that we would not be happy to maintain ourselves.
            </p>

            <div className="about-values">
              {values.map(val => (
                <div key={val} className="about-value-item">
                  <div className="about-value-dot"></div>
                  {val}
                </div>
              ))}
            </div>

            <div className="about-actions">
              <button
                className="btn btn-primary"
                onClick={() => scrollToEl('#contact')}
                id="about-cta-primary"
              >
                Work with us
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => scrollToEl('#portfolio')}
                id="about-cta-secondary"
              >
                See our work
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
