const TONES = {
  default: 'text-pine',
  onDark: 'text-sun-hover',
}

// Small uppercase label with the yellow leaf, shown above section headings.
export function Eyebrow({ children, tone = 'default', className = '' }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[0.8125rem] leading-[1.4] font-bold tracking-[0.12em] uppercase ${TONES[tone]} ${className}`}
    >
      <span aria-hidden="true" className="h-3.5 w-3.5 flex-none rounded-[0_100%_0_100%] bg-sun" />
      {children}
    </p>
  )
}
