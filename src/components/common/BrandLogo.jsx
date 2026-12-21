export function BrandLogo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light'

  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine ${className}`}
      aria-label="Tendwell home"
    >
      <img
        src={isLight ? '/logo-light.svg' : '/logo.svg'}
        alt=""
        width="38"
        height="38"
        className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-[38px] sm:w-[38px]"
      />
      <span
        className={`font-display text-[1.42rem] font-semibold tracking-[-0.02em] ${
          isLight ? 'text-cream' : 'text-ink'
        }`}
      >
        Tendwell
      </span>
    </a>
  )
}
