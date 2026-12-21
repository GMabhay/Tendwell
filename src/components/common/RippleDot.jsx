// Live-status dot: a solid 10px dot with one thin ring pulsing outward from it.
export function RippleDot({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`relative h-2.5 w-2.5 flex-none rounded-full bg-pine-soft after:absolute after:-inset-[5px] after:animate-pulse-ring after:rounded-full after:border-[1.5px] after:border-pine-soft after:opacity-50 motion-reduce:after:animate-none ${className}`}
    />
  )
}
