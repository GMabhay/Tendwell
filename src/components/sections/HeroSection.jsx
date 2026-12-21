import { HERO_CONTENT } from '../../data/hero'
import { Button } from '../common/Button'
import { RippleDot } from '../common/RippleDot'

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-cream pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 xl:gap-16 lg:px-10">
        {/* Left editorial column */}
        <div className="max-w-[590px]">
          <div className="inline-flex items-center gap-2.5">
            <span
              className="inline-block h-[10px] w-[14px] rotate-[22deg] rounded-tl-[2px] rounded-tr-full rounded-br-[2px] rounded-bl-full bg-sun"
              aria-hidden="true"
            />
            <span className="text-[0.75rem] font-bold tracking-[0.14em] text-pine uppercase sm:text-[0.8rem]">
              {HERO_CONTENT.eyebrow}
            </span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(3rem,6.4vw,5.15rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-ink sm:mt-6">
            <span className="block">Rivers</span>
            <span className="block">recover when</span>
            <span className="block">
              <em className="font-normal italic text-pine">{HERO_CONTENT.headingAccent}</em>{' '}
              {HERO_CONTENT.headingEnd}
            </span>
          </h1>

          <p className="mt-6 max-w-[515px] text-[1.05rem] leading-[1.62] text-ink-muted sm:mt-7 sm:text-[1.125rem]">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9 sm:gap-4">
            <Button href={HERO_CONTENT.primaryCta.href} variant="primary" size="md">
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <img
                src="/svgs/arrow-ink.svg"
                alt=""
                width="18"
                height="18"
                className="h-[18px] w-[18px] transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </Button>

            <Button href={HERO_CONTENT.secondaryCta.href} variant="secondary" size="md">
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </div>

          <div className="mt-9 border-t border-line pt-6 sm:mt-10 sm:pt-7">
            <ul className="flex flex-col gap-3">
              {HERO_CONTENT.trustItems.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-2.5 text-[0.9rem] font-medium text-ink-muted sm:text-[0.9375rem]"
                >
                  <img
                    src={item.icon}
                    alt=""
                    width="18"
                    height="18"
                    className="h-[18px] w-[18px] shrink-0"
                  />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right visual column */}
        <div className="relative mx-auto w-full max-w-[440px] sm:max-w-[490px] lg:mr-0 lg:ml-auto lg:max-w-[480px]">
          {/* Decorative dashed ring (top-left) */}
          <div
            className="pointer-events-none absolute top-10 -left-8 h-40 w-40 rounded-full border border-dashed border-line-strong sm:top-14 sm:-left-12 sm:h-52 sm:w-52"
            aria-hidden="true"
          />

          {/* Decorative sage circle (bottom-right) */}
          <div
            className="pointer-events-none absolute -right-8 -bottom-10 h-56 w-56 rounded-full bg-sage sm:-right-12 sm:-bottom-12 sm:h-68 sm:w-68"
            aria-hidden="true"
          />

          {/* Arch-masked hero photograph */}
          <div className="relative z-10 aspect-[4/4.65] w-full overflow-hidden rounded-t-full rounded-b-[20px] shadow-[0_26px_55px_-28px_rgba(22,48,42,0.3)] sm:rounded-b-[24px]">
            <img
              src={HERO_CONTENT.image.src}
              alt={HERO_CONTENT.image.alt}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Floating card: Field teams status */}
          <div className="absolute top-[22%] right-0 z-20 sm:top-[24%] sm:-right-5 lg:-right-6">
            <div className="flex max-w-[218px] animate-float will-change-transform motion-reduce:animate-none items-center gap-3 rounded-full border border-line/80 bg-ivory px-4 py-3 shadow-[var(--shadow-pill)] sm:max-w-[244px] sm:px-5 sm:py-3.5">
              <RippleDot size="md" className="ml-0.5" />
              <p className="text-[0.8125rem] leading-[1.35] font-medium text-ink sm:text-[0.875rem]">
                {HERO_CONTENT.statusBadge.text}
              </p>
            </div>
          </div>

          {/* Floating card: Water clarity metric */}
          <div className="absolute -bottom-5 left-0 z-20 sm:bottom-[5%] sm:-left-8 lg:-left-12">
            <div className="w-[224px] animate-float-alt will-change-transform motion-reduce:animate-none rounded-[20px] border border-line/80 bg-ivory px-5 py-4 shadow-[var(--shadow-card)] sm:w-[252px] sm:px-6 sm:py-5">
              <div className="flex items-center gap-2">
                <RippleDot size="sm" />
                <p className="text-[0.78rem] font-medium text-ink-muted sm:text-[0.8125rem]">
                  {HERO_CONTENT.metricCard.label}
                </p>
              </div>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-[1.95rem] leading-none font-medium tracking-[-0.02em] text-ink tabular-nums sm:text-[2.15rem]">
                  {HERO_CONTENT.metricCard.value}
                </span>
                <span className="text-[0.8125rem] font-semibold text-pine sm:text-[0.85rem]">
                  {HERO_CONTENT.metricCard.period}
                </span>
              </div>

              <img
                src={HERO_CONTENT.metricCard.chartSrc}
                alt="Water clarity upward trend since 2022"
                className="mt-3 h-9 w-full object-fill sm:h-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
