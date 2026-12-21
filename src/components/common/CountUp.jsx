import { useEffect, useRef, useState } from 'react'

const DURATION_MS = 1400

function formatNumber(value, decimals) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

// Counts from 0 up to `to` the first time the number scrolls into view.
// Numbers already on screen when the page loads, and users who prefer
// reduced motion, just see the final value.
export function CountUp({ to, decimals = 0, className = '' }) {
  const ref = useRef(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          // Still below the fold: park at zero so the count starts from 0.
          setValue(0)
          return
        }

        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / DURATION_MS)
          const easedOut = 1 - (1 - progress) ** 3
          setValue(to * easedOut)
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to])

  const finalText = formatNumber(to, decimals)

  return (
    <span ref={ref} className={`inline-grid ${className}`}>
      {/* Screen readers get the final number, never the in-between values. */}
      <span className="sr-only">{finalText}</span>
      {/* Invisible copy of the final number reserves its width, so the unit beside it doesn't shift while counting. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {finalText}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {formatNumber(value, decimals)}
      </span>
    </span>
  )
}
