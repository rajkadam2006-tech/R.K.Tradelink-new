import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/* ── Scroll reveal hook ────────────────────────────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

function Reveal({ children, delay = 0, y = 20, style = {} }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : `translateY(${y}px)`,
      transition: `opacity 600ms ${delay}ms cubic-bezier(0.16,1,0.3,1), transform 600ms ${delay}ms cubic-bezier(0.16,1,0.3,1)`,
      ...style,
    }}>
      {children}
    </div>
  )
}

function Counter({ end, suffix = '' }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const dur = 1600
        let t0 = null
        const step = ts => {
          if (!t0) t0 = ts
          const p = Math.min((ts - t0) / dur, 1)
          setN(Math.floor(p * end))
          if (p < 1) requestAnimationFrame(step); else setN(end)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end])
  return <span ref={ref}>{n}{suffix}</span>
}

/* ── Product image URLs (Unsplash) ─────────────────────────── */
const HERO_IMG    = 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1400&q=80'
const FACTORY_IMG = 'https://images.unsplash.com/photo-1581093458791-9f3c3250a8b0?w=900&q=80'

const feats = [
  { icon: '⚡', title: 'Fast Delivery', desc: 'Prompt dispatch across Maharashtra and PAN India with reliable logistics.' },
  { icon: '✅', title: 'Quality Assured', desc: 'Sourced from certified manufacturers with complete documentation.' },
  { icon: '🤝', title: 'Customer First', desc: 'Dedicated support Mon–Sat, 9 AM to 7 PM for all your queries.' },
  { icon: '💼', title: 'Pan India Reach', desc: 'Serving 15+ Indian states from our Chh. Sambhajinagar headquarters.' },
]

const stats = [
  { end: 10, suffix: '+', label: 'Years Experience' },
  { end: 500, suffix: '+', label: 'Happy Clients' },
  { end: 1000, suffix: '+', label: 'Products' },
  { end: 15, suffix: '+', label: 'States Served' },
]

const clients = [
  'R.L. Steels & Energy',
  'Adventech Group',
  'Sharp Engineering Ltd',
  'Ombhagavati Alloys Industries',
  'M/s Omiram Patel',
]

const products = [
  { icon: '⚙️', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFuYIQmGdZ0YKr-GEGlpUukEPjWK-ug4koLA&s', title: 'Bearings', desc: 'SKF, FAG, NBC — full range' },
  { icon: '🔵', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi-Pbbcyr0t-U6s_cHcGLZ6glyzD_GkhBc2w&s', title: 'Oil Seals', desc: 'Rotary, hydraulic, V-ring seals' },
  { icon: '🔥', img: 'https://blog.red-d-arc.com/wp-content/uploads/2022/12/WeldingRodTypesWhatAreTheyandTheirVariousUses-image1-1.jpg', title: 'Welding Rods', desc: 'ESAB, Lincoln, D&H Sécheron' },
  { icon: '🔩', img: 'https://waykenrm.com/wp-content/uploads/2021/09/fasteners-type.png', title: 'Fasteners', desc: 'Hex bolts, studs, threaded rods' },
  { icon: '🦺', img: 'https://ghanshyamsystems.com/wp-content/uploads/2024/05/Untitled-design-2024-05-29T152012.010.png', title: 'PPE Systems', desc: '3M, Honeywell, Karam certified' },
  { icon: '📋', img: 'https://www.progress.group/fileadmin/_processed_/5/f/csm_Stationary_production_2024_95641534d4.jpg', title: 'Industrial Stationery', desc: 'Tags, registers, safety signage' },
]

const whyUs = [
  { title: 'Authorised Distributor', desc: 'Official stockist for top industrial brands.', icon: '🏆' },
  { title: 'Bulk & Retail Supply', desc: 'Single unit to full bulk orders accepted.', icon: '📦' },
  { title: 'Technical Guidance', desc: 'Expert help to select the right product.', icon: '🔧' },
  { title: 'Competitive Pricing', desc: 'Best market rates with flexible credit terms.', icon: '💳' },
]

export default function Home() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        overflow: 'hidden', paddingTop: 68,
      }}>
        {/* Background image */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.22) saturate(0.6)',
        }} />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(105deg, rgba(15,17,23,0.85) 0%, rgba(15,17,23,0.55) 55%, rgba(26,86,219,0.15) 100%)',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: 60, paddingBottom: 80 }}>
          <div style={{ maxWidth: 680 }}>
            {/* Badge */}
            <div style={{ animation: 'revealUp 600ms 100ms both ease-out' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(26,86,219,0.18)', border: '1px solid rgba(26,86,219,0.35)',
                color: '#93b4f8', fontSize: 12, fontWeight: 600,
                padding: '6px 16px', borderRadius: 99, marginBottom: 28,
                letterSpacing: '0.05em', backdropFilter: 'blur(8px)',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4a9eff', display: 'inline-block' }} />
                Trusted Industrial Supplier — Maharashtra
              </span>
            </div>

            {/* Headline */}
            <div style={{ animation: 'revealUp 650ms 200ms both ease-out' }}>
              <h1 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(44px, 6vw, 80px)',
                fontWeight: 700, lineHeight: 1.05,
                letterSpacing: '-0.02em', color: '#fff',
                marginBottom: 24,
              }}>
                Your One-Stop<br />
                <span style={{ color: '#5c9aff', fontStyle: 'italic' }}>Industrial</span>{' '}
                Supply Partner
              </h1>
            </div>

            {/* Subtext */}
            <div style={{ animation: 'revealUp 650ms 320ms both ease-out' }}>
              <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, marginBottom: 40, maxWidth: 520 }}>
                R.K. Tradelink delivers quality-assured bearings, fasteners, PPE, welding consumables and more — across Maharashtra and PAN India.
              </p>
            </div>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', animation: 'revealUp 650ms 420ms both ease-out' }}>
              <Link to="/products" className="btn btn--primary btn--lg">
                Explore Products →
              </Link>
              <Link to="/contact" className="btn btn--lg" style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#fff', border: '1.5px solid rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
              }}>
                Get a Quote
              </Link>
            </div>

            {/* Trust row */}
            <div style={{ marginTop: 56, display: 'flex', gap: 28, flexWrap: 'wrap', animation: 'revealUp 650ms 520ms both ease-out' }}>
              {['500+ Clients', '10+ Years', 'Pan India Delivery'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(26,86,219,0.3)', border: '1.5px solid rgba(93,154,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: '#5c9aff', fontSize: 10 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, zIndex: 2,
          animation: 'revealFade 800ms 1s both ease',
        }}>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: 1, height: 32, background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)', animation: 'float 2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ── CLIENT TICKER ─────────────────────────────────────── */}
      <section style={{ padding: '20px 0', background: '#f8f8fb', borderBottom: '1px solid #e4e6f0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, whiteSpace: 'nowrap' }}>
          <div style={{ flexShrink: 0, padding: '0 32px', borderRight: '1px solid #e4e6f0' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#7a7f94', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Trusted by</span>
          </div>
          <div style={{ display: 'flex', gap: 48, padding: '0 40px', alignItems: 'center', overflowX: 'auto', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
            {clients.map(c => (
              <span key={c} style={{ fontSize: 13, fontWeight: 500, color: '#3a3d4a', whiteSpace: 'nowrap' }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Reveal style={{ textAlign: 'center', marginBottom: 60 }}>
            <span className="label">What Sets Us Apart</span>
            <h2 className="display-lg" style={{ marginBottom: 12 }}>Built for Industry</h2>
            <div className="rule rule--center" />
            <p className="body-lg" style={{ maxWidth: 480, margin: '0 auto' }}>
              Precision, reliability, and service — the three pillars of everything we do.
            </p>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
            {feats.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <div style={{
                  padding: '32px 28px', borderRadius: 16,
                  background: i === 0 ? '#1a56db' : '#f8f8fb',
                  color: i === 0 ? '#fff' : 'inherit',
                  transition: 'all 280ms ease',
                  cursor: 'default',
                }}
                  onMouseEnter={e => { if (i !== 0) { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(15,17,23,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)'; } }}
                  onMouseLeave={e => { if (i !== 0) { e.currentTarget.style.background = '#f8f8fb'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; } }}
                >
                  <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, marginBottom: 10, color: i === 0 ? '#fff' : '#0f1117' }}>
                    {f.title}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: i === 0 ? 'rgba(255,255,255,0.75)' : '#7a7f94' }}>
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section style={{ padding: '64px 0', background: '#f8f8fb', borderTop: '1px solid #e4e6f0', borderBottom: '1px solid #e4e6f0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 0 }}>
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 80}>
                <div style={{
                  textAlign: 'center', padding: '32px 24px',
                  borderRight: i < stats.length - 1 ? '1px solid #e4e6f0' : 'none',
                }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(44px, 5vw, 60px)', fontWeight: 700, color: '#1a56db', lineHeight: 1 }}>
                    <Counter end={st.end} suffix={st.suffix} />
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: '#7a7f94', marginTop: 8, letterSpacing: '0.03em' }}>
                    {st.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT PREVIEW ───────────────────────────────────── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
            <Reveal>
              <span className="label">Our Catalogue</span>
              <h2 className="display-lg" style={{ maxWidth: 400 }}>Products We Supply</h2>
              <div className="rule" />
            </Reveal>
            <Reveal delay={100}>
              <Link to="/products" className="btn btn--outline">
                View All Products →
              </Link>
            </Reveal>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {products.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div style={{
                  borderRadius: 16, overflow: 'hidden',
                  border: '1px solid #e4e6f0',
                  transition: 'all 280ms ease',
                  background: '#fff',
                }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 36px rgba(15,17,23,0.1)'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e4e6f0'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  {/* Image */}
                  <div style={{ height: 180, overflow: 'hidden', background: '#f0f1f7', position: 'relative' }}>
                    <img
                      src={p.img} alt={p.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 400ms ease' }}
                      onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                      onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                      loading="lazy"
                      onError={e => { e.target.style.display = 'none' }}
                    />
                    <div style={{
                      position: 'absolute', top: 12, left: 12,
                      background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)',
                      borderRadius: 8, padding: '4px 10px', fontSize: 11, fontWeight: 600, color: '#1a56db',
                    }}>
                      {p.icon} {p.title}
                    </div>
                  </div>
                  {/* Content */}
                  <div style={{ padding: '20px 22px' }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: '#0f1117', marginBottom: 6 }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.6 }}>{p.desc}</p>
                    <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 14, fontSize: 13, fontWeight: 600, color: '#1a56db', textDecoration: 'none' }}>
                      Request Quote <span style={{ fontSize: 11 }}>→</span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US — split layout ─────────────────────────────── */}
      <section className="section" style={{ background: '#f8f8fb' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 80, alignItems: 'center' }}>
            {/* Left text */}
            <Reveal>
              <span className="label">Our Advantage</span>
              <h2 className="display-lg" style={{ marginBottom: 12 }}>Why Choose R.K. Tradelink?</h2>
              <div className="rule" />
              <p className="body-md" style={{ marginBottom: 32 }}>
                With over a decade in industrial supply, we've built a reputation for reliability, technical knowledge, and unmatched customer service. Our team goes beyond delivery — we solve industrial problems.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn--primary">Learn More About Us</Link>
                <Link to="/contact" className="btn btn--outline">Contact Us</Link>
              </div>
            </Reveal>

            {/* Right cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {whyUs.map((w, i) => (
                <Reveal key={w.title} delay={i * 80}>
                  <div style={{
                    background: '#fff', borderRadius: 14, padding: '24px 20px',
                    border: '1px solid #e4e6f0',
                    transition: 'all 260ms ease',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(15,17,23,0.08)'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e4e6f0'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    <div style={{ fontSize: 26, marginBottom: 12 }}>{w.icon}</div>
                    <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600, color: '#0f1117', marginBottom: 6, lineHeight: 1.3 }}>
                      {w.title}
                    </h4>
                    <p style={{ fontSize: 12, color: '#7a7f94', lineHeight: 1.6 }}>{w.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ────────────────────────────────────────── */}
      <section style={{ padding: '0', background: '#fff', overflow: 'hidden' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          minHeight: 400,
        }}>
          <div style={{
            backgroundImage: `url(${FACTORY_IMG})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            minHeight: 320,
          }} />
          <div style={{ padding: '64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Reveal>
              <span className="label label--copper">About Us</span>
              <h2 className="display-md" style={{ marginBottom: 12 }}>
                Founded by Mr. Gajendra Raut
              </h2>
              <div className="rule rule--copper" />
              <p className="body-md" style={{ marginBottom: 28 }}>
                Based in Chh. Sambhajinagar with a Mumbai presence, R.K. Tradelink bridges the gap between quality industrial brands and factories, plants, and engineering firms across Maharashtra.
              </p>
              <div style={{ display: 'flex', gap: 24, marginBottom: 28, flexWrap: 'wrap' }}>
                {[['GSTN', '27ANZPR0062P1Z1'], ['Bank', 'Union Bank of India']].map(([label, val]) => (
                  <div key={label}>
                    <p style={{ fontSize: 10, color: '#b0b5c8', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{label}</p>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: '#3a3d4a', fontWeight: 500 }}>{val}</p>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn btn--outline" style={{ alignSelf: 'flex-start' }}>Our Story →</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ──────────────────────────────────────────── */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #0f1117 0%, #1a2d5a 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,86,219,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <Reveal>
            <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5c9aff', marginBottom: 12 }}>
              Ready to Partner With Us?
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, color: '#fff', marginBottom: 16, lineHeight: 1.1 }}>
              Get Your Quotation Today
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.7 }}>
              Share your industrial requirements and receive a competitive quote within 24 hours. Over 500 businesses already trust us.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn--primary btn--lg">Get In Touch</Link>
              <a href="tel:+919689297434" className="btn btn--lg" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.15)' }}>
                📞 Call Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes revealFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: scaleY(1); }
          50%       { transform: scaleY(0.5); }
        }
      `}</style>
    </>
  )
}
