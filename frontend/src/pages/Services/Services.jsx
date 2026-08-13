import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEOMeta from '../../seomanagement/SEOMeta';
import {
  SERVICE_CATEGORIES,
  INDUSTRIES_WE_EMPOWER,
  WHY_CHOOSE_GAURYA
} from '../../data/servicesData';
import {
  CreditCard,
  Layers,
  Send,
  QrCode,
  Users,
  Code,
  Landmark,
  ShieldCheck,
  Zap,
  Banknote,
  Shield,
  Smartphone,
  Grid,
  UserCheck,
  Briefcase,
  Award,
  ShoppingCart,
  Utensils,
  Cross,
  Activity,
  GraduationCap,
  Box,
  Cpu,
  Truck,
  Home,
  FileText,
  Building2,
  Plane,
  ShoppingBag,
  PieChart,
  Navigation,
  Wrench,
  GitPullRequest,
  BookOpen,
  Code2,
  Globe,
  Layout,
  Cloud,
  CloudLightning,
  Share2,
  Sparkles,
  Palette,
  BarChart3,
  Settings,
  Terminal,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Check
} from 'lucide-react';

const iconMap = {
  CreditCard: CreditCard,
  Layers: Layers,
  Send: Send,
  QrCode: QrCode,
  Users: Users,
  Code: Code,
  Landmark: Landmark,
  ShieldCheck: ShieldCheck,
  Zap: Zap,
  Banknote: Banknote,
  Shield: Shield,
  Smartphone: Smartphone,
  Grid: Grid,
  UserCheck: UserCheck,
  Briefcase: Briefcase,
  Award: Award,
  ShoppingCart: ShoppingCart,
  Utensils: Utensils,
  Cross: Cross,
  Activity: Activity,
  GraduationCap: GraduationCap,
  Box: Box,
  Cpu: Cpu,
  Truck: Truck,
  Home: Home,
  FileText: FileText,
  Building2: Building2,
  Plane: Plane,
  ShoppingBag: ShoppingBag,
  PieChart: PieChart,
  Navigation: Navigation,
  Wrench: Wrench,
  GitPullRequest: GitPullRequest,
  BookOpen: BookOpen,
  Code2: Code2,
  Globe: Globe,
  Layout: Layout,
  Cloud: Cloud,
  CloudLightning: CloudLightning,
  Share2: Share2,
  Sparkles: Sparkles,
  Palette: Palette,
  BarChart3: BarChart3,
  Settings: Settings,
  Terminal: Terminal
};

const Services = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Flatten all services with their parent category metadata
  const allServices = useMemo(() => {
    let result = [];
    SERVICE_CATEGORIES.forEach(cat => {
      cat.items.forEach(item => {
        result.push({
          ...item,
          categoryId: cat.id,
          categoryTitle: cat.title,
          categoryBadge: cat.badge
        });
      });
    });
    return result;
  }, []);

  // Filter services based on active tab
  const filteredServices = useMemo(() => {
    return allServices.filter(service => {
      return activeTab === 'all' || service.categoryId === activeTab;
    });
  }, [allServices, activeTab]);

  const renderIcon = (iconName) => {
    const IconComponent = iconMap[iconName] || Sparkles;
    return <IconComponent className="w-6 h-6 text-[#e95420] group-hover:text-white transition-colors duration-300" />;
  };

  return (
    <div className="min-h-screen bg-white header-clearance pb-24 font-sans">
      <SEOMeta
        title="B2B FinTech & API Ecosystem Services | Gaurya Technologies"
        description="Browse Gaurya Technologies' 45+ B2B services: AePS portals, DMT systems, NBFC software, ERP, CRM, restaurant POS, e-commerce, mobile apps, and API integrations."
        keywords="fintech services India, AePS portal provider, DMT API services, NBFC software India, ERP CRM software, payment gateway provider, mobile app development India, custom SaaS development, restaurant POS software, B2B recharge platform India"
        ogTitle="B2B FinTech & Enterprise Software Services | Gaurya Technologies"
        ogDescription="45+ solutions under one roof — payment gateways, biometric portals, ERP systems, restaurant POS, travel portals, and full-stack custom development."
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "FinTech & Enterprise Software Services",
          "description": "Payment gateway, AePS portal, DMT system, NBFC software, ERP, CRM, POS, and custom software solutions.",
          "provider": {
            "@type": "Organization",
            "name": "Gaurya Technologies",
            "url": "https://gauryatechnologies.com"
          },
          "areaServed": "India"
        }}
      />
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 py-16 md:py-30 overflow-hidden border-t-4 border-[#e95420]">
        {/* Full-width Background Image */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072"
            className="w-full h-full object-cover opacity-60"
            alt="Futuristic Tech Network"
          />
          {/* Dark Navy overlay for optimal readability */}
          <div className="absolute inset-0 bg-[#0b1a30]/90 backdrop-blur-[0.5px]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center flex flex-col items-center justify-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[1.05] tracking-tight"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            <span className="text-white">PREMIUM </span>
            <span className="text-[#e95420]">FINTECH</span>
            <br />
            <span className="text-[#e95420]">ENTERPRISE </span>
            <span className="text-white">SOLUTIONS</span>
          </motion.h1>

          {/* Horizontal Accent Line Divider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 }}
            className="w-20 h-1 bg-[#e95420] rounded-full mx-auto"
          />

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="max-w-2xl mx-auto font-montserrat"
          >
            <p className="text-sm md:text-base text-gray-300 leading-relaxed font-semibold text-slate-200">
              Provider of advanced <strong className="text-white font-bold">FinTech Infrastructure</strong>, secure <strong className="text-white font-bold">Payment Gateways</strong>, and <strong className="text-white font-bold">Enterprise Custom Software</strong>. Delivering high-performance digital solutions to optimize transaction security and streamline operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs & Explorer Grid */}
      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto">

        {/* Category Tabs */}
        <div className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-1.5 md:gap-2 mb-10 overflow-x-auto pb-4 md:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-2 rounded-xl font-extrabold text-[10px] md:text-[11px] uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === 'all'
              ? 'bg-[#e95420] text-white shadow-lg shadow-[#e95420]/20 scale-105'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            All Solutions ({allServices.length})
          </button>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3.5 py-2 rounded-xl font-extrabold text-[10px] md:text-[11px] uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === cat.id
                ? 'bg-[#e95420] text-white shadow-lg shadow-[#e95420]/20 scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {cat.title} ({cat.items.length})
            </button>
          ))}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <h2 className="text-xl font-black text-black">
            {activeTab === 'all' ? 'All Enterprise & FinTech Solutions' : SERVICE_CATEGORIES.find(c => c.id === activeTab)?.title}
          </h2>
          <span className="text-xs font-bold text-gray-500">
            Showing {filteredServices.length} {filteredServices.length === 1 ? 'solution' : 'solutions'}
          </span>
        </div>

        {/* Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 6) * 0.05 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group block h-full p-7 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#e95420]/35 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-3.5 rounded-2xl bg-[#e95420]/5 group-hover:bg-[#e95420] group-hover:text-white transition-colors duration-300 shadow-inner">
                        {renderIcon(service.icon)}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 group-hover:bg-[#e95420]/10 group-hover:text-[#e95420] transition-colors">
                        {service.categoryBadge}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-black mb-2 leading-snug">
                      {service.name}
                    </h3>

                    <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-black">
                    <span>Explore Solution</span>
                    <ArrowRight className="w-4 h-4 text-[#e95420] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-black">No matching solutions found</h3>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              Try selecting a different category tab above.
            </p>
            <button
              onClick={() => { setActiveTab('all'); }}
              className="px-5 py-2.5 bg-[#e95420] text-white text-xs font-bold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>






    </div>
  );
};

export default Services;

