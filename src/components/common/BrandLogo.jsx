import logoLight from '../../assets/svgs/logo-light.svg'
import logo from '../../assets/svgs/logo.svg'

// `size="lg"` is the bigger logo used in the footer. The default size shrinks on small phones, the large one does not.
const SIZES = {
  md: {
    link: 'max-[480px]:gap-2',
    mark: 'h-9 w-9 max-[480px]:h-8 max-[480px]:w-8',
    name: 'text-[1.625rem] max-[480px]:text-[1.375rem]',
  },
  lg: {
    link: '',
    mark: 'h-11 w-11',
    name: 'text-[2rem]',
  },
}

export function BrandLogo({ variant = 'dark', size = 'md', className = '' }) {
  const isLight = variant === 'light'
  const sizeClasses = SIZES[size]

  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 ${
        isLight ? 'focus-visible:outline-sun' : 'focus-visible:outline-pine'
      } ${sizeClasses.link} ${className}`}
      aria-label="Tendwell home"
    >
      <img
        src={isLight ? logoLight : logo}
        alt="TendWell"
        width="36"
        height="36"
        className={`shrink-0 transition-transform duration-300 group-hover:scale-105 ${sizeClasses.mark}`}
      />
      <span
        className={`font-display leading-none font-medium tracking-[-0.02em] ${sizeClasses.name} ${
          isLight ? 'text-cream' : 'text-ink'
        }`}
      >
        Tendwell
      </span>
    </a>
  )
}
