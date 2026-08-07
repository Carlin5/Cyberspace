import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'

type ServiceCardProps = {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = index % 2 === 0 ? Sparkles : ShieldCheck

  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 25 }}
      transition={{ delay: index * 0.06 }}
      viewport={{ margin: '-60px', once: true }}
      whileHover={{ rotateX: 2, rotateY: -2, y: -8 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="card-number">0{index + 1}</div>
      <div className="service-icon">
        <Icon />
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
