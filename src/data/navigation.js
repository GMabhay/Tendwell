import bookClay from '../assets/svgs/book-clay.svg'
import calendarPine from '../assets/svgs/calendar-pine.svg'
import dropPine from '../assets/svgs/drop-pine.svg'
import globePine from '../assets/svgs/globe-pine.svg'
import heartClay from '../assets/svgs/heart-clay.svg'
import leafPine from '../assets/svgs/leaf-pine.svg'
import treePine from '../assets/svgs/tree-pine.svg'
import usersPine from '../assets/svgs/users-pine.svg'

export const UTILITY_LINKS = [
  { label: 'Press', href: '#press' },
  { label: 'Contact', href: '#contact' },
  { label: 'Call 1 (555) 010-0142', href: 'tel:+15550100142' },
  { label: 'Log in', href: '#login' },
]

// `tone` picks the tinted circle behind each dropdown icon (see Navbar ICON_TONES).
export const NAV_ITEMS = [
  {
    label: 'Our work',
    href: '#our-work',
    dropdown: [
      {
        title: 'Riverbank restoration',
        description: 'Reeds, willows, stable banks',
        href: '#riverbank-restoration',
        icon: leafPine,
        tone: 'sage',
      },
      {
        title: 'Clean water watch',
        description: 'Testing run by local teams',
        href: '#clean-water-watch',
        icon: dropPine,
        tone: 'mist',
      },
      {
        title: 'Village nurseries',
        description: 'Native seedlings grown on site',
        href: '#village-nurseries',
        icon: treePine,
        tone: 'sun',
      },
      {
        title: 'River schools',
        description: 'Outdoor lessons, ages 8 to 16',
        href: '#river-schools',
        icon: bookClay,
        tone: 'clay',
      },
    ],
  },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'Stories', href: '#stories' },
  { label: 'Events', href: '#events' },
  {
    label: 'Get involved',
    href: '#get-involved',
    dropdown: [
      {
        title: 'Volunteer',
        description: 'Planting days and water testing',
        href: '#volunteer',
        icon: usersPine,
        tone: 'sage',
      },
      {
        title: 'Partner with us',
        description: 'Fund a full river site',
        href: '#partner-with-us',
        icon: globePine,
        tone: 'mist',
      },
      {
        title: 'Fundraise',
        description: 'Run, bake, or walk the river',
        href: '#fundraise',
        icon: calendarPine,
        tone: 'sun',
      },
      {
        title: 'Donate',
        description: 'One-time and monthly gifts',
        href: '#donate',
        icon: heartClay,
        tone: 'clay',
      },
    ],
  },
  { label: 'About', href: '#about' },
]
