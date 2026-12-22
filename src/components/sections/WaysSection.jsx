import arrowPine from '../../assets/svgs/arrow-pine.svg'
import { WAYS_CONTENT } from '../../data/ways'
import { Reveal } from '../common/Reveal'
import { SectionHead } from '../common/SectionHead'

const TONE_CLASSES = {
  pine: 'bg-pine',
  sun: 'bg-sun',
  clay: 'bg-clay',
}

function WayCard({ way }) {
  return (
    <li>
      <Reveal
        as="article"
        className="group/way relative grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-[28px] bg-ivory"
      >
        <div className={`h-46 ${TONE_CLASSES[way.tone]}`}>
          <img
            src={way.image.src}
            alt={way.image.alt}
            width="900"
            height="590"
            loading="lazy"
            className="block h-full w-full object-cover"
          />
        </div>

        <div className="grid content-start justify-items-start gap-3 p-8">
          {/* The link's ::after stretches over the whole card, so the entire card is clickable. */}
          <h3 className="text-[clamp(1.625rem,1.35rem+1.1vw,2.125rem)] tracking-[-0.02em]">
            <a
              href={way.href}
              className="text-inherit after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-3 focus-visible:after:outline-pine"
            >
              {way.title}
            </a>
          </h3>

          <p className="text-ink-muted">{way.text}</p>

          <ul
            role="list"
            className="mt-2 grid w-full gap-2 border-t border-ink/14 pt-4 text-[0.9375rem]"
          >
            {way.facts.map((fact) => (
              <li key={fact.label} className="flex justify-between gap-4">
                <span className="text-ink-muted">{fact.label}</span>
                <span className="text-right font-semibold">{fact.value}</span>
              </li>
            ))}
          </ul>

          {/* Decorative: the title link above is the real link. */}
          <p aria-hidden="true" className="mt-3 inline-flex items-center gap-2 font-semibold text-pine">
            {way.cta}
            <img
              src={arrowPine}
              alt=""
              width="20"
              height="20"
              className="size-[1.25em] transition-transform duration-350 ease-soft group-hover/way:translate-x-1 motion-reduce:transition-none"
            />
          </p>
        </div>
      </Reveal>
    </li>
  )
}

export function WaysSection() {
  const { eyebrow, heading, headingAccent, description, ways } = WAYS_CONTENT

  return (
    <section
      id="get-involved"
      aria-labelledby="ways-title"
      className="bg-sand pb-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <div className="border-t border-ink/14 pt-[clamp(4.5rem,2.5rem+7vw,8rem)]">
          <SectionHead
            id="ways-title"
            eyebrow={eyebrow}
            heading={heading}
            headingAccent={headingAccent}
            description={description}
          />

          <ul role="list" className="grid gap-6 min-[900px]:grid-cols-3">
            {ways.map((way) => (
              <WayCard key={way.title} way={way} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
