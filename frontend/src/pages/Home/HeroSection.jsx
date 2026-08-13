import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const slides = [
  {
    titlePart1: 'EMPOWERING',
    titlePart2: 'DIGITAL',
    titlePart3: 'INCLUSION',
    description: (
      <span>
        We provide an innovative <strong className="font-extrabold text-[#0f223d]">SaaS platform</strong> for Lending, Payments, Digital Banking, and POS systems.
      </span>
    ),
    image: '/assets/news-1.png',
    cta: 'Explore Platform',
    badge: 'Premium B2B Platform',
    stats: [
      { num: 'SECURE', text: 'SANDBOX' },
      { num: 'CUSTOM', text: 'APIS' },
      { num: 'INSTANT', text: 'PAYOUTS' },
      { num: '99.9%', text: 'UPTIME' }
    ]
  },
  {
    titlePart1: 'SIMPLIFYING THE',
    titlePart2: 'FINANCIAL',
    titlePart3: 'LANDSCAPE',
    description: (
      <span>
        Founded with the vision to revolutionize <strong className="font-extrabold text-[#0f223d]">transactions for businesses</strong> and individuals through seamless integration.
      </span>
    ),
    image: '/assets/news-2.png',
    cta: 'About Gaurya',
    badge: 'Financial Ecosystem',
    stats: [
      { num: '2026', text: 'FOUNDED' },
      { num: '100%', text: 'COMPLIANT' },
      { num: 'FAST', text: 'SETTLEMENT' }
    ]
  },
  {
    titlePart1: 'EXPAND BUSINESS',
    titlePart2: 'WITH OUR',
    titlePart3: 'APIS & PORTALS',
    description: (
      <span>
        A complete range of <strong className="font-extrabold text-[#0f223d]">API services</strong> offering excellent earning opportunities and seamless integration.
      </span>
    ),
    image: '/assets/news-3.png',
    cta: 'View API Services',
    badge: 'API Hub Integration',
    stats: [
      { num: '46+', text: 'SERVICES' },
      { num: 'EASY', text: 'INTEGRATE' },
      { num: '24/7', text: 'SUPPORT' }
    ]
  }
]

const HeroSection = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative min-h-[auto] md:min-h-[95vh] lg:h-[100vh] lg:min-h-[100vh] w-full overflow-hidden bg-gradient-to-br from-[#FAF0DA] via-[#FCF5DF] to-[#EAD8B1] flex items-center pt-[125px] sm:pt-[145px] md:pt-40 lg:pt-44 pb-16 sm:pb-20 lg:pb-8">
      {/* Dynamic diagonal glowing neon line - separates text columns and product image */}
      <div
        className="absolute top-0 left-[48%] lg:left-[51%] w-[12px] h-[150%] bg-white opacity-85 shadow-[0_0_20px_#ffffff,0_0_40px_rgba(255,255,255,0.7)] rotate-12 z-[2] pointer-events-none hidden lg:block"
        style={{ transform: 'rotate(15deg) translateY(-10%)' }}
      />

      {/* Decorative background shapes */}
      <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 400 400" className="w-full h-full text-[#e95420] fill-current">
          <path d="M400 0 L150 0 L400 400 Z" />
        </svg>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

            {/* Left Column: Contents */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-4 md:space-y-5 relative z-10 text-center lg:text-left flex flex-col items-center lg:items-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-3 sm:space-y-4 md:space-y-5 flex flex-col items-center lg:items-start"
              >
                {/* Premium Badge Tagline */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e95420]/10 border border-[#e95420]/30 shadow-sm">
                  <span
                    className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase flex items-center gap-1.5 font-montserrat"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e95420] inline-block"></span>
                    {slides[current].badge}
                  </span>
                </div>

                {/* 3-Line Heading with Bebas Neue Font */}
                <h1
                  className="text-[1.85rem] sm:text-[2.2rem] md:text-[2.5rem] lg:text-[2.9rem] font-bold leading-[1.05] sm:leading-[0.95] md:leading-[0.92] lg:leading-[0.92] tracking-wider text-[#0f223d] text-center lg:text-left"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  <span className="block">{slides[current].titlePart1}</span>
                  <span className="block">{slides[current].titlePart2}</span>
                  <span className="block text-[#e95420]">{slides[current].titlePart3}</span>
                </h1>

                {/* Description */}
                <div className="text-[#555a64] text-xs md:text-[0.88rem] font-medium leading-relaxed max-w-lg font-montserrat text-center lg:text-left mx-auto lg:mx-0">
                  {slides[current].description}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-1 justify-center lg:justify-start">
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-2xl bg-[#e95420] text-white hover:bg-[#d63f10] text-xs font-black uppercase tracking-widest font-montserrat shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    {slides[current].cta}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="ml-2 transition-transform group-hover:translate-x-1">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-2xl bg-transparent border border-gray-400 text-[#0f223d] hover:bg-white/50 text-xs font-black uppercase tracking-widest font-montserrat transition-all duration-300"
                  >
                    Get Quote
                  </Link>
                </div>

                {/* Dynamic Stats Cards Section */}
                <div className="hidden md:flex flex-wrap gap-2 pt-4 justify-center lg:justify-start">
                  {slides[current].stats.map((stat, i) => (
                    <div
                      key={i}
                      className="bg-white/45 border border-gray-300/40 rounded-2xl p-2.5 md:p-3.5 flex flex-col justify-center w-[100px] md:w-[116px] h-[56px] md:h-[64px] shadow-sm"
                    >
                      <span
                        className="text-[0.95rem] md:text-[1.12rem] font-bold text-[#e95420] tracking-wider leading-none mb-0.5"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {stat.num}
                      </span>
                      <span className="text-[6.5px] md:text-[7.5px] font-black text-[#0f223d]/75 font-montserrat tracking-widest leading-none mt-0.5">
                        {stat.text}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Hero Image Panel */}
            <div className="lg:col-span-5 hidden md:flex justify-center items-center relative w-full mt-6 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-full max-w-[420px] aspect-[4/3] rounded-2xl overflow-hidden bg-white/20 p-2 border border-white/40 shadow-2xl"
              >
                <img
                  src={slides[current].image}
                  alt="Feature Visual"
                  className="w-full h-full object-cover rounded-xl"
                />
              </motion.div>
            </div>

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slick Side Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/30 border border-gray-300/30 hidden md:flex items-center justify-center text-gray-700 hover:text-black transition-colors z-20"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/30 border border-gray-300/30 hidden md:flex items-center justify-center text-gray-700 hover:text-black transition-colors z-20"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
      </button>

      {/* Bottom Indicators - rectangular shape for current, circles for others */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`transition-all duration-300 rounded-full ${current === idx ? 'w-6 h-2 bg-[#e95420]' : 'w-2 h-2 bg-white/60 hover:bg-white'
              }`}
          />
        ))}
      </div>

    </section>
  )
}

export default HeroSection

