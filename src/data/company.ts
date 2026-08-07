export const industries = [
  'Corporate & SMEs',
  'Government & NGOs',
  'Education',
  'Healthcare',
  'Financial Services',
  'Hospitality & Tourism',
  'Retail & E-commerce',
]

export const values = [
  {
    number: '01',
    title: 'Integrity',
    description:
      'Straight answers, clear commitments and responsible stewardship of your systems.',
  },
  {
    number: '02',
    title: 'Innovation',
    description: 'Curiosity keeps us current, practical and ready for what is next.',
  },
  {
    number: '03',
    title: 'Excellence',
    description: 'We sweat the details and make quality feel effortless.',
  },
  {
    number: '04',
    title: 'Accessibility',
    description:
      'World-class technology should be understandable and within reach.',
  },
  {
    number: '05',
    title: 'Security First',
    description:
      'Every recommendation starts by protecting your people, data and trust.',
  },
]

export const documents = [
  {
    abbreviation: 'MSA',
    description:
      'Master Services Agreement — the foundation for a trusted working relationship.',
  },
  {
    abbreviation: 'SOW',
    description:
      'Statement of Work — scope, outcomes, milestones and responsibilities in plain sight.',
  },
  {
    abbreviation: 'NDA',
    description:
      'Non-Disclosure Agreement — protecting sensitive ideas and information.',
  },
  {
    abbreviation: 'DPA',
    description:
      'Data Processing Agreement — aligned with Uganda’s Data Protection and Privacy Act 2019.',
  },
  {
    abbreviation: 'PAY',
    description:
      'Quotation + Instalment Addendum — transparent costs and agreed payment rhythm.',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Enquiry',
    description:
      'Share where you are, what is changing and what you want technology to unlock.',
  },
  {
    number: '02',
    title: 'Consultation & scoping',
    description:
      'We listen deeply, ask the useful questions and shape the right route forward.',
  },
  {
    number: '03',
    title: 'Quotation & SOW',
    description:
      'You receive clear deliverables, timing, investment and responsibilities before work begins.',
  },
  {
    number: '04',
    title: 'Build & milestones',
    description:
      'Work progresses visibly, with regular check-ins and decisions made together.',
  },
  {
    number: '05',
    title: 'Handover & sign-off',
    description:
      'We document, train and make sure your team feels confident taking the reins.',
  },
  {
    number: '06',
    title: 'Ongoing support',
    description:
      'The relationship continues with responsive support, improvements and perspective.',
  },
]

export type PricingPlan = {
  name: string
  description: string
  price: string
  features: string[]
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Launch Pad',
    description: 'For a focused first step',
    price: 'Custom quote',
    features: [
      'Discovery workshop',
      'One priority digital project',
      'Clear handover documentation',
    ],
  },
  {
    name: 'Orbit',
    description: 'For teams ready to scale',
    price: 'Custom quote',
    features: [
      'Everything in Launch Pad',
      'Ongoing support or security cover',
      'Milestone-based delivery',
    ],
  },
  {
    name: 'Beyond',
    description: 'For an always-on technology partner',
    price: 'Custom quote',
    features: [
      'Everything in Orbit',
      'Multi-service advisory',
      'Priority global support',
    ],
  },
]
