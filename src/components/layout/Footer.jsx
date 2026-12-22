import { useId } from 'react'
import arrowSun from '../../assets/svgs/arrow-sun.svg'
import { FOOTER_CONTENT } from '../../data/footer'
import { BrandLogo } from '../common/BrandLogo'
import { UnderlineLink } from '../common/UnderlineLink'

const TONE_CLASSES = {
  sun: 'bg-sun',
  sage: 'bg-sage-deep',
  clay: 'bg-clay-bright',
}

const LINK_CLASSES =
  'text-cream transition-colors duration-350 ease-soft hover:text-sun-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun'

// "Where each dollar goes": a bar, a legend and a link to the report. Percentages are spoken once, on the bar.
function FundsCard({ funds }) {
  const titleId = useId()
  const summary = funds.parts.map((part) => `${part.percent}% ${part.label}`).join(', ')

  return (
    <section
      aria-labelledby={titleId}
      className="grid content-start gap-6 rounded-[28px] border border-cream/18 bg-cream/6 p-8"
    >
      <h2
        id={titleId}
        className="m-0 text-[clamp(1.375rem,1.2rem+0.6vw,1.625rem)] leading-[1.06] tracking-[-0.02em]"
      >
        {funds.title}
      </h2>

      <div role="img" aria-label={summary} className="flex h-4 gap-[3px]">
        {funds.parts.map((part) => (
          <span
            key={part.label}
            style={{ flex: part.percent }}
            className={`min-w-3 rounded-full ${TONE_CLASSES[part.tone]}`}
          />
        ))}
      </div>

      <ul role="list" className="m-0 grid gap-2 p-0 text-[0.9375rem]">
        {funds.parts.map((part) => (
          <li
            key={part.label}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-cream/18 pb-2 last:border-b-0 last:pb-0"
          >
            <span
              aria-hidden="true"
              className={`size-3 rounded-full ${TONE_CLASSES[part.tone]}`}
            />
            <span>{part.label}</span>
            <span className="font-display text-[1.125rem]">{part.percent} cents</span>
          </li>
        ))}
      </ul>

      <p className="m-0 text-[0.8125rem] leading-[1.5] text-on-dark-soft">{funds.note}</p>

      <UnderlineLink
        href={funds.link.href}
        className="group/link inline-flex items-center gap-2 justify-self-start py-1 font-semibold text-sun-hover hover:text-cream focus-visible:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun"
      >
        <span>{funds.link.label}</span>
        <img
          src={arrowSun}
          alt=""
          width="20"
          height="20"
          className="size-[1.25em] transition-transform duration-350 ease-soft group-hover/link:translate-x-1 motion-reduce:transition-none"
        />
      </UnderlineLink>
    </section>
  )
}

// Layout follows the live site: brand, three link columns and the funds card side by side from 1100px,
// stacked below that. The link columns are two wide below 700px and three wide above.
export function Footer() {
  const { mission, address, email, phone, columns, funds, badges, copyright, legal, social } =
    FOOTER_CONTENT

  return (
    <footer className="rounded-t-[clamp(28px,4vw,48px)] bg-forest pt-[clamp(3.5rem,7vw,6rem)] text-cream">
      <div className="mx-auto max-w-page px-gutter">
        <div className="grid gap-12 pb-16 min-[1100px]:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,4fr)]">
          <div className="grid content-start justify-items-start gap-6">
            <BrandLogo variant="light" size="lg" />
            <p className="m-0 max-w-96 text-on-dark-soft">{mission}</p>
            <address className="grid gap-1 text-[0.9375rem] text-on-dark-soft not-italic">
              {address.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <a href={`mailto:${email}`} className={`${LINK_CLASSES} w-fit`}>
                {email}
              </a>
              <a href={phone.href} className={`${LINK_CLASSES} w-fit`}>
                {phone.label}
              </a>
            </address>
          </div>

          <nav aria-label="Footer">
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 min-[700px]:grid-cols-3 min-[1100px]:grid-cols-[repeat(3,auto)] min-[1100px]:justify-between">
              {columns.map((column) => (
                <div key={column.title}>
                  <h3 className="mb-4 font-sans text-[0.8125rem] leading-[1.4] font-bold tracking-[0.12em] text-sun-hover uppercase">
                    {column.title}
                  </h3>
                  <ul role="list" className="m-0 grid gap-0.5 p-0">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className={`${LINK_CLASSES} inline-block py-1.5 text-[0.9375rem] leading-[1.4]`}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <div className="grid content-start gap-6">
            <FundsCard funds={funds} />
          </div>
        </div>

        <ul
          role="list"
          className="m-0 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/18 py-6 text-[0.9375rem] text-on-dark-soft"
        >
          {badges.map((badge) => (
            <li key={badge.text} className="flex items-center gap-2">
              <img src={badge.icon} alt="" width="20" height="20" className="size-[1.25em]" />
              {badge.text}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-cream/18 pt-6 pb-8 text-[0.9375rem] text-on-dark-soft">
          <p className="m-0">{copyright}</p>

          <nav aria-label="Legal">
            <ul role="list" className="m-0 flex flex-wrap gap-x-6 gap-y-2 p-0">
              {legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={LINK_CLASSES}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul role="list" className="m-0 flex gap-2 p-0">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="grid size-11 place-items-center rounded-full border border-cream/18 transition-colors duration-350 ease-soft hover:border-sun hover:bg-sun/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
                >
                  <img src={item.icon} alt={item.label} width="20" height="20" className="size-[1.25em]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
