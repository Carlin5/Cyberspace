export type ServiceIconName =
  | 'advisory'
  | 'cloud'
  | 'code'
  | 'global'
  | 'network'
  | 'payment'
  | 'security'
  | 'support'

export type Service = {
  title: string
  description: string
  icon: ServiceIconName
  slug: string
}

export const services: Service[] = [
  {
    title: 'IT Support & Maintenance',
    description:
      'Keep every device, user and workflow moving with responsive help desk support, preventive maintenance and remote or on-site troubleshooting.',
    icon: 'support',
    slug: 'support',
  },
  {
    title: 'Cybersecurity Solutions',
    description:
      'Build resilience with risk assessments, endpoint and firewall protection, data audits, awareness training and incident response planning.',
    icon: 'security',
    slug: 'security',
  },
  {
    title: 'Cloud Services',
    description:
      'Work from anywhere with secure storage, automated backup, collaboration systems and disaster recovery designed around your team.',
    icon: 'cloud',
    slug: 'cloud',
  },
  {
    title: 'Software & Web Development',
    description:
      'Turn ambitious ideas into elegant websites, mobile apps and custom business systems that make operations simpler.',
    icon: 'code',
    slug: 'software',
  },
  {
    title: 'Networking Solutions',
    description:
      'Connect branches and people through secure network design, structured cabling, managed Wi-Fi and reliable infrastructure.',
    icon: 'network',
    slug: 'network',
  },
  {
    title: 'Flexible Payment Plans',
    description:
      'Access essential digital services sooner with milestone instalments and monthly packages that respect your cash flow.',
    icon: 'payment',
    slug: 'plans',
  },
  {
    title: 'Business & IT Advisory',
    description:
      'Make clearer technology decisions with practical budgeting, efficiency reviews and digital investment guidance.',
    icon: 'advisory',
    slug: 'advisory',
  },
  {
    title: 'Global Service Delivery',
    description:
      'Extend your team with dependable remote support, development and security services for clients anywhere in the world.',
    icon: 'global',
    slug: 'global',
  },
]
