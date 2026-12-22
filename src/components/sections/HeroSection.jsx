import arrowInk from '../../assets/svgs/arrow-ink.svg'
import heroWave from '../../assets/svgs/hero-wave.svg'
import { HERO_CONTENT } from '../../data/hero'
import { Button } from '../common/Button'
import { RippleDot } from '../common/RippleDot'

// Layout and sizes follow the live site: one column below 980px, two columns above,
// with type and spacing that scale smoothly with the screen width.
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip bg-cream pt-[clamp(2.5rem,5vw,4.5rem)]"
    >
      <div className="mx-auto grid max-w-page items-center gap-12 px-gutter pb-[clamp(3.5rem,7vw,6rem)] min-[980px]:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] min-[980px]:gap-16">
        {/* Left editorial column */}
        <div className="grid justify-items-start gap-6">
          <p className="inline-flex items-center gap-2.5 text-[0.8125rem] leading-[1.4] font-bold tracking-[0.12em] text-pine uppercase">
            <span
              className="h-3.5 w-3.5 flex-none rounded-[0_100%_0_100%] bg-sun"
              aria-hidden="true"
            />
            {HERO_CONTENT.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="max-w-[12ch] text-[clamp(2.625rem,1.5rem+4.6vw,5rem)] leading-[1.02] tracking-[-0.03em] text-balance text-ink"
          >
            {HERO_CONTENT.headingStart}{' '}
            <em className="font-light text-pine">{HERO_CONTENT.headingAccent}</em>{' '}
            {HERO_CONTENT.headingEnd}
          </h1>

          <p className="max-w-[34rem] text-[1.25rem] leading-[1.5] text-ink-muted">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <Button href={HERO_CONTENT.primaryCta.href} variant="primary" size="md">
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <img
                src={arrowInk}
                alt=""
                width="20"
                height="20"
                className="h-5 w-5 transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </Button>

            <Button href={HERO_CONTENT.secondaryCta.href} variant="secondary" size="md">
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </div>

          <ul
            role="list"
            className="mt-4 flex w-full max-w-[34rem] flex-wrap gap-x-8 gap-y-3 border-t border-ink/14 pt-6 text-[0.9375rem] text-ink-muted"
          >
            {HERO_CONTENT.trustItems.map((item) => (
              <li key={item.text} className="flex items-center gap-2">
                <img src={item.icon} alt="" width="20" height="20" className="h-5 w-5 shrink-0" />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right visual column; the decorations are sized in % so they scale with the photo */}
        <div className="relative z-0 mx-auto w-full max-w-[33rem] min-[980px]:mr-6">
          {/* Sage blob (bottom-right) */}
          <span
            className="pointer-events-none absolute -right-[14%] -bottom-[8%] -z-10 aspect-square w-[62%] rounded-[58%_42%_55%_45%/48%_56%_44%_52%] bg-sage"
            aria-hidden="true"
          />

          {/* Dashed ring (top-left) */}
          <span
            className="pointer-events-none absolute top-[12%] -left-[9%] -z-10 aspect-square w-[34%] rounded-full border-[1.5px] border-dashed border-ink/28"
            aria-hidden="true"
          />

          {/* Arch-masked hero photograph */}
          <div className="relative aspect-[7/8] w-full overflow-hidden rounded-t-full rounded-b-[clamp(28px,4vw,48px)] bg-sun-soft shadow-[0_26px_55px_-28px_rgba(22,48,42,0.3)]">
            <img
              src={HERO_CONTENT.image.src}
              alt={HERO_CONTENT.image.alt}
              className="block h-full w-full object-cover"
            />
          </div>

          {/* Floating card: Field teams status */}
          <div className="absolute top-[20%] -right-1 z-20 min-[600px]:-right-6">
            <div className="flex max-w-64 animate-float items-center gap-2.5 rounded-full bg-ivory py-2.5 pr-4 pl-3 shadow-soft will-change-transform motion-reduce:animate-none">
              <RippleDot />
              <p className="text-[0.9375rem] leading-[1.3] font-semibold text-ink">
                {HERO_CONTENT.statusBadge.text}
              </p>
            </div>
          </div>

          {/* Floating card: Water clarity metric */}
          <div className="absolute bottom-[9%] -left-2 z-20 min-[600px]:-left-8">
            <div className="grid w-54 animate-float-alt gap-2 rounded-[18px] bg-ivory p-4 shadow-soft will-change-transform motion-reduce:animate-none">
              {/* A label and its value, so a description list; the chart below is decorative
                  because the value already says "+38% since 2022". */}
              <dl className="grid gap-2">
                <dt className="text-[0.8125rem] font-semibold tracking-[0.02em] text-ink-muted">
                  {HERO_CONTENT.metricCard.label}
                </dt>
                <dd className="flex items-baseline gap-1.5 leading-none">
                  <span className="font-display text-[1.75rem] tracking-[-0.02em] text-ink">
                    {HERO_CONTENT.metricCard.value}
                  </span>
                  <span className="text-[0.8125rem] font-semibold text-pine">
                    {HERO_CONTENT.metricCard.period}
                  </span>
                </dd>
              </dl>

              <img
                src={HERO_CONTENT.metricCard.chartSrc}
                alt=""
                className="block h-10 w-full object-fill"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sand-coloured wave that flows into the impact section below; -mb-px hides any hairline seam. */}
      <img
        src={heroWave}
        alt=""
        width="1440"
        height="90"
        className="-mb-px block h-[clamp(2.5rem,6vw,5.5rem)] w-full"
      />
    </section>
  )
}
