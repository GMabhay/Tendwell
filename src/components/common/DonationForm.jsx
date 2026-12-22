import { useId, useState } from 'react'
import arrowCream from '../../assets/svgs/arrow-cream.svg'
import leafPine from '../../assets/svgs/leaf-pine.svg'
import lockSoft from '../../assets/svgs/lock-soft.svg'
import { Button } from './Button'
import { Reveal } from './Reveal'

const formatMoney = (currency, value) => {
  const number = Number(value)
  if (!Number.isFinite(number) || number <= 0) return ''
  return `${currency}${number.toLocaleString('en-US')}`
}

// Classes shared by the two radio-button styles. The real radio inputs sit invisibly over their labels
// (so mouse, keyboard and screen readers all work), and the sibling <span> draws the visible button.
const RADIO_INPUT = 'peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0'
const RADIO_FOCUS =
  'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-pine'

export function DonationForm({ content }) {
  const {
    title,
    action,
    campaignName,
    currency,
    frequencies,
    amounts,
    defaultAmount,
    customImpact,
    note,
  } = content
  const id = useId()
  const titleId = `${id}-title`
  const customId = `${id}-custom`

  const [frequency, setFrequency] = useState(frequencies[0].value)
  const [amount, setAmount] = useState(defaultAmount)
  const [custom, setCustom] = useState('')

  // A typed amount wins over the preset buttons; picking a preset clears the typed amount.
  const preset = amounts.find((option) => option.value === amount)
  let label = ''
  let impact = ''
  if (custom) {
    label = formatMoney(currency, custom)
    impact = customImpact
  } else if (preset) {
    label = formatMoney(currency, preset.value)
    impact = preset.impact
  }

  let cta = 'Give now'
  if (label) cta = frequency === 'monthly' ? `Give ${label} monthly` : `Give ${label} once`

  return (
    <Reveal
      as="form"
      action={action}
      method="get"
      aria-labelledby={titleId}
      style={{ transitionDelay: '0.08s' }}
      className="relative grid content-start gap-6 rounded-[28px] bg-cream p-[clamp(1.25rem,3vw,2.25rem)] text-ink"
    >
      <h3
        id={titleId}
        className="text-[clamp(1.375rem,1.2rem+0.6vw,1.625rem)] tracking-[-0.02em]"
      >
        {title}
      </h3>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="mb-3 p-0 text-[0.9375rem] font-semibold">How often</legend>
        <div className="grid grid-cols-2 gap-1 rounded-full bg-sand p-1">
          {frequencies.map((option) => (
            <label key={option.value} className="relative">
              <input
                type="radio"
                name="frequency"
                value={option.value}
                checked={frequency === option.value}
                onChange={() => setFrequency(option.value)}
                className={RADIO_INPUT}
              />
              <span
                className={`flex min-h-11 cursor-pointer items-center justify-center rounded-full text-[0.9375rem] font-semibold transition-colors duration-350 ease-soft peer-checked:bg-pine peer-checked:text-cream ${RADIO_FOCUS}`}
              >
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="mb-3 p-0 text-[0.9375rem] font-semibold">Amount in U.S. dollars</legend>
        <div className="grid grid-cols-2 gap-2 min-[420px]:grid-cols-4">
          {amounts.map((option) => (
            <label key={option.value} className="group/amount relative">
              <input
                type="radio"
                name="amount"
                value={option.value}
                checked={amount === option.value}
                onChange={() => {
                  setAmount(option.value)
                  setCustom('')
                }}
                className={RADIO_INPUT}
              />
              <span
                className={`grid min-h-14 cursor-pointer place-items-center rounded-[18px] border-[1.5px] border-ink/28 bg-ivory font-display text-[1.375rem] transition-colors duration-350 ease-soft group-hover/amount:border-pine peer-checked:border-sun peer-checked:bg-sun peer-checked:font-medium peer-checked:text-ink ${RADIO_FOCUS}`}
              >
                {currency}
                {option.value}
              </span>
            </label>
          ))}
        </div>

        <div className="relative mt-2">
          <label htmlFor={customId} className="sr-only">
            Other amount
          </label>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-[1.125rem] -translate-y-1/2 font-semibold text-ink-muted"
          >
            {currency}
          </span>
          <input
            id={customId}
            name={custom ? undefined : 'custom_amount'}
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="Other amount"
            value={custom}
            onChange={(event) => {
              setCustom(event.target.value)
              if (event.target.value) setAmount('')
            }}
            className="min-h-13 w-full rounded-[18px] border-[1.5px] border-ink/28 bg-ivory py-3 pr-[1.125rem] pl-9 text-[1.0625rem] leading-[1.4] text-ink transition-colors duration-350 ease-soft placeholder:text-[#5c6e67] hover:border-pine focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pine"
          />
        </div>
      </fieldset>

      <input type="hidden" name="campaign" value={campaignName} />
      {/* A typed amount is sent as the "amount" field, the same as a preset button. */}
      {custom && <input type="hidden" name="amount" value={custom} />}

      <p
        aria-live="polite"
        className="m-0 flex min-h-18 items-start gap-3 rounded-[18px] bg-sage p-4 text-[0.9375rem] leading-[1.45]"
      >
        <img
          src={leafPine}
          alt=""
          width="20"
          height="20"
          className="mt-0.5 size-[1.25em] shrink-0"
        />
        <span>
          {label && impact ? (
            <>
              <strong>{label}</strong> {impact}
            </>
          ) : (
            impact || customImpact
          )}
        </span>
      </p>

      <Button type="submit" variant="pine" size="md" className="w-full">
        <span>{cta}</span>
        <img
          src={arrowCream}
          alt=""
          width="20"
          height="20"
          className="size-[1.25em] transition-transform duration-200 ease-out group-hover:translate-x-1"
        />
      </Button>

      <p className="m-0 text-center text-[0.8125rem] leading-[1.5] text-ink-muted">
        <img
          src={lockSoft}
          alt=""
          width="16"
          height="16"
          className="mr-1 inline-block size-[1.125em] align-[-0.2em]"
        />
        {note}
      </p>
    </Reveal>
  )
}
