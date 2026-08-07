import { useState } from 'react'
import { ArrowRight, ChevronRight, Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/industries', 'Industries'],
  ['/pricing', 'Pricing'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav-wrap">
      <nav className="nav">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img
            alt=""
            className="brand-emblem"
            src="/cst-emblem-t.png"
          />
          <span className="brand-copy">
            CYBERSPACE
            <b>TECHNOLOGIES</b>
          </span>
        </Link>

        <div className="desktop-links">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </div>

        <Link className="nav-cta desktop-links" to="/contact">
          Start a conversation
          <ArrowRight size={16} />
        </Link>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="menu-btn"
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <motion.div
          animate={{ opacity: 1 }}
          className="mobile-menu"
          initial={{ opacity: 0 }}
        >
          {links.map(([to, label], index) => (
            <motion.div
              animate={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 24 }}
              key={to}
              transition={{ delay: index * 0.06 }}
            >
              <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)}>
                {label}
                <ChevronRight />
              </NavLink>
            </motion.div>
          ))}
          <Link
            className="button primary"
            onClick={() => setOpen(false)}
            to="/contact"
          >
            Let&apos;s build what&apos;s next
            <ArrowRight size={17} />
          </Link>
        </motion.div>
      )}
    </header>
  )
}
