import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { SERVICE_CATEGORIES } from '../../data/servicesData'
import SEOMeta from '../../seomanagement/SEOMeta'
import { getFooterData } from '../../data/FooterLocalStorage.js'

const FORM_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
const isWeb3FormsConfigured = WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== 'your_web3forms_access_key_here'

// Helper component for count-up animation
function AnimatedCounter({ from = 1, to = 50, duration = 1.5, suffix = '' }) {
  const [count, setCount] = useState(from)

  useEffect(() => {
    let startTimestamp = null
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1)
      setCount(Math.floor(progress * (to - from) + from))
      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }
    window.requestAnimationFrame(step)
  }, [from, to, duration])

  return <span>{count}{suffix}</span>
}

function getIsOpen() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
  const day = now.getDay() // 0=Sun, 1=Mon, ..., 5=Fri, 6=Sat
  const hour = now.getHours()
  const minute = now.getMinutes()
  const timeInMin = hour * 60 + minute
  return day >= 1 && day <= 5 && timeInMin >= 600 && timeInMin < 1140 // 10:00 AM to 7:00 PM
}

function Contact() {
  const [status, setStatus] = useState(null) // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('')
  const [footerData, setFooterData] = useState(() => getFooterData())
  const [isOpen, setIsOpen] = useState(getIsOpen)

  useEffect(() => {
    const handleUpdate = () => setFooterData(getFooterData())
    window.addEventListener('gaurya_footer_update', handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener('gaurya_footer_update', handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setIsOpen(getIsOpen()), 60000)
    return () => clearInterval(timer)
  }, [])

  // Inquiry Selector State
  const [inquiryType, setInquiryType] = useState('Get Quotation')

  // SMS Form state
  const [smsName, setSmsName] = useState('')
  const [smsMobile, setSmsMobile] = useState('')
  const [smsMessage, setSmsMessage] = useState('')
  const [smsStatus, setSmsStatus] = useState(null)

  const handleSmsSubmit = (e) => {
    e.preventDefault()
    setSmsStatus('sending')
    setTimeout(() => {
      setSmsStatus('success')
      setSmsName('')
      setSmsMobile('')
      setSmsMessage('')
      setTimeout(() => setSmsStatus(null), 3000)
    }, 1200)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    setStatus(null)
    setErrorMessage('')

    // Fallback if not configured
    if (!isWeb3FormsConfigured) {
      setStatus('success')
      form.reset()
      return
    }

    try {
      const formData = new FormData(form)
      formData.append('inquiry_type', inquiryType)
      const data = Object.fromEntries(formData)

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_ACCESS_KEY,
          reply_to: data.email,
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Form submit Failed')
      }
      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('Contact form submit failed:', error)
      setErrorMessage(error.message)
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen bg-[#fafbfc] pt-20">
      <SEOMeta
        title="Contact Us | Gaurya Technologies - B2B Business Support"
        description="Connect with Gaurya Technologies for custom fintech portals, AePS solutions, DMT platforms, ERP systems, and enterprise software tailored to your business needs."
        keywords="contact Gaurya Technologies, fintech company contact Delhi, B2B software inquiry India, AePS portal quote, DMT platform cost, NBFC software vendor contact, enterprise software New Delhi"
        ogTitle="Contact Gaurya Technologies – B2B Fintech & Software"
        ogDescription={`Fill in our inquiry form or call ${footerData.primaryPhone}, ${footerData.landlinePhone} to connect with Gaurya Technologies for AePS, DMT, NBFC, and custom software solutions.`}
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Gaurya Technologies",
          "description": "Phone, email, address, and web form to contact Gaurya Technologies Private Limited, New Delhi.",
          "mainEntity": {
            "@type": "LocalBusiness",
            "name": "Gaurya Technologies Private Limited",
            "telephone": [footerData.primaryPhone, footerData.landlinePhone],
            "email": footerData.primaryEmail,
            "url": "https://gauryatechnologies.com",
            "openingHours": "Mo-Fr 10:00-19:00",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": footerData.address,
              "addressLocality": "New Delhi",
              "postalCode": "110059",
              "addressCountry": "IN"
            }
          }
        }}
      />

      {/* ── HERO BANNER SECTION (Dark Navy with Background Image) ── */}
      <section
        className="text-white relative py-20 overflow-hidden bg-[#0f223d]"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 34, 61, 0.88), rgba(15, 34, 61, 0.88)), url("/assets/contact_hero.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">

            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              {/* Breadcrumbs and Badge Container */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-4"
              >
                {/* Breadcrumbs */}
                <div className="text-xs font-bold text-gray-400 font-montserrat flex items-center gap-1.5">
                  <a href="/" className="hover:text-white transition-colors">Home</a>
                  <span>/</span>
                  <span className="text-[#e95420]">Contact Us</span>
                </div>

                {/* Get in Touch Badge */}
                <span className="inline-block text-[10px] font-black tracking-widest text-[#e95420] border border-[#e95420]/30 rounded-full px-3.5 py-1 bg-[#e95420]/5 uppercase font-montserrat">
                  GET IN TOUCH
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                className="text-4xl md:text-5xl lg:text-[54px] font-black text-white leading-tight tracking-tight font-montserrat"
              >
                We'd Love to <br />
                <span className="text-[#e95420]">Hear From You</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="text-gray-300 font-medium text-sm md:text-base leading-relaxed max-w-xl font-montserrat"
              >
                Have a fintech or enterprise software requirement? Need a custom API integration? <br />
                Our team is ready to help you find the perfect solution.
              </motion.p>
            </div>

            {/* Right Quick Stats (translucent layout) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
              className="lg:col-span-5 flex lg:justify-end"
            >
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 flex items-center gap-6 md:gap-8 shadow-[0_8px_30px_rgb(0,0,0,0.2)] backdrop-blur-md w-full max-w-md justify-around">

                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-black text-[#e95420] font-montserrat">
                    <AnimatedCounter from={1} to={50} suffix="+" />
                  </div>
                  <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mt-1 font-montserrat">Happy Clients</div>
                </div>

                <div className="w-[1px] h-10 bg-white/20"></div>

                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-black text-[#e95420] font-montserrat">24h</div>
                  <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mt-1 font-montserrat">Response Time</div>
                </div>

                <div className="w-[1px] h-10 bg-white/20"></div>

                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-black text-[#e95420] font-montserrat">1+</div>
                  <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mt-1 font-montserrat">Years Experience</div>
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── OVERLAPPING QUICK INFO CARDS (4 Columns) ── */}
      <section className="relative z-20 -mt-10 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Card 1: Address */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="bg-white p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#e95420] flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-montserrat">ADDRESS</h4>
              <p className="text-xs text-brand-navy font-bold leading-relaxed mt-1 font-montserrat">
                {footerData.address}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Phone */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="bg-white p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#e95420] flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-montserrat">PHONE</h4>
              <p className="text-xs text-brand-navy font-bold leading-relaxed mt-1 font-montserrat">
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
              </p>
            </div>
          </motion.div>

          {/* Card 3: Email */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#e95420] flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-montserrat">EMAIL</h4>
              <p className="text-[9.5px] min-[390px]:text-[10px] xl:text-xs text-brand-navy font-bold leading-relaxed mt-1 font-montserrat break-words tracking-tight min-[1250px]:tracking-normal">
                <a href={`mailto:${footerData.primaryEmail}`} className="hover:text-[#e95420] transition-colors">{footerData.primaryEmail}</a> <br />
                <a href={`mailto:${footerData.salesEmail}`} className="hover:text-[#e95420] transition-colors">{footerData.salesEmail}</a>
              </p>
            </div>
          </motion.div>

          {/* Card 4: Working Hours */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="bg-white p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#e95420] flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-montserrat">WORKING HOURS</h4>
              <p className="text-xs text-brand-navy font-bold leading-relaxed mt-1 font-montserrat">
                Mon - Fri: 10:00 AM - 7:00 PM
              </p>
              {isOpen ? (
                <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider font-montserrat">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  Currently Open
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider font-montserrat">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                  Currently Closed
                </span>
              )}
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── LOWER CONTENT GRID (2 Columns split) ── */}
      <section className="max-w-7xl mx-auto px-10 md:px-16 lg:px-20 py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">

          {/* 📍 LEFT COLUMN: Contact Details (35%) */}
          <div className="lg:col-span-4 space-y-8">

            <div>
              <h2 className="text-2xl font-black text-[#0f223d] font-montserrat leading-none">
                Contact Details
              </h2>
              <div className="w-12 h-1 bg-[#e95420] rounded mt-0.5 mb-3"></div>
            </div>

            {/* Phone detail block */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 pl-1"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>
              </div>
              <div className="font-montserrat">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Phone</span>
                <p className="text-xs font-bold text-brand-navy leading-relaxed mt-1">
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
                </p>
              </div>
            </motion.div>

            {/* Address detail block */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 pl-1"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
              </div>
              <div className="font-montserrat">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Address</span>
                <p className="text-xs font-bold text-brand-navy leading-relaxed mt-1">
                  {footerData.address}
                </p>
              </div>
            </motion.div>

            {/* SMS Sender Box */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-100/80 rounded-[24px] p-5 shadow-[0_20px_40px_-5px_rgba(15,34,61,0.07)] space-y-3"
            >
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e95420" strokeWidth="2.5" className="flex-shrink-0">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <h3 className="text-sm font-black text-brand-navy uppercase tracking-widest font-montserrat">Send SMS</h3>
              </div>
              <p className="text-[11px] font-bold text-gray-400 font-montserrat leading-relaxed">
                Send a quick text message to our team for fast support.
              </p>

              <form onSubmit={handleSmsSubmit} className="space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={smsName}
                  onChange={(e) => setSmsName(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-4 py-2 placeholder:text-slate-400 text-xs font-semibold text-brand-navy focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] transition-all font-montserrat font-bold"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile number"
                  value={smsMobile}
                  onChange={(e) => setSmsMobile(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-4 py-2 placeholder:text-slate-400 text-xs font-semibold text-brand-navy focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] transition-all font-montserrat font-bold"
                />
                <textarea
                  required
                  placeholder="Your message"
                  rows="2"
                  value={smsMessage}
                  onChange={(e) => setSmsMessage(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-4 py-2 placeholder:text-slate-400 text-xs font-semibold text-brand-navy focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] transition-all font-montserrat resize-none font-bold"
                ></textarea>

                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#0f223d", color: "#ffffff" }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={smsStatus === 'sending'}
                  className="w-full border-2 border-brand-navy text-brand-navy text-xs font-black uppercase py-2.5 rounded-xl transition-all font-montserrat tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                >
                  {smsStatus === 'sending' ? (
                    'SENDING...'
                  ) : (
                    <>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="inline-block flex-shrink-0 mr-1"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg> SEND SMS
                    </>
                  )}
                </motion.button>
              </form>

              {smsStatus === 'success' && (
                <div className="text-center text-[10px] text-emerald-500 font-bold font-montserrat transition-all">
                  SMS Simulated Successfully!
                </div>
              )}
            </motion.div>

            {/* Social Block */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-3"
            >
              <h4 className="text-xs font-black text-brand-navy uppercase tracking-wider font-montserrat">Follow Us</h4>
              <div className="flex items-center gap-3">
                {/* FB */}
                <motion.a whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} href="https://www.facebook.com/share/1CrxM8S1fc/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-[#1877f2] hover:text-white flex items-center justify-center text-[#1877f2] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></motion.a>
                {/* IG */}
                <motion.a whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} href="https://www.instagram.com/gauryatechnologiespvtltd" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-pink-50 hover:bg-[#e1306c] hover:text-white flex items-center justify-center text-[#e1306c] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" /></svg></motion.a>
                {/* WA */}
                <motion.a whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} href="https://wa.me/917703977691" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-emerald-50 hover:bg-[#25d366] hover:text-white flex items-center justify-center text-[#25d366] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg></motion.a>
                {/* LI */}
                <motion.a whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} href="https://www.linkedin.com/company/gaurya-technologies-pvt-ltd/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-sky-50 hover:bg-[#0077b5] hover:text-white flex items-center justify-center text-[#0077b5] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg></motion.a>
              </div>
            </motion.div>

          </div>

          {/* ✉ RIGHT COLUMN: Contact Form Card (65%) */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-100/80 rounded-[32px] p-6 md:p-10 shadow-[0_30px_60px_-15px_rgba(15,34,61,0.12)]"
            >

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#0f223d] font-montserrat">Contact Us</h3>
                <p className="text-gray-400 font-bold text-xs font-montserrat">
                  Fill the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-black text-brand-navy mb-4 font-montserrat">Form Submitted Successfully!</h3>
                  <p className="text-gray-400 font-semibold font-montserrat max-w-sm mx-auto">
                    Thank you for reaching out. We have logged your {inquiryType} request and will reply shortly.
                  </p>
                  <button
                    onClick={() => setStatus(null)}
                    className="mt-8 text-[#e95420] font-black uppercase text-xs tracking-wider hover:underline font-montserrat"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form className="space-y-6 mt-8" onSubmit={handleSubmit}>
                  <input type="hidden" name="subject" value={`New Contact Inquiry: ${inquiryType}`} />
                  <input type="hidden" name="from_name" value="Gaurya Technologies Website" />

                  {/* Tell us your requirement */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 font-montserrat">
                      TELL US YOUR REQUIREMENT *
                    </label>
                    <textarea
                      name="requirement"
                      required
                      rows="4"
                      placeholder="Describe your service or API integration requirements in detail..."
                      className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-5 py-4 text-brand-navy focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] focus:bg-white outline-none transition-all font-bold placeholder:text-slate-500 resize-none text-[13px] font-montserrat"
                    ></textarea>
                  </motion.div>

                  {/* Name and Company Block */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 font-montserrat">
                        FULL NAME *
                      </label>
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-5 py-3.5 text-brand-navy focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] focus:bg-white outline-none transition-all font-bold placeholder:text-gray-300 text-xs font-montserrat"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 font-montserrat">
                        COMPANY NAME
                      </label>
                      <input
                        name="company"
                        type="text"
                        placeholder="Your company (Optional)"
                        className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-5 py-3.5 text-brand-navy focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] focus:bg-white outline-none transition-all font-bold placeholder:text-gray-300 text-xs font-montserrat"
                      />
                    </div>
                  </motion.div>

                  {/* Email & Phone Block */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 font-montserrat">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="your@company.com"
                        className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-5 py-3.5 text-brand-navy focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] focus:bg-white outline-none transition-all font-bold placeholder:text-gray-300 text-xs font-montserrat"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 font-montserrat">
                        MOBILE NUMBER *
                      </label>
                      <div className="flex border border-slate-100 rounded-xl overflow-hidden bg-[#FFFFFF] font-montserrat">
                        {/* Selector code prefix */}
                        <select className="bg-slate-100 border-none px-3 text-xs font-bold text-slate-500 outline-none">
                          <option>IN +91</option>
                        </select>
                        <input
                          name="mobile"
                          type="tel"
                          required
                          placeholder="Mobile number"
                          className="w-full bg-transparent border-none px-4 py-3.5 text-brand-navy outline-none font-bold placeholder:text-gray-300 text-xs"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Services Category dropdown selection */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="space-y-2.5"
                  >
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 font-montserrat">
                      SERVICES *
                    </label>
                    <select
                      name="category"
                      required
                      className="w-full bg-[#FFFFFF] border border-slate-100 rounded-xl px-5 py-3.5 text-[#0f223d] focus:ring-2 focus:ring-[#e95420]/10 focus:border-[#e95420] focus:bg-white outline-none transition-all font-bold appearance-none text-xs font-montserrat"
                    >
                      <option value="">Select a service</option>
                      {SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category.id} label={category.title} style={{ color: '#888', fontStyle: 'italic' }}>
                          {category.items.map((item) => (
                            <option key={item.slug} value={item.name} style={{ color: '#0f223d', fontStyle: 'normal' }}>
                              {item.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="pt-4"
                  >
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01, backgroundColor: "#0b1a30" }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full bg-brand-navy text-white py-4.5 rounded-2xl font-black text-sm shadow-lg transition-all flex justify-center items-center gap-2.5 uppercase font-montserrat tracking-wider cursor-pointer"
                    >
                      <span>▲</span> Contact Now
                    </motion.button>
                  </motion.div>

                  {/* Policy Footer */}
                  <div className="text-center text-[10px] font-bold text-gray-400 font-montserrat">
                    By submitting, you agree to our <a href="/privacy-policy" className="text-brand-navy hover:underline">Privacy Policy</a>. We never share your details.
                  </div>

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 border border-red-100 p-4 rounded-xl text-red-600 text-center font-bold text-xs font-montserrat"
                    >
                      {errorMessage || 'Failed to send. Please try again.'}
                    </motion.div>
                  )}

                </form>
              )}

            </motion.div>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Contact

