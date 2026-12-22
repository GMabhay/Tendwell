import logoLight from '../../assets/svgs/logo-light.svg'
import logo from '../../assets/svgs/logo.svg'

export function BrandLogo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light'

  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine max-[480px]:gap-2 ${className}`}
      aria-label="Tendwell home"
    >
      <img
        src={isLight ? logoLight : logo}
        alt="TendWell"
        width="36"
        height="36"
        className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105 max-[480px]:h-8 max-[480px]:w-8"
      />
      <span
        className={`font-display text-[1.625rem] leading-none font-medium tracking-[-0.02em] max-[480px]:text-[1.375rem] ${
          isLight ? 'text-cream' : 'text-ink'
        }`}
      >
        Tendwell
      </span>
    </a>
  )
}
