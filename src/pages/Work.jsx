import IntroPane from '../components/IntroPane.jsx'
import banner from '../assets/b2.webp'
import systemImg from '../assets/system.webp'
import token1 from '../assets/token1.webp'
import token2 from '../assets/token2.webp'
import productSpecific1 from '../assets/product specific1.webp'
import productSpecific2 from '../assets/product specific2.webp'

function Work({ onNavigate }) {
  return (
    <div className="home-layout">
      <IntroPane
        title="Flask design system"
        subtitle="Evolving from static UI design to vibe-coded product systems."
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
          <img src={banner} alt="Flask design system" />
        </div>

        <section className="work-section">
          <h2 className="work-section-label">Challenge</h2>
          <p>
            The product ecosystem included multiple dashboards and
            operational workflows built over time by different designers
            and developers. As the platform expanded, maintaining
            consistency, scalability, and development efficiency became
            increasingly difficult.
          </p>
        </section>

        <section className="work-section">
          <h2 className="work-section-label">My Role</h2>
          <ul className="work-list">
            <li>Token structuring exploration multiple</li>
            <li>Product-specific component organisation &amp; design</li>
            <li>
              Collaboration with developers during implementation and
              testing
            </li>
            <li>Vibe-coding dashboard related feature</li>
          </ul>
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Initial Approach</h2>
          <p>
            Instead of building every component from scratch, the team
            initially used the Material Design system as a foundational
            reference.
          </p>
          <p>
            One of the main reasons for choosing Material Design was that
            the existing product ecosystem was already built using an
            Angular-based frontend structure, and Material Design aligned
            well with that architecture.
          </p>

          <h3 className="work-sub-heading">Why We Moved Beyond Material Design</h3>
          <p>
            Limited flexibility for product-specific or custom components
            &amp; challenges in building a highly customisable theme
            architecture.
          </p>
          <p>
            The Material Design system&rsquo;s Angular-based structure was
            not fully optimised for emerging AI-assisted development
            workflows. After researching multiple approaches, the team
            adopted a more scalable system structure inspired by the Blade
            Design System philosophy.
          </p>

          <h3 className="work-sub-heading">System Foundations</h3>
          <p>
            We adopted the Blade Design System approach as the foundational
            base for our design system. Instead of building everything from
            scratch, we customised its structure, tokens, and theming
            approach to better align with our product requirements and
            enterprise dashboard workflows.
          </p>
          <p>
            The system was built progressively, starting with high-usage
            foundational components. Once the foundations became stable,
            more workflow-specific components were introduced.
          </p>
          <img
            className="work-section-image"
            src={systemImg}
            alt="System foundations"
          />
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Token Architecture</h2>
          <p>
            To improve scalability and maintainability, semantic tokens
            were introduced for colours, typography, border, spacing and
            elevation.
          </p>
          <p>
            To improve usability and adoption, a simplified token naming
            structure was introduced. Instead of following more complex
            naming patterns from Material Design and Blade Design System,
            tokens were categorized based on clear UI purposes such as
            background, text, border, and elevation. This made the system
            easier for both designers and developers to understand and
            scale consistently.
          </p>
          <img
            className="work-section-image"
            src={token1}
            alt="Token architecture overview"
          />
          <img
            className="work-section-image"
            src={token2}
            alt="Token naming structure"
          />
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Product-Specific Components</h2>
          <p>
            Many required components did not exist in the considered design
            systems; as a result, some were designed completely from
            scratch, and others were modified from existing components.
          </p>
          <p>
            Eg, Accordion: Existing component expands and collapses on
            click, but as per product requirement, we want an action button
            within the accordion.
          </p>
          <img
            className="work-section-image"
            src={productSpecific1}
            alt="Product-specific components"
          />
          <img
            className="work-section-image"
            src={productSpecific2}
            alt="Accordion component variant"
          />
        </section>

        <section className="work-section">
          <h2 className="work-section-label">
            AI-Assisted Development &amp; Vibe Coding
          </h2>
          <p>
            One of the major reasons behind this decision was reducing
            dependency on developers for smaller UI updates and
            component-level changes. Earlier, even minor updates required
            design-to-development handoffs, which increased iteration time
            and slowed down the overall design system progress.
          </p>
          <p>
            Since frontend resources were limited, developers were unable
            to dedicate continuous bandwidth to the design system alongside
            product development work. This created delays in component
            completion and implementation cycles.
          </p>
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Challenges Faced</h2>
          <ul className="work-list">
            <li>
              Identifying a good design system that aligned with our
              product workflows, frontend architecture, and scalability
              goals.
            </li>
            <li>
              Designing product-specific components where some edge cases
              and future use cases were initially missed.
            </li>
            <li>
              Communication gaps between design and development teams
              increased iteration cycles and delayed implementation.
            </li>
            <li>
              During vibe coding experiments, generated outputs varied
              across users even while using the same SDK, design system,
              and MCP structure.
            </li>
          </ul>
        </section>

        <section className="work-section">
          <h2 className="work-section-label">Key Learnings</h2>
          <ul className="work-list">
            <li>
              A design system is not only about visual consistency &mdash;
              it is also connected to frontend architecture, scalability,
              AI workflows, and product thinking.
            </li>
            <li>
              Gained a better understanding of MCP workflows, reusable
              component architecture, and how structured systems improve
              AI-generated outputs.
            </li>
            <li>
              Learned how structured prompting and proper context improve
              reliability in vibe coding workflows.
            </li>
            <li>
              Started focusing more on why technical and system-level
              decisions are made and how they affect long-term scalability
              and implementation.
            </li>
          </ul>
        </section>

        <a
          className="work-more"
          href="https://medium.com/@vny.ux/flask-design-system-4abde390ec8b"
          target="_blank"
          rel="noreferrer"
        >
          <span>MORE DETAIL</span>
          <svg
            className="work-more-arrow"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="4" y1="12" x2="20" y2="12" />
            <polyline points="14 6 20 12 14 18" />
          </svg>
        </a>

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

export default Work
