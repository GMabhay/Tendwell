export const CAMPAIGN_CONTENT = {
  eyebrow: 'Featured campaign, ends Dec 31, 2026',
  heading: 'Bring the Alder River back',
  headingAccent: 'by spring.',
  href: '#campaigns',
  text: "Last winter's floods tore out 14 miles of bank along the Lower Alder. Seven villages have a plan to rebuild it before the March rains. The seedlings are ready. The crews are trained. The work is funded to 68%.",
  raised: 231200,
  goal: 340000,
  facts: [
    { label: 'Funded', value: '68%' },
    { label: 'Donors', value: '1,846' },
    { label: 'Days left', value: '42' },
  ],
  match: {
    badge: '2x',
    text: 'Every gift is doubled. The Opentide Fund matches all donations to this campaign until December 31.',
  },
  donate: {
    title: 'Choose your gift',
    // Where the form sends the gift. Nothing handles payments yet, so this is a placeholder.
    action: '/donate',
    campaignName: 'Bring the Alder River back by spring.',
    currency: '$',
    frequencies: [
      { value: 'once', label: 'One time' },
      { value: 'monthly', label: 'Monthly' },
    ],
    amounts: [
      { value: '25', impact: 'buys 40 native willow cuttings for the bank.' },
      { value: '50', impact: 'pays for one full water test kit for a village team.' },
      { value: '100', impact: 'trains one new volunteer water tester.' },
      { value: '250', impact: 'plants 30 feet of riverbank with reeds and willows.' },
    ],
    defaultAmount: '50',
    customImpact: 'Every gift goes straight to the work.',
    note: 'Secure payment. You can cancel a monthly gift at any time.',
  },
}
