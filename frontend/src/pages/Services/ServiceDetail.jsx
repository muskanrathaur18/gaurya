import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import SEOMeta from '../../seomanagement/SEOMeta'
import {
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Zap,
  ChevronRight,
  Copy,
  Check,
  Lock,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Globe,
  Building2,
  Cpu,
  Layers,
  Activity,
  Code,
  CreditCard,
  Phone,
  Mail,
  ArrowUpRight,
  TrendingDown,
  Percent,
  CheckCircle,
  FileCheck,
  Scale
} from 'lucide-react'

import { getServicesMap } from '../../data/servicesDetailedData'

const serviceDataMap = getServicesMap();

const getServiceDetails = (slug) => {
  const key = slug.toLowerCase();
  let details = serviceDataMap[key];

  if (!details) {
    const foundKey = Object.keys(serviceDataMap).find(k => key.includes(k) || k.includes(key));
    if (foundKey) {
      details = serviceDataMap[foundKey];
    }
  }

  if (!details) {
    const acronyms = ['POS', 'ERP', 'CRM', 'API', 'APIs', 'BBPS', 'DMT', 'AEPS', 'LMS', 'NBFC', 'MLM', 'UPI', 'HRMS', 'PAN', 'KYC', 'GPS', 'B2B', 'B2C', 'EMR', 'OPD', 'IPD', 'SaaS', 'AI', 'UI', 'UX', 'AMC', 'KOT'];
    const rawTitle = slug.split('-').map(word => {
      const upper = word.toUpperCase();
      if (acronyms.includes(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
    details = {
      title: rawTitle,
      tagline: "Empowering Digital Inclusion through Gaurya Technologies",
      description: `Deploy the powerful ${rawTitle} module directly into your existing infrastructure. Experience secure and reliable transactions with our user-friendly SaaS platform.`,
      priceMonthly: 4999,
      priceYearly: 3999,
      features: [
        "Seamless API Integration",
        "Secure & Reliable Platform",
        "Real-time Transaction Reports"
      ],
      extendedContent: [
        {
          heading: "Fast Integration",
          text: `Our ${rawTitle} system is simple to use and comes with a highly profitable commission structure. Seamlessly integrate with our robust Open API platform.`
        },
        {
          heading: "Reliable & Secure",
          text: "All transactions conducted through our API are secure and reliable, ensuring trust for both businesses and individuals."
        }
      ],
      dashboardStats: {
        metric1Label: "Total Volume",
        metric1Value: "₹42.8M",
        metric2Label: "Status",
        metric2Value: "Active",
        chartTheme: "from-intel-green to-primary",
        iconColor: "text-intel-green"
      }
    };
  }

  if (!details.extendedContent.some(item => item.heading === "Scalable Infrastructure")) {
    details.extendedContent = [
      ...details.extendedContent,
      {
        heading: "Scalable Infrastructure",
        text: `Gaurya Technologies ensures that your ${details.title} operations can scale effortlessly as your business grows, with 99.9% uptime guarantee. Our high-performance hosting clusters run continuously on secure servers to protect critical data. This ensures absolute stability for all processed transactions even during sudden traffic spikes.`
      }
    ];
  }

  return details;
}



const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

const ServiceDetail = () => {
  const { id } = useParams()
  const [isYearly, setIsYearly] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showPurchaseForm, setShowPurchaseForm] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [activeTab, setActiveTab] = useState('curl')
  const [copied, setCopied] = useState(false)

  const details = getServiceDetails(id || '');

  const codeSnippets = details.sandbox?.codeSnippets || {
    curl: `curl -X POST https://api.gauryatechnologies.com/v1/payments \\
  -H "Authorization: Bearer sec_key_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 299900,
    "currency": "INR",
    "purpose": "module_activation",
    "customer": {
      "email": "developer@enterprise.com"
    }
  }'`,
    node: `const gaurya = require('gaurya-sdk')('sec_key_live_...');

await gaurya.payments.create({
  amount: 299900,
  currency: 'INR',
  purpose: 'module_activation',
  customer: {
    email: 'developer@enterprise.com'
  }
});`,
    python: `import gaurya

gaurya.api_key = "sec_key_live_..."

payment = gaurya.Payment.create(
    amount=299900,
    currency="INR",
    purpose="module_activation",
    customer={
        "email": "developer@enterprise.com"
    }
)`
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }


  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Service Inquiry: ${details.title}`,
          from_name: "Gaurya technologies"
        })
      })

      const result = await response.json()
      if (result.success) {
        alert("Request sent successfully!")
        setShowForm(false)
        setShowPurchaseForm(false)
      } else {
        alert("Something went wrong. Please try again.")
      }
    } catch (error) {
      console.error("Submission error:", error)
      alert("Submission failed. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-[#F5F4F0] min-h-screen header-clearance text-[#1A2B48] relative overflow-hidden font-sans pb-12">
      <SEOMeta
        title={`${details.title} | Gaurya Technologies`}
        description={details.hero?.subtitle ? `${details.hero.subtitle.slice(0, 120)} | Gaurya Technologies India.` : `Get enterprise-grade ${details.title} software from Gaurya Technologies. API sandbox, custom integrations, and white-label portals available.`}
        keywords={`${details.title} software India, ${details.title} API integration, custom ${details.title} portal, B2B ${details.title} solution, Gaurya Technologies`}
        ogTitle={`${details.title} – B2B Solution | Gaurya Technologies`}
        ogDescription={details.hero?.subtitle || `Explore the ${details.title} platform by Gaurya Technologies — purpose-built for Indian MSMEs, NBFCs, and fintech distributors.`}
        schema={{
          "@context": "https://schema.org",
          "@type": ["Service", "WebPage"],
          "name": details.title,
          "description": details.hero?.subtitle || details.title,
          "areaServed": "India",
          "provider": {
            "@type": "Organization",
            "name": "Gaurya Technologies",
            "url": "https://gauryatechnologies.com"
          },
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gauryatechnologies.com" },
              { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://gauryatechnologies.com/services" },
              { "@type": "ListItem", "position": 3, "name": details.title }
            ]
          }
        }}
      />
      {/* Decorative Glow Grid */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[650px] bg-[#F15A24]/4 blur-[130px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute top-[20%] right-1/4 w-[700px] h-[750px] bg-[#F15A24]/3 blur-[150px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-[30%] left-[10%] w-[600px] h-[650px] bg-[#F15A24]/3 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* 1. Full-Width Animated Hero Section */}
      <section className="relative px-6 md:px-12 pt-12 pb-16 z-10">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1A2B48]/60 mb-10">
            <Link to="/" className="hover:text-[#F15A24] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-[#1A2B48]/40" />
            <Link to="/services" className="hover:text-[#F15A24] transition-colors">Services</Link>
            <ChevronRight className="w-3 h-3 text-[#1A2B48]/40" />
            <span className="text-[#F15A24] font-bold">{details.title}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Hero Pane */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A2B48] leading-tight">
                Modern <span className="text-[#F15A24]">{details.title}</span> Suite
              </h1>
              <p className="text-base md:text-lg text-slate-650 leading-relaxed max-w-xl font-medium">
                {details.description}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setShowPurchaseForm(true)}
                  className="px-7 py-3.5 bg-[#F15A24] hover:bg-[#d84816] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-500/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  Activate License
                </button>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-7 py-3.5 bg-white hover:bg-slate-55 border border-[#1A2B48]/25 text-[#1A2B48] rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shadow-sm hover:shadow"
                >
                  Request SLA Support
                </button>
              </div>
            </motion.div>

            {/* Right Hero Pane: Animated Premium Fintech Payment Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="lg:col-span-5 relative hidden lg:block"
            >
              <div className="absolute -inset-1 rounded-3xl bg-[#F15A24]/5 blur-xl"></div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="relative bg-white border border-[#EDEDE9] rounded-3xl p-6 shadow-2xl backdrop-blur-xl"
              >
                {/* Header */}
                <div className="flex justify-between items-center border-b border-[#EDEDE9]/80 pb-4 mb-4">
                  <div className="flex gap-1.5 animate-pulse">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F15A24]"></div>
                  </div>
                  <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">GAURYA ENGINE v2.8</span>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-[#F5F4F0] border border-[#EDEDE9]">
                    <span className="text-[8px] font-black uppercase tracking-wider text-slate-505">{details.dashboardStats.metric1Label}</span>
                    <h3 className="text-xl font-bold text-[#1A2B48] tracking-tight mt-1">{details.dashboardStats.metric1Value}</h3>
                    <div className="flex items-center gap-1 mt-1 text-[9px] text-[#F15A24] font-bold">
                      <TrendingUp className="w-3 h-3" /> +14.2% today
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F5F4F0] border border-[#EDEDE9]">
                    <span className="text-[8px] font-black uppercase tracking-wider text-slate-505">Uptime Metric</span>
                    <h3 className="text-xl font-bold text-[#1A2B48] tracking-tight mt-1">99.98%</h3>
                    <div className="flex items-center gap-1.5 mt-1 text-[9px] text-[#F15A24] font-bold">
                      <div className="w-2 h-2 rounded-full bg-[#F15A24] animate-ping"></div> Active live node
                    </div>
                  </div>
                </div>

                {/* Graph */}
                <div className="mb-4">
                  <div className="flex justify-between text-[8px] font-black uppercase tracking-wider text-slate-505 mb-2">
                    <span>Performance Matrix</span>
                    <span>100ms API response</span>
                  </div>
                  <div className="h-28 flex items-end gap-2 pr-2">
                    {[35, 60, 40, 85, 50, 75, 95, 60, 80, 100].map((h, idx) => (
                      <div key={idx} className="flex-1 bg-gradient-to-t from-[#F15A24] to-[#F15A24]/75 rounded-t-sm hover:from-[#F15A24] hover:to-[#F15A24]/85" style={{ height: `${h}%` }}></div>
                    ))}
                  </div>
                </div>

                {/* Transaction Loop Indicator */}
                <div className="p-3 bg-[#F5F4F0] border border-[#EDEDE9] rounded-xl flex justify-between items-center text-xs font-bold text-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#F15A24] animate-ping"></div>
                    <span>System Engine Active</span>
                  </div>
                  <span className="text-[10px] text-[#F15A24]">₹45,200.00</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-10 px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F15A24]">System Overview</span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#1A2B48] tracking-tight leading-tight">
                {details.overviewTitle || <>Designed to simplify <br /> complex digital logic.</>}
              </h2>
              <p className="text-[#1A2B48]/70 text-xs font-semibold leading-relaxed">
                {details.overviewSubtitle || "Maximize execution availability while improving reliability. Gaurya integrates with direct clearing channels to guarantee low latency settles and high security on all active routes."}
              </p>
            </div>

            {/* Why Choose Us Cards (Asymmetric blocks) */}
            <div className="lg:col-span-7 grid md:grid-cols-2 gap-6">
              {(details.overviewCards || [
                { title: "Omnichannel Reach", desc: "Connect with customers anywhere via UPI, native card payments, wallets, and instant bank debit cycles.", icon: "Globe" },
                { title: "Automated Smart Routing", desc: "Our core engines automatically switch transaction channels to ensure 99%+ processing success rates.", icon: "Cpu" },
                { title: "Real-Time Insights", desc: "Access instant metrics on payment success rates, chargebacks, and settle periods in one place.", icon: "Activity" },
                { title: "High-Assurance Safety", desc: "Protected using SHA 256-bit dynamic encryption and tokenization to guarantee server data isolation.", icon: "Lock" }
              ]).map((c, idx) => {
                const IconMap = { Globe, Cpu, Activity, Lock };
                const IconComponent = IconMap[c.icon] || Globe;
                const cardClasses = [
                  "p-6 rounded-2xl bg-white border border-[#EDEDE9] hover:border-[#F15A24]/30 hover:shadow-lg transition-all duration-300 shadow-sm",
                  "p-6 rounded-2xl bg-gradient-to-br from-white to-[#F5F4F0] border border-[#EDEDE9] hover:border-[#F15A24]/30 hover:shadow-lg transition-all duration-300 shadow-sm mt-0 md:mt-4",
                  "p-6 rounded-2xl bg-gradient-to-bl from-white to-[#F5F4F0] border border-[#EDEDE9] hover:border-[#F15A24]/30 hover:shadow-lg transition-all duration-300 shadow-sm",
                  "p-6 rounded-2xl bg-white border border-[#EDEDE9] hover:border-[#F15A24]/30 hover:bg-[#F5F4F0]/40 transition-all duration-300 shadow-sm mt-0 md:mt-4"
                ];
                return (
                  <div key={idx} className={cardClasses[idx % cardClasses.length]}>
                    <IconComponent className="w-8 h-8 text-[#F15A24] mb-4" />
                    <h4 className="text-[#1A2B48] font-bold mb-2">{c.title}</h4>
                    <p className="text-[#1A2B48]/70 text-xs leading-relaxed font-semibold">{c.desc}</p>
                  </div>
                );
              })}
            </div >
          </div >
        </motion.div >
      </section >

      {/* 3. Key Features & Benefits (Grid with different card layouts) */}
      <section className="py-10 px-6 md:px-12 bg-[#F5F4F0]/40 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F15A24]">High-Tech Capabilities</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A2B48] tracking-tight">Features Configured for Speed</h2>
            <p className="text-[#1A2B48]/70 text-xs font-semibold">Every capability is optimized to drive digital transformation and financial scale.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 (Large Stat Accent) */}
            <div className="bg-white border border-[#EDEDE9] hover:border-[#F15A24]/25 rounded-2xl p-8 flex flex-col justify-between hover:bg-[#F5F4F0]/20 transition-all duration-300 relative group shadow-sm">
              <div>
                <div className="text-[8px] font-black uppercase text-[#1A2B48]/50 tracking-widest mb-6">INTEGRATION SUCCESS</div>
                <div className="text-5xl font-black text-[#F15A24] tracking-tight leading-none mb-6">100%</div>
                <h4 className="text-[#1A2B48] text-lg font-bold mb-3">{details.features[0]}</h4>
                <p className="text-[#1A2B48]/70 text-xs leading-relaxed font-medium">Fully certified operations and sandbox environments to guarantee frictionless, bug-free launches.</p>
              </div>
              <span className="block text-[9px] font-black text-[#F15A24] uppercase tracking-widest mt-8 flex items-center gap-1 group-hover:gap-2 transition-all">READ SPECS <ArrowUpRight className="w-3.5 h-3.5" /></span>
            </div>

            {/* Feature 2 (List-based layout) */}
            <div className="bg-gradient-to-br from-[#F15A24]/5 to-white border border-[#F15A24]/20 rounded-2xl p-8 hover:border-[#F15A24]/45 transition-all duration-300 shadow-sm">
              <div className="text-[8px] font-black uppercase text-[#F15A24] tracking-widest mb-6">CORE CAPABILITIES</div>
              <h4 className="text-[#1A2B48] text-lg font-bold mb-3">Enterprise Grade Operations</h4>
              <p className="text-[#1A2B48]/70 text-xs leading-relaxed font-medium mb-6">Includes institutional grade capabilities to safeguard customer operations:</p>
              <ul className="space-y-3">
                {[{ label: details.features[1] }, { label: details.features[2] }, { label: "24/7 Dedicated Support" }].map((val, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs text-[#1A2B48] font-bold">
                    <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0" />
                    {val.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Feature 3 (Metrics grid Accent) */}
            <div className="bg-white border border-[#EDEDE9] hover:border-[#F15A24]/25 rounded-2xl p-8 flex flex-col justify-between hover:bg-[#F5F4F0]/30 transition-all duration-300 relative group shadow-sm">
              <div>
                <div className="text-[8px] font-black uppercase text-[#1A2B48]/50 tracking-widest mb-6">SYSTEM METRIC</div>
                <div className="p-4 rounded-xl bg-[#F5F4F0] border border-[#EDEDE9] mb-6 flex justify-between items-center">
                  <div className="space-y-1">
                    <span className="text-[9px] text-[#1A2B48]/50 block uppercase font-bold">Avg Response</span>
                    <span className="text-lg font-bold text-[#1A2B48]">45ms</span>
                  </div>
                  <Activity className="w-6 h-6 text-[#F15A24]" />
                </div>
                <h4 className="text-[#1A2B48] text-lg font-bold mb-3">{details.features[3] || "Secured API Gateways"}</h4>
                <p className="text-[#1A2B48]/70 text-xs leading-relaxed font-medium">Equipped to sustain massive data calls with low network latency and resilient load balancing setups.</p>
              </div>
              <span className="block text-[9px] font-black text-[#F15A24] uppercase tracking-widest mt-8 flex items-center gap-1 group-hover:gap-2 transition-all">STABILITY DETAILS <ArrowUpRight className="w-3.5 h-3.5" /></span>
            </div>
          </div>
        </motion.div>
      </section >

      {/* 4. How It Works (Timeline with connecting line) */}
      < section className="py-10 px-6 md:px-12 relative z-10" >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 sticky top-28 space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F15A24]">Launch Timeline</span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#1A2B48] tracking-tight leading-tight">
                {details.timelineTitle || <>Integrate in <br /> simple steps.</>}
              </h2>
              <p className="text-[#1A2B48]/70 text-xs font-semibold leading-relaxed">
                {details.timelineSubtitle || "Connect our API endpoints to start processing active transactions immediately. Simple sandbox testing configurations let you validate before production launch."}
              </p>
            </div>

            <div className="lg:col-span-8 relative">
              {/* Connecting vertical line */}
              <div className="absolute top-4 bottom-4 left-6 lg:left-8 w-[2px] bg-gradient-to-b from-[#F15A24]/30 to-transparent"></div>

              <div className="space-y-12">
                {(details.timelineSteps || [
                  { num: "01", title: "API Sandbox Generation", desc: "Instantly create sandbox endpoints in the dashboard control panel. No upfront deposits required." },
                  { num: "02", title: "Endpoint Integration", desc: "Embed custom scripts or payment modules using a few lines of code snippets provided below." },
                  { num: "03", title: "SLA / Risk Configuration", desc: "Set compliance thresholds, volume triggers, and authorization profiles to match company policies." },
                  { num: "04", title: "Go Live & Scale Operations", desc: "Activate production keys and instantly route, settle, and track real-time transactions." }
                ]).map((step, idx) => (
                  <div key={idx} className="flex gap-6 lg:gap-8 items-start group">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white border-2 border-[#EDEDE9] flex items-center justify-center font-black text-xs lg:text-sm text-[#F15A24] shadow-md group-hover:border-[#F15A24] group-hover:scale-105 transition-all shrink-0">
                      {step.num}
                    </div>
                    <div className="space-y-1.5 pt-2">
                      <h4 className="text-[#1A2B48] text-base font-bold tracking-tight">{step.title}</h4>
                      <p className="text-[#1A2B48]/70 text-xs leading-relaxed font-semibold">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section >

      {/* 5. Supported Payment Methods (Fintech Carousel collage) */}
      < section className="py-10 px-6 md:px-12 bg-[#F5F4F0]/40 z-10 relative" >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto text-center"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F15A24] mb-4 block">Unified Infrastructure</span>
          <h2 className="text-3xl font-extrabold text-[#1A2B48] tracking-tight mb-4">{details.infraTitle || "Accept all primary payment channels"}</h2>
          <p className="text-[#1A2B48]/70 text-xs max-w-lg mx-auto font-semibold mb-12">{details.infraSubtitle || "Ensure high checkout rates by letting consumers pay through whatever platform they prefer."}</p>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {(details.infraItems || [
              { label: "UPI & Autopay", desc: "GPay, PhonePe, Paytm" },
              { label: "Credit Cards", desc: "Visa, Mastercard, Amex" },
              { label: "UPI Mandates", desc: "Recurring autopay" },
              { label: "NetBanking", desc: "75+ major banking nodes" },
              { label: "Corporate NetBanking", desc: "Auto clearing options" },
              { label: "International Rails", desc: "Multi currency conversions" }
            ]).map((p, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-white border border-[#EDEDE9] hover:border-[#F15A24]/30 hover:scale-[1.03] hover:shadow transition-all duration-300">
                <span className="text-[#1A2B48] font-bold text-xs uppercase block mb-1">{p.label}</span>
                <span className="text-[9px] text-[#1A2B48]/55 uppercase tracking-widest">{p.desc}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section >

      {/* 6. Security & Compliance Section (Interactive Cards) */}
      <section className="py-10 px-6 md:px-12 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F15A24]">Security & Compliance</span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#1A2B48] tracking-tight leading-tight">
                {details.securityTitle || "Secure compliance standards built to scale."}
              </h2>
              <p className="text-[#1A2B48]/70 text-xs font-semibold leading-relaxed">
                {details.securitySubtitle || "Security is built into our pipeline’s foundation. Gaurya Technologies complies with global transaction safety guidelines and features robust risk filters."}
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-6">
              {(details.securityCards || [
                { title: "PCI-DSS Level 1", desc: "Complies with payment card data transfer specifications" },
                { title: "SOC2 Type II Certified", desc: "Certified infrastructure hosting and server handling protocols" },
                { title: "End-to-End Cryptography", desc: "Protects sensitive request keys using SHA 256 mechanisms" }
              ]).map((s, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white border border-[#EDEDE9] hover:border-[#F15A24]/30 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-lg">
                  <ShieldCheck className="w-8 h-8 text-[#F15A24] mb-6" />
                  <div>
                    <h4 className="text-[#1A2B48] font-bold text-sm mb-2">{s.title}</h4>
                    <p className="text-[#1A2B48]/70 text-[10px] leading-relaxed font-semibold">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section >

      {/* 7. Industries We Serve (Grid with color borders) */}
      <section className="py-10 px-6 md:px-12 bg-[#F5F4F0]/40 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F15A24]">Empowered Sectors</span>
            <h2 className="text-3xl font-extrabold text-[#1A2B48] tracking-tight">{details.sectorsTitle || "Scale Industries Worldwide"}</h2>
            <p className="text-[#1A2B48]/80 text-xs font-semibold">{details.sectorsSubtitle || "Providing flexible integration flows tailored for standard business applications:"}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {(details.sectorsList || ["E-Commerce", "SaaS", "Healthcare", "Logistics", "EdTech", "Retail & OTT"]).map((i, idx) => {
              const colors = ["hover:border-[#1A2B48]", "hover:border-[#F15A24]"];
              const titleStr = typeof i === 'string' ? i : i.title || "";
              return (
                <div key={idx} className={`p-6 rounded-xl bg-white border border-[#EDEDE9] ${colors[idx % 2]} transition-all duration-300 text-center shadow-sm hover:shadow hover:scale-[1.03]`}>
                  <span className="text-[#1A2B48] font-bold text-xs uppercase block">{titleStr}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section >

      {/* 8. Interactive API Sandbox Section (Code block) */}
      < section className="py-10 px-6 md:px-12 relative z-10" >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto w-full"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F15A24]">Developer Sandbox</span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#1A2B48] tracking-tight">{details.sandbox?.title || "Built by developers, for developers"}</h2>
              <p className="text-slate-650 text-xs font-semibold leading-relaxed">
                {details.sandbox?.subtitle || "Connect seamlessly with standard SDK layers. Reusable components and API blueprints streamline deployment times."}
              </p>
              <ul className="space-y-3.5">
                {(details.sandbox?.bullets || ["Robust error handlers", "Rest Client support", "Copy-paste code blocks"]).map((val, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-xs font-bold text-[#1A2B48]">
                    <CheckCircle className="w-4.5 h-4.5 text-[#F15A24] shrink-0" />
                    {val}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Interactive Code Box */}
            <div className="lg:col-span-7 relative min-w-0 w-full overflow-hidden">
              <div className="absolute -inset-1 rounded-2xl bg-[#F15A24]/10 blur-lg"></div>
              <div className="relative bg-slate-950 rounded-2xl border border-white/10 shadow-2xl overflow-hidden w-full max-w-full">
                {/* Tabs */}
                <div className="flex flex-wrap justify-between items-center bg-slate-900 border-b border-white/5 px-3 py-2 md:px-4 md:py-3 gap-2">
                  <div className="flex gap-2">
                    {['curl', 'node', 'python'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setActiveTab(lang)}
                        className={`text-slate-400 hover:text-white px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-extrabold uppercase rounded transition-all select-none cursor-pointer ${activeTab === lang ? 'bg-slate-805 text-white font-bold' : ''}`}
                      >
                        {lang === 'node' ? 'Node.js' : lang === 'python' ? 'Python' : 'cURL'}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleCopyCode}
                    className="p-1 px-1.5 sm:p-1.5 rounded hover:bg-slate-850 text-slate-400 hover:text-white transition-colors cursor-pointer text-[11px] sm:text-xs font-extrabold flex items-center gap-1 sm:gap-1.5"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-450" />
                        <span className="text-emerald-450 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy snippet</span>
                      </>
                    )}
                  </button>
                </div>
                {/* Code viewport */}
                <pre className="p-6 text-[10px] md:text-xs font-mono text-orange-400 overflow-x-auto bg-slate-950/70 whitespace-pre leading-relaxed w-full max-w-full">
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </section >

      {/* 10. Pricing Section */}
      < section className="py-10 px-6 md:px-12 z-10 relative" >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-[#e95420] font-black text-xs uppercase tracking-[0.2em] mb-3 block">Flexible Cost Setup</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-955 tracking-tight">Flexible Scaling Options</h2>
            </div>

            <div className="bg-slate-100 border border-slate-200 p-1 rounded-xl flex items-center">
              <button
                onClick={() => setIsYearly(false)}
                className={`px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${!isYearly ? 'bg-[#e95420] text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all flex items-center gap-1.5 cursor-pointer ${isYearly ? 'bg-[#e95420] text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Annual <span className="text-[9px] bg-[#e95420] text-white px-1.5 py-0.5 rounded-full font-bold">-20%</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Standard Tier */}
            <div className="bg-white border border-[#EDEDE9] rounded-3xl p-8 hover:border-[#F15A24]/35 transition-all duration-350 flex flex-col justify-between shadow-sm hover:shadow-lg">
              <div>
                <span className="text-[#1A2B48] text-[10px] font-black uppercase tracking-[0.2em] block mb-4">Standard License</span>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl lg:text-5xl font-black text-[#1A2B48]">₹{isYearly ? details.priceYearly.toLocaleString('en-IN') : details.priceMonthly.toLocaleString('en-IN')}</span>
                  <span className="text-[#1A2B48]/60 font-extrabold">/mo</span>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed font-semibold mb-8">Ready to deploy. Includes standard API nodes and support lines.</p>
                <ul className="space-y-4 mb-8">
                  {details.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs text-slate-700 font-bold">
                      <CheckCircle className="w-5 h-5 text-[#F15A24] shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => setShowPurchaseForm(true)} className="w-full py-3.5 bg-[#F15A24] hover:bg-[#d84816] text-white rounded-xl font-black uppercase text-xs tracking-widest shadow-md shadow-orange-500/25 active:scale-98 transition-all duration-300 cursor-pointer">
                Select Standard
              </button>
            </div>

            {/* Enterprise Custom SLA Card */}
            <div className="bg-[#1A2B48] border border-[#1A2B48]/80 rounded-3xl p-8 hover:border-[#F15A24]/45 transition-all duration-300 flex flex-col justify-between relative overflow-hidden shadow-lg hover:shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,90,36,0.07),transparent)] pointer-events-none"></div>
              <div className="relative z-10">
                <span className="text-[#F15A24] text-[10px] font-black uppercase tracking-[0.2em] block mb-4">Dedicated Integration</span>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl lg:text-5xl font-black text-white">Custom SLA</span>
                </div>
                <p className="text-white/70 text-xs leading-relaxed font-semibold mb-8">Tailored for large billing networks. Dedicated nodes and priority support.</p>
                <ul className="space-y-4 mb-8">
                  {["Custom deployment environments", "Direct SLA agreements", "24/7 dedicated support team"].map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs text-white/90 font-bold">
                      <CheckCircle className="w-5 h-5 text-[#F15A24] shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => setShowForm(true)} className="w-full py-3.5 bg-white text-[#1A2B48] hover:bg-[#F5F4F0] rounded-xl font-black uppercase text-xs tracking-widest active:scale-98 transition-all duration-300 relative z-10 cursor-pointer">
                Contact Sales
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Modern Modals via Portal */}
      {
        showForm && typeof document !== 'undefined' && createPortal(
          <div className="fixed inset-0 z-[10000] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-[#1A2B48]/85 backdrop-blur-md" onClick={() => setShowForm(false)}></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] w-full max-w-xl relative z-10 p-10 lg:p-12 shadow-[0_50px_100px_rgba(26,43,72,0.25)] border border-[#EDEDE9] text-[#1A2B48]"
            >
              <button onClick={() => setShowForm(false)} className="absolute top-8 right-8 text-[#1A2B48]/60 hover:text-[#1A2B48] transition-colors cursor-pointer animate-none shadow-none">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="mb-10">
                <h3 className="text-3xl font-black text-[#1A2B48] mb-3 tracking-tight">Enterprise Request</h3>
                <p className="text-[#1A2B48]/65 font-medium text-sm">Design custom SLA and dedicated nodes for <span className="text-[#F15A24] font-extrabold">{details.title}</span>.</p>
              </div>

              <form className="space-y-5" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full px-6 py-4 bg-[#F5F4F0] border border-[#EDEDE9] rounded-2xl focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-sm text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                  <input type="text" placeholder="Last Name" className="w-full px-6 py-4 bg-[#F5F4F0] border border-[#EDEDE9] rounded-2xl focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-sm text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                </div>
                <input type="email" placeholder="Work Email" className="w-full px-6 py-4 bg-[#F5F4F0] border border-[#EDEDE9] rounded-2xl focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-sm text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                <textarea placeholder="Write detail specs on your scale requirements..." rows="3" className="w-full px-6 py-4 bg-[#F5F4F0] border border-[#EDEDE9] rounded-2xl focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-sm text-[#1A2B48] placeholder-[#1A2B48]/45 resize-none" required></textarea>
                <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-[#F15A24] hover:bg-[#d84816] text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-orange-500/25 hover:scale-[1.01] transition-all disabled:opacity-50 cursor-pointer">{isSubmitting ? 'Sending Spec...' : 'Submit SLA Inquiry'}</button>
              </form>
            </motion.div>
          </div>,
          document.body
        )
      }

      {/* Checkout Modal */}
      {
        showPurchaseForm && typeof document !== 'undefined' && createPortal(
          <div className="fixed inset-0 z-[10000] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-[#1A2B48]/80 backdrop-blur-md" onClick={() => setShowPurchaseForm(false)}></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl relative z-10 p-8 lg:p-12 shadow-[0_50px_100px_rgba(26,43,72,0.25)] border border-[#EDEDE9] text-[#1A2B48]"
            >
              <button onClick={() => setShowPurchaseForm(false)} className="absolute top-8 right-8 text-[#1A2B48]/60 hover:text-[#1A2B48] transition-colors cursor-pointer-none shadow-none">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid lg:grid-cols-5 gap-8 items-start">
                <div className="lg:col-span-3">
                  <div className="mb-6">
                    <span className="text-[#F15A24] font-black text-[9px] uppercase tracking-widest block mb-1">Gaurya Secure Checkout</span>
                    <h3 className="text-2xl lg:text-3xl font-black text-[#1A2B48] tracking-tight mb-2">Finalize Module Activation</h3>
                    <p className="text-slate-500 font-medium text-xs">Subscribing to {details.title} Standard License.</p>
                  </div>

                  <form className="space-y-4" onSubmit={handleFormSubmit}>
                    <input type="text" placeholder="Company Legal Name" className="w-full px-5 py-3.5 bg-[#F5F4F0] border border-[#EDEDE9] rounded-xl focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-xs text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                    <div className="space-y-3">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#1A2B48]/60 ml-2">Choose Payment Method</label>
                      <div className="space-y-2">
                        {/* Card Option */}
                        <div
                          onClick={() => setPaymentMethod('card')}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-[#F15A24] bg-[#F15A24]/5' : 'border-[#EDEDE9] hover:border-[#1A2B48]/15 bg-[#F5F4F0]/30'}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#1A2B48] text-[13px]">Credit / Debit Card</span>
                            <div className={`w-3.5 h-3.5 rounded-full border-2 ${paymentMethod === 'card' ? 'border-[#F15A24] bg-[#F15A24]' : 'border-[#EDEDE9]'}`}></div>
                          </div>
                          {paymentMethod === 'card' && (
                            <div className="space-y-2 mt-3 animate-in fade-in slide-in-from-top-1 duration-200">
                              <input type="text" placeholder="Card Number" className="w-full px-4 py-2.5 bg-[#F5F4F0] border border-[#EDEDE9] rounded-lg focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-[10px] text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                              <div className="grid grid-cols-2 gap-2">
                                <input type="text" placeholder="Expiry (MM/YY)" className="w-full px-4 py-2.5 bg-[#F5F4F0] border border-[#EDEDE9] rounded-lg focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-[10px] text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                                <input type="password" placeholder="CVV" className="w-full px-4 py-2.5 bg-[#F5F4F0] border border-[#EDEDE9] rounded-lg focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-[10px] text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* UPI Option */}
                        <div
                          onClick={() => setPaymentMethod('upi')}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-[#F15A24] bg-[#F15A24]/5' : 'border-[#EDEDE9] hover:border-[#1A2B48]/15 bg-[#F5F4F0]/30'}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#1A2B48] text-[13px]">UPI / Instant Billing</span>
                            <div className={`w-3.5 h-3.5 rounded-full border-2 ${paymentMethod === 'upi' ? 'border-[#F15A24] bg-[#F15A24]' : 'border-[#EDEDE9]'}`}></div>
                          </div>
                          {paymentMethod === 'upi' && (
                            <div className="space-y-2 mt-3 animate-in fade-in slide-in-from-top-1 duration-200">
                              <input type="tel" placeholder="Assigned phone number" className="w-full px-4 py-2.5 bg-[#F5F4F0] border border-[#EDEDE9] rounded-lg focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-[10px] text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                              <input type="text" placeholder="UPI ID (VPA, e.g. company@ybl)" className="w-full px-4 py-2.5 bg-[#F5F4F0] border border-[#EDEDE9] rounded-lg focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-[10px] text-[#1A2B48] placeholder-[#1A2B48]/45" required />
                            </div>
                          )}
                        </div>

                        {/* Net Banking Option */}
                        <div
                          onClick={() => setPaymentMethod('netbanking')}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${paymentMethod === 'netbanking' ? 'border-[#F15A24] bg-[#F15A24]/5' : 'border-[#EDEDE9] hover:border-[#1A2B48]/15 bg-[#F5F4F0]/30'}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#1A2B48] text-[13px]">Net Banking</span>
                            <div className={`w-3.5 h-3.5 rounded-full border-2 ${paymentMethod === 'netbanking' ? 'border-[#F15A24] bg-[#F15A24]' : 'border-[#EDEDE9]'}`}></div>
                          </div>
                          {paymentMethod === 'netbanking' && (
                            <div className="mt-3 animate-in fade-in slide-in-from-top-1 duration-200">
                              <select className="w-full px-4 py-2.5 bg-[#F5F4F0] border border-[#EDEDE9] rounded-lg focus:outline-none focus:border-[#F15A24] focus:bg-white transition-all font-bold text-[10px] text-[#1A2B48]" required>
                                <option value="">Select Authorized Bank</option>
                                <option value="sbi">State Bank of India</option>
                                <option value="hdfc">HDFC Bank Ltd</option>
                                <option value="icici">ICICI Bank Ltd</option>
                                <option value="axis">Axis Bank Ltd</option>
                              </select>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button type="submit" disabled={isSubmitting} className="w-full py-4.5 bg-[#F15A24] text-white rounded-xl font-bold uppercase text-[10px] tracking-widest shadow-xl shadow-orange-500/20 hover:bg-[#d84816] transition-all disabled:opacity-50 cursor-pointer">
                      {isSubmitting ? 'Verifying transaction...' : 'Complete Module Activation'}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-2 bg-[#F5F4F0] border border-[#EDEDE9] rounded-[2rem] p-6 space-y-6">
                  <div>
                    <h4 className="font-black text-[#1A2B48] uppercase text-[10px] tracking-[0.2em] mb-4 border-b border-[#EDEDE9] pb-2">Activation Summary</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between font-extrabold text-[#1A2B48]">
                        <span className="text-xs">{details.title} App</span>
                        <span className="text-xs">₹{isYearly ? details.priceYearly.toLocaleString('en-IN') : details.priceMonthly.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-[#1A2B48]/60 font-medium">
                        <span>Cycle Period</span>
                        <span className="capitalize">{isYearly ? 'Annual Billing' : 'Monthly Billing'}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-[#1A2B48]/60 font-medium">
                        <span>API Gateway Node</span>
                        <span>Production VPS</span>
                      </div>
                      <div className="pt-3 mt-3 border-t border-[#EDEDE9] flex justify-between items-center">
                        <span className="font-black text-[#1A2B48] text-xs">Total settled due</span>
                        <span className="text-xl font-black text-[#1A2B48]">₹{isYearly ? details.priceYearly.toLocaleString('en-IN') : details.priceMonthly.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#EDEDE9]/40 border border-[#EDEDE9] rounded-2xl p-4 flex flex-col items-center text-center space-y-2">
                    <div className="w-8 h-8 rounded-full bg-[#F15A24]/10 border border-[#F15A24]/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-[#F15A24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div className="text-[9px] font-black text-[#1A2B48] uppercase tracking-wider">Secured Server Encryption</div>
                    <p className="text-[10px] text-[#1A2B48]/70 font-medium leading-normal">Your connection is protected using standard SHA 256-bit encryption pipelines.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>,
          document.body
        )
      }
    </div >
  )
}

export default ServiceDetail

