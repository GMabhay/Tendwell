import cleanWaterWatch from '../assets/images/clean-water-watch-portrait.jpg'
import riverSchools from '../assets/images/river-schools-portrait.jpg'
import riverbankRestoration from '../assets/images/riverbank-restoration-portrait.jpg'
import villageNurseries from '../assets/images/village-nurseries-portrait.jpg'

export const PROGRAMS_CONTENT = {
  eyebrow: 'What we do',
  heading: 'Four programs. One river at a time,',
  headingAccent: 'from source to mouth.',
  description:
    'A river is healthy when its banks hold, its water is clean, and the people near it know how to care for it. Each program covers one part of that.',
  link: {
    label: 'View all programs',
    href: '#our-work',
  },
  // `tone` picks the card colour: sage, water, sun or clay (see TONE_CLASSES in ProgramsSection).
  programs: [
    {
      tone: 'sage',
      number: '01 / Banks',
      title: 'Riverbank restoration',
      href: '#riverbank-restoration',
      text: 'We replant eroded banks with reeds, willows, and coir matting. Roots hold the soil, slow the floods, and give fish a place to spawn.',
      meta: [
        { label: 'Active sites', value: '46' },
        { label: 'Restored in 2026', value: '61 miles' },
      ],
      image: {
        src: riverbankRestoration,
        alt: 'Old willow trees line the bank of a slow river in evening light.',
      },
    },
    {
      tone: 'water',
      number: '02 / Water',
      title: 'Clean water watch',
      href: '#clean-water-watch',
      text: 'Trained local teams test the water every two weeks and post the results in public. When numbers drop, the source gets found fast.',
      image: {
        src: cleanWaterWatch,
        alt: 'A clear blue pool in a forest stream, with green plants on both sides.',
      },
    },
    {
      tone: 'sun',
      number: '03 / Trees',
      title: 'Village nurseries',
      href: '#village-nurseries',
      text: 'Each site grows its own seedlings from seed collected nearby. Nurseries are run as small local businesses that keep going after we leave.',
      image: {
        src: villageNurseries,
        alt: 'Young tree seedlings growing close together in nursery pots.',
      },
    },
    {
      tone: 'clay',
      number: '04 / Learning',
      title: 'River schools',
      href: '#river-schools',
      text: 'Students spend one day each term at the river. They count insects, measure flow, and plant their own stretch of bank. Teachers get a full lesson pack.',
      meta: [
        { label: 'Partner schools', value: '138' },
        { label: 'Students in 2026', value: '11,400' },
      ],
      image: {
        src: riverSchools,
        alt: 'A boy with a net looks for river life in a shallow stream.',
      },
    },
  ],
}
