import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: '#0f1117', color: '#fff', paddingTop: 64 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 32px' }}>

        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 48, marginBottom: 56,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                background: 'linear-gradient(135deg, #1a56db, #1241b0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontFamily: "'DM Mono', monospace",
                fontSize: 13, fontWeight: 500,
              }}>RK</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: '#fff' }}>R.K. Tradelink</div>
                <div style={{ fontSize: 10, color: '#7a7f94', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Industrial Supplies</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.75, marginBottom: 20, maxWidth: 240 }}>
              Founded by Mr. Gajendra Raut. Your trusted partner for engineering & industrial supplies across Maharashtra.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 11, color: '#4a4f62' }}>
                GSTN: <span style={{ color: '#b0b5c8', fontFamily: "'DM Mono', monospace" }}>27ANZPR0062P1Z1</span>
              </span>
            </div>
          </div>

          {/* Links */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a4f62', marginBottom: 18 }}>
              Navigation
            </p>
            {[['/', 'Home'], ['/about', 'About Us'], ['/products', 'Products'], ['/clients', 'Our Clients'], ['/contact', 'Contact']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', fontSize: 14, color: '#7a7f94', marginBottom: 10, transition: 'color 180ms ease' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = '#7a7f94'}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Products */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a4f62', marginBottom: 18 }}>
              Products
            </p>
            {['Bearings', 'Oil Seals', 'Welding Rods & Flux', 'Fasteners', 'PPE Systems', 'Industrial Stationery'].map(p => (
              <span key={p} style={{ display: 'block', fontSize: 14, color: '#7a7f94', marginBottom: 10 }}>{p}</span>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a4f62', marginBottom: 18 }}>
              Contact
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <p style={{ fontSize: 11, color: '#4a4f62', marginBottom: 2 }}>📍 Address</p>
                <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.6 }}>
                  Shop No.5, Ajay Heights,<br />Near Beed By Pass,<br />Chh. Sambhajinagar – 431005
                </p>
              </div>
              <div>
                <p style={{ fontSize: 11, color: '#4a4f62', marginBottom: 4 }}>📞 Phone</p>
                <a href="tel:+919689297434" style={{ display: 'block', fontSize: 13, color: '#7a7f94', textDecoration: 'none', marginBottom: 2 }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#7a7f94'}
                >Marathwada: +91 96892 97434</a>
                <a href="tel:+918805819606" style={{ display: 'block', fontSize: 13, color: '#7a7f94', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#7a7f94'}
                >Mumbai: +91 88058 19606</a>
              </div>
              <div>
                <p style={{ fontSize: 11, color: '#4a4f62', marginBottom: 4 }}>✉️ Email</p>
                <a href="mailto:rktradelink86@gmail.com" style={{ display: 'block', fontSize: 13, color: '#7a7f94', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#7a7f94'}
                >rktradelink86@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid #1e2030', padding: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 12, color: '#4a4f62' }}>
            © {year} R.K. Tradelink. All rights reserved. | Founder: Mr. Gajendra Raut
          </p>
          <p style={{ fontSize: 12, color: '#4a4f62' }}>Made with ♥ in Maharashtra 🇮🇳</p>
        </div>
      </div>
    </footer>
  )
}
