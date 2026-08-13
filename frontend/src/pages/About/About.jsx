import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEOMeta from '../../seomanagement/SEOMeta'
import { getFooterData } from '../../data/FooterLocalStorage.js'

const AnimatedCounter = ({ target, duration = 3000 }) => {
  const [count, setCount] = useState(1);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  const numericTarget = parseInt(target.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = target.replace(/[0-9]/g, '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(easeProgress * (numericTarget - 1) + 1);
            setCount(currentValue);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(numericTarget);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [numericTarget, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
};
import {
  CheckCircle2,
  Target,
  Eye,
  Rocket,
  Shield,
  Zap,
  Globe,
  Mail,
  Phone,
  ArrowRight,
  Award,
  Cpu,
  Building,
  Settings,
  Box,
  Send,
  CreditCard,
  ShoppingCart,
  Users,
  Briefcase,
  Landmark,
  GraduationCap,
  ShieldCheck,
  Code2,
  Cloud,
  ChevronRight,
  Clock,
  Coins,
  Heart
} from 'lucide-react'

const About = () => {
  const [footerData, setFooterData] = useState(() => getFooterData())

  useEffect(() => {
    const handleUpdate = () => {
      setFooterData(getFooterData())
    }
    window.addEventListener('gaurya_footer_update', handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener('gaurya_footer_update', handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Gaurya Technologies",
    "description": "Learn about Gaurya Technologies Private Limited, our mission to drive digital inclusion through secure fintech portal technology, custom B2B APIs, and robust lending software.",
    "publisher": {
      "@type": "Organization",
      "name": "Gaurya Technologies",
      "logo": {
        "@type": "ImageObject",
        "url": "https://gauryatechnologies.com/logo.png"
      }
    }
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#0f223d] selection:bg-[#e95420]/20 font-montserrat">
      <SEOMeta
        title="About Us | Gaurya Technologies - Driving FinTech Innovation"
        description="Know our story, leadership team, and mission. Gaurya Technologies is a New Delhi fintech company delivering AEPS portals, DMT software, and NBFC lending platforms since 2023."
        keywords="about Gaurya Technologies, fintech company New Delhi, AEPS software company India, digital banking startup India, B2B payment software company, DMT portal provider, NBFC software vendor"
        ogTitle="About Gaurya Technologies | B2B FinTech & Enterprise Software"
        ogDescription="Since 2023, Gaurya Technologies has empowered NBFCs, distributors, and retailers with AePS portals, custom SaaS APIs, and white-label fintech platforms."
        schema={aboutSchema}
      />

      {/* ── 1. HERO INTRO SECTION ── */}
      <section className="relative pt-[115px] sm:pt-[130px] lg:pt-[170px] pb-6 sm:pb-8 lg:pb-10 overflow-hidden text-white bg-[#0a192f]">
        {/* Background Image with Dark Navy Filters */}
        <div
          className="absolute inset-0 z-[1] bg-cover bg-center bg-no-repeat opacity-45"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000')` }}
        />
        <div className="absolute inset-0 bg-[#0a192f]/80 z-[2]" />

        {/* Mockup Grid Overlay */}
        <div
          className="absolute inset-0 z-[3] opacity-70 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
            backgroundSize: '45px 45px'
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-[10] w-full">

          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-1 select-none">
            <Link to="/" className="hover:text-[#e95420] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-200">About Us</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">

            {/* Left side details */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="space-y-1">
                {/* Top Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e95420]/30 bg-[#e95420]/5 select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e95420] inline-block animate-pulse"></span>
                  <span className="text-[10px] font-bold tracking-widest text-[#e85420] uppercase">
                    EST. 2026 • NEW DELHI, INDIA
                  </span>
                </div>

                {/* Headings */}
                <div className="space-y-2">
                  <h1
                    className="text-3xl sm:text-5xl md:text-[54px] lg:text-[66px] xl:text-[76px] font-black text-white leading-none tracking-tight uppercase whitespace-pre-line lg:whitespace-nowrap"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    GAURYA <span className="text-[#e95420]">TECHNOLOGIES</span>
                  </h1>
                  <p
                    className="text-slate-350 font-bold uppercase tracking-[0.25em] text-xs sm:text-sm md:text-base lg:text-lg"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    PRIVATE LIMITED
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-300 text-sm md:text-base font-normal leading-relaxed max-w-xl">
                A leading software & payment gateway provider in India, delivering advanced cyber-security, software development, cloud hosting, and dynamic fintech solutions trusted across all industries since 2026.
              </p>

              {/* Action Buttons */}
              <div className="hidden sm:flex flex-wrap gap-4 pt-2">
                <Link
                  to="/contact-us"
                  className="px-8 py-3.5 bg-[#e95420] hover:bg-[#d63f10] text-white font-extrabold rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-orange-600/20"
                >
                  Get in Touch
                </Link>
                <Link
                  to="/contact-us"
                  className="px-8 py-3.5 border-2 border-white/20 hover:border-white text-white font-extrabold rounded-full text-xs uppercase tracking-wider transition-all flex items-center gap-1.5"
                >
                  Get a Quote <span className="text-[#e95420] select-none font-bold">✦</span>
                </Link>
              </div>
            </div>

            {/* Right side Profile Summary Card Mockup */}
            <div className="hidden sm:flex lg:col-span-5 justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="bg-[#122440] text-white rounded-[2rem] pt-12 sm:pt-16 pb-6 sm:pb-8 px-5 sm:px-8 shadow-2xl border border-white/5 max-w-sm w-full relative"
              >
                {/* Embedded Logo badge */}
                <div className="py-3 px-6 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-5 border border-gray-100/50">
                  <div style={{
                    width: '180px',
                    height: '46px',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <img
                      src="/assets/logo.png"
                      alt="Gaurya Technologies"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        transform: 'scale(1.15)'
                      }}
                    />
                  </div>
                </div>

                {/* Details heading */}
                <div className="mb-6">
                  <h3 className="font-extrabold text-lg text-white tracking-tight">Gaurya Technologies Pvt. Ltd.</h3>
                  <p className="text-[#e95420] text-[10px] font-bold uppercase tracking-wider mt-1">
                    Developer • Supplier • Service Provider
                  </p>
                </div>

                {/* Details layout */}
                <div className="space-y-4 text-xs text-slate-300">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-white/[0.04] rounded-2xl flex items-center justify-center border border-white/[0.05] text-[#e95420] flex-shrink-0">
                      <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#ff4d4f" stroke="#ff4d4f" />
                        <circle cx="12" cy="9" r="2.5" fill="white" stroke="#ff4d4f" />
                      </svg>
                    </div>
                    <p className="leading-relaxed pt-1.5 font-medium">
                      {footerData.address}
                    </p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-white/[0.04] rounded-2xl flex items-center justify-center border border-white/[0.05] text-[#e95420] flex-shrink-0">
                      <svg className="w-4 h-4 fill-purple-400/25 text-[#e95420] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.27 11.72 11.72 0 0 0 3.7.59 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.72 11.72 0 0 0 .59 3.7 1 1 0 0 1-.27 1.11z" />
                      </svg>
                    </div>
                    <div className="pt-1.5 font-bold text-slate-200 leading-normal">
                      {(footerData.phones && footerData.phones.length > 0) ? footerData.phones.map((p, idx) => (
                        <span key={idx}>
                          {p.value} {idx < footerData.phones.length - 1 && <br />}
                        </span>
                      )) : (
                        <>
                          {footerData.primaryPhone} <br />
                          {footerData.landlinePhone}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sticky Stickers */}
                <div className="flex gap-3 mt-6 pt-5 border-t border-white/5">
                  <span className="flex-1 text-center py-2 rounded-full bg-[#1E3A2C]/20 text-[#52c41a] border border-[#1E3A2C]/40 text-[9px] font-bold uppercase tracking-wider flex items-center justify-center gap-1">
                    ✓ ISO CERTIFIED
                  </span>
                  <span className="flex-1 text-center py-2 rounded-full bg-[#e95420]/10 text-orange-400 border border-[#e95420]/30 text-[9px] font-bold uppercase tracking-wider flex items-center justify-center gap-1">
                    ★ SINCE 2026
                  </span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. STATS BAR SECTION ── */}
      <section className="relative py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { num: '2026', label: 'Established Year' },
              { num: '50+', label: 'Happy Clients' },
              { num: '10+', label: 'Team Members' },
              { num: '45+', label: 'Service Categories' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-white rounded-3xl p-6 text-center shadow-lg border border-gray-50 flex flex-col items-center justify-center relative hover:shadow-xl transition-all duration-300 animate-fade-in"
              >
                <span className="text-3xl md:text-4xl font-extrabold text-[#e95420]" style={{ fontFamily: 'Georgia, serif' }}>
                  {stat.label === 'Established Year' ? stat.num : <AnimatedCounter target={stat.num} />}
                </span>
                <span className="text-[9px] md:text-[10px] font-extrabold uppercase tracking-widest text-[#0f223d] mt-2 block">
                  {stat.label}
                </span>
                <div className="w-8 h-[2.5px] bg-[#e95420] mt-3 rounded-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. COMPANY PROFILE SECTION ("Who We Are") ── */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left side Overlapping office/dev images mockup */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative flex items-center justify-center py-8"
            >
              {/* Back Image */}
              <div className="w-2/3 aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white hover:scale-[1.02] transition-transform duration-500 z-10 mr-auto">
                <img
                  src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&q=80&w=600"
                  alt="Corporate Office"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Front Overlapping Image */}
              <div className="absolute w-[55%] aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white hover:scale-[1.03] transition-transform duration-500 z-20 right-0 bottom-0">
                <img
                  src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&q=80&w=500"
                  alt="Developer Desk"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Float Stamped Badges */}
              <div className="absolute top-0 right-4 bg-[#e95420] text-white px-5 py-3 rounded-3xl shadow-xl z-30 font-black text-center text-xs border-4 border-white uppercase tracking-wider">
                Enterprise Ready
              </div>
              <div className="absolute bottom-4 left-4 bg-[#0b1a30] text-white px-5 py-3 rounded-3xl shadow-xl z-30 font-black text-center text-xs border-4 border-white uppercase tracking-wider">
                Est. 2026
              </div>
            </motion.div>

            {/* Right side descriptions */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6 text-left"
            >
              <div className="inline-block">
                <span className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase bg-[#e95420]/5 px-4 py-1.5 rounded-full border border-[#e95420]/20">
                  COMPANY PROFILE
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0f223d] leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Who We <span className="text-[#e95420]">Are</span>
              </h2>

              <p className="text-gray-600 text-sm leading-relaxed font-semibold">
                Gaurya Technologies Private Limited is a leading technology & services firm, established with the vision of providing highly premium, secure, and future-ready digital architectures to organizations of all scales.
              </p>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                We specialize in creating robust software integrations, customized enterprise database solutions, cloud infrastructures, and high-security payment portals. By combining cutting-edge engineering standards with highly responsive consulting workflows, we help secure your brand's digital journey.
              </p>

              {/* Bottom Feature Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {[
                  'Quality Software Services',
                  'Secure API Integrations',
                  '24/7 Support Desk',
                  'DevOps & CI/CD Pipelines'
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#e95420] flex-shrink-0" />
                    <span className="text-xs font-bold text-[#0f223d]">{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 4. MISSION & VISION SECTION ── */}
      <section className="py-12 bg-white border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-12">
          {/* Header */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase bg-[#e95420]/5 px-4 py-1.5 rounded-full border border-[#e95420]/20">
              OUR PURPOSE
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f223d]" style={{ fontFamily: 'Georgia, serif' }}>
              Mission &amp; <span className="text-[#e95420]">Vision</span>
            </h2>
            <p className="text-gray-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              Driven by purpose, guided by values — our mission and vision shape every digital asset we deploy and every partnership we build.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8 items-stretch text-left">

            {/* Card 1: Mission (Navy) */}
            <motion.div
              {...fadeInUp}
              className="bg-[#0b1a30] text-white rounded-[2rem] p-8 md:p-10 relative overflow-hidden flex flex-col justify-between shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#e95420]/5 rounded-bl-[6rem]" />
              <div className="space-y-6">
                <div className="w-12 h-12 bg-[#e95420] rounded-2xl flex items-center justify-center shadow-lg text-white">
                  <Rocket className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black text-white tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>Our Mission</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  To build transformative IT and Fintech infrastructures that empower modern businesses with absolute security, infinite scalability, and peak efficiency, while maintaining a standard of operational honesty.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-8 border-t border-white/10 mt-8">
                {['PCI-DSS Security', 'Cloud Architectures', 'Optimized APIs', '24/7 Monitoring'].map((p, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#e95420] flex-shrink-0" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 2: Vision (White Outlined) */}
            <motion.div
              {...fadeInUp}
              className="bg-white text-[#0f223d] rounded-[2rem] p-8 md:p-10 border-2 border-[#e95420] flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 bg-[#e95420]/5 rounded-2xl flex items-center justify-center text-[#e95420] border border-[#e95420]/20">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>Our Vision</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  To become the cornerstone of digital transformation across India and globally, providing developers and enterprises with standard components that make next-generation operations seamless and fully accessible.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-8 border-t border-gray-100 mt-8">
                {['Innovative R&D', 'Global Scalability', 'Client Saturation', 'Compliance Control'].map((p, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-bold text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-[#e95420] flex-shrink-0" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 5. OUR PROCESS SECTION ── */}
      <section className="py-12 bg-white border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-8">
          {/* Header */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase bg-[#e95420]/5 px-4 py-1.5 rounded-full border border-[#e95420]/20 inline-block">
              HOW WE WORK
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f223d]" style={{ fontFamily: 'Georgia, serif' }}>
              Our <span className="text-[#e95420]">Process</span>
            </h2>
            <p className="text-gray-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              We employ a systematic, robust development methodology to deliver clean, production-grade applications.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left pt-4">
            {[
              { num: '1', title: 'Requirement Analysis', desc: 'We dive deep into your workflow parameters to draft accurate functional design blueprints.' },
              { num: '2', title: 'System Architecture', desc: 'Design secure, microservices-driven database pipelines ready for massive user scale.' },
              { num: '3', title: 'Premium Engineering', desc: 'Implement clean code standards utilizing modern framework systems and compliance structures.' },
              { num: '4', title: 'QA & Vulnerability Auditing', desc: 'Rigorous manual sanity checks, automated tests, and encryption audits ensure zero leaks.' },
              { num: '5', title: 'API Integration', desc: 'Tie in external endpoints, custom gateways, and background webhooks for live synchronization.' },
              { num: '6', title: 'Support & Scaling', desc: 'Ongoing server optimization, system version upgrades, and dedicated maintenance assistance.' }
            ].map((step, idx) => {
              const isOrange = idx < 3;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#f8fafc] rounded-[2rem] p-8 border border-slate-100/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-start gap-5 relative group"
                >
                  {/* Number Badge with Soft Glow */}
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white font-extrabold text-base select-none transition-transform duration-300 group-hover:scale-110 ${isOrange
                      ? 'bg-[#e95420] shadow-[0_8px_20px_-4px_rgba(233,84,32,0.5)]'
                      : 'bg-[#0f223d] shadow-[0_8px_20px_-4px_rgba(15,34,61,0.5)]'
                      }`}
                  >
                    {step.num}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-lg text-[#0f223d] leading-snug font-montserrat">
                      {step.title}
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. KEY FACTS SECTION ── */}
      <section className="py-12 bg-[#f7f8fa] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <span className="text-[10px] font-extrabold tracking-widest text-[#e95420] bg-[#ffece5] border border-[#fddbd0]/80 px-4 py-1.5 rounded-full inline-block shadow-sm">
              AT A GLANCE
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0f223d] tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Key <span className="text-[#e95420]">Facts</span>
            </h2>
            <p className="text-slate-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              Essential administrative properties and infrastructure markers of Gaurya Technologies Private Limited.
            </p>
          </div>

          {/* Alternate Color Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left font-montserrat">

            {/* Card 1: Nature of Business (Navy) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#0b1a30] text-white rounded-[2rem] p-8 md:p-9 shadow-lg border border-transparent transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="w-12 h-12 bg-[#e95420] text-white rounded-2xl flex items-center justify-center mb-6 shadow-[0_8px_20px_-4px_rgba(233,84,32,0.4)]">
                  <Settings className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 block mb-1">NATURE OF BUSINESS</span>
                <h4 className="font-extrabold text-[#e95420] text-xl leading-snug">Software Solutions &amp; IT Service Provider</h4>
              </div>
            </motion.div>

            {/* Card 2: Year of Est. (White) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white text-[#0f223d] rounded-[2rem] p-8 md:p-9 shadow-lg shadow-slate-100/50 border border-gray-100 transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="w-12 h-12 bg-[#ffece5] text-[#e95420] rounded-2xl flex items-center justify-center mb-6">
                  <Building className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0b1a30]/80 block mb-1">YEAR OF ESTABLISHMENT</span>
                <h4 className="font-black text-3xl leading-none text-[#0f223d]">2026</h4>
                <p className="text-slate-500 text-[9px] font-extrabold uppercase tracking-widest mt-2">COMMITTED TO DIGITAL PROGRESS</p>
              </div>
            </motion.div>

            {/* Card 3: Employees (Orange) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#e95420] text-white rounded-[2rem] p-8 md:p-9 shadow-lg border border-transparent transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/85 block mb-1">NO. OF STAFF MEMBERS</span>
                <h4 className="font-extrabold text-xl leading-snug text-white">50+ Skilled Engineers &amp; Specialists</h4>
              </div>
            </motion.div>

            {/* Card 4: Tech Stack (White with Orange Border) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white text-[#0f223d] rounded-[2rem] p-8 md:p-9 shadow-lg border-2 border-[#e95420] transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="w-12 h-12 bg-[#ffece5] text-[#e95420] rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#d63f10] block mb-1">TECH STACK FOCUS</span>
                <h4 className="font-black text-xl leading-snug text-[#0f223d]">Next.js, Node &amp; AWS Cloud</h4>
                <p className="text-slate-500 text-[9px] font-extrabold uppercase tracking-widest mt-2">MODERN ENTERPRISE BLUEPRINTS</p>
              </div>
            </motion.div>

            {/* Card 5: Headquarters (Navy with Orange Border) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-[#0b1a30] text-white rounded-[2rem] p-8 md:p-9 shadow-lg border border-[#e95420] transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="w-12 h-12 bg-white/5 border border-white/10 text-slate-350 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 block mb-1">HEADQUARTERS LOCATION</span>
                <h4 className="font-extrabold text-xl leading-snug text-white">New Delhi, India</h4>
                <p className="text-[#e26a42] text-[10px] font-bold uppercase tracking-wider mt-2">Asia Pacific Operations Hub</p>
              </div>
            </motion.div>

            {/* Card 6: Support (White) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white text-[#0f223d] rounded-[2rem] p-8 md:p-9 shadow-lg shadow-slate-100/50 border border-gray-100 transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="w-12 h-12 bg-[#ffece5] text-[#e95420] rounded-2xl flex items-center justify-center mb-6">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0f223d]/80 block mb-1">PRIMARY CONTACT DELIVERABILITY</span>
                <h4 className="font-black text-[15px] sm:text-base md:text-lg leading-none text-[#0f223d] truncate">{footerData.primaryEmail}</h4>
                <p className="text-slate-650 text-[10px] font-extrabold block mt-2">{(footerData.phones && footerData.phones.length > 0) ? footerData.phones.map(p => p.value).filter(Boolean).join(' / ') : `${footerData.primaryPhone} / ${footerData.landlinePhone}`}</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 8. WHY CHOOSE US SECTION (Dark Scheme) ── */}
      <section className="py-12 bg-[#0b1a30] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase bg-[#e95420]/5 px-4 py-1.5 rounded-full border border-[#e95420]/20 inline-block">
              OUR STRENGTHS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
              Why Choose <span className="text-[#e95420]">Gaurya Technologies?</span>
            </h2>
            <div className="w-16 h-1 bg-[#e95420] mx-auto mt-4 rounded-full" />
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              { icon: <Cpu className="w-5 h-5" />, title: 'Enterprise-Grade Technology', desc: 'Built with enterprise security, high concurrency handling, and cloud resilience.' },
              { icon: <Code2 className="w-5 h-5" />, title: 'API-First Architecture', desc: 'Seamless open APIs for fast third-party integration and modular extensibility.' },
              { icon: <Settings className="w-5 h-5" />, title: 'White-Label & Customizable', desc: 'Complete white-label capability tailored with your brand identity and custom workflows.' },
              { icon: <ShieldCheck className="w-5 h-5" />, title: 'High Security & Compliance', desc: 'Adheres to PCI-DSS, ISO 27001 standards, e-KYC guidelines, and encrypted data rails.' },
              { icon: <Rocket className="w-5 h-5" />, title: 'Fast Deployment & Scaling', desc: 'Rapid project execution with continuous support, monitoring, and auto-scaling.' },
              { icon: <Users className="w-5 h-5" />, title: 'Dedicated 24/7 Technical Support', desc: 'Expert support engineers and technical account managers dedicated to your success.' }
            ].map((strength, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#0f1f35]/65 border border-white/[0.08] hover:border-[#e95420]/20 p-8 rounded-[1.8rem] flex flex-col justify-between transition-all duration-300 hover:bg-[#0f1f35]/85"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#e95420] flex items-center justify-center text-white mb-6 shadow-[0_0_25px_rgba(233,84,32,0.45)]">
                    {strength.icon}
                  </div>
                  <h4 className="font-bold text-lg text-white mb-3 leading-tight">{strength.title}</h4>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{strength.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. SERVICES & IMAGES SHOWCASE ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-8">
          {/* Header */}
          <div className="text-center space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase bg-[#e95420]/5 px-4 py-1.5 rounded-full border border-[#e95420]/20 inline-block">
              WHAT WE OFFER
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f223d]" style={{ fontFamily: 'Georgia, serif' }}>
              Our  <span className="text-[#e95420]">Services</span>
            </h2>
            <div className="w-16 h-1 bg-[#e95420] mx-auto mt-4 rounded-full" />
            <p className="text-gray-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed mt-4">
              Enterprise-grade software systems and end-to-end digital fintech services — all under one roof.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start pt-4 text-left">
            {/* Left side: Our Services */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-[#e95420] flex items-center justify-center text-white">
                  <Box className="w-4.5 h-4.5" />
                </div>
                <h3 className="font-extrabold text-lg text-[#0f223d] uppercase tracking-wider">Our Services</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                {[
                  { name: 'Payment Gateway', icon: CreditCard },
                  { name: 'Payouts Platform', icon: Send },
                  { name: 'Merchant KYC Hub', icon: Users },
                  { name: 'Retail Invoicing POS', icon: ShoppingCart },
                  { name: 'Lending & LOS Suite', icon: Landmark },
                  { name: 'Recharge Portal', icon: Zap },
                  { name: 'AEPS/DMT System', icon: Cpu },
                  { name: 'Custom ERP Suite', icon: Briefcase },
                  { name: 'School & College ERP', icon: GraduationCap },
                  { name: 'Verification APIs', icon: ShieldCheck }
                ].map((prod, idx) => {
                  const Icon = prod.icon;
                  return (
                    <div key={idx} className="bg-white text-[#0f223d] border border-gray-200/80 px-4 py-2.5 rounded-2xl text-xs font-bold shadow-sm flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#e95420] shrink-0" />
                      <span className="truncate">{prod.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right side: Our Services */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                <div className="w-8 h-8 rounded-lg  flex items-center justify-center text-white">

                </div>
                <h3 className="font-extrabold text-lg text-[#0f223d] uppercase tracking-wider"></h3>
              </div>

              <div className="grid gap-3">
                {[
                  { title: 'FinTech & Payments Solution', desc: 'Secure APIs for handling instant credit cards, net banking, and UPI payouts.', icon: CreditCard },
                  { title: 'Custom Software Development', desc: 'Bespoke enterprise software, database pipelines, and responsive mobile apps.', icon: Code2 },
                  { title: 'Cloud & DevOps Integrations', desc: 'High-availability Kubernetes configurations and fault-tolerant server systems.', icon: Cloud }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <Link
                      key={idx}
                      to="/services"
                      className="flex items-center gap-4 bg-[#f8fafc] border border-slate-100 hover:border-slate-200 p-5 rounded-2xl group transition-all shadow-sm hover:shadow-md hover:bg-white"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#e95420]/10 flex items-center justify-center text-[#e95420] shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <h4 className="font-bold text-sm text-[#0f223d] group-hover:text-[#e95420] transition-colors truncate">{item.title}</h4>
                        <p className="text-[11px] text-gray-400 mt-1 leading-snug">{item.desc}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#e95420] group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Showcase Multi-Image Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
            {[
              { img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', tag: 'Custom ERP Suite' },
              { img: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=400', tag: 'FinTech Payments' },
              { img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=400', tag: 'Mobile Applications' },
              { img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400', tag: 'Cloud Operations' }
            ].map((item, i) => (
              <div key={i} className="relative rounded-[2rem] overflow-hidden group shadow-md aspect-[4/3] border-4 border-slate-50">
                <img
                  src={item.img}
                  alt={item.tag}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-white text-[10px] uppercase tracking-widest font-black">{item.tag}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  )
}

export default About

