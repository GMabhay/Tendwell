import arrowCream from '../../assets/svgs/arrow-cream.svg'
import checkPine from '../../assets/svgs/check-pine.svg'
import { STORY_CONTENT } from '../../data/story'
import { Button } from '../common/Button'
import { Eyebrow } from '../common/Eyebrow'
import { Reveal } from '../common/Reveal'

// Layout follows the live site: stacked below 980px (photo first), photo and text side by side above.
export function StorySection() {
  const { eyebrow, heading, headingAccent, href, image, meta, lead, quote, checklist, author, cta } =
    STORY_CONTENT

  return (
    <section
      id="stories"
      aria-labelledby="story-title"
      className="bg-cream pt-[calc(clamp(4.5rem,2.5rem+7vw,8rem)/2)] pb-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <div className="grid items-center gap-12 min-[980px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[980px]:gap-16">
          <Reveal as="figure" className="m-0">
            <div className="aspect-square overflow-hidden rounded-[clamp(28px,4vw,48px)] bg-sand min-[600px]:aspect-[6/5.2]">
              <img
                src={image.src}
                alt={image.alt}
                width="1000"
                height="866"
                loading="lazy"
                className="block h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal
            as="article"
            aria-labelledby="story-title"
            style={{ transitionDelay: '0.08s' }}
            className="grid justify-items-start gap-6"
          >
            <Eyebrow>{eyebrow}</Eyebrow>

            <h2
              id="story-title"
              className="text-[clamp(2.125rem,1.5rem+2.6vw,3.5rem)] leading-[1.06] tracking-[-0.02em]"
            >
              <a
                href={href}
                className="text-inherit decoration-2 underline-offset-6 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              >
                {heading} <em className="font-light text-pine">{headingAccent}</em>
              </a>
            </h2>

            <ul
              role="list"
              className="m-0 flex flex-wrap items-center gap-x-6 gap-y-1 p-0 text-[0.9375rem] text-ink-muted"
            >
              {meta.map((item) => (
                <li key={item.text} className="inline-flex items-center gap-1.5">
                  <img
                    src={item.icon}
                    alt=""
                    width="16"
                    height="16"
                    className="size-[1.125em] shrink-0"
                  />
                  {item.dateTime ? <time dateTime={item.dateTime}>{item.text}</time> : item.text}
                </li>
              ))}
            </ul>

            <p className="text-[1.25rem] leading-[1.5] text-ink-muted">{lead}</p>

            <blockquote className="m-0 border-l-[3px] border-sun pl-6 font-display text-[clamp(1.375rem,1.2rem+0.6vw,1.625rem)] leading-[1.35] font-light italic">
              <p>{quote}</p>
            </blockquote>

            <ul role="list" className="m-0 grid w-full gap-3 p-0">
              {checklist.map((item) => (
                <li key={item} className="grid grid-cols-[auto_1fr] items-start gap-3">
                  <img
                    src={checkPine}
                    alt=""
                    width="16"
                    height="16"
                    className="mt-0.5 size-6 rounded-full bg-sage p-1"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex w-full flex-wrap items-center justify-between gap-6 border-t border-ink/14 pt-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-12 flex-none place-items-center overflow-hidden rounded-full bg-clay-soft font-display text-[1.125rem] font-medium text-clay"
                >
                  {author.initials}
                </span>
                <p className="m-0 grid">
                  <span className="leading-[1.3] font-semibold">{author.name}</span>
                  <span className="text-[0.9375rem] leading-[1.35] text-ink-muted">
                    {author.role}
                  </span>
                </p>
              </div>

              <Button href={cta.href} variant="pine" size="md">
                <span>{cta.label}</span>
                <img
                  src={arrowCream}
                  alt=""
                  width="20"
                  height="20"
                  className="size-[1.25em] transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
