// Shared animated underline for every underlined link or text button.
// Hover or keyboard focus: the line retracts from left to right.
// Mouse out: it draws back in from left to right.
const UNDERLINE_MOTION_CLASSES = [
  'relative',
  'after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0',
  'after:origin-left after:scale-x-100',
  'after:transition-transform after:duration-350 after:ease-[cubic-bezier(0.65,0,0.35,1)]',
  'hover:after:origin-right hover:after:scale-x-0',
  'focus-visible:after:origin-right focus-visible:after:scale-x-0',
  'motion-reduce:after:transition-none',
].join(' ')

export function UnderlineLink({
  href,
  children,
  className = '',
  // Thickness and colour of the line. Replace both together, e.g. 'after:h-px after:bg-cream/65'.
  lineClassName = 'after:h-[1.5px] after:bg-current',
  ...props
}) {
  return (
    <a
      href={href}
      className={`${UNDERLINE_MOTION_CLASSES} ${lineClassName} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}
