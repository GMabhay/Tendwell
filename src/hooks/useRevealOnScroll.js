import { useEffect } from 'react'

// Marks an element with data-reveal="pending" while it waits below the fold, and clears the mark the
// first time it scrolls into view. Styles then animate between the two states (fade-in, progress fill).
// Same behaviour as the live site:
// - only elements that start below the fold wait, so nothing visible on load is hidden
// - users with reduced motion (or no IntersectionObserver) never wait, they just see the final state
export function useRevealOnScroll(ref) {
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
  }, [ref])
}
