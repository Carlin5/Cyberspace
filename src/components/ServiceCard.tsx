import {
  ArrowUpRight,
  Cloud,
  Code2,
  Compass,
  Globe2,
  Headset,
  Network,
  ShieldCheck,
  WalletCards,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Service, ServiceIconName } from '../data/services'

type ServiceCardProps = {
  service: Service
  index?: number
}

const serviceIcons: Record<ServiceIconName, typeof Headset> = {
  advisory: Compass,
  cloud: Cloud,
  code: Code2,
  global: Globe2,
  network: Network,
  payment: WalletCards,
  security: ShieldCheck,
  support: Headset,
}

export function ServiceIcon({ service }: ServiceCardProps) {
  const Icon = serviceIcons[service.icon]

  return <Icon />
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <motion.article
      className="service-card"
      viewport={{ margin: '-60px', once: true }}
      whileHover={{ rotateX: 2, rotateY: -2, y: -8 }}
      whileInView={{ y: 0 }}
    >
      <div className="card-number">0{index + 1}</div>
      <div className="service-icon">
        <ServiceIcon service={service} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link
        aria-label={`Explore ${service.title}`}
        to={`/services/${service.slug}`}
      >
        Explore
        <ArrowUpRight size={16} />
      </Link>
    </motion.article>
  )
}
