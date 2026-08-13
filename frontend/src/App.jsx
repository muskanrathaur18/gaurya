import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home/Home'
import Services from './pages/Services/Services'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Blog from './pages/Blog/Blog'
import BlogDetail from './pages/Blog/BlogDetail'
import { PrivacyPolicy, TermsOfUse, RefundPolicy, DeliveryPolicy } from './pages/Legal/LegalPages'
import ServiceDetail from './pages/Services/ServiceDetail'
import Awards from './pages/About/Awards'
import FAQ from './pages/FAQ/FAQ'
import ScrollToTop from './pages/Home/ScrollToTop'
import FloatingContacts from './pages/Home/FloatingContacts'
import Preloader from './loader/Preloader'
import Login from './pages/Login/Login'
import Dashboard from './pages/Dashboard/Dashboard'

import { useEffect } from 'react'
import { api } from './services/api.js'
import { saveFooterData } from './data/FooterLocalStorage.js'

function App() {
  const [loading, setLoading] = useState(true)
  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const data = await api.footer.get();
        saveFooterData(data);
        window.dispatchEvent(new Event('gaurya_footer_update'));
      } catch (err) {
        console.error("App.jsx failed to fetch footer details from backend: ", err);
      }
    };
    fetchFooter();
  }, []);

  const isDashboardPage = location.pathname === '/dashboard'
  const isExcludedPage = isLoginPage || isDashboardPage

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className={isExcludedPage ? "min-h-screen bg-transparent" : "min-h-screen bg-bg-light noise-bg"}>
          <ScrollToTop />
          {!isExcludedPage && <Header />}
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:id" element={<ServiceDetail />} />
              <Route path="/about-us" element={<About />} />
              <Route path="/contact-us" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-use" element={<TermsOfUse />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/delivery-policy" element={<DeliveryPolicy />} />
              <Route path="/awards" element={<Awards />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          {!isExcludedPage && <Footer />}
          {!isExcludedPage && <FloatingContacts />}
        </div>
      )}
    </>
  )
}

export default App

