import { Globe2, Mail, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img
              alt=""
              className="brand-emblem"
              src="/cst-emblem-t.png"
            />
            <span className="brand-copy">
              CYBERSPACE
              <b>TECHNOLOGIES</b>
            </span>
          </div>
          <p className="muted">Technology solutions for a better tomorrow.</p>
          <p className="eyebrow">INNOVATE • SECURE • CONNECT</p>
        </div>

        <div>
          <p className="footer-title">Explore</p>
          <Link to="/services">Services</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/about">About CST</Link>
        </div>

        <div>
          <p className="footer-title">Contact</p>
          <a href="mailto:info@cyberspacetechnologiesinc.com">
            <Mail size={15} />
            info@cyberspacetechnologiesinc.com
          </a>
          <a href="https://wa.me/256793290808">
            <MessageCircle size={15} />
            +256 793 290 808
          </a>
          <span>
            <Globe2 size={15} />
            Entebbe, Uganda · Worldwide
          </span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Cyberspace Technologies Inc.</span>
        <span>
          <Link to="/legal/privacy">Privacy</Link>
          <Link to="/legal/terms">General terms</Link>
        </span>
      </div>
    </footer>
  )
}
