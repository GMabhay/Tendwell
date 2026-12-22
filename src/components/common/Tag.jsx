const TONES = {
  sage: 'bg-sage text-forest',
  water: 'bg-mist text-forest',
  sun: 'bg-sun-soft text-[#5a3d05]',
  clay: 'bg-clay-soft text-[#6e2a12]',
  pine: 'bg-pine text-cream',
}

// Small coloured label, for example the event type on an event row.
export function Tag({ children, tone = 'sage', className = '' }) {
  return (
    <span
      className={`relative z-1 inline-flex min-h-7 items-center rounded-full px-3 py-0.5 text-[0.8125rem] leading-[1.3] font-semibold tracking-[0.02em] whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
