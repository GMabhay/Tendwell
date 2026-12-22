import { WAYS_CONTENT } from '../../data/ways'
import { Reveal } from '../common/Reveal'

export function PartnersSection() {
  const { title, names } = WAYS_CONTENT.partners

  return (
    <section aria-labelledby="partners-title" className="bg-sand pb-[clamp(4.5rem,2.5rem+7vw,8rem)]">
      <div className="mx-auto max-w-page px-gutter">
        <Reveal className="grid items-center gap-8 border-t border-ink/14 pt-8 min-[1100px]:grid-cols-[12rem_minmax(0,1fr)]">
          <h2
            id="partners-title"
            className="max-w-[16rem] font-sans text-[0.9375rem] leading-[1.4] font-semibold tracking-normal text-ink-muted"
          >
            {title}
          </h2>

          <ul
            role="list"
            className="grid grid-cols-2 gap-x-8 gap-y-6 min-[640px]:grid-cols-3 min-[1100px]:flex min-[1100px]:flex-wrap min-[1100px]:justify-between min-[1100px]:gap-4"
          >
            {names.map((partner) => (
              <li key={partner.name}>
                <span
                  className={`inline-flex items-center whitespace-nowrap text-ink opacity-72 transition-opacity duration-350 ease-soft hover:opacity-100 motion-reduce:transition-none ${partner.className}`}
                >
                  {partner.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
