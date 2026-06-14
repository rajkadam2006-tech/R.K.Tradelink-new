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

const mvv = [
  { icon: '🎯', label: 'Mission', color: '#1a56db', bg: '#eff4ff', title: 'Our Mission', desc: 'To provide reliable, high-quality industrial supplies with exceptional service — enabling our clients to operate efficiently and achieve operational excellence.' },
  { icon: '🔭', label: 'Vision', color: '#0d9488', bg: '#f0fdfa', title: 'Our Vision', desc: 'To become the most trusted industrial supply partner in Western India, recognized for quality, integrity, and a customer-first culture.' },
  { icon: '⚖️', label: 'Values', color: '#c07827', bg: '#fdf3e7', title: 'Our Values', desc: 'Integrity, quality, and customer satisfaction are at the core of everything we do. We build lasting partnerships founded on trust and transparency.' },
]

const milestones = [
  { year: '2013', title: 'Company Founded', detail: 'Mr. Gajendra Raut founded R.K. Tradelink in Chh. Sambhajinagar with a vision to transform industrial supply across Marathwada.' },
  { year: '2015', title: 'First 100 Clients', detail: 'Reached a milestone of 100 satisfied clients across the Marathwada region with consistent quality and service.' },
  { year: '2017', title: 'Mumbai Expansion', detail: 'Extended operations to Mumbai, appointing Mr. Vijay Katpatal as the regional contact for Western Maharashtra.' },
  { year: '2019', title: 'Vidarbha Reach', detail: 'Began serving clients across Vidarbha, strengthening our presence across Maharashtra.' },
  { year: '2021', title: 'Product Expansion', detail: 'Expanded product catalogue to 1000+ SKUs across 6 major industrial categories.' },
  { year: '2023', title: '500+ Clients', detail: 'Proud to serve over 500 industrial clients including Adventech Group, Sharp Engineering Ltd, and more.' },
]

const coreValues = [
  { icon: '🏆', title: 'Excellence', desc: 'We never compromise on product quality or service standards at any point of the supply chain.' },
  { icon: '🔒', title: 'Integrity', desc: 'Honest dealings, transparent pricing, and ethical business practices define us.' },
  { icon: '💡', title: 'Innovation', desc: 'Constantly evolving to source the latest industrial solutions for our clients.' },
  { icon: '🌱', title: 'Reliability', desc: 'Committed to consistent delivery timelines and dependable after-sales support.' },
]

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <div className="dot-grid" />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <span className="label">Who We Are</span>
            <h1 className="display-xl">
              About <span style={{ color: '#1a56db', fontStyle: 'italic' }}>R.K. Tradelink</span>
            </h1>
            <div className="rule" />
            <p className="body-lg" style={{ maxWidth: 560 }}>
              Founded by <strong>Mr. Gajendra Raut</strong>, headquartered in Chh. Sambhajinagar — delivering industrial excellence across Maharashtra and India for over a decade.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MVV CARDS */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Reveal style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="label">Our Foundation</span>
            <h2 className="display-lg">Mission, Vision & Values</h2>
            <div className="rule rule--center" />
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {mvv.map((m, i) => (
              <Reveal key={m.title} delay={i * 100}>
                <div style={{ borderRadius: 18, padding: '36px 32px', background: m.bg, border: `1px solid ${m.color}18`, height: '100%', transition: 'all 280ms ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(15,17,23,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, marginBottom: 20, boxShadow: '0 2px 8px rgba(15,17,23,0.08)' }}>
                    {m.icon}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: m.color, display: 'block', marginBottom: 6 }}>{m.label}</span>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: '#0f1117', marginBottom: 12 }}>{m.title}</h3>
                  <p style={{ fontSize: 14, color: '#7a7f94', lineHeight: 1.75 }}>{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STORY + TIMELINE */}
      <section className="section" style={{ background: '#f8f8fb' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 72, alignItems: 'start' }}>
            <Reveal>
              <span className="label label--copper">Our Journey</span>
              <h2 className="display-lg" style={{ marginBottom: 12 }}>A Story Built on Trust</h2>
              <div className="rule rule--copper" />
              <p className="body-md" style={{ marginBottom: 16 }}>
                Founded by <strong style={{ color: '#0f1117' }}>Mr. Gajendra Raut</strong> in Chh. Sambhajinagar, Maharashtra, R.K. Tradelink started as a passionate venture committed to solving India's industrial supply chain fragmentation.
              </p>
              <p className="body-md" style={{ marginBottom: 32 }}>
                With a strong presence across Mumbai and the Marathwada–Vidarbha region, we've grown into a trusted name for manufacturers, fabricators, and plant operators. Every order — from a single bearing to a bulk consignment of 10,000 fasteners — is handled with equal care.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
                {[['GSTN', '27ANZPR0062P1Z1'], ['Bank', 'Union Bank of India'], ['IFSC', 'UBIN0561576'], ['A/c No.', '6157010051419']].map(([label, val]) => (
                  <div key={label} style={{ background: '#fff', borderRadius: 10, padding: '14px 16px', border: '1px solid #e4e6f0' }}>
                    <p style={{ fontSize: 10, fontWeight: 600, color: '#b0b5c8', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{label}</p>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: '#3a3d4a', fontWeight: 500 }}>{val}</p>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn btn--primary">Connect With Us</Link>
            </Reveal>

            {/* Timeline */}
            <div>
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 80}>
                  <div style={{ display: 'flex', gap: 20, marginBottom: 28 }}>
                    {/* Year + line */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
                      <div style={{ width: 44, height: 44, borderRadius: '50%', background: i === 0 ? '#1a56db' : '#fff', border: '2px solid', borderColor: i === 0 ? '#1a56db' : '#e4e6f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500, color: i === 0 ? '#fff' : '#7a7f94' }}>{m.year}</span>
                      </div>
                      {i < milestones.length - 1 && <div style={{ width: 1, flex: 1, background: '#e4e6f0', minHeight: 24, margin: '4px 0' }} />}
                    </div>
                    <div style={{ paddingTop: 10, paddingBottom: 16 }}>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: '#0f1117', marginBottom: 6 }}>{m.title}</h4>
                      <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.65 }}>{m.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Reveal style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="label">What We Stand For</span>
            <h2 className="display-lg">Core Values</h2>
            <div className="rule rule--center" />
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {coreValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div style={{ padding: '32px 28px', borderRadius: 16, background: '#f8f8fb', border: '1px solid transparent', textAlign: 'center', transition: 'all 280ms ease' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e4e6f0'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(15,17,23,0.08)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#f8f8fb'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
                >
                  <div style={{ fontSize: 36, marginBottom: 16 }}>{v.icon}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: '#0f1117', marginBottom: 10 }}>{v.title}</h3>
                  <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.7 }}>{v.desc}</p>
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
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5c9aff', display: 'block', marginBottom: 12 }}>Meet Our Team</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, color: '#fff', marginBottom: 16, lineHeight: 1.1 }}>
              People Behind the Brand
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', maxWidth: 440, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Our experienced team brings decades of industrial expertise. Every order, every query — handled personally.
            </p>
            <Link to="/contact" className="btn btn--primary btn--lg">Get In Touch</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
