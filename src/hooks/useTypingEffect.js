import { useState, useEffect } from 'react'

export default function useTypingEffect(words, typingSpeed = 90, deletingSpeed = 55, pauseTime = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [phase, setPhase] = useState('typing') // 'typing' | 'pausing' | 'deleting'

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timer

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        timer = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), typingSpeed)
      } else {
        timer = setTimeout(() => setPhase('pausing'), pauseTime)
      }
    } else if (phase === 'pausing') {
      timer = setTimeout(() => setPhase('deleting'), 300)
    } else if (phase === 'deleting') {
      if (displayed.length > 0) {
        timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), deletingSpeed)
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timer)
  }, [displayed, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseTime])

  return { displayed, isTyping: phase === 'typing' }
}
