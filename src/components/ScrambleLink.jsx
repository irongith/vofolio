import { useScramble } from './useScramble.js'

function ScrambleLink({ href, children, ...rest }) {
  const text = typeof children === 'string' ? children : String(children)
  const { ref, scramble, reset } = useScramble(text)

  return (
    <a
      {...rest}
      href={href}
      ref={ref}
      onMouseEnter={scramble}
      onFocus={scramble}
      onMouseLeave={reset}
      onBlur={reset}
    >
      {text}
    </a>
  )
}

export default ScrambleLink
