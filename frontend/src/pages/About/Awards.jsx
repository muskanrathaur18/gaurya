import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEOMeta from '../../seomanagement/SEOMeta'

const allAwards = [
  {
    year: "2024",
    category: "SaaS & Infrastructure",
    title: "Best Digital Lending Platform",
    organization: "Global FinTech Excellence Awards",
    desc: "Recognized for our innovative Gaurya Engine that scales lending operations for retail partners with unmatched efficiency and security.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    )
  },
  {
    year: "2024",
    category: "Financial Inclusion",
    title: "Leadership in Digital Inclusion",
    organization: "Asian Banking & Finance Awards",
    desc: "Awarded for bridging the gap in underserved regions through our accessible AEPS and DMT infrastructure, empowering millions of small businesses.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2522 22.1614 16.5523C21.6184 15.8524 20.8581 15.3516 20 15.13" />
        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25393 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75607 18.1676 9.45768C17.623 10.1593 16.8604 10.6597 16 10.88" />
      </svg>
    )
  },
  {
    year: "2024",
    category: "API & Integration",
    title: "#1 API Infrastructure Provider",
    organization: "Tech Innovator Summit",
    desc: "Voted as the most reliable API ecosystem for B2B and B2C integrations, providing seamless settlement pipelines and bank-grade security.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 18L22 12L16 6" />
        <path d="M8 6L2 12L8 18" />
      </svg>
    )
  },
  {
    year: "2024",
    category: "Security",
    title: "Excellence in Transaction Security",
    organization: "CyberSecure Awards",
    desc: "Recognized for our advanced biometric authentication and multi-layered encryption protocols that ensure zero-compromise transactions.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" />
      </svg>
    )
  }
]

const Awards = () => {
  return (
    <div className="min-h-screen bg-white header-clearance pb-32">
      <SEOMeta
        title="Awards & Industry Recognition | Gaurya Technologies"
        description="Explore the certifications, NPCI compliance badges, and B2B fintech recognition milestones earned by Gaurya Technologies across payment networks, SaaS portals, and API ecosystems."
        keywords="fintech company awards India, NPCI certified payment company, B2B API compliance certification, AePS software recognition, payment gateway India award"
        ogTitle="Awards & Industry Recognition | Gaurya Technologies"
        ogDescription="NPCI compliance, AePS certification, and enterprise SaaS credibility milestones from Gaurya Technologies — New Delhi's trusted fintech infrastructure brand."
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Awards and Recognitions | Gaurya Technologies",
          "description": "Industry awards, compliance certifications, and B2B fintech excellence recognitions received by Gaurya Technologies Private Limited."
        }}
      />
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,150,64,0.15),transparent)]"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-intel-green/10 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-intel-green/10 border border-intel-green/20 text-intel-green text-xs font-black uppercase tracking-[0.2em] mb-8">
              Excellence Recognized
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tightest mb-10">
              Awards and <br /> <span className="text-intel-green italic">Recognitions</span>
            </h1>
            <p className="text-xl text-white/70 font-medium leading-relaxed max-w-2xl">
              Our commitment to innovation, security, and financial inclusion has been honored by
              leading industry analysts and global organizations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Awards Grid */}
      <section className="px-6 md:px-12 -mt-12 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allAwards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-slate-50 flex items-center justify-center text-intel-green group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    {award.icon}
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black text-intel-green uppercase tracking-[0.2em]">{award.year}</span>
                      <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{award.category}</span>
                    </div>
                    <h3 className="text-2xl font-black text-primary leading-tight tracking-tightest">
                      {award.title}
                    </h3>
                    <div className="text-sm font-black text-primary/60 uppercase tracking-widest pb-2">
                      {award.organization}
                    </div>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      {award.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 md:px-12 py-32 text-center">
        <div className="max-w-3xl mx-auto space-y-10">
          <h2 className="text-3xl md:text-5xl font-black text-primary leading-tight tracking-tightest">
            Ready to experience <br /> <span className="text-intel-green italic">award-winning</span> solutions?
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Join thousands of businesses that trust Gaurya Technologies for their digital infrastructure needs.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact-us" className="px-10 py-5 bg-primary text-white rounded-xl font-black uppercase text-[11px] tracking-[0.2em] hover:bg-intel-green transition-all shadow-xl shadow-primary/10">
              Get Started Now
            </Link>
            <Link to="/services" className="px-10 py-5 bg-slate-50 text-primary border border-slate-200 rounded-xl font-black uppercase text-[11px] tracking-[0.2em] hover:bg-white transition-all">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Awards

