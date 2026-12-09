import { useEffect, useRef, useState } from 'react'

export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      const start = performance.now()
      const duration = 1200
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1)
        setCount(Math.round(Number(value) * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: .35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{count}{suffix}</span>
}
