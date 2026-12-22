import campaignLines from '../../assets/svgs/campaign-lines.svg'
import { CAMPAIGN_CONTENT } from '../../data/campaign'
import { DonationForm } from '../common/DonationForm'
import { Eyebrow } from '../common/Eyebrow'
import { ProgressBar } from '../common/ProgressBar'
import { Reveal } from '../common/Reveal'

const formatUsd = (value) => `$${value.toLocaleString('en-US')}`

// Dark panel layout follows the live site: stacked below 1000px, text on the left and the gift form on the right above.
export function CampaignSection() {
  const { eyebrow, heading, headingAccent, href, text, raised, goal, facts, match, donate } =
    CAMPAIGN_CONTENT
  const percent = Math.round((raised / goal) * 100)

  return (
    <section
      id="campaign"
      aria-labelledby="campaign-title"
      className="bg-cream pt-[calc(clamp(4.5rem,2.5rem+7vw,8rem)/2)] pb-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <div className="relative grid gap-12 overflow-hidden rounded-[clamp(28px,4vw,48px)] bg-forest p-[clamp(1.5rem,5vw,4.5rem)] text-cream min-[1000px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] min-[1000px]:items-center min-[1000px]:gap-16">
          <img
            src={campaignLines}
            alt=""
            width="1240"
            height="720"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <Reveal className="relative grid content-start justify-items-start gap-6">
            <Eyebrow tone="onDark">{eyebrow}</Eyebrow>

            <h2
              id="campaign-title"
              className="max-w-[14ch] text-[clamp(2.125rem,1.5rem+2.6vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-cream"
            >
              <a
                href={href}
                className="text-inherit decoration-2 underline-offset-6 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun"
              >
                {heading} <em className="font-light text-sun-hover">{headingAccent}</em>
              </a>
            </h2>

            <p className="max-w-[33rem] text-on-dark-soft">{text}</p>

            <div className="mt-4 grid w-full max-w-[35rem] gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="font-display text-[clamp(2.25rem,1.8rem+2vw,3.25rem)] leading-none font-light tracking-[-0.03em]">
                  {formatUsd(raised)}{' '}
                  <small className="ml-1.5 font-sans text-[0.9375rem] font-medium tracking-normal text-on-dark-soft">
                    raised
                  </small>
                </p>
                <p className="text-[0.9375rem] text-on-dark-soft">
                  Goal: <strong className="text-cream">{formatUsd(goal)}</strong>
                </p>
              </div>

              <ProgressBar
                onDark
                value={percent}
                label="Campaign funding progress"
                valueText={`${percent} percent funded. ${formatUsd(raised)} raised of ${formatUsd(goal)}.`}
              />

              <dl className="grid grid-cols-[repeat(3,auto)] justify-start gap-x-12 gap-y-6 pt-2">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[0.8125rem] tracking-[0.02em] text-on-dark-soft">
                      {fact.label}
                    </dt>
                    <dd className="font-display text-[1.625rem] leading-[1.2]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="flex max-w-[35rem] items-center gap-3 rounded-[18px] border border-cream/18 px-4 py-3 text-[0.9375rem] text-on-dark-soft">
              <span
                aria-hidden="true"
                className="grid size-10 flex-none place-items-center rounded-full bg-sun text-[0.9375rem] font-bold text-ink"
              >
                {match.badge}
              </span>
              <span>{match.text}</span>
            </p>
          </Reveal>

          <DonationForm content={donate} />
        </div>
      </div>
    </section>
  )
}
