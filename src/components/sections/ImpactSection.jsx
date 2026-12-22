import arrowPine from '../../assets/svgs/arrow-pine.svg'
import { IMPACT_CONTENT } from '../../data/impact'
import { CountUp } from '../common/CountUp'
import { UnderlineLink } from '../common/UnderlineLink'

export function ImpactSection() {
  return (
    <section
      aria-labelledby="impact-title"
      className="bg-sand pt-[clamp(1.5rem,3vw,2.5rem)] pb-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2
            id="impact-title"
            className="max-w-[26ch] text-[clamp(1.625rem,1.35rem+1.1vw,2.125rem)] leading-[1.06] tracking-[-0.02em] text-balance text-ink"
          >
            {IMPACT_CONTENT.title}
          </h2>

          <UnderlineLink
            href={IMPACT_CONTENT.link.href}
            className="group/link inline-flex items-center gap-2 py-1 font-semibold text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            <span>{IMPACT_CONTENT.link.label}</span>
            <img
              src={arrowPine}
              alt=""
              width="20"
              height="20"
              className="h-5 w-5 transition-transform duration-350 ease-out group-hover/link:translate-x-1"
            />
          </UnderlineLink>
        </div>

        {/* 1 column on phones, 2 from 560px, 4 from 1000px (same switch points as the live site) */}
        <dl className="grid grid-cols-1 border-t border-ink/28 min-[560px]:grid-cols-2 min-[560px]:gap-x-8 min-[1000px]:grid-cols-4 min-[1000px]:gap-x-0">
          {IMPACT_CONTENT.stats.map((stat) => (
            <div
              key={stat.label}
              className="grid content-start gap-3 border-b border-ink/14 py-6 min-[1000px]:border-b-0 min-[1000px]:border-l min-[1000px]:px-8 min-[1000px]:pt-8 min-[1000px]:pb-2 min-[1000px]:first:border-l-0 min-[1000px]:first:pl-0"
            >
              <dt className="text-[1.0625rem] leading-[1.35] font-semibold text-ink">
                {stat.label}
              </dt>

              {/* -order-1 shows the number above its label, while the label stays first for screen readers. */}
              <dd className="-order-1 flex items-baseline gap-1.5 font-display text-[clamp(3rem,2.2rem+3.2vw,4.75rem)] leading-none font-light tracking-[-0.035em] text-pine lining-nums tabular-nums">
                <CountUp to={stat.value} decimals={stat.decimals} />
                {stat.unit && (
                  <span className="text-[0.42em] font-normal tracking-[-0.01em] text-ink">
                    {stat.unit}
                  </span>
                )}
              </dd>

              <dd className="-mt-1 max-w-[26ch] text-[0.9375rem] leading-[1.45] text-ink-muted">
                {stat.note}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
