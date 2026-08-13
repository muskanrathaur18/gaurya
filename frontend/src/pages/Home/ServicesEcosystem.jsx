import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const SERVICE_CATEGORIES = [
    {
        tag: 'Core FinTech',
        tagColor: '#166534',
        tagBg: '#dcfce7',
        accentColor: '#16a34a',
        title: 'FinTech & Payments',
        icon: '💳',
        services: [
            'Payment Gateway', 'Payout Solutions',
            'UPI Payment Solutions', 'Merchant Management', 'Banking APIs',
            'Digital Banking (AEPS/DMT)', 'Verification APIs',
            'BBPS & Recharge Platform', 'Lending & Financials', 'Insurance Services',
        ],
    },
    {
        tag: 'Enterprise Software',
        tagColor: '#1e40af',
        tagBg: '#dbeafe',
        accentColor: '#2563eb',
        title: 'Enterprise & ERPs',
        icon: '🏢',
        services: [
            'B2B FinTech Platform', 'B2B Recharge Platform', 'CRM System',
            'ERP System', 'HRMS & Payroll', 'Inventory & Warehouse',
            'Manufacturing ERP', 'Loan Management (LMS)', 'NBFC Software Suite',
            'School & College ERP', 'Hospital Management', 'Learning System (LMS)',
        ],
    },
    {
        tag: 'Industry Solutions',
        tagColor: '#92400e',
        tagBg: '#fef3c7',
        accentColor: '#d97706',
        title: 'Industry & POS Solutions',
        icon: '🏪',
        services: [
            'Retail POS & Billing', 'Restaurant POS', 'Pharmacy Software',
            'Logistics & Fleet', 'Real Estate CRM', 'Travel Portal',
            'E-Commerce Platform', 'Food Delivery Platform',
            'Cab Booking Solution', 'Service Marketplace', 'MLM Software',
        ],
    },
    {
        tag: 'Custom Engineering',
        tagColor: '#6b21a8',
        tagBg: '#f3e8ff',
        accentColor: '#9333ea',
        title: 'Digital Transformation',
        icon: '⚙️',
        services: [
            'Custom Software Dev', 'Web Application Dev', 'Enterprise Portals',
            'Mobile App Development', 'SaaS Product Dev', 'Cloud Application Dev',
            'API Dev & Integration', 'AI & Automation', 'UI/UX Design Service',
            'Data Analytics & BI', 'Software AMC & Support', 'DevOps & Cloud Audit',
        ],
    },
]

const ServicesEcosystem = () => {
    return (
        <section style={{ background: '#F5F4F0', padding: '36px 0' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

                {/* ── Header Row ── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 18 }}>
                    <div>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            background: '#fff3ec', borderRadius: 20, padding: '4px 12px',
                            fontSize: 10, fontWeight: 700, color: '#e95420',
                            fontFamily: 'Montserrat, sans-serif', textTransform: 'uppercase',
                            letterSpacing: 1, border: '1px solid #ffd8b8', marginBottom: 10,
                        }}>
                            ◉ 45+ Services
                        </div>
                        <h2 style={{
                            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                            fontSize: 'clamp(20px, 2.5vw, 28px)', color: '#0f223d',
                            textTransform: 'uppercase', letterSpacing: 0.5, margin: '0 0 6px',
                        }}>
                            GAURYA TECHNOLOGY SOLUTIONS & ECOSYSTEM
                        </h2>
                        <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12.5, color: '#888', margin: 0 }}>
                            Enterprise-grade FinTech, ERPs, Banking APIs, and Digital Transformation Platforms
                        </p>
                    </div>
                    <Link
                        to="/services"
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            background: '#e95420', color: '#fff',
                            borderRadius: 50, padding: '11px 24px',
                            fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
                            fontSize: 12, textDecoration: 'none',
                            boxShadow: '0 0 16px 5px rgba(233,84,32,0.35)',
                            letterSpacing: 0.8, whiteSpace: 'nowrap',
                            transition: 'box-shadow 0.2s, background 0.2s',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = '#d94710'
                            e.currentTarget.style.boxShadow = '0 0 24px 8px rgba(233,84,32,0.45)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = '#e95420'
                            e.currentTarget.style.boxShadow = '0 0 16px 5px rgba(233,84,32,0.35)'
                        }}
                    >
                        Explore All Services →
                    </Link>
                </motion.div>

                {/* ── 4-column card grid ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {SERVICE_CATEGORIES.map((cat, ci) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: ci * 0.1 }}
                            key={ci}
                            style={{
                                background: '#fff',
                                borderRadius: 14,
                                overflow: 'hidden',
                                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                                border: '1px solid #ebebeb',
                                display: 'flex', flexDirection: 'column',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-3px)'
                                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.10)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)'
                                e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'
                            }}
                        >
                            {/* Card top accent bar */}
                            <div style={{ height: 4, background: cat.accentColor }} />

                            <div style={{ padding: '20px 18px', flex: 1 }}>
                                {/* Tag pill */}
                                <div style={{
                                    display: 'inline-flex', alignItems: 'center',
                                    background: cat.tagBg, color: cat.tagColor,
                                    fontSize: 9, fontWeight: 800, letterSpacing: 0.8,
                                    padding: '3px 9px', borderRadius: 4,
                                    fontFamily: 'Montserrat, sans-serif',
                                    textTransform: 'uppercase', marginBottom: 10,
                                }}>
                                    {cat.tag}
                                </div>

                                {/* Icon + Title */}
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4,
                                }}>
                                    <span style={{ fontSize: 18 }}>{cat.icon}</span>
                                    <div style={{
                                        fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
                                        fontSize: 13.5, color: '#0f223d', lineHeight: 1.3,
                                    }}>
                                        {cat.title}
                                    </div>
                                </div>

                                {/* Count + divider */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                                    <div style={{ height: 2, width: 24, background: cat.accentColor, borderRadius: 2 }} />
                                    <span style={{
                                        fontSize: 10, color: '#aaa',
                                        fontFamily: 'Montserrat, sans-serif', fontWeight: 600,
                                    }}>
                                        {cat.services.length} services
                                    </span>
                                </div>

                                {/* Service list */}
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                    {cat.services.map((svc, si) => (
                                        <li key={si} style={{ borderBottom: si < cat.services.length - 1 ? '1px solid #f7f7f7' : 'none' }}>
                                            <Link
                                                to="/services"
                                                style={{
                                                    fontFamily: 'Montserrat, sans-serif', fontSize: 12,
                                                    color: '#555', textDecoration: 'none', fontWeight: 500,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                                    padding: '6px 0', transition: 'all 0.15s',
                                                }}
                                                onMouseEnter={e => {
                                                    e.currentTarget.style.color = cat.accentColor
                                                    e.currentTarget.style.paddingLeft = '5px'
                                                    e.currentTarget.querySelector('span').style.opacity = '1'
                                                }}
                                                onMouseLeave={e => {
                                                    e.currentTarget.style.color = '#555'
                                                    e.currentTarget.style.paddingLeft = '0'
                                                    e.currentTarget.querySelector('span').style.opacity = '0.2'
                                                }}
                                            >
                                                {svc}
                                                <span style={{ fontSize: 12, opacity: 0.2, transition: 'opacity 0.15s', color: cat.accentColor }}>›</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Card footer */}
                            <div style={{
                                padding: '12px 18px',
                                borderTop: '1px solid #f5f5f5',
                                background: '#fafafa',
                            }}>
                                <Link
                                    to="/services"
                                    style={{
                                        fontFamily: 'Montserrat, sans-serif', fontSize: 10.5,
                                        fontWeight: 700, color: cat.accentColor,
                                        textDecoration: 'none', textTransform: 'uppercase',
                                        letterSpacing: 0.8, transition: 'opacity 0.2s',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                                >
                                    View All {cat.title} →
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default ServicesEcosystem

