const TONES = {
  default: 'text-pine',
  onDark: 'text-sun-hover',
  onSun: 'text-ink',
}

const LEAF_TONES = {
  default: 'bg-sun',
  onDark: 'bg-sun',
  onSun: 'bg-pine',
}

// Small uppercase label with a leaf, shown above section headings.
export function Eyebrow({ children, tone = 'default', className = '' }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[0.8125rem] leading-[1.4] font-bold tracking-[0.12em] uppercase ${TONES[tone]} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-3.5 w-3.5 flex-none rounded-[0_100%_0_100%] ${LEAF_TONES[tone]}`}
      />
      {children}
    </p>
  )
}
