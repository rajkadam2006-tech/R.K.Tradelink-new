import React, { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

const NAV = [
  { to: '/',         label: 'Home' },
  { to: '/about',    label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/clients',  label: 'Clients' },
  { to: '/contact',  label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const hdr = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    height: 68,
    background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: scrolled ? '1px solid #e4e6f0' : '1px solid rgba(228,230,240,0.5)',
    transition: 'all 280ms cubic-bezier(0.16,1,0.3,1)',
    boxShadow: scrolled ? '0 4px 24px rgba(15,17,23,0.06)' : 'none',
  }

  const inner = {
    maxWidth: 1160, margin: '0 auto', padding: '0 32px',
    height: '100%', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
  }

  const logoLink = {
    display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none',
  }

  const logoMark = {
    width: 36, height: 36,
    background: 'linear-gradient(135deg, #1a56db 0%, #1241b0 100%)',
    borderRadius: 8,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff',
    fontFamily: "'DM Mono', monospace",
    fontWeight: 500, fontSize: 13, letterSpacing: '0.5px',
    boxShadow: '0 2px 8px rgba(26,86,219,0.28)',
  }

  const logoText = {
    display: 'flex', flexDirection: 'column', lineHeight: 1.1,
  }

  const logoName = {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700, fontSize: 17, color: '#0f1117',
    letterSpacing: '-0.01em',
  }

  const logoSub = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 10, fontWeight: 500, color: '#7a7f94',
    letterSpacing: '0.08em', textTransform: 'uppercase',
  }

  const navList = {
    display: 'flex', alignItems: 'center', gap: 2, listStyle: 'none',
  }

  const linkStyle = ({ isActive }) => ({
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500, fontSize: 14,
    color: isActive ? '#1a56db' : '#3a3d4a',
    padding: '6px 14px', borderRadius: 6,
    background: isActive ? '#eff4ff' : 'transparent',
    transition: 'all 180ms ease',
    textDecoration: 'none', display: 'block',
  })

  const cta = {
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600, fontSize: 13,
    background: '#1a56db', color: '#fff',
    padding: '9px 20px', borderRadius: 8,
    border: 'none', cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(26,86,219,0.28)',
    transition: 'all 200ms ease',
    textDecoration: 'none', display: 'inline-block', marginLeft: 12,
  }

  /* ─ Burger ─ */
  const burgerBtn = {
    background: 'none', border: 'none', cursor: 'pointer',
    padding: 8, display: 'flex', flexDirection: 'column',
    gap: 5, borderRadius: 6,
  }

  const barBase = {
    display: 'block', width: 22, height: 2, borderRadius: 2,
    background: '#0f1117', transition: 'all 250ms ease',
    transformOrigin: 'center',
  }

  /* ─ Mobile drawer ─ */
  const drawer = {
    position: 'fixed', top: 68, left: 0, right: 0, bottom: 0,
    background: '#fff',
    padding: '24px 24px 40px',
    display: 'flex', flexDirection: 'column', gap: 4,
    overflowY: 'auto',
    transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
    transition: 'transform 300ms cubic-bezier(0.16,1,0.3,1)',
    zIndex: 999,
  }

  return (
    <>
      <header style={hdr}>
        <div style={inner}>
          <Link to="/" style={logoLink} onClick={() => setMenuOpen(false)}>
            <div style={logoMark}>RK</div>
            <div style={logoText}>
              <span style={logoName}>R.K. Tradelink</span>
              <span style={logoSub}>Industrial Supplies</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center' }} className="desktop-nav">
            <ul style={navList}>
              {NAV.map(n => (
                <li key={n.to}>
                  <NavLink
                    to={n.to} end={n.to === '/'}
                    style={linkStyle}
                    onMouseEnter={e => { if (!e.currentTarget.className.includes('active')) { e.currentTarget.style.background = '#f0f1f7'; e.currentTarget.style.color = '#0f1117' } }}
                    onMouseLeave={e => { if (!e.currentTarget.style.background?.includes('eff4ff')) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#3a3d4a' } }}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to="/contact" style={cta}
              onMouseEnter={e => { e.currentTarget.style.background = '#1241b0'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#1a56db'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Get a Quote
            </Link>
          </nav>

          {/* Burger */}
          <button
            style={burgerBtn} onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-burger" aria-label="Menu"
          >
            <span style={{ ...barBase, transform: menuOpen ? 'rotate(45deg) translate(4px, 5px)' : 'none' }} />
            <span style={{ ...barBase, opacity: menuOpen ? 0 : 1, transform: menuOpen ? 'scaleX(0)' : 'none' }} />
            <span style={{ ...barBase, transform: menuOpen ? 'rotate(-45deg) translate(4px, -5px)' : 'none' }} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div style={drawer} className="mobile-drawer">
        {NAV.map(n => (
          <NavLink
            key={n.to} to={n.to} end={n.to === '/'}
            onClick={() => setMenuOpen(false)}
            style={({ isActive }) => ({
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500, fontSize: 17,
              color: isActive ? '#1a56db' : '#3a3d4a',
              padding: '14px 16px', borderRadius: 10,
              background: isActive ? '#eff4ff' : 'transparent',
              textDecoration: 'none', display: 'block',
              borderBottom: '1px solid #f0f1f7',
            })}
          >
            {n.label}
          </NavLink>
        ))}
        <Link
          to="/contact" onClick={() => setMenuOpen(false)}
          style={{
            marginTop: 16, display: 'block', textAlign: 'center',
            fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 15,
            background: '#1a56db', color: '#fff', padding: '15px 24px',
            borderRadius: 10, textDecoration: 'none',
          }}
        >
          Get a Quote
        </Link>
        <div style={{ marginTop: 24, padding: '16px', background: '#f8f8fb', borderRadius: 10 }}>
          <p style={{ fontSize: 12, color: '#7a7f94', marginBottom: 6, fontWeight: 500 }}>Quick Contact</p>
          <a href="tel:+919689297434" style={{ display: 'block', fontSize: 13, color: '#0f1117', fontWeight: 500, marginBottom: 3, textDecoration: 'none' }}>
            📞 +91 96892 97434 (Marathwada)
          </a>
          <a href="tel:+918805819606" style={{ display: 'block', fontSize: 13, color: '#0f1117', fontWeight: 500, textDecoration: 'none' }}>
            📞 +91 88058 19606 (Mumbai)
          </a>
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .mobile-burger { display: none !important; }
          .mobile-drawer { display: none !important; }
          .desktop-nav   { display: flex !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav   { display: none !important; }
          .mobile-burger { display: flex !important; }
        }
        .nav-link-item:hover { background: #f0f1f7 !important; }
      `}</style>
    </>
  )
}
