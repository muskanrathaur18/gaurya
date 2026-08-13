import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const VALUES = [
    { num: '01', icon: '🛡️', title: 'Security First', desc: 'Every transaction on our platform is protected with 256-bit SSL encryption, tokenized storage, and RBI-compliant data security protocols.' },
    { num: '02', icon: '💡', title: 'Innovation', desc: 'We continuously evolve our AEPS, DMT, BBPS, and API stack — bringing the latest fintech breakthroughs to agents and merchants across India.' },
    { num: '03', icon: '🤝', title: 'Merchant-Centric', desc: 'Our retailers and B2B partners are at the core of every decision. We tailor our solutions — from Micro ATM to PAN services — to their real needs.' },
    { num: '04', icon: '⚡', title: 'Real-Time Processing', desc: 'We deliver instant settlement for IMPS, UPI, AEPS, and recharge services. Our platform processes 100K+ transactions daily with near-zero downtime.' },
    { num: '05', icon: '🔗', title: 'API Reliability', desc: 'Our 45+ fintech APIs come with 99.9% uptime SLA, sandbox environments, and developer-first documentation — ready to integrate in 1–3 days.' },
    { num: '06', icon: '⚖️', title: 'Compliance & Trust', desc: 'Fully compliant with RBI, NPCI, and GST frameworks. We operate transparently with all regulatory bodies and maintain audit-ready records.', dark: true },
    { num: '07', icon: '👥', title: 'Teamwork', desc: 'Our cross-functional team of developers, compliance experts, and support staff collaborates to deliver exceptional fintech experiences every day.', orange: true },
]

const STATS = [
    { value: '45+', label: 'Services' },
    { value: '50+', label: 'Clients' },
    { value: '100K+', label: 'Txn/Day' },
]

const CompanyValues = () => {
    return (
        <section style={{ background: '#fff', padding: '40px 0' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

                {/* ── Header Row ── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24, marginBottom: 20 }}>
                    <div>
                        {/* Badge */}
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            background: '#fff', borderRadius: 50, padding: '4px 12px 4px 6px',
                            fontSize: 9.5, fontWeight: 700, color: '#e95420',
                            border: '1.5px solid #e95420', marginBottom: 10,
                            textTransform: 'uppercase', letterSpacing: 1,
                        }}>
                            {/* Radio-button style icon */}
                            <span style={{
                                width: 14, height: 14, borderRadius: '50%',
                                border: '1.5px solid #e95420',
                                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#e95420', display: 'block' }} />
                            </span>
                            WHAT DRIVES US
                        </div>
                        <h2 style={{
                            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                            color: '#0f223d', fontSize: 'clamp(28px, 3.8vw, 42px)',
                            lineHeight: 1.05, margin: '0 0 2px', letterSpacing: '0.5px',
                        }}>
                            COMPANY
                        </h2>
                        <h2 style={{
                            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                            color: '#e95420', fontSize: 'clamp(28px, 3.8vw, 42px)',
                            lineHeight: 1.05, margin: '0 0 8px', letterSpacing: '0.5px',
                        }}>
                            VALUES
                        </h2>
                        <div style={{ width: 36, height: 3, background: '#e95420', borderRadius: 2, marginBottom: 12 }} />
                        <p style={{ color: '#6b7a99', fontSize: 13, maxWidth: 360, lineHeight: 1.6, margin: 0 }}>
                            The principles and beliefs that guide every decision we make at Gaurya Technologies — from development to delivery.
                        </p>
                    </div>

                    {/* CTA */}
                    <div style={{ alignSelf: 'flex-end' }}>
                        <Link
                            to="/contact-us"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                background: '#e95420', color: '#fff',
                                fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
                                fontSize: 12, padding: '13px 28px', borderRadius: 50,
                                textDecoration: 'none', letterSpacing: 1.2, textTransform: 'uppercase',
                                boxShadow: '0 0 18px 6px rgba(233,84,32,0.45)',
                                transition: 'box-shadow 0.2s, background 0.2s',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = '#d94710'
                                e.currentTarget.style.boxShadow = '0 0 28px 10px rgba(233,84,32,0.55)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = '#e95420'
                                e.currentTarget.style.boxShadow = '0 0 18px 6px rgba(233,84,32,0.45)'
                            }}
                        >
                            WORK WITH US →
                        </Link>
                    </div>
                </motion.div>

                {/* ── Main 2-column layout ── */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">

                    {/* LEFT: Value cards grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {VALUES.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: i * 0.08 }}
                                style={{
                                    borderRadius: 12,
                                    padding: '20px',
                                    background: v.orange ? '#e95420' : v.dark ? '#0f223d' : '#fff',
                                    border: v.orange || v.dark ? 'none' : '1px solid #eef0f4',
                                    boxShadow: v.orange || v.dark ? 'none' : '0 2px 10px rgba(0,0,0,0.04)',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    cursor: 'default',
                                }}
                                onMouseEnter={e => {
                                    if (!v.orange && !v.dark) {
                                        e.currentTarget.style.transform = 'translateY(-3px)'
                                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'
                                    }
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)'
                                    e.currentTarget.style.boxShadow = v.orange || v.dark ? 'none' : '0 2px 10px rgba(0,0,0,0.04)'
                                }}
                            >
                                {/* Number */}
                                <div style={{
                                    fontSize: 10, fontWeight: 800, letterSpacing: 1.5,
                                    color: v.orange ? 'rgba(255,255,255,0.7)' : v.dark ? 'rgba(255,255,255,0.4)' : '#e95420',
                                    fontFamily: 'Montserrat, sans-serif', marginBottom: 8,
                                }}>
                                    {v.num}
                                </div>
                                {/* Icon + Title row */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                                    <span style={{ fontSize: 18 }}>{v.icon}</span>
                                    <span style={{
                                        fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 12,
                                        color: v.orange || v.dark ? '#fff' : '#0f223d',
                                        textTransform: 'uppercase', letterSpacing: 0.3,
                                    }}>
                                        {v.title}
                                    </span>
                                </div>
                                {/* Description */}
                                <p style={{
                                    fontFamily: 'Montserrat, sans-serif', fontSize: 11.5,
                                    color: v.orange || v.dark ? 'rgba(255,255,255,0.8)' : '#6b7a99',
                                    lineHeight: 1.6, margin: 0,
                                }}>
                                    {v.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* RIGHT: Image + Mission card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                        {/* Office/Tech image with overlay */}
                        <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', height: 240 }}>
                            <img
                                src="/assets/gaurya_office.png"
                                alt="Gaurya Technologies Office"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            {/* EST badge */}
                            <div style={{
                                position: 'absolute', top: 14, right: 14,
                                background: '#e95420', color: '#fff',
                                fontSize: 9, fontWeight: 800, padding: '4px 10px',
                                borderRadius: 4, letterSpacing: 1, fontFamily: 'Montserrat, sans-serif',
                                textTransform: 'uppercase',
                            }}>
                                EST. 2026
                            </div>
                            {/* Bottom overlay text */}
                            <div style={{
                                position: 'absolute', bottom: 0, left: 0, right: 0,
                                background: 'linear-gradient(transparent, rgba(0,0,0,0.75))',
                                padding: '28px 16px 14px',
                            }}>
                                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.7)', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 }}>
                                    SINCE 2026
                                </div>
                                <div style={{
                                    fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                                    color: '#fff', fontSize: 20, lineHeight: 1.1, textTransform: 'uppercase',
                                }}>
                                    NEW DELHI
                                </div>
                            </div>
                        </div>

                        {/* Mission card */}
                        <div style={{
                            background: '#0f223d', borderRadius: 14, padding: '20px',
                        }}>
                            {/* OUR MISSION badge */}
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                background: 'rgba(233,84,32,0.2)', border: '1px solid rgba(233,84,32,0.4)',
                                borderRadius: 20, padding: '3px 12px', marginBottom: 12,
                            }}>
                                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#e95420', display: 'inline-block' }} />
                                <span style={{ fontSize: 9, fontWeight: 800, color: '#e95420', letterSpacing: 1.5, textTransform: 'uppercase', fontFamily: 'Montserrat, sans-serif' }}>
                                    OUR MISSION
                                </span>
                            </div>
                            <p style={{
                                fontFamily: 'Montserrat, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.88)',
                                lineHeight: 1.7, margin: '0 0 18px',
                            }}>
                                To deliver <strong style={{ color: '#fff' }}>world-class digital financial services</strong> — from AEPS and DMT to Payment Gateway and SaaS — that empower every merchant, retailer, and B2B partner across India.
                            </p>
                            {/* Stats */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 14 }}>
                                {STATS.map((s, i) => (
                                    <div key={i} style={{ textAlign: 'center' }}>
                                        <div style={{
                                            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                                            fontSize: 22, color: '#e95420', lineHeight: 1,
                                        }}>
                                            {s.value}
                                        </div>
                                        <div style={{
                                            fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase',
                                            letterSpacing: 1, marginTop: 4, fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
                                        }}>
                                            {s.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </motion.div>
                </div>

            </div>
        </section>
    )
}

export default CompanyValues

