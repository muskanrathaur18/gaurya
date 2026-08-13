import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SERVICE_CATEGORIES } from '../data/servicesData'
import { getFooterData } from '../data/FooterLocalStorage.js'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  {
    label: 'Services',
    path: '/services',
    isMegaMenu: true
  },
  { label: 'Blogs', path: '/blog' },
]

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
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
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expandedMobileMenu, setExpandedMobileMenu] = useState(null)
  const menuTimeoutRef = useRef(null)
  const navRef = useRef(null)
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  const handleMouseEnter = (menuLabel) => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current)
    }
    setActiveMenu(menuLabel)
  }

  const handleMouseLeave = () => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current)
    }
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null)
    }, 150)
  }

  const closeMenu = () => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current)
    }
    setActiveMenu(null)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [searchQuery, setSearchQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState(-1)
  const navigate = useNavigate()
  const searchInputRef = useRef(null)

  // Flatten all services for search lookup
  const allServices = SERVICE_CATEGORIES.flatMap(cat =>
    cat.items.map(item => ({
      ...item,
      category: cat.title
    }))
  )

  const suggestions = searchQuery.trim() === ''
    ? []
    : allServices.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 8)

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setFocusedIndex(prev => (prev + 1 < suggestions.length ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setFocusedIndex(prev => (prev - 1 >= 0 ? prev - 1 : suggestions.length - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (focusedIndex >= 0 && focusedIndex < suggestions.length) {
        navigate(`/services/${suggestions[focusedIndex].slug}`)
        setShowSuggestions(false)
        setSearchQuery('')
      } else if (suggestions.length > 0) {
        navigate(`/services/${suggestions[0].slug}`)
        setShowSuggestions(false)
        setSearchQuery('')
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
      setFocusedIndex(-1)
      if (searchInputRef.current) {
        searchInputRef.current.blur()
      }
    }
  }

  // Close dropdown on route change
  useEffect(() => {
    closeMenu()
    setSearchQuery('')
    setShowSuggestions(false)
    setFocusedIndex(-1)
  }, [location.pathname])

  const textColor = '#111827'
  const bg = '#ffffff'
  const shadow = '0 2px 20px rgba(0,0,0,0.08)'

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 10000000,
        background: bg, boxShadow: shadow,
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top Utility Bar */}
      <div style={{
        background: '#0b1a30',
        color: '#ffffff',
        fontSize: '0.72rem',
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 600,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }} className="hidden md:flex md:flex-row justify-between items-center gap-0 py-2 px-12">
        {/* Left Side: Contact info */}
        <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-1">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e95420" strokeWidth="3"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            {(footerData.phones && footerData.phones.length > 0) ? footerData.phones.map(p => p.value).filter(Boolean).join(' / ') : `${footerData.primaryPhone} / ${footerData.landlinePhone}`}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e95420" strokeWidth="3"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
            {footerData.primaryEmail}
          </span>
        </div>
        {/* Right Side: Badges */}
        <div className="flex flex-wrap justify-center items-center gap-x-[15px] gap-y-1">
          <span>Solutions |</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e95420" strokeWidth="3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
            ISO Certified Unit |
          </span>
          <span>Free Demo Available |</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '88px' }} className="px-4 md:px-12 w-full">

        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="ml-0 md:ml-[-16px]" style={{ textDecoration: 'none', display: 'block' }}>
          <div className="w-[180px] md:w-[240px] h-[48px] md:h-[62px]" style={{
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
        </Link>

        {/* Search Mockup Input */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#f8f9fa',
          border: '1px solid #e5e7eb',
          borderRadius: '9999px',
          padding: '8px 18px',
          maxWidth: '280px',
          width: '100%',
          marginLeft: '24px',
          marginRight: 'auto',
          position: 'relative' // relative context for dropdown
        }} className="hidden xl:flex">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0b1a30" strokeWidth="3"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search services.."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setFocusedIndex(-1)
              setShowSuggestions(true)
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => {
              // delay to register clicks
              setTimeout(() => {
                setShowSuggestions(false)
              }, 200)
            }}
            onKeyDown={handleKeyDown}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '0.72rem',
              color: '#4b5563',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 600,
              width: '100%'
            }}
          />

          {/* Suggestions Dropdown */}
          <AnimatePresence>
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute',
                  top: '120%',
                  left: 0,
                  right: 0,
                  background: '#ffffff',
                  borderRadius: '14px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.04)',
                  padding: '6px',
                  zIndex: 999999,
                  maxHeight: '260px',
                  overflowY: 'auto'
                }}
              >
                {suggestions.map((item, idx) => {
                  const isFocused = idx === focusedIndex
                  return (
                    <div
                      key={item.slug}
                      onMouseEnter={() => setFocusedIndex(idx)}
                      onClick={() => {
                        navigate(`/services/${item.slug}`)
                        setSearchQuery('')
                        setShowSuggestions(false)
                      }}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '8px',
                        background: isFocused ? 'rgba(233, 84, 32, 0.08)' : 'transparent',
                        color: isFocused ? '#e95420' : '#334155',
                        cursor: 'pointer',
                        transition: 'background 0.15s, color 0.15s',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1px'
                      }}
                    >
                      <span style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        fontFamily: 'Montserrat, sans-serif'
                      }}>
                        {item.name}
                      </span>
                      <span style={{
                        fontSize: '0.62rem',
                        fontWeight: 500,
                        color: isFocused ? '#e95420' : '#64748b',
                        fontFamily: 'Montserrat, sans-serif'
                      }}>
                        {item.category}
                      </span>
                    </div>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Links - Desktop */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3">
          {navigation.map((nav, idx) => (
            <div
              key={idx}
              onMouseEnter={() => (nav.isMegaMenu || nav.items) ? handleMouseEnter(nav.label) : handleMouseLeave()}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to={nav.path}
                onClick={(e) => {
                  if (nav.path === '#') {
                    e.preventDefault();
                    if (activeMenu === nav.label) {
                      closeMenu();
                    } else {
                      handleMouseEnter(nav.label);
                    }
                  } else {
                    closeMenu();
                  }
                }}
                style={{
                  textDecoration: 'none',
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '24px 12px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  fontFamily: 'Montserrat, sans-serif',
                  color: '#4b5563',
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#e95420' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#4b5563' }}
              >
                {nav.label}
                {(nav.isMegaMenu || nav.items) && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transform: activeMenu === nav.label ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </Link>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 lg:ml-4 xl:ml-5">
          <Link
            to="/contact-us"
            onClick={closeMenu}
            className="hidden md:flex"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#4b5563',
              textDecoration: 'none',
              transition: 'color 0.2s',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#e95420' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#4b5563' }}
          >
            Contact Us
          </Link>

          <Link
            to="/login"
            onClick={closeMenu}
            className="hidden md:flex items-center gap-2 bg-[#e95420] text-white px-6 py-2.5 rounded-full text-xs font-black transition-all hover:bg-[#d63f10] shadow-md uppercase tracking-wider"
            style={{ fontFamily: 'Montserrat, sans-serif', textDecoration: 'none' }}
          >
            Login
          </Link>


          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex lg:hidden p-2 text-gray-500 hover:text-[#1E3A2C]"
            style={{ color: textColor }}
          >
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* PORTAL DROPDOWNS: Rendered directly on document.body for ZERO bleed-through */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              style={{
                position: 'fixed',
                top: navRef.current ? navRef.current.getBoundingClientRect().bottom + 'px' : '110px',
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0, 0, 0, 0.45)',
                backdropFilter: 'blur(3px)',
                zIndex: 9999998,
              }}
            />
          )}

          {activeMenu === 'Services' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
              onMouseEnter={() => handleMouseEnter('Services')}
              onMouseLeave={handleMouseLeave}
              style={{
                position: 'fixed',
                top: navRef.current ? navRef.current.getBoundingClientRect().bottom + 'px' : '110px',
                left: 0,
                right: 0,
                margin: '0 auto',
                width: 'calc(100vw - 64px)',
                maxWidth: '960px',
                backgroundColor: '#ffffff',
                background: '#ffffff',
                opacity: 1,
                borderRadius: '24px',
                boxShadow: '0 30px 90px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(0, 0, 0, 0.08)',
                padding: '18px 28px',
                zIndex: 99999999,
              }}
            >
              {/* Header banner */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#0f223d', fontFamily: 'Montserrat, sans-serif' }}>
                    Gaurya Technology Solutions & Ecosystem
                  </span>
                  <p style={{ fontSize: '0.72rem', color: '#64748b', margin: '2px 0 0 0', fontFamily: 'Montserrat, sans-serif' }}>
                    Explore 46+ enterprise-grade FinTech, ERPs, Banking APIs, and Digital Transformation Platforms
                  </p>
                </div>
                <Link
                  to="/services"
                  onClick={closeMenu}
                  style={{
                    fontSize: '0.75rem', fontWeight: 800, color: '#e95420', textDecoration: 'none',
                    background: 'rgba(233, 84, 32, 0.08)', padding: '8px 16px', borderRadius: '24px',
                    border: '1px solid rgba(233, 84, 32, 0.25)', fontFamily: 'Montserrat, sans-serif',
                    transition: 'all 0.2s', whiteSpace: 'nowrap'
                  }}
                >
                  Explore All Services →
                </Link>
              </div>

              {/* 4-Column Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                {SERVICE_CATEGORIES.map((cat) => (
                  <div key={cat.id} style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a', marginBottom: '10px', fontFamily: 'Montserrat, sans-serif' }}>
                      {cat.title}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', maxHeight: '220px', overflowY: 'auto', paddingRight: '4px' }}>
                      {cat.items.map((item, i) => (
                        <Link
                          key={i}
                          to={`/services/${item.slug}`}
                          style={{
                            display: 'block',
                            padding: '7px 10px',
                            fontSize: '0.82rem',
                            lineHeight: '1.4',
                            fontWeight: 700,
                            color: '#1e293b',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            transition: 'all 0.15s',
                            fontFamily: 'Montserrat, sans-serif',
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(233, 84, 32, 0.06)'; e.currentTarget.style.color = '#e95420'; e.currentTarget.style.fontWeight = '700'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#334155'; e.currentTarget.style.fontWeight = '600'; }}
                          onClick={closeMenu}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[998] lg:hidden"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[320px] max-w-[85vw] bg-white z-[999] lg:hidden shadow-2xl flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
                <Link to="/" onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none', display: 'block' }}>
                  <div style={{
                    width: '190px',
                    height: '48px',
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
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-gray-400 hover:text-primary transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                {navigation.map((nav, idx) => (
                  <div key={idx} className="space-y-3">
                    <div
                      className="flex items-center justify-between cursor-pointer group"
                      onClick={() => {
                        if (nav.isMegaMenu || nav.items) {
                          setExpandedMobileMenu(expandedMobileMenu === nav.label ? null : nav.label)
                        } else {
                          setMobileOpen(false)
                        }
                      }}
                    >
                      <Link
                        to={nav.path}
                        className="text-[14px] font-semibold text-[#111827] block tracking-tight uppercase"
                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                        onClick={(e) => {
                          if (nav.isMegaMenu || nav.items) e.preventDefault()
                        }}
                      >
                        {nav.label}
                      </Link>
                      {(nav.isMegaMenu || nav.items) && (
                        <motion.svg
                          animate={{ rotate: expandedMobileMenu === nav.label ? 180 : 0 }}
                          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
                          className="text-gray-400 group-hover:text-primary transition-colors"
                        >
                          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </motion.svg>
                      )}
                    </div>

                    <AnimatePresence>
                      {expandedMobileMenu === nav.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="grid grid-cols-1 gap-2 pl-3 border-l-2 border-gray-100 overflow-hidden"
                        >
                          {nav.isMegaMenu ? (
                            SERVICE_CATEGORIES.map((cat) => (
                              <div key={cat.id} className="py-1">
                                <span className="text-[11px] font-bold text-[#1E3A2C] uppercase tracking-wider block mb-1">
                                  {cat.title}
                                </span>
                                <div className="space-y-1 pl-2">
                                  {cat.items.map((item, i) => (
                                    <Link
                                      key={i}
                                      to={`/services/${item.slug}`}
                                      className="text-[12px] font-medium text-gray-600 hover:text-primary py-0.5 block truncate"
                                      onClick={() => setMobileOpen(false)}
                                    >
                                      {item.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))
                          ) : null}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                  <Link
                    to="/login"
                    className="w-full bg-[#1E3A2C] text-white py-3 rounded-xl text-center font-black text-xs uppercase tracking-widest block transition-all shadow-md"
                    onClick={() => setMobileOpen(false)}
                  >
                    Partner Login
                  </Link>
                  <Link
                    to="/contact-us"
                    className="w-full bg-[#1E3A2C] text-white py-3 rounded-xl text-center font-black text-xs uppercase tracking-widest shadow-lg block"
                    onClick={() => setMobileOpen(false)}
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Header

