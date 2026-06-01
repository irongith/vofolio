import { useEffect, useMemo, useRef } from 'react'

export function useScramble(text) {
  const ref = useRef(null)
  const rafRef = useRef(null)
  const finalText = String(text)

  const pool = useMemo(() => {
    const unique = Array.from(
      new Set(finalText.replace(/\s/g, '').split(''))
    )
    return unique.length > 0 ? unique : finalText.split('')
  }, [finalText])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const scramble = () => {
    cancelAnimationFrame(rafRef.current)
    const queue = []
    for (let i = 0; i < finalText.length; i++) {
      const start = Math.floor(Math.random() * 8)
      const end = start + 6 + Math.floor(Math.random() * 10)
      queue.push({ to: finalText[i], start, end, char: '' })
    }

    let frame = 0
    const tick = () => {
      let out = ''
      let done = 0
      for (let i = 0; i < queue.length; i++) {
        const q = queue[i]
        if (q.to === ' ') {
          out += ' '
          done++
          continue
        }
        if (frame >= q.end) {
          done++
          out += q.to
        } else if (frame >= q.start) {
          if (!q.char || Math.random() < 0.32) {
            q.char = pool[Math.floor(Math.random() * pool.length)]
          }
          out += q.char
        } else {
          out += q.to
        }
      }
      if (ref.current) ref.current.textContent = out
      if (done === queue.length) return
      frame++
      rafRef.current = requestAnimationFrame(tick)
    }
    tick()
  }

  const reset = () => {
    cancelAnimationFrame(rafRef.current)
    if (ref.current) ref.current.textContent = finalText
  }

  return { ref, scramble, reset }
}
