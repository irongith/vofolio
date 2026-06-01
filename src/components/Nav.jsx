import { useScramble } from './useScramble.js'

function Nav({ current, onNavigate }) {
  const about = useScramble('ABOUT')

  return (
    <header className="nav">
      <button
        type="button"
        className="nav-brand"
        onClick={() => onNavigate('home')}
        aria-label="home"
      >
        VNY
      </button>

      <div className="nav-right">
        <button
          type="button"
          className={`nav-about${current === 'about' ? ' is-active' : ''}`}
          onClick={() => onNavigate('about')}
          ref={about.ref}
          onMouseEnter={about.scramble}
          onFocus={about.scramble}
          onMouseLeave={about.reset}
          onBlur={about.reset}
        >
          ABOUT
        </button>
      </div>
    </header>
  )
}

export default Nav
