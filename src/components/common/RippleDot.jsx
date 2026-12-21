const RING_CLASSES =
  'pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-[#2e6b55]/55 bg-[#2e6b55]/12 motion-reduce:animate-none'

export function RippleDot({ size = 'md', className = '' }) {
  const sizeClass = size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5'

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      <span className={`${RING_CLASSES} animate-droplet-ripple`} />
      <span className={`${RING_CLASSES} animate-droplet-ripple-delayed`} />
      <span className="relative h-full w-full animate-droplet-core rounded-full bg-pine-soft motion-reduce:animate-none" />
    </span>
  )
}
