import ScrambleLink from './ScrambleLink.jsx'

const social = [
  {
    label: 'LINKEDIN',
    href: 'https://www.linkedin.com/in/vinayak-dhinde-a2186520a/',
  },
  { label: 'EMAIL', href: 'mailto:21vinayak1999@gmail.com' },
  {
    label: 'RESUME',
    href: 'https://drive.google.com/file/d/1oKrqDEp45bfv45H1eoytwTRAFTLt_VsZ/view?usp=sharing',
  },
]

const DEFAULT_TITLE = 'Hey, I am Vinayak Dhinde.'
const DEFAULT_SUBTITLE =
  'Product Designer focused on analytical dashboards, operational systems, and data-heavy user experiences.'

function IntroPane({
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  largeTitle = false,
}) {
  return (
    <aside className="intro-pane">
      <div className="intro-top">
        <h1
          className={`intro-greeting${largeTitle ? ' intro-greeting-lg' : ''}`}
        >
          {title}
        </h1>

        <p className="intro-body">{subtitle}</p>
      </div>

      <nav className="intro-links" aria-label="elsewhere">
        {social.map((s) => (
          <ScrambleLink
            key={s.label}
            href={s.href}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
          >
            {s.label}
          </ScrambleLink>
        ))}
      </nav>
    </aside>
  )
}

export default IntroPane
