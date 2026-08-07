import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

type ButtonProps = {
  children: ReactNode
  to?: string
  secondary?: boolean
}

export function Button({
  children,
  to = '/contact',
  secondary = false,
}: ButtonProps) {
  return (
    <Link className={`button ${secondary ? 'secondary' : 'primary'}`} to={to}>
      {children}
      <ArrowRight size={17} />
    </Link>
  )
}
