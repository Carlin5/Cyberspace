import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
}

export function ScrollReveal({ children, className }: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      viewport={{ margin: '-80px', once: true }}
      whileInView={{ y: 0 }}
    >
      {children}
    </motion.div>
  )
}
