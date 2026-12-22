import { useId } from 'react'
import arrowCream from '../../assets/svgs/arrow-cream.svg'
import newsletterCircles from '../../assets/svgs/newsletter-circles.svg'
import { NEWSLETTER_CONTENT } from '../../data/newsletter'
import { Button } from '../common/Button'
import { Eyebrow } from '../common/Eyebrow'
import { Reveal } from '../common/Reveal'
import { UnderlineLink } from '../common/UnderlineLink'

// Layout follows the live site: one column below 1000px, text and form side by side above.
// The email and button sit on one row from 520px.
export function NewsletterSection() {
  const { eyebrow, heading, text, form, hint } = NEWSLETTER_CONTENT
  const id = useId()
  const titleId = `${id}-title`
  const emailId = `${id}-email`

  return (
    <section
      id="newsletter"
      aria-labelledby={titleId}
      className="bg-cream pb-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <Reveal className="relative grid items-center gap-8 overflow-hidden rounded-[clamp(28px,4vw,48px)] bg-sun p-[clamp(1.75rem,5vw,4rem)] text-ink min-[1000px]:grid-cols-2 min-[1000px]:gap-16">
          {/* Decorative circles in the bottom-right corner. */}
          <img
            src={newsletterCircles}
            alt=""
            width="480"
            height="300"
            loading="lazy"
            className="pointer-events-none absolute right-0 bottom-0 h-auto w-[min(46%,30rem)]"
          />

          <div className="relative grid justify-items-start gap-4">
            <Eyebrow tone="onSun">{eyebrow}</Eyebrow>
            <h2
              id={titleId}
              className="m-0 max-w-[14ch] text-[clamp(2.125rem,1.5rem+2.6vw,3.5rem)] leading-[1.05] tracking-[-0.02em]"
            >
              {heading}
            </h2>
            <p className="m-0 max-w-[30rem] text-[#3a3111]">{text}</p>
          </div>

          <form action={form.action} method="post" aria-labelledby={titleId} className="relative grid gap-3">
            <label htmlFor={emailId} className="text-[0.9375rem] font-semibold">
              {form.label}
            </label>
            <div className="grid gap-2 min-[520px]:grid-cols-[minmax(0,1fr)_auto]">
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                placeholder={form.placeholder}
                required
                className="min-h-14 w-full rounded-full border-[1.5px] border-transparent bg-ivory px-6 py-3 text-[1.0625rem] leading-[1.4] text-ink transition-colors duration-350 ease-soft placeholder:text-[#5c6e67] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink"
              />
              <Button type="submit" variant="dark" size="lg">
                <span>{form.submit}</span>
                <img
                  src={arrowCream}
                  alt=""
                  width="20"
                  height="20"
                  className="size-[1.25em] transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </Button>
            </div>
            <p className="m-0 text-[0.9375rem] text-[#3a3111]">
              {hint.before}{' '}
              <UnderlineLink
                href={hint.link.href}
                lineClassName="after:h-px after:bg-ink"
                className="inline-block leading-[1.2] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {hint.link.label}
              </UnderlineLink>
              {hint.after}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
