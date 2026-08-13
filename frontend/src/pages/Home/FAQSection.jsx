import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const CATEGORIES = ['All Questions', 'AEPS & Banking', 'Payments', 'APIs', 'Compliance', 'Pricing']

const FAQS = [
  { cat: 'All Questions', q: 'What services does Gaurya Technologies offer?', a: 'We offer 45+ fintech services including AEPS, Domestic Money Transfer, Micro ATM, BBPS, Recharge, PAN Card, Verification APIs, Payment Gateway, Insurance, and SaaS development.' },
  { cat: 'AEPS & Banking', q: 'What is AEPS and how does it work?', a: 'AEPS (Aadhaar Enabled Payment System) allows biometric cash withdrawals, balance enquiries, and fund transfers using Aadhaar authentication at any NPCI-connected bank.' },
  { cat: 'Payments', q: 'How long does a DMT transfer take to process?', a: 'Domestic Money Transfers (DMT) are typically processed in real-time or within a few seconds. Most transactions settle within 30 seconds to 2 minutes.' },
  { cat: 'Payments', q: 'Which payment modes does your gateway support?', a: 'Our Payment Gateway supports UPI, credit/debit cards (Visa, Mastercard, RuPay), net banking from 50+ banks, and wallets.' },
  { cat: 'APIs', q: 'How do I integrate Gaurya\'s APIs into my application?', a: 'We provide well-documented REST APIs with sandbox environments, Postman collections, and SDK libraries. Integration typically takes 1–3 days with our support team.' },
  { cat: 'APIs', q: 'Is there a sandbox/test environment available for developers?', a: 'Yes. All our APIs come with a fully functional sandbox environment allowing you to test transactions, webhooks, and callbacks before going live.' },
  { cat: 'Compliance', q: 'Is Gaurya Technologies RBI and NPCI compliant?', a: 'Yes. Our platform is fully compliant with RBI guidelines and NPCI standards. We are also GST registered and maintain SOC-level security practices.' },
  { cat: 'Compliance', q: 'Is our customer data safe on your platform?', a: 'Absolutely. We use 256-bit SSL encryption, tokenized data storage, and strict access controls. We never store sensitive biometric or card data.' },
  { cat: 'Pricing', q: 'What is the pricing model for your APIs?', a: 'We offer flexible pricing — per-transaction-based, monthly plans, and enterprise contracts. Contact us for a custom quote based on your volume.' },
  { cat: 'Pricing', q: 'Is there a minimum transaction volume requirement?', a: 'No hard minimum for most services. However, custom API integrations may require a minimum commitment. Our team can guide you based on your use case.' },
]

const QUICK_FACTS = [
  { value: '24 HRS', label: 'Response Time', icon: '⏱️' },
  { value: '1–3 DAYS', label: 'API Integration', icon: '⚡' },
  { value: '45+', label: 'Fintech APIs', icon: '🔗' },
  { value: '100K+', label: 'Txn Per Day', icon: '📈' },
]

const FAQSection = () => {
  const [activeTab, setActiveTab] = useState('All Questions')
  const [openIdx, setOpenIdx] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = FAQS.filter(f => {
    const matchTab = activeTab === 'All Questions' || f.cat === activeTab
    const matchSearch = search.trim() === '' ||
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchSearch
  })

  return (
    <section style={{ background: '#F5F4F0', padding: '40px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24, marginBottom: 18 }}>
          <div>
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: '#fff', borderRadius: 20, padding: '5px 14px',
              fontSize: 11, fontWeight: 700, color: '#e95420',
              border: '1px solid #ffd8b8', marginBottom: 12,
              textTransform: 'uppercase', letterSpacing: 1,
            }}>
              <span style={{ fontSize: 13 }}>⊕</span> Have Questions?
            </div>
            <h2 style={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              color: '#0f223d', fontSize: 'clamp(28px, 3.8vw, 42px)',
              lineHeight: 1.05, margin: '0 0 2px', letterSpacing: '0.5px',
            }}>
              FREQUENTLY ASKED
            </h2>
            <h2 style={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              color: '#e95420', fontSize: 'clamp(28px, 3.8vw, 42px)',
              lineHeight: 1.05, margin: '0 0 8px', letterSpacing: '0.5px',
            }}>
              QUESTIONS
            </h2>
            {/* Orange underline bar — matches reference image */}
            <div style={{ width: 40, height: 3, background: '#e95420', borderRadius: 2, marginBottom: 10 }} />
            <p style={{ color: '#6b7a99', fontSize: 13, maxWidth: 400, margin: 0, lineHeight: 1.6 }}>
              Everything you need to know about our APIs, integration, pricing, and compliance.
            </p>
          </div>

          {/* Search */}
          <div style={{ position: 'relative', alignSelf: 'flex-end' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#bbb', fontSize: 13 }}>🔍</span>
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                paddingLeft: 36, paddingRight: 16, paddingTop: 10, paddingBottom: 10,
                border: '1px solid #ddd', borderRadius: 8, fontSize: 13, color: '#333',
                background: '#fff', outline: 'none', width: 230,
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              }}
            />
          </div>
        </motion.div>

        {/* ── Two-column Grid: [tabs+accordion] | [sidebar] ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-7 items-start">

          {/* LEFT: Category Tabs + Accordion */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Category Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setActiveTab(cat); setOpenIdx(null) }}
                  style={{
                    padding: '8px 18px', borderRadius: 20, fontSize: 11.5, fontWeight: 700,
                    border: activeTab === cat ? 'none' : '1px solid #ccc',
                    background: activeTab === cat ? '#e95420' : '#fff',
                    color: activeTab === cat ? '#fff' : '#666',
                    cursor: 'pointer', textTransform: 'uppercase', letterSpacing: 0.4,
                    fontFamily: 'Montserrat, sans-serif',
                    transition: 'all 0.2s',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Accordion */}
            <div style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              {filtered.length === 0 && (
                <div style={{ padding: 32, textAlign: 'center', color: '#bbb', fontSize: 13 }}>
                  No questions found. Try a different filter or search.
                </div>
              )}
              {filtered.map((faq, i) => {
                const isOpen = openIdx === i
                return (
                  <div
                    key={i}
                    style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f0f0' : 'none' }}
                  >
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : i)}
                      style={{
                        width: '100%', display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', padding: '16px 20px',
                        background: 'transparent', border: 'none', cursor: 'pointer',
                        textAlign: 'left', gap: 12,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'Montserrat, sans-serif', fontWeight: 600,
                          fontSize: 13, color: isOpen ? '#e95420' : '#0f223d',
                          lineHeight: 1.4, flex: 1, transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => { if (!isOpen) e.currentTarget.style.color = '#e95420' }}
                        onMouseLeave={e => { if (!isOpen) e.currentTarget.style.color = '#0f223d' }}
                      >
                        {faq.q}
                      </span>
                      <span style={{
                        width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: `1.5px solid ${isOpen ? '#e95420' : '#d0d0d0'}`,
                        background: isOpen ? '#e95420' : 'transparent',
                        color: isOpen ? '#fff' : '#999', fontSize: 16,
                        transition: 'all 0.2s',
                      }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div style={{
                        padding: '0 20px 16px', fontSize: 12.5, color: '#666',
                        lineHeight: 1.7, borderTop: '1px solid #f5f5f5',
                        paddingTop: 10, fontFamily: 'Montserrat, sans-serif',
                      }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* RIGHT: Quick Facts + CTA — starts at same Y as tabs */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Quick Facts card */}
            <div style={{
              background: '#fff', borderRadius: 16, padding: '24px 20px',
              boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
            }}>
              <div style={{
                fontSize: 10, fontWeight: 800, letterSpacing: 2,
                color: '#bbb', textTransform: 'uppercase',
                fontFamily: 'Montserrat, sans-serif', marginBottom: 18,
              }}>
                Quick Facts
              </div>
              {QUICK_FACTS.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: i < QUICK_FACTS.length - 1 ? 18 : 0 }}>
                  {/* Peach circle icon */}
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: '#fff3ec', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20,
                  }}>
                    {f.icon}
                  </div>
                  <div>
                    <div style={{
                      fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
                      fontSize: 17, color: '#e95420', lineHeight: 1,
                    }}>
                      {f.value}
                    </div>
                    <div style={{
                      fontSize: 10, color: '#999', textTransform: 'uppercase',
                      letterSpacing: 1, marginTop: 3, fontFamily: 'Montserrat, sans-serif',
                    }}>
                      {f.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Still have questions CTA */}
            <div style={{
              background: '#fff5ee', borderRadius: 16, padding: '22px 20px',
              boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
            }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>💬</div>
              <div style={{
                fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
                fontSize: 15, color: '#0f223d', marginBottom: 8,
              }}>
                Still have questions?
              </div>
              <p style={{
                fontSize: 12.5, color: '#888', lineHeight: 1.7,
                margin: '0 0 16px', fontFamily: 'Montserrat, sans-serif',
              }}>
                Our team is ready to help. Send us your query and we'll respond within 24 hours with the right answer.
              </p>
              <Link
                to="/contact-us"
                style={{
                  display: 'block', textAlign: 'center',
                  background: '#e95420', color: '#fff',
                  fontWeight: 700, fontSize: 11.5, padding: '13px 0',
                  borderRadius: 10, textDecoration: 'none',
                  letterSpacing: 1.2, textTransform: 'uppercase',
                  fontFamily: 'Montserrat, sans-serif',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#d94710'}
                onMouseLeave={e => e.currentTarget.style.background = '#e95420'}
              >
                SEND A MESSAGE →
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection

