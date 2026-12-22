import fundraise from '../assets/images/fundraise.jpg'
import partnerWithUs from '../assets/images/partner-with-us.jpg'
import volunteer from '../assets/images/volunteer.jpg'

export const WAYS_CONTENT = {
  eyebrow: 'Get involved',
  heading: 'Three ways to help,',
  headingAccent: 'starting this month.',
  description:
    'You do not need experience. Pick the one that fits your time, and we will take care of the rest.',
  // `tone` is the colour behind the photo while it loads: pine, sun or clay (see TONE_CLASSES in WaysSection).
  ways: [
    {
      tone: 'pine',
      title: 'Volunteer',
      href: '#volunteer',
      text: 'Join a planting day or become a trained water tester. Most people start with one Saturday.',
      facts: [
        { label: 'Time needed', value: 'From 4 hours' },
        { label: 'Next training', value: 'December 12, 2026' },
      ],
      cta: 'Find a volunteer day',
      image: {
        src: volunteer,
        alt: 'A volunteer kneels beside a young tree he has just planted.',
      },
    },
    {
      tone: 'sun',
      title: 'Partner with us',
      href: '#partner-with-us',
      text: 'Companies and foundations fund a full river site and get a clear report every quarter.',
      facts: [
        { label: 'Site sponsorship', value: 'From $25,000 a year' },
        { label: 'Current partners', value: '64 organizations' },
      ],
      cta: 'Talk to the partnerships team',
      image: {
        src: partnerWithUs,
        alt: 'Two men shake hands outside an office building, with young trees behind them.',
      },
    },
    {
      tone: 'clay',
      title: 'Fundraise',
      href: '#fundraise',
      text: 'Run, bake, or walk the river. We give you a page, a kit, and a person to call.',
      facts: [
        { label: 'Set up time', value: 'About 5 minutes' },
        { label: 'Raised by supporters in 2026', value: '$418,000' },
      ],
      cta: 'Start a fundraiser',
      image: {
        src: fundraise,
        alt: 'A runner with a race number runs along a forest trail.',
      },
    },
  ],
  partners: {
    title: 'Funded and supported by 64 partners, including:',
    // `className` is each name's own typography, copied from the live site.
    names: [
      { name: 'Northbank', className: 'font-display text-[1.1875rem] font-semibold tracking-[-0.02em]' },
      { name: 'OPENTIDE', className: 'text-[0.9375rem] font-bold tracking-[0.14em]' },
      { name: 'Fieldnote Labs', className: 'font-display text-[1.25rem] font-normal italic' },
      { name: 'cedarstone', className: 'text-[1.1875rem] font-bold tracking-[-0.03em]' },
      { name: 'Lumengrid', className: 'text-[1.0625rem] font-medium tracking-[0.02em]' },
      {
        name: 'HARROW VALLEY',
        className: 'font-display text-[0.9375rem] font-medium tracking-[0.1em]',
      },
    ],
  },
}
