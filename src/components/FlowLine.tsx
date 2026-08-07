import { motion, useReducedMotion } from 'framer-motion'

export function FlowLine() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="flow-line" aria-hidden="true">
      <svg viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0 75H200L245 30H520L570 115H820L870 55H1200" />
        <motion.path
          animate={reducedMotion ? undefined : { pathLength: [0, 1, 0] }}
          d="M0 75H200L245 30H520L570 115H820L870 55H1200"
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  )
}
