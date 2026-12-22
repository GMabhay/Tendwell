import millBend from '../assets/images/mill-bend-flooded-every-march-this-year-the-bank.jpg'
import calendarSoft from '../assets/svgs/calendar-soft.svg'
import clockSoft from '../assets/svgs/clock-soft.svg'
import pinSoft from '../assets/svgs/pin-soft.svg'

export const STORY_CONTENT = {
  eyebrow: 'Field report',
  heading: 'Mill Bend flooded every March.',
  headingAccent: 'This year the bank held.',
  href: '#stories',
  image: {
    src: millBend,
    alt: 'Seen from above, a raised bank holds back flood water on both sides.',
  },
  meta: [
    { icon: calendarSoft, text: 'November 6, 2026', dateTime: '2026-11-06' },
    { icon: pinSoft, text: 'Lower Alder Valley' },
    { icon: clockSoft, text: '1 min read' },
  ],
  lead: 'Three winters ago the river took 40 feet of farmland at Mill Bend in one night. The village wrote a plan, grew 22,000 willows, and planted them by hand.',
  quote: 'We stopped waiting for someone to fix the river. Now my kids know every plant on this bank by name.',
  checklist: [
    'No bank loss in the March 2026 flood, the highest water in 11 years.',
    'Brown trout seen spawning at the bend for the first time since 2008.',
    'The nursery now sells seedlings to four other villages.',
  ],
  author: {
    initials: 'TR',
    name: 'Tomas Reyes',
    role: 'Field lead, Lower Alder',
  },
  cta: {
    label: 'Read the field report',
    href: '#stories',
  },
}
