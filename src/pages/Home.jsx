import IntroPane from '../components/IntroPane.jsx'
import flask from '../assets/c1.webp'
import alarms from '../assets/c2.webp'
import card3 from '../assets/c3.webp'

const CARDS = [
  {
    title: 'Flask Design System',
    subtitle:
      'Evolving from static UI design to vibe-coded product systems.',
    description: 'Flask Design System',
    image: flask,
    target: 'work',
  },
  {
    title: 'From Alarms to Insights',
    subtitle:
      'Redesigning a water treatment dashboard to improve visibility, automation, and response time.',
    description: 'From Alarms to Insights',
    image: alarms,
    target: 'work2',
  },
  {
    title: 'UI Showcase',
    subtitle: 'A collection of UI designs focused on aesthetics',
    description: 'UI Showcase',
    image: card3,
    href: 'https://www.behance.net/vinayakdhinde',
  },
]

function Home({ onNavigate }) {
  return (
    <div className="home-layout">
      <IntroPane />

      <section className="projects-pane" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="projects-heading">
          PROJECTS
        </h2>

        <ul className="projects-list">
          {CARDS.map((p, i) => (
            <li key={i} className="project-card">
              <button
                type="button"
                className="project-card-link"
                onClick={() =>
                  p.href
                    ? window.open(p.href, '_blank', 'noopener,noreferrer')
                    : onNavigate(p.target)
                }
                aria-label={`Open case study: ${p.description}`}
              >
                <div className="project-card-poster-header">
                  <h3 className="project-card-poster-title">{p.title}</h3>
                </div>
                <p className="project-card-subtitle">{p.subtitle}</p>
                <div className="project-card-image-wrap">
                  <img
                    className="project-card-image"
                    src={p.image}
                    alt={p.description}
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Home
