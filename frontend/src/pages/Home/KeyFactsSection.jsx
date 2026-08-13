import { motion } from 'framer-motion'

const keyFacts = [
  { num: '01', label: 'NATURE OF BUSINESS', value: 'SaaS Platform · API Aggregator · IT Service Provider' },
  { num: '02', label: 'YEAR OF ESTABLISHMENT', value: '2026' },
  { num: '03', label: 'GST NO.', value: '09AARCA6409K1Z5' },
  { num: '04', label: 'LOCATION', value: 'New Delhi' },
]

const KeyFactsSection = () => {
  return (
    <section
      className="py-6 md:py-8 relative overflow-hidden"
      style={{
        backgroundColor: '#0f223d',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }}
    >

      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#e95420]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/3 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Image Panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] w-full">
              <img
                src="/assets/gaurya_keyfacts_image.png"
                alt="Gaurya Technologies Infrastructure"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlay Badge */}
            <div className="absolute bottom-5 left-5 bg-white rounded-xl px-4 py-3 shadow-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#e95420]/10 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e95420" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 font-montserrat block">Verified</span>
                <span className="text-[13px] font-black text-[#0f223d] font-montserrat">GST Registered</span>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Key Facts List ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e95420]/15 border border-[#e95420]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e95420] inline-block"></span>
              <span
                className="text-[10px] font-extrabold tracking-wider text-[#e95420] uppercase"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                COMPANY DETAILS
              </span>
            </div>

            {/* Heading */}
            <h2
              className="text-4xl md:text-[3rem] font-bold leading-none tracking-wider text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              KEY FACTS
            </h2>

            {/* Orange underline */}
            <div className="w-10 h-[3px] bg-[#e95420]" />

            {/* Fact rows */}
            <div className="space-y-3 pt-2">
              {keyFacts.map((fact, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex items-center gap-4 bg-white/6 border border-white/10 rounded-xl px-5 py-4 hover:bg-white/10 transition-colors duration-200"
                >
                  {/* Number badge */}
                  <div className="w-8 h-8 rounded-lg bg-[#e95420] flex items-center justify-center shrink-0">
                    <span
                      className="text-[11px] font-black text-white"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {fact.num}
                    </span>
                  </div>

                  {/* Fact content */}
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black tracking-widest text-gray-400 uppercase font-montserrat">
                      {fact.label}
                    </span>
                    <span className="text-[0.82rem] font-black text-white mt-0.5 font-montserrat">
                      {fact.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default KeyFactsSection

