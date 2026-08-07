import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type FeatureProps = {
  title: string
  copy: string
  icon: ReactNode
}

export function Feature({ title, copy, icon }: FeatureProps) {
  return (
    <motion.article className="feature" whileHover={{ y: -8 }}>
      <div className="icon-box">{icon}</div>
      <h3>{title}</h3>
      <p>{copy}</p>
    </motion.article>
  )
}
