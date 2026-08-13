import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, Minus, Search, Clock, Package, Truck, Zap } from 'lucide-react';
import SEOMeta from '../../seomanagement/SEOMeta';

// ─── FAQ Data ────────────────────────────────────────────────────────────────
const FAQ_CATEGORIES = [
    { id: 'all', label: 'ALL QUESTIONS' },
    { id: 'services', label: 'SERVICES' },
    { id: 'onboarding', label: 'ONBOARDING' },
    { id: 'security', label: 'SECURITY' },
    { id: 'customization', label: 'CUSTOMIZATION' },
    { id: 'pricing', label: 'PRICING' },
];

const FAQ_ITEMS = [
    {
        id: 1,
        category: 'services',
        question: 'What fintech services does Gaurya Technologies provide?',
        answer:
            'Gaurya Technologies specializes in dynamic fintech products and services, including Aadhaar Enabled Payment Systems (AEPS), Domestic Money Transfer (DMT), Bharat Bill Payment System (BBPS), and secure e-commerce Payment Gateways.',
    },
    {
        id: 2,
        category: 'onboarding',
        question: 'What is the onboarding setup or API usage requirement?',
        answer:
            'Gaurya Technologies does not charge minimum transaction quotas. You can integrate our sandbox APIs for testing. Production deployment requires basic KYC compliance verification and a custom setup package based on your usage tier.',
    },
    {
        id: 3,
        category: 'customization',
        question: 'Can I get payment services in custom formats?',
        answer:
            'Yes! We offer extensive custom API integrations and white-label fintech portals. Our development team builds backend adapters, webhook queues, and database caches tailored to your specific application ecosystem.',
    },
    {
        id: 4,
        category: 'delivery', // mapped but falls under general delivery setup
        question: 'How long does production deployment take? Do you supply PAN India?',
        answer:
            'Standard integration of our API sandbox is instant. Moving a client to production with active merchant credentials typically completed within 3 business days. All our systems are operational PAN India.',
    },
    {
        id: 5,
        category: 'pricing',
        question: 'What are your prices? Do you offer discount scales?',
        answer:
            'Our service fees operate on volume-based tiers; the higher the daily processing volume, the lower the transactional percentage rate. Contact our corporate support team to obtain a custom pricing index.',
    },
    {
        id: 6,
        category: 'security',
        question: 'What security standards protect your fintech services?',
        answer:
            'We employ high-end data encryption algorithms (AES-256 and TLS 1.3), complete database isolation schemas, and multi-factor validation rails. All services operate under strict sandbox isolation rules compliant with NPCI regulations.',
    },
    {
        id: 7,
        category: 'onboarding',
        question: 'How do I request an integration sandbox key?',
        answer:
            'You can register on our developer console or send a message directly to our sales desk. We will issue sandboxed API credentials and software starter kits to your email within 24 hours.',
    },
    {
        id: 8,
        category: 'security',
        question: 'Are your fintech services legally compliant and certified?',
        answer:
            'Yes, Gaurya Technologies is a fully registered legal entity, SOC2 certified, and compliant with all NPCI, UIDAI, and GST regulatory frameworks. We maintain standard database audit trails for accounting and taxation records.',
    },
    {
        id: 9,
        category: 'services',
        question: 'What is your transaction processing capacity?',
        answer:
            'Our cloud infrastructure scales dynamically using distributed telemetry trackers, supporting a daily transaction volume exceeding 5,000,000+ API requests with an average response time of under 95ms.',
    },
    {
        id: 10,
        category: 'customization',
        question: 'Can you customize high-security transaction layers?',
        answer:
            'Absolutely! We offer custom-shielded merchant gateways, risk-scoring plugins, automated compliance builders, and dedicated cloud instances for large-scale enterprise users.',
    },
];

// ─── Quick Facts Data ─────────────────────────────────────────────────────────
const QUICK_FACTS = [
    {
        icon: Clock,
        value: '24 HRS',
        label: 'RESPONSE TIME',
        color: '#EE3124',
        bg: '#FFF3F2',
    },
    {
        icon: Package, // Keep package icon, represent fast API packs
        value: '95 MS',
        label: 'API LATENCY',
        color: '#E67E22',
        bg: '#FFF8F0',
    },
    {
        icon: Truck, // Keep truck, represent route latency
        value: '1-3 DAYS',
        label: 'PROD GO-LIVE',
        color: '#D4590A',
        bg: '#FFF5ED',
    },
    {
        icon: Zap,
        value: '5M+',
        label: 'REQUIRED REQS/DAY',
        color: '#8B6914',
        bg: '#FFFBF0',
    },
];

// ─── FAQ Item Component ───────────────────────────────────────────────────────
const FAQItem = ({ item, isOpen, onToggle }) => {
    return (
        <div
            className="border-b border-gray-200 last:border-b-0"
            style={{ borderColor: '#E8E0D4' }}
        >
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between py-4 px-0 text-left group"
            >
                <span
                    style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        fontSize: '13.5px',
                        color: '#1A2A1F',
                        lineHeight: 1.45,
                        letterSpacing: '-0.01em',
                    }}
                >
                    {item.question}
                </span>
                <div
                    className="ml-4 shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300"
                    style={{
                        borderColor: isOpen ? '#EE3124' : '#C8C0B4',
                        backgroundColor: isOpen ? '#EE3124' : 'transparent',
                    }}
                >
                    {isOpen ? (
                        <Minus className="w-3 h-3 text-white" />
                    ) : (
                        <Plus
                            className="w-3 h-3"
                            style={{ color: '#8B7355' }}
                        />
                    )}
                </div>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                    >
                        <p
                            className="pb-4"
                            style={{
                                fontFamily: "'Montserrat', sans-serif",
                                fontWeight: 400,
                                fontSize: '13px',
                                color: '#5A6B5C',
                                lineHeight: 1.7,
                                letterSpacing: '0.01em',
                            }}
                        >
                            {item.answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// ─── Main FAQ Component ───────────────────────────────────────────────────────
const FAQ = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [openId, setOpenId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = FAQ_ITEMS.filter((item) => {
        const matchCat =
            activeCategory === 'all' || item.category === activeCategory;
        const q = searchQuery.toLowerCase().trim();
        const matchSearch =
            !q ||
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q);
        return matchCat && matchSearch;
    });

    const handleToggle = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <div
            className="min-h-screen header-clearance pb-20"
            style={{ backgroundColor: '#F2EBE0', fontFamily: "'Montserrat', sans-serif" }}
        >
            <SEOMeta
                title="Frequently Asked Questions | Gaurya Technologies Help"
                description="Get clear answers on AePS onboarding, DMT settlement, NBFC software costs, API sandbox access, security protocols, and refund procedures from Gaurya Technologies."
                keywords="AePS FAQ India, DMT API questions, NBFC system help, SaaS fintech portal questions, payment gateway onboarding India, Gaurya Technologies support FAQ, B2B API setup help"
                ogTitle="Frequently Asked Questions | Gaurya Technologies Help Centre"
                ogDescription="Answers on AePS, DMT, BBPS, SaaS portal setup, KYC workflows, pricing, and refund policies — directly from the Gaurya Technologies support team."
                schema={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": FAQ_ITEMS.map(f => ({
                        "@type": "Question",
                        "name": f.question,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": f.answer
                        }
                    }))
                }}
            />
            {/* ── Hero / Header ── */}
            <div className="max-w-6xl mx-auto px-6 md:px-10 pt-10 pb-6">
                {/* Badge */}
                <div className="flex items-center gap-2 mb-4">
                    <span
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            border: '1.5px solid #EE3124',
                            borderRadius: '999px',
                            padding: '4px 14px',
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 700,
                            fontSize: '10px',
                            letterSpacing: '0.08em',
                            color: '#EE3124',
                            textTransform: 'uppercase',
                        }}
                    >
                        <span
                            style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                backgroundColor: '#EE3124',
                                display: 'inline-block',
                            }}
                        />
                        HAVE QUESTIONS?
                    </span>
                </div>

                {/* Heading */}
                <div className="mb-3">
                    <h1
                        style={{
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 900,
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1,
                            color: '#0F1F14',
                            textTransform: 'uppercase',
                            marginBottom: '4px',
                        }}
                    >
                        FREQUENTLY ASKED
                    </h1>
                    <h1
                        style={{
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 900,
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1,
                            color: '#EE3124',
                            textTransform: 'uppercase',
                        }}
                    >
                        QUESTIONS
                    </h1>
                </div>

                {/* Subtitle */}
                <p
                    style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                        fontSize: '12.5px',
                        color: '#7A6B5C',
                        maxWidth: '380px',
                        lineHeight: 1.6,
                        marginBottom: '0',
                    }}
                >
                    Everything you need to know about our services, onboarding, security, and customization.
                </p>
            </div>

            {/* ── Search + Tabs Row ── */}
            <div className="max-w-6xl mx-auto px-6 md:px-10 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                    {FAQ_CATEGORIES.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => {
                                    setActiveCategory(cat.id);
                                    setOpenId(null);
                                }}
                                style={{
                                    fontFamily: "'Montserrat', sans-serif",
                                    fontWeight: 700,
                                    fontSize: '10.5px',
                                    letterSpacing: '0.07em',
                                    padding: isActive ? '6px 18px' : '6px 14px',
                                    borderRadius: '999px',
                                    border: isActive ? 'none' : '1.5px solid #D4C8B8',
                                    backgroundColor: isActive ? '#EE3124' : 'transparent',
                                    color: isActive ? '#fff' : '#6B5B4A',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    textTransform: 'uppercase',
                                }}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>

                {/* Search Box */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: '#fff',
                        border: '1.5px solid #E0D8CE',
                        borderRadius: '999px',
                        padding: '7px 16px',
                        minWidth: '200px',
                    }}
                >
                    <Search className="w-3.5 h-3.5" style={{ color: '#B0A090', flexShrink: 0 }} />
                    <input
                        type="text"
                        placeholder="Search questions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            border: 'none',
                            outline: 'none',
                            background: 'transparent',
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 500,
                            fontSize: '12px',
                            color: '#3D2E20',
                            width: '100%',
                        }}
                    />
                </div>
            </div>

            {/* ── Main Content: FAQ + Sidebar ── */}
            <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-6 items-start">
                {/* FAQ Accordion Card */}
                <div
                    className="flex-1"
                    style={{
                        backgroundColor: '#fff',
                        borderRadius: '18px',
                        padding: '8px 24px 16px',
                        boxShadow: '0 2px 20px rgba(120,90,60,0.08)',
                    }}
                >
                    {filtered.length === 0 ? (
                        <div className="py-16 text-center">
                            <p
                                style={{
                                    fontFamily: "'Montserrat', sans-serif",
                                    fontWeight: 600,
                                    color: '#B0A090',
                                    fontSize: '14px',
                                }}
                            >
                                No questions found.
                            </p>
                        </div>
                    ) : (
                        filtered.map((item) => (
                            <FAQItem
                                key={item.id}
                                item={item}
                                isOpen={openId === item.id}
                                onToggle={() => handleToggle(item.id)}
                            />
                        ))
                    )}
                </div>

                {/* Right Sidebar */}
                <div className="w-full lg:w-[260px] flex flex-col gap-5 shrink-0">
                    {/* Quick Facts Card */}
                    <div
                        style={{
                            backgroundColor: '#fff',
                            borderRadius: '18px',
                            padding: '20px 20px 16px',
                            boxShadow: '0 2px 20px rgba(120,90,60,0.08)',
                        }}
                    >
                        <p
                            style={{
                                fontFamily: "'Montserrat', sans-serif",
                                fontWeight: 700,
                                fontSize: '9.5px',
                                letterSpacing: '0.12em',
                                color: '#B0A090',
                                textTransform: 'uppercase',
                                marginBottom: '16px',
                            }}
                        >
                            QUICK FACTS
                        </p>

                        <div className="flex flex-col gap-4">
                            {QUICK_FACTS.map((fact, i) => {
                                const Icon = fact.icon;
                                return (
                                    <div key={i} className="flex items-center gap-3">
                                        <div
                                            style={{
                                                width: '36px',
                                                height: '36px',
                                                borderRadius: '10px',
                                                backgroundColor: fact.bg,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0,
                                            }}
                                        >
                                            <Icon className="w-4 h-4" style={{ color: fact.color }} />
                                        </div>
                                        <div>
                                            <p
                                                style={{
                                                    fontFamily: "'Montserrat', sans-serif",
                                                    fontWeight: 800,
                                                    fontSize: '16px',
                                                    color: fact.color,
                                                    lineHeight: 1.1,
                                                    letterSpacing: '-0.01em',
                                                }}
                                            >
                                                {fact.value}
                                            </p>
                                            <p
                                                style={{
                                                    fontFamily: "'Montserrat', sans-serif",
                                                    fontWeight: 600,
                                                    fontSize: '9px',
                                                    letterSpacing: '0.1em',
                                                    color: '#9A8B7A',
                                                    textTransform: 'uppercase',
                                                }}
                                            >
                                                {fact.label}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Still Have Questions Card */}
                    <div
                        style={{
                            backgroundColor: '#FAE8DC',
                            borderRadius: '18px',
                            padding: '20px',
                            boxShadow: '0 2px 20px rgba(120,90,60,0.06)',
                        }}
                    >
                        {/* Duck Icon */}
                        <div className="mb-3">
                            <div
                                style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '10px',
                                    backgroundColor: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '18px',
                                }}
                            >
                                🦆
                            </div>
                        </div>

                        <h3
                            style={{
                                fontFamily: "'Montserrat', sans-serif",
                                fontWeight: 800,
                                fontSize: '14px',
                                color: '#2A1A10',
                                marginBottom: '6px',
                                letterSpacing: '-0.01em',
                            }}
                        >
                            Still have questions?
                        </h3>
                        <p
                            style={{
                                fontFamily: "'Montserrat', sans-serif",
                                fontWeight: 400,
                                fontSize: '11.5px',
                                color: '#7A5C4A',
                                lineHeight: 1.55,
                                marginBottom: '14px',
                            }}
                        >
                            Our team is ready to help. Send us your query and we'll respond within 24 hours with the right answer.
                        </p>

                        <Link
                            to="/contact-us"
                            style={{
                                display: 'block',
                                textAlign: 'center',
                                backgroundColor: '#EE3124',
                                color: '#fff',
                                fontFamily: "'Montserrat', sans-serif",
                                fontWeight: 800,
                                fontSize: '11px',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                padding: '10px 16px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                transition: 'opacity 0.2s',
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
                            onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
                        >
                            SEND A MESSAGE →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQ;

