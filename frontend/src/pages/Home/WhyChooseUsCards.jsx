import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const features = [
  {
    title: 'SECURE API INFRASTRUCTURE',
    desc: 'Bank-grade 256-bit encrypted endpoints with zero-downtime SLA and real-time monitoring across all services.',
    link: 'SEE SECURITY DETAILS',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 11 11 13 15 9" />
      </svg>
    ),
  },
  {
    title: 'REAL-TIME TRANSACTION PROCESSING',
    desc: 'Sub-second AEPS, DMT, and BBPS settlements with live transaction status, retry logic, and webhook callbacks.',
    link: 'SEE PROCESSING SPEED',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: 'PAN INDIA NETWORK',
    desc: 'Seamlessly connected to all major Indian banks, NPCI, and government payment rails for nationwide coverage.',
    link: 'SEE NETWORK REACH',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'COMPLIANCE & CERTIFICATION',
    desc: 'Fully RBI and NPCI compliant platform. SOC-2 audited, ISO-certified infrastructure ensuring data security and regulatory adherence.',
    link: 'SEE CERTIFICATIONS',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
  },
  {
    title: 'DEVELOPER-FIRST APIS',
    desc: 'Well-documented REST APIs with sandbox environments, Postman collections, and SDK libraries for rapid integration.',
    link: 'SEE API DOCS',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: '24/7 TECHNICAL SUPPORT',
    desc: 'Round-the-clock dedicated support for all integration partners, with SLA-backed response times and expert onboarding assistance.',
    link: 'SEE SUPPORT PLANS',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l1.27-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
]

const WhyChooseUsCards = () => {
  return (
    <section className="bg-[#f5f0e8] py-5 md:py-6">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* ── Section Header ── */}
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e95420]/40 bg-[#e95420]/8 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e95420] inline-block"></span>
            <span
              className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase font-montserrat"
            >
              OUR PROMISE
            </span>
          </div>

          {/* Heading */}
          <h2
            className="text-4xl md:text-5xl font-bold text-[#0f223d] tracking-wider"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            WHY CHOOSE GAURYA TECHNOLOGIES?
          </h2>

          {/* Orange underline */}
          <div className="w-12 h-[3px] bg-[#e95420] mx-auto mt-4" />
        </div>

        {/* ── 6-Card Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="bg-white rounded-2xl p-6 flex flex-col gap-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 group"
            >
              {/* Icon badge */}
              <div className="w-10 h-10 rounded-lg bg-[#0f223d] flex items-center justify-center shrink-0">
                {f.icon}
              </div>

              {/* Title */}
              <h3 className="text-[0.78rem] font-bold tracking-wide text-[#0f223d] uppercase font-montserrat leading-snug">
                {f.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-[0.76rem] leading-relaxed font-montserrat font-normal flex-1">
                {f.desc}
              </p>

              {/* Bottom link */}
              <div className="pt-3 border-t border-gray-100">
                <Link
                  to="/services"
                  className="text-[8px] font-black tracking-widest uppercase text-[#e95420] font-montserrat hover:underline flex items-center gap-1"
                >
                  {f.link}
                  <span className="text-[10px]">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUsCards

