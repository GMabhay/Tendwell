import arrowCream from '../../assets/svgs/arrow-cream.svg'
import { PROGRAMS_CONTENT } from '../../data/programs'
import { Reveal } from '../common/Reveal'
import { SectionHead } from '../common/SectionHead'

const TONE_CLASSES = {
  sage: 'bg-sage',
  water: 'bg-mist',
  sun: 'bg-sun-soft',
  clay: 'bg-clay-soft',
}

// Layout follows the live site:
// - below 760px: one column, photo under the text
// - 760px and up: two columns
// - 1080px and up: rows alternate wide/narrow, wide cards show an arch-shaped photo beside the text
function ProgramCard({ program, index }) {
  const isWide = index % 4 === 0 || index % 4 === 3

  return (
    <li
      className={`min-[760px]:col-span-6 ${isWide ? 'min-[1080px]:col-span-7' : 'min-[1080px]:col-span-5'}`}
    >
      <Reveal
        as="article"
        className={`group/program relative grid h-full grid-rows-[1fr_auto] gap-6 rounded-[28px] p-6 hover:-translate-y-1 motion-reduce:hover:translate-y-0 min-[760px]:p-8 ${
          TONE_CLASSES[program.tone]
        } ${
          isWide
            ? 'min-[1080px]:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] min-[1080px]:grid-rows-none min-[1080px]:gap-8'
            : ''
        }`}
      >
        <div className="grid content-start justify-items-start gap-3 px-2 pt-2 min-[760px]:p-0">
          <p className="text-[0.8125rem] font-bold tracking-[0.12em] text-ink-muted uppercase">
            {program.number}
          </p>

          {/* The link's ::after stretches over the whole card, so the entire card is clickable. */}
          <h3 className="text-[clamp(1.625rem,1.35rem+1.1vw,2.125rem)] tracking-[-0.02em]">
            <a
              href={program.href}
              className="text-inherit after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-3 focus-visible:after:outline-pine"
            >
              {program.title}
            </a>
          </h3>

          <p className="max-w-[30rem] text-ink-muted">{program.text}</p>

          {program.meta && (
            <dl className="mt-3 flex w-full flex-wrap gap-x-6 gap-y-2 border-t border-ink/14 pt-4 text-[0.9375rem]">
              {program.meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-ink-muted">{item.label}</dt>
                  <dd className="font-bold">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* Decorative: the title link above is the real link. */}
          <p
            aria-hidden="true"
            className="mt-3 inline-flex items-center gap-2 font-semibold text-forest"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink transition-[background-color,translate] duration-350 ease-soft group-hover/program:translate-x-1 group-hover/program:bg-pine">
              <img src={arrowCream} alt="" width="20" height="20" className="h-5 w-5" />
            </span>
            Explore the program
          </p>
        </div>

        <div
          className={`aspect-video overflow-hidden rounded-[18px] ${
            isWide
              ? 'min-[1080px]:aspect-auto min-[1080px]:h-full min-[1080px]:min-h-84 min-[1080px]:rounded-[999px_999px_18px_18px]'
              : 'min-[1080px]:aspect-[2/1]'
          }`}
        >
          <img
            src={program.image.src}
            alt={program.image.alt}
            width="700"
            height="800"
            loading="lazy"
            className="block h-full w-full object-cover"
          />
        </div>
      </Reveal>
    </li>
  )
}

export function ProgramsSection() {
  const { eyebrow, heading, headingAccent, description, link, programs } = PROGRAMS_CONTENT

  return (
    <section
      id="our-work"
      aria-labelledby="programs-title"
      className="relative bg-cream py-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <SectionHead
          id="programs-title"
          eyebrow={eyebrow}
          heading={heading}
          headingAccent={headingAccent}
          description={description}
          link={link}
        />

        {/* A list, so screen readers announce "list of 4 items" and let people skip it. */}
        <ul role="list" className="grid gap-6 min-[760px]:grid-cols-12">
          {programs.map((program, index) => (
            <ProgramCard key={program.title} program={program} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}
