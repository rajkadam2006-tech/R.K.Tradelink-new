import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function useReveal() {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect() } }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, v]
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, v] = useReveal()
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0,
      transform: v ? 'none' : 'translateY(20px)',
      transition: `opacity 600ms ${delay}ms ease, transform 600ms ${delay}ms ease`,
      ...style,
    }}>{children}</div>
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
        const dur = 1600; let t0 = null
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

const stats = [
  { end: 500, suffix: '+', label: 'Happy Clients' },
  { end: 15, suffix: '+', label: 'States Served' },
  { end: 98, suffix: '%', label: 'Repeat Business' },
  { end: 10, suffix: '+', label: 'Industry Sectors' },
]

const clients = [
  { name: 'R.L. Steels & Energy', sector: 'Steel & Energy', initial: 'RL', desc: 'Long-standing partner for bearings, fasteners, and welding consumables for their steel processing operations.', color: '#1a56db' },
  { name: 'M/s Omiram Patel', sector: 'Trading & Supply', initial: 'OP', desc: 'Regular supply of industrial hardware, PPE, and maintenance consumables for diverse requirements.', color: '#0d9488' },
  { name: 'Ombhagavati Alloys Industries Pvt. Ltd.', sector: 'Alloys & Metals', initial: 'OA', desc: 'Specialized supply of high-grade bearings, oil seals, and technical consumables for alloy manufacturing.', color: '#c07827' },
  { name: 'Adventech Group', sector: 'Technology & Engineering', initial: 'AG', desc: 'Comprehensive industrial supply solutions including fasteners, PPE, and precision engineering components.', color: '#6d28d9' },
  { name: 'Sharp Engineering Ltd', sector: 'Engineering & Manufacturing', initial: 'SE', desc: 'Trusted supply of precision components, welding electrodes, and industrial stationery for engineering operations.', color: '#dc2626' },
]

const testimonials = [
  { name: 'Ramesh Patil', role: 'Purchase Manager', company: 'R.L. Steels & Energy', text: 'R.K. Tradelink has been our go-to supplier. Their response time is exceptional and product quality is always top-notch. We have reduced procurement time significantly since partnering with them.', rating: 5, color: '#1a56db' },
  { name: 'Kavita Sharma', role: 'Operations Head', company: 'Adventech Group', text: 'The level of technical knowledge the R.K. Tradelink team brings is remarkable. They helped us identify the right bearing specification for a critical machine, saving us significant downtime.', rating: 5, color: '#0d9488' },
  { name: 'Ajit Nair', role: 'Safety Officer', company: 'Sharp Engineering Ltd', text: 'For PPE and safety equipment, we completely rely on R.K. Tradelink. All products are certified, competitively priced, and delivered on time. Highly recommended.', rating: 5, color: '#c07827' },
]

export default function Clients() {
  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <div className="dot-grid" />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <span className="label">Our Partnerships</span>
            <h1 className="display-xl">
              Trusted by <span style={{ color: '#1a56db', fontStyle: 'italic' }}>Industry Leaders</span>
            </h1>
            <div className="rule" />
            <p className="body-lg" style={{ maxWidth: 560 }}>
              From small workshops to large manufacturing plants — 500+ clients across India trust R.K. Tradelink for consistent quality and reliable service.
            </p>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: '48px 0', background: '#fff', borderBottom: '1px solid #e4e6f0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 0 }}>
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 80}>
                <div style={{ textAlign: 'center', padding: '28px 20px', borderRight: i < stats.length - 1 ? '1px solid #e4e6f0' : 'none' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(40px, 5vw, 56px)', fontWeight: 700, color: '#1a56db', lineHeight: 1 }}>
                    <Counter end={st.end} suffix={st.suffix} />
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: '#7a7f94', marginTop: 8 }}>{st.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT CARDS */}
      <section className="section" style={{ background: '#f8f8fb' }}>
        <div className="container">
          <Reveal style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="label">Featured Partners</span>
            <h2 className="display-lg">Our Valued Clients</h2>
            <div className="rule rule--center" />
            <p className="body-md" style={{ maxWidth: 440, margin: '0 auto' }}>
              Companies that trust us with their industrial supply needs, month after month.
            </p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {clients.map((c, i) => (
              <Reveal key={c.name} delay={i * 80}>
                <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e4e6f0', transition: 'all 280ms ease', height: '100%' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 36px rgba(15,17,23,0.08)'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e4e6f0'; e.currentTarget.style.transform = 'none'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: c.color + '15', border: `1.5px solid ${c.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 14, color: c.color, flexShrink: 0 }}>
                      {c.initial}
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: '#0f1117', lineHeight: 1.3, marginBottom: 4 }}>{c.name}</h3>
                      <span style={{ fontSize: 11, fontWeight: 600, background: c.color + '12', color: c.color, padding: '2px 10px', borderRadius: 99, letterSpacing: '0.05em' }}>{c.sector}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.7 }}>{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Reveal style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="label">What They Say</span>
            <h2 className="display-lg">Client Testimonials</h2>
            <div className="rule rule--center" />
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div style={{ background: '#f8f8fb', borderRadius: 18, padding: '36px 32px', border: '1px solid transparent', transition: 'all 280ms ease', height: '100%', position: 'relative', overflow: 'hidden' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e4e6f0'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(15,17,23,0.07)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#f8f8fb'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  {/* Quote mark */}
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 96, color: t.color + '12', position: 'absolute', top: -8, left: 20, lineHeight: 1, userSelect: 'none' }}>"</div>
                  {/* Stars */}
                  <div style={{ display: 'flex', gap: 3, marginBottom: 18 }}>
                    {Array.from({ length: t.rating }).map((_, j) => <span key={j} style={{ color: '#f59e0b', fontSize: 15 }}>★</span>)}
                  </div>
                  <p style={{ fontSize: 14, color: '#3a3d4a', lineHeight: 1.8, marginBottom: 24, fontStyle: 'italic', position: 'relative' }}>"{t.text}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 42, height: 42, borderRadius: '50%', background: t.color + '15', border: `1.5px solid ${t.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 15, color: t.color, flexShrink: 0 }}>
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: '#0f1117' }}>{t.name}</p>
                      <p style={{ fontSize: 12, color: '#7a7f94' }}>{t.role}, {t.company}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0f1117 0%, #1a2d5a 100%)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5c9aff', display: 'block', marginBottom: 12 }}>Join Our Network</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, color: '#fff', marginBottom: 16, lineHeight: 1.1 }}>
              Become Our Next Success Story
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', maxWidth: 440, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Join hundreds of satisfied businesses. Let us handle your industrial supply needs.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn--primary btn--lg">Start Partnership</Link>
              <Link to="/products" className="btn btn--lg" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.15)' }}>Browse Products</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
