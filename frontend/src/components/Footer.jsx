import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from '../services/api.js'

const Footer = () => {
  const [footerData, setFooterData] = useState({
    primaryPhone: '',
    landlinePhone: '',
    primaryEmail: '',
    salesEmail: '',
    address: '',
    offices: [],
    phones: [],
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    description: '',
    copyright: ''
  })

  useEffect(() => {
    const loadFooterData = async () => {
      try {
        const data = await api.footer.get();
        setFooterData(data);
      } catch (err) {
        console.error('Failed to load footer data: ', err);
      }
    };

    loadFooterData();

    window.addEventListener('gaurya_footer_update', loadFooterData)
    return () => {
      window.removeEventListener('gaurya_footer_update', loadFooterData)
    }
  }, [])

  const socials = [
    {
      label: 'Facebook',
      url: footerData.facebookUrl || 'https://www.facebook.com/share/1CrxM8S1fc/?mibextid=wwXIfr',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      url: footerData.instagramUrl || 'https://www.instagram.com/gauryatechnologiespvtltd',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      url: footerData.linkedinUrl || 'https://www.linkedin.com/company/gaurya-technologies-pvt-ltd/',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
  ]

  const exploreLinks = [
    { name: 'Home Page', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Our Services', path: '/services' },
    { name: 'Blogs', path: '/blog' },
    { name: 'Contact Us', path: '/contact-us' },
  ]

  const legalLinks = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms & Conditions', path: '/terms-of-use' },
    { name: 'Refund & Cancellation', path: '/refund-policy' },
  ]

  return (
    <footer style={{ background: '#0b1628', paddingTop: 48 }}>
      <div style={{ maxWidth: '100%', margin: '0 auto', padding: '0 40px' }}>

        {/* Main 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-10" style={{ paddingBottom: 36, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Col 1: Brand */}
          <div>
            {/* Logo logo image box */}
            <div style={{ marginBottom: 16 }}>
              <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex' }}>
                <div style={{
                  width: '240px',
                  height: '62px',
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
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
            </div>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, margin: '0 0 18px', maxWidth: 240 }}>
              {footerData.description || 'Pioneering next-generation SaaS platforms, FinTech APIs, and secure digital banking logic. We empower global enterprises to innovate and scale with state-of-the-art financial infrastructure.'}
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 34, height: 34, borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#e95420'
                    e.currentTarget.style.color = '#e95420'
                    e.currentTarget.style.background = 'rgba(233,84,32,0.1)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
                    e.currentTarget.style.background = 'transparent'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Explore */}
          <div>
            <h4 style={{
              fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 13,
              color: '#fff', marginBottom: 18, paddingLeft: 12,
              borderLeft: '3px solid #e95420',
            }}>
              Explore
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {exploreLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    style={{
                      fontFamily: 'Montserrat, sans-serif', fontSize: 12.5,
                      color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
                      fontWeight: 500, transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e95420'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal */}
          <div>
            <h4 style={{
              fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 13,
              color: '#fff', marginBottom: 18, paddingLeft: 12,
              borderLeft: '3px solid #e95420',
            }}>
              Legal
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {legalLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    style={{
                      fontFamily: 'Montserrat, sans-serif', fontSize: 12.5,
                      color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
                      fontWeight: 500, transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e95420'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Get In Touch */}
          <div>
            <h4 style={{
              fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 13,
              color: '#fff', marginBottom: 18, paddingLeft: 12,
              borderLeft: '3px solid #e95420',
            }}>
              Get In Touch
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

              {/* Dynamic Office Locations */}
              {(footerData.offices || []).map((off, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'rgba(233,84,32,0.12)', border: '1px solid rgba(233,84,32,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, color: '#e95420', fontSize: 14,
                  }}>📍</div>
                  <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 11.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5, margin: 0 }}>
                    {off.value}
                  </p>
                </div>
              ))}

              {/* Phone */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'rgba(233,84,32,0.12)', border: '1px solid rgba(233,84,32,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, color: '#e95420', fontSize: 14,
                }}>📞</div>
                <div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
                    {(footerData.phones && footerData.phones.length > 0) ? footerData.phones.map(p => p.value).filter(Boolean).join(' / ') : `${footerData.primaryPhone} / ${footerData.landlinePhone}`}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'rgba(233,84,32,0.12)', border: '1px solid rgba(233,84,32,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, color: '#e95420', fontSize: 14,
                }}>✉️</div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: 600, wordBreak: 'break-all' }}>
                  {footerData.primaryEmail}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div style={{ padding: '16px 0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: 0, textAlign: 'center' }}>
            {footerData.copyright || `© ${new Date().getFullYear()} Gaurya Technologies Pvt Ltd. All Rights Reserved.`}
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer

