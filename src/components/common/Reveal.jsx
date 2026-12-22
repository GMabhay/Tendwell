import { useRef } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

// Bottom-to-top fade-in: content fades in while rising 18px over 0.8s the first time it scrolls into view.
// translate (not transform) is what Tailwind's translate-* utilities set, so it's the property to transition.
const REVEAL_CLASSES =
  'transition-[opacity,translate] duration-800 ease-soft data-[reveal=pending]:translate-y-[18px] data-[reveal=pending]:opacity-0 motion-reduce:transition-none'

export function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null)
  useRevealOnScroll(ref)

  return (
    <Tag ref={ref} className={`${REVEAL_CLASSES} ${className}`} {...props}>
      {children}
    </Tag>
  )
}
