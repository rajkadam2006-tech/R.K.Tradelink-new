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

const quickInfo = [
  { icon: '📞', title: 'Mumbai', sub: 'Vijay Katpatal', val: '+91 88058 19606', href: 'tel:+918805819606' },
  { icon: '📞', title: 'Marathwada / Vidarbha', sub: 'Gajendra Raut', val: '+91 96892 97434', href: 'tel:+919689297434' },
  { icon: '✉️', title: 'Email', sub: 'General enquiries', val: 'rktradelink86@gmail.com', href: 'mailto:rktradelink86@gmail.com' },
  { icon: '📍', title: 'Address', sub: 'Headquarters', val: 'Chh. Sambhajinagar – 431005', href: null },
]

const services = [
  { icon: '💰', title: 'Request Quotation', desc: 'Share your requirements and receive a competitive quote within 24 hours.' },
  { icon: '📦', title: 'Place an Order', desc: 'Call us directly or email your purchase order for immediate processing.' },
  { icon: '🔧', title: 'Technical Support', desc: 'Not sure which product fits? Our experts will guide the right selection.' },
  { icon: '🤝', title: 'Become a Partner', desc: 'Interested in long-term agreements or distributor tie-ups? Let\'s talk.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
  const submit = e => { e.preventDefault(); setSubmitted(true) }

  const inputStyle = (name) => ({
    width: '100%', padding: '13px 16px',
    background: focused === name ? '#fff' : '#f8f8fb',
    border: `1.5px solid ${focused === name ? '#1a56db' : '#e4e6f0'}`,
    borderRadius: 10, color: '#0f1117',
    fontFamily: "'DM Sans', sans-serif", fontSize: 14,
    outline: 'none', transition: 'all 200ms ease',
    boxShadow: focused === name ? '0 0 0 3px rgba(26,86,219,0.08)' : 'none',
  })

  const labelStyle = {
    display: 'block', fontSize: 12, fontWeight: 600,
    color: '#3a3d4a', letterSpacing: '0.04em', marginBottom: 7,
  }

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <div className="dot-grid" />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <span className="label">Get In Touch</span>
            <h1 className="display-xl">
              Contact <span style={{ color: '#1a56db', fontStyle: 'italic' }}>Us</span>
            </h1>
            <div className="rule" />
            <p className="body-lg" style={{ maxWidth: 520 }}>
              Have a requirement? Need a quote? Our team responds promptly — Mon to Sat, 9 AM to 7 PM.
            </p>
          </Reveal>
        </div>
      </section>

      {/* QUICK CONTACT BAR */}
      <section style={{ padding: '0', background: '#fff', borderBottom: '1px solid #e4e6f0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {quickInfo.map((q, i) => (
              <div key={q.title} style={{ padding: '28px 20px', borderRight: i < quickInfo.length - 1 ? '1px solid #e4e6f0' : 'none', textAlign: 'center' }}>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{q.icon}</div>
                <p style={{ fontSize: 11, fontWeight: 600, color: '#b0b5c8', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{q.title}</p>
                <p style={{ fontSize: 11, color: '#b0b5c8', marginBottom: 4 }}>{q.sub}</p>
                {q.href
                  ? <a href={q.href} style={{ fontSize: 13, fontWeight: 600, color: '#1a56db', textDecoration: 'none', display: 'block' }}
                    onMouseEnter={e => e.target.style.color = '#1241b0'}
                    onMouseLeave={e => e.target.style.color = '#1a56db'}
                  >{q.val}</a>
                  : <span style={{ fontSize: 13, fontWeight: 500, color: '#3a3d4a' }}>{q.val}</span>
                }
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="section" style={{ background: '#f8f8fb' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48 }}>

            {/* LEFT — Contact info */}
            <div>
              <Reveal>
                <span className="label">Our Offices</span>
                <h2 className="display-md" style={{ marginBottom: 12 }}>Reach Us Directly</h2>
                <div className="rule" />
              </Reveal>

              {/* HQ Card */}
              <Reveal delay={80}>
                <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e4e6f0', marginBottom: 16, transition: 'all 280ms ease' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(15,17,23,0.08)'; e.currentTarget.style.borderColor = 'transparent'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e4e6f0'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: '#0f1117', marginBottom: 2 }}>Registered Office</h3>
                      <span style={{ fontSize: 11, fontWeight: 600, background: '#eff4ff', color: '#1a56db', padding: '2px 10px', borderRadius: 99 }}>Headquarters</span>
                    </div>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: '#eff4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏢</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>📍</span>
                      <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.6 }}>Shop No.5, Ground Floor, Ajay Heights, Near Beed By Pass, Chh. Sambhajinagar – 431005, Maharashtra</p>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>👤</span>
                      <p style={{ fontSize: 13, color: '#3a3d4a', fontWeight: 500 }}>Mr. Gajendra Raut (Founder)</p>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>📞</span>
                      <a href="tel:+919689297434" style={{ fontSize: 13, color: '#1a56db', fontWeight: 600, textDecoration: 'none' }}>+91 96892 97434</a>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>✉️</span>
                      <a href="mailto:rautgajendra92@gmail.com" style={{ fontSize: 13, color: '#1a56db', textDecoration: 'none' }}>rautgajendra92@gmail.com</a>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>✉️</span>
                      <a href="mailto:rktradelink86@gmail.com" style={{ fontSize: 13, color: '#1a56db', textDecoration: 'none' }}>rktradelink86@gmail.com</a>
                    </div>
                  </div>
                  <a href="tel:+919689297434" className="btn btn--primary" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}>📞 Call Marathwada Office</a>
                </div>
              </Reveal>

              {/* Mumbai Card */}
              <Reveal delay={160}>
                <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e4e6f0', marginBottom: 24, transition: 'all 280ms ease' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(15,17,23,0.08)'; e.currentTarget.style.borderColor = 'transparent'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e4e6f0'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: '#0f1117', marginBottom: 2 }}>Mumbai Office</h3>
                      <span style={{ fontSize: 11, fontWeight: 600, background: '#f0fdfa', color: '#0d9488', padding: '2px 10px', borderRadius: 99 }}>Regional Office</span>
                    </div>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: '#f0fdfa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🌆</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>👤</span>
                      <p style={{ fontSize: 13, color: '#3a3d4a', fontWeight: 500 }}>Mr. Vijay Katpatal</p>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>📞</span>
                      <a href="tel:+918805819606" style={{ fontSize: 13, color: '#0d9488', fontWeight: 600, textDecoration: 'none' }}>+91 88058 19606</a>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>🕐</span>
                      <p style={{ fontSize: 13, color: '#7a7f94' }}>Mon–Sat: 9:00 AM – 7:00 PM</p>
                    </div>
                  </div>
                  <a href="tel:+918805819606" className="btn btn--outline" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}>📞 Call Mumbai Office</a>
                </div>
              </Reveal>

              {/* Business Info */}
              <Reveal delay={240}>
                <div style={{ background: '#0f1117', borderRadius: 16, padding: '24px', color: '#fff' }}>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#fff' }}>Business Information</h4>
                  {[
                    ['GSTN', '27ANZPR0062P1Z1'],
                    ['Bank', 'Union Bank of India'],
                    ['A/c No.', '6157010051419'],
                    ['IFSC', 'UBIN0561576'],
                  ].map(([label, val]) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <span style={{ fontSize: 11, color: '#4a4f62', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>
                      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: '#b0b5c8' }}>{val}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* RIGHT — Form */}
            <div>
              <Reveal delay={100}>
                <div style={{ background: '#fff', borderRadius: 20, padding: '44px 40px', boxShadow: '0 8px 40px rgba(15,17,23,0.07)', border: '1px solid #e4e6f0' }}>
                  {submitted ? (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                      <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#f0fdf4', border: '2px solid #0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 32 }}>✅</div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: '#0f1117', marginBottom: 10 }}>Enquiry Received!</h3>
                      <p style={{ fontSize: 15, color: '#7a7f94', lineHeight: 1.7 }}>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                      <button onClick={() => setSubmitted(false)} className="btn btn--outline" style={{ marginTop: 24 }}>Send Another</button>
                    </div>
                  ) : (
                    <>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: '#0f1117', marginBottom: 6 }}>Send an Enquiry</h3>
                      <p style={{ fontSize: 14, color: '#7a7f94', marginBottom: 28 }}>We respond within 24 hours on business days.</p>
                      <form onSubmit={submit}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                          <div>
                            <label style={labelStyle}>Your Name *</label>
                            <input name="name" value={form.name} onChange={handle} required placeholder="Rajesh Sharma" style={inputStyle('name')}
                              onFocus={() => setFocused('name')} onBlur={() => setFocused(null)} />
                          </div>
                          <div>
                            <label style={labelStyle}>Company</label>
                            <input name="company" value={form.company} onChange={handle} placeholder="Your Company Ltd." style={inputStyle('company')}
                              onFocus={() => setFocused('company')} onBlur={() => setFocused(null)} />
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                          <div>
                            <label style={labelStyle}>Phone *</label>
                            <input name="phone" value={form.phone} onChange={handle} required placeholder="+91 98765 43210" style={inputStyle('phone')}
                              onFocus={() => setFocused('phone')} onBlur={() => setFocused(null)} />
                          </div>
                          <div>
                            <label style={labelStyle}>Email</label>
                            <input name="email" value={form.email} onChange={handle} type="email" placeholder="you@company.com" style={inputStyle('email')}
                              onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} />
                          </div>
                        </div>
                        <div style={{ marginBottom: 24 }}>
                          <label style={labelStyle}>Your Requirement *</label>
                          <textarea name="message" value={form.message} onChange={handle} required rows={5}
                            placeholder="Please describe what you need — product type, quantity, specifications..." style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 120 }}
                            onFocus={() => setFocused('message')} onBlur={() => setFocused(null)} />
                        </div>
                        <button type="submit" className="btn btn--primary btn--lg" style={{ width: '100%', justifyContent: 'center' }}>
                          Send Enquiry →
                        </button>
                        <p style={{ fontSize: 12, color: '#b0b5c8', textAlign: 'center', marginTop: 14 }}>
                          Or call us directly: <a href="tel:+919689297434" style={{ color: '#1a56db', fontWeight: 600, textDecoration: 'none' }}>+91 96892 97434</a>
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section--sm section" style={{ background: '#fff', paddingTop: 64, paddingBottom: 64 }}>
        <div className="container">
          <Reveal style={{ textAlign: 'center', marginBottom: 44 }}>
            <span className="label">How We Help</span>
            <h2 className="display-md">Business Services</h2>
            <div className="rule rule--center" />
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {services.map((sv, i) => (
              <Reveal key={sv.title} delay={i * 70}>
                <div style={{ padding: '28px 24px', borderRadius: 14, background: '#f8f8fb', border: '1px solid transparent', transition: 'all 280ms ease' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e4e6f0'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(15,17,23,0.07)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#f8f8fb'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
                >
                  <div style={{ fontSize: 30, marginBottom: 14 }}>{sv.icon}</div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: '#0f1117', marginBottom: 8 }}>{sv.title}</h4>
                  <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.65 }}>{sv.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section style={{ padding: '64px 0', background: '#1a56db', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 700, color: '#fff', marginBottom: 12 }}>
              Ready to Place an Order?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, maxWidth: 400, margin: '0 auto 32px', lineHeight: 1.7 }}>
              Call us directly for the fastest response — Mon to Sat, 9 AM to 7 PM.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+918805819606" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', background: '#fff', color: '#1a56db', fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, borderRadius: 10, textDecoration: 'none', transition: 'all 200ms ease' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#f0f4ff'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'none'; }}
              >📞 Mumbai: +91 88058 19606</a>
              <a href="tel:+919689297434" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.25)', fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, borderRadius: 10, textDecoration: 'none', transition: 'all 200ms ease' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'none'; }}
              >📞 Marathwada: +91 96892 97434</a>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        input::placeholder, textarea::placeholder { color: #b0b5c8; }
        @media (max-width: 560px) {
          form > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  )
}
