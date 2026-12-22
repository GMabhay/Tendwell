import { useEffect, useRef } from 'react'

const REVEAL_CLASSES =
  'transition-[opacity,translate] duration-800 ease-soft data-[reveal=pending]:translate-y-[18px] data-[reveal=pending]:opacity-0 motion-reduce:transition-none'

export function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) return

    element.dataset.reveal = 'pending'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        delete element.dataset.reveal
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`${REVEAL_CLASSES} ${className}`} {...props}>
      {children}
    </Tag>
  )
}
