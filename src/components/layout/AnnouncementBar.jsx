import { UTILITY_LINKS } from '../../data/navigation'
import { UnderlineLink } from '../common/UnderlineLink'

export function AnnouncementBar() {
  return (
    <div className="bg-forest text-cream">
      <div className="mx-auto flex min-h-[42px] max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 text-[0.8125rem] sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center rounded-full bg-sun px-2.5 py-0.5 text-[0.72rem] font-bold tracking-[0.01em] text-ink">
            New
          </span>
          <p className="text-cream/95">
            Our 2025 impact report is out.{' '}
            <UnderlineLink
              href="#impact-report"
              lineClassName="after:h-px after:bg-cream/65"
              className="inline-block font-medium text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
            >
              Read the report
            </UnderlineLink>
          </p>
        </div>

        <nav
          aria-label="Utility navigation"
          className="hidden items-center gap-5 md:flex lg:gap-6"
        >
          {UTILITY_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap font-medium text-cream/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
