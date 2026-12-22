const VARIANT_CLASSES = {
  primary:
    'bg-sun text-ink border-transparent hover:bg-sun-hover hover:-translate-y-0.5 hover:shadow-[var(--shadow-btn-primary)] active:translate-y-0',
  secondary:
    'bg-transparent text-ink border-line-strong hover:border-ink hover:bg-ivory hover:-translate-y-0.5 hover:shadow-[var(--shadow-btn-secondary)] active:translate-y-0',
  // Solid green button, used for the main action inside the donation form.
  pine: 'bg-pine text-cream border-transparent hover:bg-forest hover:-translate-y-0.5 active:translate-y-0',
}

// Sizes match the live site: md is 52px tall at 17px text, sm is 44px tall at 15px text.
const SIZE_CLASSES = {
  sm: 'min-h-11 px-5 py-2 text-[0.9375rem] gap-2.5',
  md: 'min-h-13 px-[1.625rem] py-3 text-[1.0625rem] gap-2.5',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = `group inline-flex items-center justify-center rounded-full border-[1.5px] font-semibold leading-[1.2] whitespace-nowrap transition-all duration-200 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-pine ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
