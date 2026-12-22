import frontPageHero from '../assets/images/front-page-hero.jpg'
import checkPine from '../assets/svgs/check-pine.svg'
import shieldPine from '../assets/svgs/shield-pine.svg'
import sparkline from '../assets/svgs/sparkline.svg'

export const HERO_CONTENT = {
  eyebrow: 'RIVER RESTORATION NONPROFIT, SINCE 2009',
  headingStart: 'Rivers recover when',
  headingAccent: 'neighbors',
  headingEnd: 'lead.',
  description:
    'Tendwell works with 212 river communities to rebuild banks, clean the water, and bring wildlife back. Local people set the plan. We bring tools, training, and funding.',
  primaryCta: {
    label: 'Give to the river fund',
    href: '#donate',
  },
  secondaryCta: {
    label: 'See our work',
    href: '#our-work',
  },
  trustItems: [
    {
      icon: shieldPine,
      text: '82 cents of each dollar goes to field programs',
    },
    {
      icon: checkPine,
      text: 'Independent audit, 2025',
    },
  ],
  image: {
    src: frontPageHero,
    alt: 'Sunlight filtering through lush forest trees over a clear, restored river bend',
  },
  statusBadge: {
    text: 'Field teams out in 9 regions today',
  },
  metricCard: {
    label: 'Water clarity, Alder River',
    value: '+38%',
    period: 'since 2022',
    chartSrc: sparkline,
  },
}
