import brownTrout from '../assets/images/brown-trout-return-to-the-lower-alder-after-18-y.jpg'
import kellBrook from '../assets/images/kell-brook-nursery-sells-its-100-000th-seedling.jpg'
import accounts from '../assets/images/our-2025-accounts-are-published-in-full.jpg'

export const NEWS_CONTENT = {
  eyebrow: 'Latest news',
  heading: 'Notes from the',
  headingAccent: "water's edge.",
  description: 'Project updates, research, and stories from the people doing the work.',
  link: {
    label: 'Read all news',
    href: '#news',
  },
  // `tone` picks the tag colour: sage, sun or clay (see Tag). The first item is shown larger.
  articles: [
    {
      tone: 'sage',
      tag: 'Wildlife',
      date: { dateTime: '2026-11-12', text: 'November 12, 2026' },
      title: 'Brown trout return to the Lower Alder after 18 years',
      href: '#news',
      text: 'A survey team counted 31 spawning pairs between Mill Bend and Harrow Ford. Cleaner gravel and shaded water made the difference.',
      author: { name: 'Hana Lindqvist', role: 'river ecologist' },
      image: {
        src: brownTrout,
        alt: 'A brown trout swims over the stones of a clear river.',
      },
    },
    {
      tone: 'sun',
      tag: 'Report',
      date: { dateTime: '2026-11-03', text: 'November 3, 2026' },
      title: 'Our 2025 accounts are published in full',
      href: '#news',
      text: 'Income, spending, and salaries, line by line. Program spending rose to 82% of the total.',
      author: { name: 'Marcus Bell', role: 'finance director' },
      image: {
        src: accounts,
        alt: 'An open ledger on a wooden desk, with old books on the shelves behind it.',
      },
    },
    {
      tone: 'clay',
      tag: 'Community',
      date: { dateTime: '2026-10-27', text: 'October 27, 2026' },
      title: 'Kell Brook nursery sells its 100,000th seedling',
      href: '#news',
      text: 'The nursery opened with two staff in 2021. It now employs nine people and supplies six river sites.',
      author: { name: 'Priya Raman', role: 'communications' },
      image: {
        src: kellBrook,
        alt: 'Young seedlings growing in a tray, with plant labels standing behind them.',
      },
    },
  ],
}
