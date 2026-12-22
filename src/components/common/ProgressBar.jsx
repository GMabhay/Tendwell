import { useRef } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

// Funding bar. When it starts below the fold it begins empty and fills to `value` over 1.6s as it scrolls into view.
// Screen readers get the label, the percentage and a spoken summary (`valueText`).
export function ProgressBar({ value, label, valueText, onDark = false }) {
  const ref = useRef(null)
  useRevealOnScroll(ref)

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={valueText}
      style={{ '--progress': `${value}%` }}
      className={`group/progress relative h-3.5 rounded-full ${onDark ? 'bg-cream/14' : 'bg-sand'}`}
    >
      <span
        className="relative block h-full w-(--progress) rounded-[inherit] bg-linear-to-r from-sun to-sun-hover transition-[width] duration-[1600ms] ease-soft group-data-[reveal=pending]/progress:w-0 motion-reduce:transition-none after:absolute after:top-1/2 after:-right-0.5 after:size-6 after:translate-x-1/4 after:-translate-y-1/2 after:rounded-full after:border-4 after:border-forest after:bg-sun"
      />
    </div>
  )
}
