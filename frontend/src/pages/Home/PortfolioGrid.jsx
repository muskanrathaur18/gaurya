import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const products = [
  {
    name: 'AEPS',
    fullName: 'Aadhaar Enabled\nPayment System',
    desc: 'Biometric cash withdrawals, balance enquiries, and fund transfers across any bank.',
    image: '/assets/aeps_service_card.png',
    tags: ['BIOMETRIC', 'BANKING', 'NPCI'],
    meta: '6 VARIANTS',
    dark: false,
    slug: 'digital-banking-services',
  },
  {
    name: 'DMT',
    fullName: 'Domestic Money\nTransfer',
    desc: 'Instant bank-to-bank remittances with sender registration and real-time confirmation.',
    image: '/assets/dmt_service_card.png',
    tags: ['INSTANT', 'CUSTOM'],
    meta: 'ALL BANKS',
    dark: false,
    slug: 'digital-banking-services',
  },
  {
    name: 'PAYMENT GATEWAY',
    fullName: 'Payment\nGateway',
    desc: 'Secure credit/debit card, net banking, and UPI integrations with near-zero latency.',
    image: '/assets/payment_gateway_card.png',
    tags: ['UPI', 'CUSTOM'],
    meta: 'ANY SIZE',
    dark: false,
    slug: 'payment-gateway',
  },
  {
    name: 'BBPS',
    fullName: 'Bharat Bill\nPayment System',
    desc: 'NPCI utility bill payments for electricity, water, gas, insurance, and more.',
    image: '/assets/bbps_recharge_card.png',
    tags: ['MULTI-UTILITY', 'RETAIL'],
    meta: 'ALL TYPES',
    dark: false,
    slug: 'bbps-recharge-platform',
  },
  {
    name: 'SAAS DEVELOPMENT',
    fullName: 'SaaS &\nCloud Services',
    desc: 'Scalable multi-tenant cloud applications with integrated analytics and custom workflows.',
    image: '/assets/saas_development_card.png',
    tags: ['CLOUD', 'CUSTOM'],
    meta: '5+ SOLUTIONS',
    dark: false,
    slug: 'saas-product-development',
  },
  {
    name: 'INSURANCE & LOANS',
    fullName: 'Insurance &\nLending Services',
    desc: 'Health, Life, Motor insurance policy distribution and instant loan processing APIs.',
    image: '/assets/insurance_lending_card.png',
    tags: ['HEALTH', 'LOAN'],
    meta: '6 VARIANTS',
    dark: false,
    slug: 'insurance-services',
  },
]

const statsBar = [
  { value: '80+', label: 'FINTECH APIS' },
  { value: 'PAN', label: 'INDIA NETWORK' },
]

const PortfolioGrid = () => {
  return (
    <section className="bg-[#F3F4F6] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-12">

          {/* Left: title block */}
          <div className="flex-1 space-y-3 max-w-md">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e95420]/10 border border-[#e95420]/30">
              <span
                className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase flex items-center gap-1.5 font-montserrat"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#e95420] inline-block"></span>
                WHAT WE SERVE
              </span>
            </div>

            {/* Heading */}
            <h2
              className="text-4xl md:text-[2.8rem] font-bold leading-[0.95] tracking-wider text-[#0f223d]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              OUR SERVICE{' '}
              <span className="text-[#e95420] block">CATEGORIES</span>
            </h2>

            {/* Orange underline */}
            <div className="w-10 h-[3px] bg-[#e95420]" />

            {/* Subtitle */}
            <p className="text-gray-500 text-xs md:text-[0.82rem] font-medium leading-relaxed font-montserrat">
              80+ FinTech &amp; Enterprise digital API integrations — engineered for speed, security, and scale across India.
            </p>
          </div>

          {/* Right: stats pills */}
          <div className="flex flex-wrap gap-3 md:gap-4 items-start md:pt-6">
            {statsBar.map((s, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl px-5 py-3 flex flex-col items-center min-w-[90px] shadow-sm"
              >
                <span
                  className="text-lg font-bold text-[#e95420] leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {s.value}
                </span>
                <span className="text-[8px] font-black tracking-widest text-gray-400 mt-1 uppercase font-montserrat">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Product Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="flex flex-col h-full"
            >
              <Link
                to={`/services/${p.slug}`}
                className="rounded-2xl overflow-hidden flex flex-col group cursor-pointer h-full bg-white text-[#0f223d] border border-gray-100 shadow-sm hover:shadow-md hover:bg-[#0f223d] hover:border-[#1e3a5f] transition-all duration-300 flex-1"
              >
                {/* Card Image */}
                <div className="w-full h-[190px] overflow-hidden bg-gray-100">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col gap-2 flex-1">
                  {/* Title + hover arrow */}
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className="text-[0.88rem] md:text-[0.95rem] font-extrabold leading-snug font-montserrat uppercase text-[#0f223d] group-hover:text-white transition-colors duration-300"
                    >
                      {p.fullName.split('\n').map((line, li) => (
                        <span key={li} className="block">{line}</span>
                      ))}
                    </h3>
                    <span className="text-[#e95420] text-xl font-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0 mt-0.5">
                      →
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[0.76rem] font-medium leading-relaxed font-montserrat text-gray-500 group-hover:text-slate-300 transition-colors duration-300">
                    {p.desc}
                  </p>

                  {/* Tags + Meta row */}
                  <div className="flex items-center justify-between gap-2 mt-auto pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((tag, ti) => (
                        <span
                          key={ti}
                          className="text-[8px] font-black tracking-widest px-2 py-0.5 rounded font-montserrat uppercase bg-gray-100 text-[#0f223d]/80 group-hover:bg-white/10 group-hover:text-white transition-colors duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-[9px] font-black tracking-widest shrink-0 font-montserrat uppercase text-gray-400 group-hover:text-slate-400 transition-colors duration-300">
                      {p.meta}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* ── Footer CTA Bar ── */}
        <div className="mt-10 bg-[#0f223d] rounded-2xl px-8 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <span className="text-[10px] font-black tracking-widest text-[#e95420] uppercase font-montserrat block mb-1">
              NEED SOMETHING SPECIFIC?
            </span>
            <h4
              className="text-2xl md:text-3xl font-bold text-white leading-tight tracking-wider"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              VIEW OUR COMPLETE SERVICES RANGE
            </h4>
            <p className="text-[10px] text-slate-400 font-montserrat mt-1">
              All 15 categories · Custom integrations · PAN India delivery
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/services"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#e95420] text-white text-xs font-black uppercase tracking-widest font-montserrat hover:bg-[#d94710] transition-colors shadow"
            >
              ALL SERVICES →
            </Link>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-transparent border border-white/30 text-white text-xs font-black uppercase tracking-widest font-montserrat hover:bg-white/10 transition-colors"
            >
              GET QUOTE
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}

export default PortfolioGrid

