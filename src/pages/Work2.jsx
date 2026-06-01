import IntroPane from '../components/IntroPane.jsx'
import banner from '../assets/b2 copy.webp'
import chillerOverview from '../assets/Chiller Overview.webp'
import chillerProcess from '../assets/Chiller Process.webp'
import pumpAnalysis from '../assets/Pump Analysis.webp'

function Work2({ onNavigate }) {
  return (
    <div className="home-layout">
      <IntroPane
        title="From Alarms to Insights"
        subtitle="Redesigning a water treatment dashboard to improve visibility, automation, and response time."
        largeTitle
      />

      <article className="work-pane">
        <button
          type="button"
          className="work-back"
          onClick={() => onNavigate('home')}
        >
          / BACK
        </button>

        <div className="work-banner">
          <img src={banner} alt="From Alarms to Insights banner" />
        </div>

        <section className="work-section">
          <h2 className="work-section-label">The Challenge</h2>
          <p>The existing system suffered from:</p>
          <ul className="work-list">
            <li>Limited visibility into plant operations</li>
            <li>Slow identification of critical issues</li>
            <li>Cluttered interfaces with poor visual hierarchy</li>
            <li>Heavy dependence on manual monitoring and control</li>
          </ul>
          <p>
            As a result, operators often required additional time to identify
            faults, respond to warnings, and perform routine operational tasks.
          </p>
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Approach</h2>
          <p>
            To understand the operational challenges, I analysed existing
            screens, process diagrams, and user workflows while collaborating
            with the Customer Success and engineering teams. Based on these
            insights, I focused on improving information hierarchy and alert
            visibility to help users make faster and more informed decisions.
          </p>
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Visual Process Mapping</h2>
          <p>
            To simplify monitoring, we introduced a visual process map that
            represents the entire chiller workflow in a single view.
            Color-coded equipment and pipelines help users quickly identify
            normal, running, trip, and fault conditions, enabling faster issue
            detection and improving overall process visibility.
          </p>
          <img
            className="work-section-image"
            src={chillerProcess}
            alt="Chiller process map"
          />
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Chiller Overview</h2>
          <p>
            The Chiller Overview dashboard provides a centralized view of all
            chillers, allowing users to monitor key performance metrics,
            operational status, and energy consumption from a single screen. It
            combines individual chiller insights with plant-level KPIs and
            trends, enabling faster performance analysis and operational
            decision-making.
          </p>
          <img
            className="work-section-image"
            src={chillerOverview}
            alt="Chiller Overview dashboard"
          />
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Pump Analysis</h2>
          <p>
            The Pump Analysis dashboard provides a consolidated view of pump
            health, operational status, run hours, and energy consumption
            across the plant. By combining equipment status with performance
            trends, it helps users quickly identify underperforming pumps,
            monitor utilization, and optimize maintenance planning.
          </p>
          <img
            className="work-section-image"
            src={pumpAnalysis}
            alt="Pump Analysis dashboard"
          />
        </section>

        <button
          type="button"
          className="work-back work-back-bottom"
          onClick={() => onNavigate('home')}
        >
          / BACK TO PROJECTS
        </button>
      </article>
    </div>
  )
}

export default Work2
