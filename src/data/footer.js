import checkSun from '../assets/svgs/check-sun.svg'
import lockSun from '../assets/svgs/lock-sun.svg'
import mailCream from '../assets/svgs/mail-cream.svg'
import micCream from '../assets/svgs/mic-cream.svg'
import playCream from '../assets/svgs/play-cream.svg'
import rssCream from '../assets/svgs/rss-cream.svg'
import shieldSun from '../assets/svgs/shield-sun.svg'

export const FOOTER_CONTENT = {
  mission: 'We restore rivers and wetlands with the communities who live beside them.',
  address: ['Tendwell Foundation', '218 Mill Race Road, Suite 4', 'Harrow Ford, OR 97000'],
  email: 'hello@tendwell.example',
  phone: { label: '1 (555) 010-0142', href: 'tel:+15550100142' },
  columns: [
    {
      title: 'Our work',
      links: [
        { label: 'Riverbank restoration', href: '#riverbank-restoration' },
        { label: 'Clean water watch', href: '#clean-water-watch' },
        { label: 'Village nurseries', href: '#village-nurseries' },
        { label: 'River schools', href: '#river-schools' },
        { label: 'Campaigns', href: '#campaigns' },
      ],
    },
    {
      title: 'Get involved',
      links: [
        { label: 'Donate', href: '#donate' },
        { label: 'Volunteer', href: '#volunteer' },
        { label: 'Partner with us', href: '#partner-with-us' },
        { label: 'Start a fundraiser', href: '#fundraise' },
        { label: 'Events', href: '#events' },
      ],
    },
    {
      title: 'About',
      links: [
        { label: 'Our story', href: '#about' },
        { label: 'Stories', href: '#stories' },
        { label: 'News', href: '#news' },
        { label: 'Press', href: '#press' },
        { label: 'Contact', href: '#contact' },
      ],
    },
  ],
  // `percent` sets the width of each part of the bar; `tone` picks its colour (see TONE_CLASSES in FooterSection).
  funds: {
    title: 'Where each dollar goes',
    parts: [
      { label: 'Field programs', percent: 82, tone: 'sun' },
      { label: 'Fundraising', percent: 11, tone: 'sage' },
      { label: 'Administration', percent: 7, tone: 'clay' },
    ],
    note: 'From our 2025 audited accounts. Total spending: $6.4 million.',
    link: { label: 'Read the 2025 report', href: '#about' },
  },
  badges: [
    { icon: shieldSun, text: 'Registered 501(c)(3) nonprofit. EIN 00-0000000' },
    { icon: checkSun, text: 'Accounts audited each year by an independent firm' },
    { icon: lockSun, text: 'We never sell or share supporter data' },
  ],
  copyright: '© 2026 Tendwell Foundation. All rights reserved.',
  legal: [
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
    { label: 'Accessibility', href: '#accessibility' },
  ],
  social: [
    { label: 'Newsletter', href: '#newsletter', icon: mailCream },
    { label: 'Podcast', href: '#news', icon: micCream },
    { label: 'YouTube', href: 'https://www.youtube.com/', icon: playCream },
    { label: 'RSS feed', href: '#rss', icon: rssCream },
  ],
}
