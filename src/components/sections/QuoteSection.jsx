import quoteShapes from '../../assets/svgs/quote-shapes.svg'
import quoteSun from '../../assets/svgs/quote-sun.svg'
import { QUOTE_CONTENT } from '../../data/quote'
import { Reveal } from '../common/Reveal'

export function QuoteSection() {
  const { text, accent, author } = QUOTE_CONTENT

  return (
    <section
      aria-label="Quote"
      className="relative overflow-hidden bg-pine py-[clamp(4.5rem,2.5rem+7vw,8rem)] text-cream"
    >
      {/* Decorative circles and hills behind the quote. */}
      <img
        src={quoteShapes}
        alt=""
        width="1440"
        height="600"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative mx-auto max-w-page px-gutter">
        <Reveal
          as="figure"
          className="relative mx-auto grid max-w-240 justify-items-center gap-8 text-center"
        >
          <img src={quoteSun} alt="" width="24" height="24" className="size-6" />

          <blockquote className="m-0">
            <p className="font-display text-[clamp(1.625rem,1.1rem+2.3vw,2.875rem)] leading-[1.2] font-light tracking-[-0.02em] text-balance">
              {text} <em className="text-sun-hover">{accent}</em>
            </p>
          </blockquote>

          <figcaption className="flex items-center gap-3 text-left">
            <span
              aria-hidden="true"
              className="grid size-12 flex-none place-items-center overflow-hidden rounded-full bg-sun font-display text-[1.125rem] font-medium text-ink"
            >
              {author.initials}
            </span>
            <p className="m-0 grid">
              <span className="leading-[1.3] font-semibold">{author.name}</span>
              <span className="text-[0.9375rem] leading-[1.35] text-on-dark-soft">{author.role}</span>
            </p>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}
