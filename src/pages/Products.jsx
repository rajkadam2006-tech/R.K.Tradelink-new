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

const products = [
  {
    icon: '⚙️',
    title: 'Bearings',
    category: 'Precision Components',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFuYIQmGdZ0YKr-GEGlpUukEPjWK-ug4koLA&s',
    desc: 'Complete range of deep groove, angular contact, spherical, tapered, needle roller, and thrust bearings from world-class manufacturers.',
    items: ['Deep Groove Ball Bearings', 'Tapered Roller Bearings', 'Spherical Roller Bearings', 'Angular Contact Bearings', 'Thrust Bearings', 'Needle Roller Bearings'],
    brands: ['SKF', 'FAG', 'NBC', 'ZEN'],
    accent: '#1a56db',
  },
  {
    icon: '🔵',
    title: 'Oil Seals',
    category: 'Sealing Solutions',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi-Pbbcyr0t-U6s_cHcGLZ6glyzD_GkhBc2w&s',
    desc: 'High-performance rotary shaft seals, V-ring seals, and hydraulic seals for reliable fluid containment in all environments.',
    items: ['Rotary Shaft Seals', 'V-Ring Seals', 'Hydraulic Cylinder Seals', 'O-Rings & Gaskets', 'Labyrinth Seals', 'Cassette Seals'],
    brands: ['SKF', 'NOK', 'Parker', 'Freudenberg'],
    accent: '#0d9488',
  },
  {
    icon: '🔥',
    title: 'Welding Rods & Flux',
    category: 'Welding Consumables',
    img: 'https://blog.red-d-arc.com/wp-content/uploads/2022/12/WeldingRodTypesWhatAreTheyandTheirVariousUses-image1-1.jpg',
    desc: 'Complete range of welding electrodes, MIG/TIG wires, submerged arc wires, and fluxes for ferrous and non-ferrous applications.',
    items: ['MS Electrodes', 'SS Electrodes', 'CI Electrodes', 'MIG Wire (CO₂)', 'TIG Wire', 'Submerged Arc Flux'],
    brands: ['ESAB', 'D&H Sécheron', 'Lincoln', 'Ador'],
    accent: '#c07827',
  },
  {
    icon: '🔩',
    title: 'Fasteners',
    category: 'Mechanical Hardware',
    img: 'https://waykenrm.com/wp-content/uploads/2021/09/fasteners-type.png',
    desc: 'Comprehensive fastener solutions — bolts, nuts, washers, threaded rods, and specialty fasteners in all grades and finishes.',
    items: ['Hex Bolts & Nuts', 'Stud Bolts', 'Threaded Rods', 'Spring Washers', 'Lock Nuts', 'High-Tensile Fasteners'],
    brands: ['Unbrako', 'Sundaram', 'Tristar', 'ITW'],
    accent: '#6d28d9',
  },
  {
    icon: '🦺',
    title: 'PPE Systems',
    category: 'Safety Equipment',
    img: 'https://ghanshyamsystems.com/wp-content/uploads/2024/05/Untitled-design-2024-05-29T152012.010.png',
    desc: 'Full range of personal protective equipment meeting IS and CE standards. Protecting your workforce from head to toe.',
    items: ['Safety Helmets', 'Safety Goggles & Face Shields', 'Hand Gloves (all types)', 'Safety Footwear', 'Respiratory Protection', 'Hi-Vis Vests'],
    brands: ['3M', 'Honeywell', 'Karam', 'Saviour'],
    accent: '#dc2626',
  },
  {
    icon: '📋',
    title: 'Industrial Stationery',
    category: 'Office & Plant Supplies',
    img: 'https://www.progress.group/fileadmin/_processed_/5/f/csm_Stationary_production_2024_95641534d4.jpg',
    desc: 'Comprehensive range of industrial stationery, registers, tags, labels, and plant management tools for efficient documentation.',
    items: ['Job Cards & Work Orders', 'Safety Tags & LOTO', 'Inventory Labels', 'Maintenance Registers', 'Log Books', 'Safety Signage'],
    brands: ['Avery', 'Brady', 'National', 'Kores'],
    accent: '#0f766e',
  },
]

const highlights = [
  { icon: '📦', text: '1000+ SKUs in stock' },
  { icon: '🏆', text: 'Genuine branded products' },
  { icon: '🔖', text: 'Competitive pricing' },
  { icon: '🚚', text: 'Same-day dispatch' },
  { icon: '📄', text: 'Test certificates provided' },
  { icon: '🔄', text: 'Easy return policy' },
]

export default function Products() {
  const [active, setActive] = useState(null)

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <div className="dot-grid" />
        <div className="container" style={{ position: 'relative', paddingTop: 0 }}>
          <Reveal>
            <span className="label">Our Catalogue</span>
            <h1 className="display-xl" style={{ marginBottom: 16 }}>
              Industrial <span style={{ color: '#1a56db', fontStyle: 'italic' }}>Products</span>
            </h1>
            <div className="rule" />
            <p className="body-lg" style={{ maxWidth: 560 }}>
              Over 1,000 products across 6 major categories — all sourced directly from authorised manufacturers with complete documentation and after-sales support.
            </p>
          </Reveal>
        </div>
      </section>

      {/* HIGHLIGHT BAR */}
      <section style={{ padding: '16px 0', background: '#1a56db', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 48, padding: '0 32px', overflowX: 'auto', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          {highlights.map(h => (
            <span key={h.text} style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}>
              {h.icon} {h.text}
            </span>
          ))}
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Reveal style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="label">Product Categories</span>
            <h2 className="display-lg">What We Supply</h2>
            <div className="rule rule--center" />
            <p className="body-md" style={{ maxWidth: 460, margin: '0 auto' }}>
              Click any product to see the full range. All items available for bulk and retail orders.
            </p>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
            {products.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div
                  style={{
                    borderRadius: 18, overflow: 'hidden',
                    border: `1.5px solid ${active === i ? p.accent + '40' : '#e4e6f0'}`,
                    background: '#fff',
                    transition: 'all 300ms ease',
                    boxShadow: active === i ? `0 16px 48px ${p.accent}18` : 'none',
                    transform: active === i ? 'translateY(-4px)' : 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                >
                  {/* Image */}
                  <div style={{ height: 200, overflow: 'hidden', position: 'relative', background: '#f0f1f7' }}>
                    <img
                      src={p.img} alt={p.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 500ms ease', transform: active === i ? 'scale(1.06)' : 'scale(1)' }}
                      loading="lazy"
                      onError={e => { e.target.parentElement.style.background = '#f0f1f7' }}
                    />
                    {/* Overlay */}
                    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${p.accent}dd 0%, transparent 50%)`, opacity: active === i ? 1 : 0, transition: 'opacity 300ms ease' }} />
                    {/* Category badge */}
                    <div style={{
                      position: 'absolute', top: 12, left: 12,
                      background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
                      borderRadius: 99, padding: '4px 14px',
                      fontSize: 11, fontWeight: 600, color: p.accent,
                    }}>
                      {p.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '24px 26px 28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: 22 }}>{p.icon}</span>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#0f1117' }}>
                        {p.title}
                      </h3>
                    </div>
                    <p style={{ fontSize: 13, color: '#7a7f94', lineHeight: 1.65, marginBottom: 16 }}>{p.desc}</p>

                    {/* Items list */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 8px', marginBottom: 18 }}>
                      {p.items.map(item => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#3a3d4a' }}>
                          <span style={{ width: 4, height: 4, borderRadius: '50%', background: p.accent, flexShrink: 0 }} />
                          {item}
                        </div>
                      ))}
                    </div>

                    {/* Brands */}
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', paddingTop: 14, borderTop: '1px solid #f0f1f7' }}>
                      {p.brands.map(b => (
                        <span key={b} style={{
                          fontSize: 11, fontWeight: 600,
                          background: active === i ? p.accent + '12' : '#f8f8fb',
                          color: active === i ? p.accent : '#7a7f94',
                          padding: '3px 10px', borderRadius: 6,
                          transition: 'all 200ms ease',
                        }}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: '#f8f8fb', borderTop: '1px solid #e4e6f0', textAlign: 'center' }}>
        <div className="container">
          <Reveal>
            <div style={{ maxWidth: 560, margin: '0 auto', background: '#fff', borderRadius: 24, padding: '52px 48px', boxShadow: '0 20px 60px rgba(15,17,23,0.08)', border: '1px solid #e4e6f0' }}>
              <span className="label">Request a Quote</span>
              <h2 className="display-md" style={{ marginBottom: 14 }}>Need a Custom Quotation?</h2>
              <p className="body-md" style={{ marginBottom: 28 }}>
                Share your requirements and receive a competitive quote within 24 hours. Bulk discounts available for large orders.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn--primary btn--lg">Request Quote</Link>
                <a href="tel:+919689297434" className="btn btn--outline btn--lg">📞 Call Us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
