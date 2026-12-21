const VARIANT_CLASSES = {
  primary:
    'bg-sun text-ink hover:bg-sun-hover hover:-translate-y-0.5 hover:shadow-[var(--shadow-btn-primary)] active:translate-y-0',
  secondary:
    'bg-transparent text-ink border border-line-strong hover:border-ink hover:bg-ivory hover:-translate-y-0.5 hover:shadow-[var(--shadow-btn-secondary)] active:translate-y-0',
}

const SIZE_CLASSES = {
  sm: 'px-5 py-2.5 text-[0.9375rem] gap-2',
  md: 'px-7 py-3.5 text-[0.98rem] gap-2.5',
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
  const classes = `group inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition-all duration-200 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-pine ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`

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
