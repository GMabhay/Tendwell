import arrowInk from '../../assets/svgs/arrow-ink.svg'
import clockSoft from '../../assets/svgs/clock-soft.svg'
import pinSoft from '../../assets/svgs/pin-soft.svg'
import { EVENTS_CONTENT } from '../../data/events'
import { Button } from '../common/Button'
import { Eyebrow } from '../common/Eyebrow'
import { Reveal } from '../common/Reveal'
import { Tag } from '../common/Tag'

// One row in the list. The title link's ::after covers the whole row, so the entire row is clickable,
// and hovering the row turns the date tile green and the arrow circle yellow.
function EventRow({ event }) {
  return (
    <li>
      <Reveal
        as="article"
        className="group/event relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-6 gap-y-4 border-b border-ink/14 py-6 min-[700px]:grid-cols-[auto_minmax(0,1fr)_auto]"
      >
        <time
          dateTime={event.dateTime}
          className="grid h-22 w-20 content-center place-items-center rounded-[18px] bg-ivory leading-none transition-colors duration-350 ease-soft group-hover/event:bg-pine group-hover/event:text-cream"
        >
          <span className="text-[0.8125rem] font-bold tracking-[0.12em] uppercase">{event.month}</span>
          <span className="mt-1 mb-0.5 font-display text-[2.25rem]">{event.day}</span>
          <span className="text-[0.75rem] font-medium opacity-75">{event.year}</span>
        </time>

        <div className="grid justify-items-start gap-2">
          <Tag tone={event.tone}>{event.tag}</Tag>

          <h3 className="text-[clamp(1.375rem,1.2rem+0.6vw,1.625rem)] leading-[1.2] tracking-[-0.02em]">
            <a
              href={event.href}
              className="text-inherit after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-[18px] focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-pine"
            >
              {event.title}
            </a>
          </h3>

          <ul
            role="list"
            className="m-0 flex flex-wrap items-center gap-x-6 gap-y-1 p-0 text-[0.9375rem] text-ink-muted"
          >
            <li className="inline-flex items-center gap-1.5">
              <img src={clockSoft} alt="" width="16" height="16" className="size-[1.125em] shrink-0" />
              {event.time}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <img src={pinSoft} alt="" width="16" height="16" className="size-[1.125em] shrink-0" />
              {event.place}
            </li>
          </ul>
        </div>

        <div className="col-start-2 flex items-center gap-4 min-[700px]:col-auto min-[700px]:justify-end">
          <span className="text-[0.9375rem] text-ink-muted">{event.spots}</span>
          <span
            aria-hidden="true"
            className="hidden size-11 place-items-center rounded-full border-[1.5px] border-ink/28 transition-colors duration-350 ease-soft group-hover/event:border-sun group-hover/event:bg-sun min-[700px]:grid"
          >
            <img src={arrowInk} alt="" width="20" height="20" className="size-[1.25em]" />
          </span>
        </div>
      </Reveal>
    </li>
  )
}

// Layout follows the live site: stacked below 1000px, intro on the left (4/12) and the list on the right (8/12) above.
export function EventsSection() {
  const { eyebrow, heading, headingAccent, lead, cta, events } = EVENTS_CONTENT

  return (
    <section
      id="events"
      aria-labelledby="events-title"
      className="rounded-t-[clamp(28px,4vw,48px)] bg-sand py-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <div className="grid gap-12 min-[1000px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] min-[1000px]:gap-16">
          {/* Sticky below the header, like the live site (header 80px + 2rem). */}
          <Reveal className="grid content-start justify-items-start gap-6 min-[1000px]:sticky min-[1000px]:top-28">
            <Eyebrow>{eyebrow}</Eyebrow>

            <h2
              id="events-title"
              className="text-[clamp(2.125rem,1.5rem+2.6vw,3.5rem)] leading-[1.06] tracking-[-0.02em]"
            >
              {heading} <em className="font-light text-pine">{headingAccent}</em>
            </h2>

            <p className="text-[1.25rem] leading-[1.5] text-ink-muted">{lead}</p>

            <Button href={cta.href} variant="secondary" size="md">
              <span>{cta.label}</span>
              <img
                src={arrowInk}
                alt=""
                width="20"
                height="20"
                className="size-[1.25em] transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </Button>
          </Reveal>

          <ul role="list" className="m-0 grid border-t border-ink/28 p-0">
            {events.map((event) => (
              <EventRow key={event.title} event={event} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
