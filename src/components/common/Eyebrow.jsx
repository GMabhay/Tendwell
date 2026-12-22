// Small uppercase label with the yellow leaf, shown above section headings.
export function Eyebrow({ children, className = '' }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[0.8125rem] leading-[1.4] font-bold tracking-[0.12em] text-pine uppercase ${className}`}
    >
      <span aria-hidden="true" className="h-3.5 w-3.5 flex-none rounded-[0_100%_0_100%] bg-sun" />
      {children}
    </p>
  )
}
