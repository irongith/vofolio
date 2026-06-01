import IntroPane from '../components/IntroPane.jsx'
import portrait from '../assets/vin.webp'

function About() {
  return (
    <div className="home-layout">
      <IntroPane
        subtitle="Based in Mumbai. If you're building something meaningful, I'd love to be part of the journey."
      />

      <section className="about-pane">
        <div className="about-left">
          <img
            className="about-image"
            src={portrait}
            alt="Portrait of Vinayak Dhinde"
          />
        </div>

        <div className="about-right">
          <div className="about-description">
            <p>
              I&rsquo;m a designer who likes to understand how things work.
              Most of the time, that curiosity keeps me in front of a screen
              solving UI problems, questioning decisions, and uncovering the
              reasoning behind them.
            </p>
            <p>
              When I&rsquo;m not designing, you&rsquo;ll probably find me
              lost in mystery and fiction novels, chasing stories that make
              me think. And when I need a break from screens, I&rsquo;m
              either in the gym, exploring new places, or trying to capture
              something interesting&mdash;whether it&rsquo;s a landscape
              shaped by nature or a detail that sparks curiosity.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
