import { NEWS_CONTENT } from '../../data/news'
import { Reveal } from '../common/Reveal'
import { SectionHead } from '../common/SectionHead'
import { Tag } from '../common/Tag'

// Layout follows the live site:
// - below 700px: one column
// - 700px to 999px: two columns, the first article spans both with photo and text side by side
// - 1000px and up: three columns (1.25 : 1 : 1), the first article has a larger title and text
function NewsCard({ article, featured }) {
  return (
    <li className="min-[700px]:max-[999.98px]:first:col-span-full">
      <Reveal
        as="article"
        className={`group/teaser relative grid h-full content-start gap-6 ${
          featured
            ? 'min-[700px]:max-[999.98px]:grid-cols-2 min-[700px]:max-[999.98px]:items-center min-[700px]:max-[999.98px]:gap-8'
            : ''
        }`}
      >
        <div className="aspect-[16/10.5] overflow-hidden rounded-[28px] bg-sand min-[1000px]:aspect-auto min-[1000px]:h-[clamp(15rem,20vw,18rem)]">
          <img
            src={article.image.src}
            alt={article.image.alt}
            width="900"
            height="590"
            loading="lazy"
            className="block h-full w-full object-cover transition-transform duration-800 ease-soft group-hover/teaser:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/teaser:scale-100"
          />
        </div>

        <div className="grid justify-items-start gap-3">
          <p className="m-0 flex flex-wrap items-center gap-3 text-[0.9375rem] text-ink-muted">
            <Tag tone={article.tone}>{article.tag}</Tag>
            <time dateTime={article.date.dateTime}>{article.date.text}</time>
          </p>

          {/* The link's ::after stretches over the whole card, so the entire card is clickable. */}
          <h3
            className={`leading-[1.2] tracking-[-0.02em] ${
              featured
                ? 'text-[clamp(1.375rem,1.2rem+0.6vw,1.625rem)] min-[1000px]:text-[clamp(1.625rem,1.35rem+1.1vw,2.125rem)]'
                : 'text-[clamp(1.375rem,1.2rem+0.6vw,1.625rem)]'
            }`}
          >
            <a
              href={article.href}
              className="bg-[linear-gradient(currentColor,currentColor)] bg-position-[0_100%] bg-size-[0_1.5px] bg-no-repeat text-inherit transition-[background-size] duration-350 ease-soft group-hover/teaser:bg-size-[100%_1.5px] focus-visible:bg-size-[100%_1.5px] focus-visible:outline-none motion-reduce:transition-none after:absolute after:inset-0 focus-visible:after:rounded-[28px] focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-pine"
            >
              {article.title}
            </a>
          </h3>

          <p
            className={`m-0 leading-[1.55] text-ink-muted ${
              featured ? 'text-[0.9375rem] min-[1000px]:text-[1.0625rem]' : 'text-[0.9375rem]'
            }`}
          >
            {article.text}
          </p>

          <p className="m-0 text-[0.9375rem] text-ink-muted">
            By <strong className="font-semibold text-ink">{article.author.name}</strong>,{' '}
            {article.author.role}
          </p>
        </div>
      </Reveal>
    </li>
  )
}

export function NewsSection() {
  const { eyebrow, heading, headingAccent, description, link, articles } = NEWS_CONTENT

  return (
    <section
      id="news"
      aria-labelledby="news-title"
      className="bg-cream py-[clamp(4.5rem,2.5rem+7vw,8rem)]"
    >
      <div className="mx-auto max-w-page px-gutter">
        <SectionHead
          id="news-title"
          eyebrow={eyebrow}
          heading={heading}
          headingAccent={headingAccent}
          description={description}
          link={link}
        />

        <ul
          role="list"
          className="grid gap-x-8 gap-y-12 min-[700px]:grid-cols-2 min-[1000px]:grid-cols-[1.25fr_1fr_1fr]"
        >
          {articles.map((article, index) => (
            <NewsCard key={article.title} article={article} featured={index === 0} />
          ))}
        </ul>
      </div>
    </section>
  )
}
