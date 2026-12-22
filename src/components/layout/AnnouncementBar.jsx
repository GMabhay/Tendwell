import { UTILITY_LINKS } from '../../data/navigation'
import { UnderlineLink } from '../common/UnderlineLink'

// Like the live site, the note and links wrap onto two rows on small screens
// instead of hiding, and the "New" badge is dropped below 480px.
export function AnnouncementBar() {
  return (
    <div className="bg-forest text-[0.8125rem] text-on-dark-soft">
      <div className="mx-auto flex min-h-10 max-w-page flex-wrap items-center justify-between gap-x-6 gap-y-2 px-gutter py-1.5">
        <p className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-sun px-2 py-px font-bold text-ink max-[480px]:hidden">
            New
          </span>
          <span>
            Our 2025 impact report is out.{' '}
            <UnderlineLink
              href="#impact-report"
              lineClassName="after:h-px after:bg-current"
              className="inline-block text-cream transition-colors hover:text-sun-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
            >
              Read the report
            </UnderlineLink>
          </span>
        </p>

        <nav aria-label="Utility navigation">
          <ul role="list" className="flex flex-wrap items-center gap-x-6 gap-y-1 whitespace-nowrap">
            {UTILITY_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-cream transition-colors hover:text-sun-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
