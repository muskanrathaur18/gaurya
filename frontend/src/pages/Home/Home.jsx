import HeroSection from './HeroSection'
import StatsTicker from './StatsTicker'
import AboutSection from './AboutSection'
import MarqueeTicker from './MarqueeTicker'
import PortfolioGrid from './PortfolioGrid'
import KeyFactsSection from './KeyFactsSection'
import BoardOfDirectors from './BoardOfDirectors'
import ServicesEcosystem from './ServicesEcosystem'
import WhyChooseUsCards from './WhyChooseUsCards'
import FAQSection from './FAQSection'
import CompanyValues from './CompanyValues'
import TrustedPartners from './TrustedPartners'
import SEOMeta from '../../seomanagement/SEOMeta'

function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://gauryatechnologies.com/#organization",
        "name": "Gaurya Technologies",
        "url": "https://gauryatechnologies.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://gauryatechnologies.com/logo.png",
          "caption": "Gaurya Technologies"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-9876543210",
          "contactType": "customer service",
          "areaServed": "IN",
          "availableLanguage": ["en", "hi"]
        },
        "sameAs": [
          "https://twitter.com/gauryatech",
          "https://linkedin.com/company/gauryatech"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://gauryatechnologies.com/#localbusiness",
        "name": "Gaurya Technologies Private Limited",
        "image": "https://gauryatechnologies.com/assets/gaurya_tech_workspace.png",
        "url": "https://gauryatechnologies.com",
        "telephone": "+91-9876543210",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Janakpuri",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110058",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 28.6219,
          "longitude": 77.0878
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "09:00",
          "closes": "18:00"
        }
      }
    ]
  }

  return (
    <div className="bg-white min-h-screen">
      <SEOMeta
        title="Gaurya Technologies | Digital Payments & SaaS FinTech Portals"
        description="Gaurya Technologies builds AePS portals, DMT platforms, BBPS systems, NBFC software, and custom SaaS B2B solutions. Get your fintech portal launched in days."
        keywords="fintech portal India, AePS AEPS banking software, DMT domestic money transfer, BBPS bill payment system, NBFC software, SaaS B2B API, custom payment gateway India, digital banking solutions, enterprise ERP software India, Gaurya Technologies New Delhi"
        ogTitle="Gaurya Technologies – FinTech & Enterprise Software India"
        ogDescription="Custom payment portals, AEPS/DMT systems, and enterprise B2B software for Indian MSMEs, NBFCs, and distributors. New Delhi-based fintech powerhouse."
        ogType="website"
        schema={homeSchema}
      />
      {/* 1. Hero Experience */}
      <HeroSection />

      {/* 1.5 About Company (Parity Section) */}
      <AboutSection />

      {/* 1.2 Stats Ticker (Parity Section) */}
      <StatsTicker />

      {/* 2. Services Portfolio Grid */}
      <PortfolioGrid />

      {/* 3. Key Facts */}
      <KeyFactsSection />

      {/* 3.5 Scrolling Marquee Services Ticker */}
      <MarqueeTicker />

      {/* 4. Board Of Directors */}
      <BoardOfDirectors />

      {/* 4.5 Services Ecosystem */}
      <ServicesEcosystem />

      {/* 5. Why Choose Us Cards */}
      <WhyChooseUsCards />

      {/* 6. FAQ Section */}
      <FAQSection />

      {/* 7. Company Values */}
      <CompanyValues />

      {/* 8. Trusted Partners */}
      <TrustedPartners />
    </div>
  )
}

export default Home

