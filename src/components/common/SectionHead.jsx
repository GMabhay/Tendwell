import arrowPine from '../../assets/svgs/arrow-pine.svg'
import { Eyebrow } from './Eyebrow'
import { Reveal } from './Reveal'
import { UnderlineLink } from './UnderlineLink'

// Section intro used across the page: label and heading on the left, short text and link on the right
// (stacked below 900px). Sizes match the live site.
export function SectionHead({ id, eyebrow, heading, headingAccent, description, link }) {
  return (
    <Reveal className="mb-[clamp(2.5rem,5vw,4rem)] grid gap-6 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:items-end min-[900px]:gap-16">
      <div className="grid justify-items-start gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className="text-[clamp(2.125rem,1.5rem+2.6vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-ink"
        >
          {heading} <em className="font-light text-pine">{headingAccent}</em>
        </h2>
      </div>

      <div className="grid justify-items-start gap-4 min-[900px]:pb-1.5">
        <p className="text-[1.25rem] leading-[1.5] text-ink-muted">{description}</p>

        {link && (
          <UnderlineLink
            href={link.href}
            className="group/link inline-flex items-center gap-2 py-1 font-semibold text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            <span>{link.label}</span>
            <img
              src={arrowPine}
              alt=""
              width="20"
              height="20"
              className="h-5 w-5 transition-transform duration-350 ease-out group-hover/link:translate-x-1"
            />
          </UnderlineLink>
        )}
      </div>
    </Reveal>
  )
}
