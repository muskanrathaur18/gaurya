import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './config/db.js';
import apiRoutes from './routes/api.js';

// Import Models for Sync and Seeding
import Blog from './models/Blog.js';
import Partner from './models/Partner.js';
import Footer from './models/Footer.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main Dynamic Routes
app.use('/api', apiRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// Database Sync and Seeding
const seedDatabase = async () => {
    try {
        // 1. Seed Footer if empty
        const footerCount = await Footer.count();
        if (footerCount === 0) {
            await Footer.create({
                primaryPhone: '+91 7703977691',
                landlinePhone: '011-43216115',
                primaryEmail: 'info@gauryatechnologies.com',
                salesEmail: 'sales@gauryatechnologies.com',
                address: 'Plot No. C-37, Sainik Nagar Uttam Nagar, New Delhi, Pin- 110059',
                offices: [
                    { label: 'CORPORATE OFFICE', value: 'Plot No. C-37, Sainik Nagar Uttam Nagar, New Delhi, Pin- 110059' },
                    { label: 'REGIONAL OFFICE', value: 'Cabin 3, No. 502, Corp Arena, Piramal Nagar, Goregaon West, Mumbai - 400104, Maharashtra' },
                    { label: 'REGIONAL OFFICE', value: 'House No. 1770/A, St. No. 6/7, Suraj Nagar Tedi Road, New Shimlapuri, Ludhiana (Pb.) - 141003' }
                ],
                phones: [
                    { label: 'Mobile', value: '+91 7703977691' },
                    { label: 'Landline', value: '011-43216115' }
                ],
                facebookUrl: 'https://www.facebook.com/share/1CrxM8S1fc/?mibextid=wwXIfr',
                instagramUrl: 'https://www.instagram.com/gauryatechnologiespvtltd',
                linkedinUrl: 'https://www.linkedin.com/company/gaurya-technologies-pvt-ltd/',
                description: 'Gaurya Technologies Private Limited is a leading digital and financial service provider in India. Since 2026, we have enabled fintech innovations and white-labeled gateway architectures.',
                copyright: '© 2026 Gaurya Technologies Private Limited. All Rights Reserved.'
            });
            console.log('Seeded Footer configuration successfully.');
        }

        // 2. Seed Partners if empty
        const partnerCount = await Partner.count();
        if (partnerCount === 0) {
            const defaultPartners = [
                {
                    name: "PhonePe",
                    sector: "UPI & DIGITAL PAYMENTS",
                    desc: "Leading UPI & Digital payment platform for merchants",
                    logo: "/assets/phonepe-logo.png",
                    link: "https://www.phonepe.com"
                },
                {
                    name: "Cashfree",
                    sector: "PAYMENT GATEWAY & PAYOUTS",
                    desc: "Payment Gateway & Payouts processing suite",
                    logo: "/assets/cashfree-logo.png",
                    link: "https://www.cashfree.com"
                },
                {
                    name: "Razorpay",
                    sector: "UNIFIED PAYMENT SERVICES",
                    desc: "Unified Payment Services & billing solutions",
                    logo: "/assets/razorpay.jpg",
                    link: "https://razorpay.com"
                },
                {
                    name: "Jio",
                    sector: "DIGITAL ECOSYSTEM",
                    desc: "India's Digital Ecosystem",
                    logo: "/assets/jio.svg",
                    link: "https://www.jio.com"
                }
            ];
            await Partner.bulkCreate(defaultPartners);
            console.log('Seeded Partners list successfully.');
        }

        // 3. Seed Blogs if empty
        const blogCount = await Blog.count();
        if (blogCount === 0) {
            const defaultBlogs = [
                {
                    slug: 'gaurya-technologies-launches-new-aeps-2-0-with-advanced-security',
                    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
                    title: 'Gaurya Technologies Launches New AEPS 2.0 with Advanced Security',
                    desc: 'An in-depth analysis of our next-generation biometric withdrawal technology and micro-banking infrastructure designed to secure rural retail centers.',
                    category: 'Service Launch',
                    date: 'July 10, 2026',
                    author: 'Gaurya Dev Team',
                    subheading: 'Revolutionizing Micro-Banking with Advanced Biometrics',
                    paragraphs: [
                        'Gaurya Technologies has offically rolled out its highly anticipated AEPS 2.0 (Aadhaar Enabled Payment System) platform. This framework introduces a massive leap forward in rural digital banking. By incorporating state-of-the-art dual-factor iris and fingerprint verification, Gaurya AEPS 2.0 reduces authentication failure rates by 35% compared to legacy setups.',
                        'One of the major bottlenecks in rural digital finance is network drop-offs mid-transaction. To combat this, AEPS 2.0 implements our proprietary "State-Hold Gateway" technology. If a bank server fails to reply within 4 seconds, the local gateway holds the transaction state securely in local RAM rather than failing immediately. A redundant validation thread retries via secondary banking rails, preserving user balances and reducing customer support tickets by over 50%.',
                        'As India continues its aggressive digital progression, merchant onboarding requires fast, secure, and friction-free compliance. AEPS 2.0 is fully integrated with Gaurya E-KYC processors, enabling local retail partners to activate service delivery channels within minutes. Merchants can now confidently handle high-volume micro-withdrawals, secure balance inquiries, and fast retail payments without security loopholes.'
                    ],
                    highlight: 'AEPS 2.0 maintains 99.98% network uptime, utilizing automatic fallbacks across four major public and private banking api nodes in India.'
                },
                {
                    slug: 'how-do-pine-level-integrations-help-payment-gateways-ensure-quality',
                    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800',
                    title: 'How Do Pine-Level Integrations Help Payment Gateways Ensure Quality?',
                    desc: 'A structural guide mapping database replication rails, redundant webhook delivery systems, and real-time transaction reconciliation protocols.',
                    category: 'Payment Gateway',
                    date: 'June 28, 2026',
                    author: 'Services Engineering',
                    subheading: 'Building Resilient Replicas and Faster Webhooks',
                    paragraphs: [
                        'Modern payment gateways are judged on their consistency under heavy load. A pine-level database integration represents an enterprise-grade caching architecture designed at Gaurya Technologies. By utilizing optimized PostgreSQL replication pipelines and high-throughput Redis databases, transaction state reconciliations are completed in milliseconds.',
                        'Our engineering team implemented distributed transaction queues using Apache Kafka. In legacy payment structures, a merchant callback could be lost in transient network drops. Gaurya Technologies operates a zero-loss webhook retry engine. If the client endpoint fails to respond with a 200 OK, the engine schedules back-off retries at logarithmic intervals, ensuring complete transaction alignment across accounting books.',
                        'Additionally, this update introduces automated chargeback settlement workflows. Merchants can now inspect detailed logs of query payloads and webhook responses directly from their Gaurya Dashboard to resolve disputes in minutes. By providing absolute execution transparency, we enable developers to build stable e-commerce layers.'
                    ],
                    highlight: 'Redundant webhooks ensure transaction database syncs are guaranteed even during major multi-region cloud outages.'
                },
                {
                    slug: 'white-label-branding-the-secret-to-rapid-fintech-scaling',
                    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
                    title: 'White-Label Branding: The Secret to Rapid FinTech Scaling',
                    desc: 'Understanding details of custom software deployments, dynamic endpoint mapping, and white-label client gateway deployments.',
                    category: 'SaaS Solutions',
                    date: 'June 15, 2026',
                    author: 'Admin Support',
                    subheading: 'Enabling Corporate Sponsors to Deploy FinTech Services Instantly',
                    paragraphs: [
                        'Developing a secure payment platform from scratch is cost-prohibitive and time-intensive for emerging SaaS groups. Gaurya Technologies addresses this with our new white-label banking-as-a-service (BaaS) deployment framework. By providing customizable client portals and plug-and-play UI wrappers, businesses can launch branded portals in days.',
                        'The architecture utilizes multi-tenant logical partitioning in combination with dynamic DNS routing. Each client tenant operates on isolated database tables with distinct encryption credentials, adhering strictly to global sandbox regulations. Developers can customize style variables, inject custom branding logos, and map secondary subdomain URLs seamlessly.',
                        'Furthermore, the corporate console provides global visibility into all active sub-accounts, aggregate transaction processing volumes, active API keys, and customizable fee division rules. This framework allows non-banks and retail entities to distribute digital financial assets to their user bases with ease.'
                    ],
                    highlight: 'Launch ready-to-run business wallets and payment portals with custom logos and CSS rules under 72 hours.'
                },
                {
                    slug: 'cybersecurity-milestones-achieving-next-tier-soc2-type-ii-alignment',
                    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
                    title: 'Cybersecurity Milestones: Achieving Next-Tier SOC2 Type II Alignment',
                    desc: 'How Gaurya Technologies protects financial payloads across distributed banking services by maintaining strict network isolation compliance.',
                    category: 'Security',
                    date: 'June 05, 2026',
                    author: 'InfoSec Audit',
                    subheading: 'Maintaining Enterprise Trust through Industrial-Grade Isolation',
                    paragraphs: [
                        'Gaurya Technologies has successfully satisfied audit criteria to achieve official SOC2 Type II compliance. Safe transaction routing demands that financial systems implement secure key rotations, isolated servers, and automated vulnerability scanning at the platform boundary.',
                        'Our security team enforces strict Zero-Trust Network Architecture (ZTNA). Communication between the application middleware and database nodes is encrypted in-transit using TLS 1.3, while stored customer records use AES-256 transparent database encryption (TDE). Security scanners inspect internal software scripts and modules during every Git deployment pipeline.',
                        'Furthermore, all database administrative commands require multi-signature authorization cards. No single platform engineer can access raw database volumes without auditable logging authorization. This certification guarantees to partner banks that Gaurya is a fortress for critical personal finance records.'
                    ],
                    highlight: 'Every API query and database write on our platform is tracked in an immutable, cryptographically-hashed audit log.'
                },
                {
                    slug: 'api-integrations-reducing-webhook-response-latency-by-40',
                    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=800',
                    title: 'API Integrations: Reducing Webhook Response Latency by 40%',
                    desc: 'Implementing multi-thread concurrent execution frameworks to optimize background endpoint syncs for enterprise merchant platforms.',
                    category: 'Technical Update',
                    date: 'May 30, 2026',
                    author: 'Backend Team',
                    subheading: 'Optimizing Micro-Services for High-Concurrency Transactions',
                    paragraphs: [
                        'When processing over 10,000 transactions per second, every millisecond counts. In this technical update, we outline the changes introduced to our Node.js runtime and garbage collection routines. By optimizing dynamic memory buffers, API endpoints resolve queries 40% faster.',
                        'We replaced standard JSON parse libraries with custom schema validators. This modification avoids CPU blocks during high-concurrency request peaks. We also established horizontal scaling rules on AWS, which launch container instances automatically within 15 seconds of a load spike.',
                        'Finally, latency metrics are gathered in real-time using distributed telemetry trackers. Gaurya engineers can diagnose micro-second slow-downs at the individual database query level, allowing us to patch performance bottlenecks before they affect the live system.'
                    ],
                    highlight: 'Average payment API response time has been reduced to just 94ms, providing near-instant checkout experiences.'
                },
                {
                    slug: 'ai-driven-fraud-countermeasures-in-modern-micro-transactions',
                    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
                    title: 'AI-Driven Fraud Countermeasures in Modern Micro-Transactions',
                    desc: 'Leveraging real-time stream mining algorithms to block phishing payloads and high-concurrency payment anomalies at the merchant boundary.',
                    category: 'Security',
                    date: 'May 12, 2026',
                    author: 'Data Operations',
                    subheading: 'Detecting and Defeating Phishing Payloads with ML Streams',
                    paragraphs: [
                        'Fraud is a persistent challenge in online retail. Our newest security shield leverages real-time stream mining to identify transaction anomalies. By analyzing user behavior patterns, payment history, and browser attributes, the engine highlights suspicious actions.',
                        'The system evaluates over 120 attributes in milliseconds, generating a risk score before billing is confirmed. High-risk transactions are directed to dynamic 3D-Secure steps or held for manual merchant review. This setup blocks automated botnets without slowing down legitimate buyers.',
                        'Merchants can check the AI score directly on the dashboard, observing why a transaction was flagged. This helps keep operations transparent and gives businesses complete control over their checkout environment.'
                    ],
                    highlight: 'The AI fraud shield blocks over 99.8% of card-not-present automated attacks, protecting merchant chargeback rates.'
                }
            ];
            await Blog.bulkCreate(defaultBlogs);
            console.log('Seeded Blog articles successfully.');
        }
    } catch (err) {
        console.error('Error seeding database:', err);
    }
};

// Sync database and start server
sequelize.sync().then(async () => {
    console.log('Database synced successfully.');
    await seedDatabase();
    app.listen(PORT, () => {
        console.log(`Backend server is running on http://localhost:${PORT}`);
    });
}).catch((err) => {
    console.error('Database sync failed:', err);
});
