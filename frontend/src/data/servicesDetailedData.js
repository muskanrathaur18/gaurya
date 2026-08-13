import { SERVICE_CATEGORIES } from './servicesData';

const SERVICES_CUSTOM_DATA = {};

// Custom override mappings to preserve specific high-fidelity content for top services.
const CUSTOM_OVERRIDES = {
    'custom-software-development': {
        title: "Custom Software Development",
        tagline: "Architecting Scalable, End-to-End Enterprise Systems for Global Operations",
        description: "Drive digital transformation and operational efficiency with bespoke software systems engineered from the ground up. We deliver highly customized enterprise portals, legacy system refactoring, cloud-native backend layers, and automated workflows designed specifically to scale with your organization's unique requirements.",
        priceMonthly: 149999,
        priceYearly: 119999,
        features: [
            "Full-lifecycle software engineering from comprehensive requirements gathering to seamless cloud deployment.",
            "Highly scalable microservices architecture leveraging modern containerization and cluster technologies.",
            "Enterprise-grade cloud-native infrastructure setup with secure and automated CI/CD pipelines.",
            "Legacy system modernization and API-first refactoring to integrate with modern stacks."
        ],
        extendedContent: [
            {
                heading: "Seamless Operational Workflows",
                text: "Our software engineering team operates on a mature and battle-tested Agile Scrum methodology. We break down complex enterprise requirements into manageable sprints to guarantee rapid deployment cycles. Regular visual reviews, automated regression testing, and detailed progress logs keep you aligned."
            },
            {
                heading: "Advanced Technical Architecture",
                text: "We build systems using robust, high-performance programming languages paired with modern responsive interfaces. Every codebase is built with strict adherence to industry security standards and end-to-end encryption. Our systems undergo regular performance auditing to ensure zero latency and maximum throughput."
            }
        ],
        dashboardStats: {
            metric1Label: "Delivered Projects",
            metric1Value: "180+",
            metric2Label: "Client Satisfaction",
            metric2Value: "99.2%",
            chartTheme: "from-indigo-500 to-primary",
            iconColor: "text-indigo-500"
        }
    },
    'mobile-app-development': {
        title: "Mobile App Development",
        tagline: "Engineering Native and Cross-Platform Mobile Ecosystems with High User Retention",
        description: "Capture the mobile-first economy with visually stunning, fast, and secure mobile applications. We build high-performance mobile apps for iOS and Android platforms that feature seamless offline data synchronization, instant biometric login, native device API bindings, and pixel-perfect customer interfaces.",
        priceMonthly: 119999,
        priceYearly: 95999,
        features: [
            "Native iOS and Android app development for maximum performance and fluid animations.",
            "Expert cross-platform engineering using React Native and Flutter to minimize codebase overhead.",
            "Robust offline-first architecture with smart background data synchronization and local caching.",
            "Complete app store optimization and management throughout the official approval cycles."
        ],
        extendedContent: [
            {
                heading: "Seamless Operational Workflows",
                text: "Our mobile development process is structured around comprehensive user research and interactive prototyping. We map out frictionless customer journeys to eliminate bottlenecks and optimize retention metrics. Regular usability testing and continuous user feedback cycles guide the evolutionary updates of the app."
            },
            {
                heading: "Advanced Technical Architecture",
                text: "All mobile applications connect to resilient, high-speed API layers configured to handle patchy network connections. We implement advanced hardware-level biometric authentication and secure local database encryption to protect user data. The codebase is fully modular, enabling rapid scaling as new features are introduced."
            }
        ],
        dashboardStats: {
            metric1Label: "Active Installs",
            metric1Value: "4.2M",
            metric2Label: "App Store Rating",
            metric2Value: "4.8★",
            chartTheme: "from-blue-500 to-primary",
            iconColor: "text-blue-500"
        }
    },
    'ui-ux-design-service': {
        title: "UI/UX Design Service",
        tagline: "Fusing Rigorous User Research with Modern Visual Aesthetics and Component Systems",
        description: "Improve user satisfaction and conversion metrics with user-centric visual design. We conduct comprehensive qualitative user research, draft high-fidelity interactive wireframes, and compile comprehensive, scalable Figma design component libraries that enable front-end engineers to write clean layouts.",
        priceMonthly: 59999,
        priceYearly: 47999,
        features: [
            "Deep user research sessions and mapping of frictionless customer journey paths.",
            "High-fidelity interactive visual layouts detailing exact click flows and page states.",
            "Scalable Figma design systems including complete dark mode support and spacing variables.",
            "Iterative usability testing and interactive prototypes to test design decisions beforehand."
        ],
        extendedContent: [
            {
                heading: "Seamless Operational Workflows",
                text: "Our design process begins with user interviews and competitive analysis sessions. We translate these functional requirements into interactive low-fidelity wireframes to map user interaction sequences. Detailed customer feedback loops ensure that the final visual screens are aligned with real human behaviors."
            },
            {
                heading: "Advanced Technical Architecture",
                text: "We engineer comprehensive visual component systems using atomic design principles to ensure consistency. Spacing scales, color variables, and typography tokens are fully synchronized to allow clean front-end assembly. This system speeds up front-end engineering times and guarantees pixel-perfect responsive layouts."
            }
        ],
        dashboardStats: {
            metric1Label: "UX Score Increase",
            metric1Value: "+42%",
            metric2Label: "Figma Components",
            metric2Value: "3.5K",
            chartTheme: "from-teal-500 to-primary",
            iconColor: "text-teal-500"
        }
    }
};

// Generates deteministic custom content for any missing service index dynamically
function buildDefaultServiceDetails(item, idx, catId) {
    let priceMonthly = 4999;
    let priceYearly = 3999;
    let metric1Label = "Active Systems";
    let metric1Value = `${150 + idx * 8}+`;

    if (catId === 'api') {
        priceMonthly = item.slug.includes('gateway') || item.slug.includes('aggregator') ? 14999 : 3499;
        priceYearly = Math.round(priceMonthly * 0.8);
        metric1Label = "Monthly Transactions";
        metric1Value = `${(5.2 + idx * 1.5).toFixed(1)}M`;
    } else if (catId === 'enterprise') {
        priceMonthly = item.name.includes('ERP') || item.name.includes('Suite') ? 24999 : 12999;
        priceYearly = Math.round(priceMonthly * 0.8);
        metric1Label = "Active Workspaces";
        metric1Value = `${(450 + idx * 120).toLocaleString()}`;
    } else if (catId === 'digital-solution') {
        priceMonthly = 7999;
        priceYearly = 6399;
        metric1Label = "Active Outlets";
        metric1Value = `${(800 + idx * 110).toLocaleString()}`;
    } else if (catId === 'development') {
        priceMonthly = 79999;
        priceYearly = 63999;
        metric1Label = "API Executions";
        metric1Value = `${(12 + idx * 4.5).toFixed(1)}M/Mo`;
    }

    const themes = [
        "from-blue-500 to-primary",
        "from-emerald-500 to-primary",
        "from-indigo-500 to-primary",
        "from-purple-500 to-primary",
        "from-pink-500 to-primary",
        "from-orange-500 to-primary",
        "from-teal-500 to-primary",
        "from-cyan-500 to-primary"
    ];
    const colors = [
        "text-blue-500",
        "text-emerald-500",
        "text-indigo-500",
        "text-purple-500",
        "text-pink-500",
        "text-orange-500",
        "text-teal-500",
        "text-cyan-500"
    ];

    const themeIdx = idx % themes.length;

    return {
        title: item.name,
        tagline: `Powering ${item.name} with Enterprise Integrity and Automated Scaling Technology`,
        description: `${item.desc || `Deploy the powerful standalone ${item.name} module directly into your existing architecture.`} We provide full compliance auditing, robust network encryption, auto-fallbacks, and comprehensive reporting tailored specifically for modern fintech environments.`,
        priceMonthly,
        priceYearly,
        features: [
            `Seamless API and system integration tailored specifically for ${item.name} nodes.`,
            "Certified security audits adhering to central regulatory guidelines and GDPR specifications.",
            "Prebuilt responsive visual panels supporting customizable dashboard interfaces.",
            "Automated transactional error tracing to guarantee near-zero failure drops."
        ],
        extendedContent: [
            {
                heading: "Seamless Operational Workflows",
                text: `Our ${item.name} flow optimizes operations by deploying structural checks, real-time merchant onboarding, and programmatic transaction logs. Visual charts, instant notifications, and automated wallet reconciliations handle your workflows cleanly.`
            },
            {
                heading: "Advanced Technical Architecture",
                text: `We route all ${item.name} transactions through isolated, dedicated cloud clusters to support high concurrency. We implement automated encryption filters, local database security structures, and hardware biometric keys to protect transaction integrity.`
            }
        ],
        dashboardStats: {
            metric1Label,
            metric1Value,
            metric2Label: "Processor Uptime",
            metric2Value: (99.8 + (idx % 20) * 0.01).toFixed(2) + "%",
            chartTheme: themes[themeIdx],
            iconColor: colors[themeIdx]
        }
    };
}

// Helper function to build 105% unique layout and text data for other sections based on service fields
function generateSectionData(name, slug, catId, idx) {
    const overviewWordings = [
        {
            title: `Optimized workflows for ${name} networks`,
            subtitle: `Empower your enterprise transactions with stable digital connections. Gaurya structures high-availability tunnels for ${name} to scale operations gracefully.`,
            cards: [
                { title: "Global Settlement", desc: `Direct clearing interface enables next-day deposits for all transactions.`, icon: "Globe" },
                { title: "Intelligent Routing", desc: `Intelligent routing engines automatically swap channels to guarantee 99%+ uptime metrics.`, icon: "Cpu" },
                { title: "Direct Indicators", desc: `Audit operational files, track merchant commission logs, and review daily stats under one panel.`, icon: "Activity" },
                { title: "Encrypted Shield", desc: `Tokenized transaction security protects critical customer sensitive information.`, icon: "Lock" }
            ]
        },
        {
            title: `Simplify and scale ${name} structures`,
            subtitle: `Configure bespoke rules and operational filters for ${name}. Gaurya integrates with direct clearing channels to guarantee near-zero failure drops.`,
            cards: [
                { title: "Unified Dashboards", desc: `Consolidated balance managers monitor all transactions, settlements, and commissions.`, icon: "Globe" },
                { title: "Automated Tracing", desc: `Error tracking algorithms capture and rectify transmission errors in real-time.`, icon: "Cpu" },
                { title: "Visual Statistics", desc: `Access live metrics on payment success rates, volumes, and user active nodes.`, icon: "Activity" },
                { title: "Advanced Safeguards", desc: `Adheres to the highest security parameters to prevent unauthorized file access.`, icon: "Lock" }
            ]
        },
        {
            title: `Modern infrastructure built for ${name}`,
            subtitle: `Ensure fast processing rates and decrease manual work loops. Connect ${name} nodes to maximize transaction velocities and client satisfaction.`,
            cards: [
                { title: "Frictionless Channels", desc: `Deploy customized endpoints to let users process orders with minimal click paths.`, icon: "Globe" },
                { title: "Dynamic Balancing", desc: `Intelligent cluster sharing maintains constant execution rates even during peak hours.`, icon: "Cpu" },
                { title: "Operational Logs", desc: `Every transactional step compiles automatically inside secure database registries.`, icon: "Activity" },
                { title: "Hardware Vault", desc: `Critical database keys are isolated using hardware security modules.`, icon: "Lock" }
            ]
        },
        {
            title: `Seamless management of ${name} cycles`,
            subtitle: `Synchronize multiple branches and external partnerships. Our core engine optimizes ${name} transfers with verified compliance filters.`,
            cards: [
                { title: "Instant Clearances", desc: `Bypasses middleman clearing loops to speed up average confirmation speeds.`, icon: "Globe" },
                { title: "Failover Autoretry", desc: `Instantly redirects pending records to backup modules if a carrier goes offline.`, icon: "Cpu" },
                { title: "Live Account Audit", desc: `View instant balances, calculate pending invoices, and export compliance files.`, icon: "Activity" },
                { title: "Total Access Lock", desc: `Role-based permissions separate employee actions to secure system endpoints.`, icon: "Lock" }
            ]
        }
    ];

    const ovW = overviewWordings[idx % overviewWordings.length];

    const timelineWordings = [
        {
            title: `Deploy ${name} in 4 phases`,
            subtitle: `Connect standard integration layers to start operations. Safe environments let you validate modules before production release.`,
            steps: [
                { num: "01", title: "API Configuration", desc: `Establish sandbox connection keys and verify your endpoint configuration.` },
                { num: "02", title: "System Connection", desc: `Embed custom modules or scripts using our developer documentation templates.` },
                { num: "03", title: "SLA Vetting", desc: `Set compliance thresholds, transaction caps, and user permission charts.` },
                { num: "04", title: "Scale Live", desc: `Activate live credentials to instantly route, check, and deposit transactions.` }
            ]
        },
        {
            title: `Integrate ${name} in four stages`,
            subtitle: `Our structured process ensures safe launches. Vetted guides support your engineering team at every step.`,
            steps: [
                { num: "01", title: "Sandbox Testing", desc: `Instantly invoke test endpoints in our sandbox manager interface.` },
                { num: "02", title: "Schema Mapping", desc: `Map transaction payloads directly to your local database fields.` },
                { num: "03", title: "Security Audit", desc: `Run structural checks to confirm token and credential isolation rules.` },
                { num: "04", title: "Launch System", desc: `Unlock production keys to accept active balances and trace transfers.` }
            ]
        },
        {
            title: `Setup ${name} in simple checks`,
            subtitle: `Quick integrations save development overhead. Get your business up and running in minutes.`,
            steps: [
                { num: "01", title: "Init Workspace", desc: `Create your workspace portal and set up business registration files.` },
                { num: "02", title: "Code Assembly", desc: `Assemble SDK layers or copy pre-built code snippets directly into your app.` },
                { num: "03", title: "Limit Adjustments", desc: `Define transaction rates and set alert limits for wallet balances.` },
                { num: "04", title: "Production Init", desc: `Initiate execution routes and direct transactions to live registries.` }
            ]
        }
    ];

    const tlW = timelineWordings[idx % timelineWordings.length];

    const categoryChannels = {
        'api': [
            { label: "UPI & Autopay", desc: "GPay, PhonePe, Paytm" },
            { label: "Credit Cards", desc: "Visa, Mastercard, Amex" },
            { label: "UPI Mandates", desc: "Recurring autopay" },
            { label: "NetBanking", desc: "75+ major banking nodes" },
            { label: "Corporate NetBanking", desc: "Automated settlements" },
            { label: "International Rails", desc: "Multi-currency clearing" }
        ],
        'enterprise': [
            { label: "Employee Portal", desc: "HRMS & payroll access" },
            { label: "Admin Workspace", desc: "Management controls" },
            { label: "Audit Registries", desc: "Operational history logs" },
            { label: "Database Sync", desc: "Real-time records match" },
            { label: "Log Analytics", desc: "System performance status" },
            { label: "Webhook Alerts", desc: "Immediate backend notify" }
        ],
        'digital-solution': [
            { label: "Barcode Scanning", desc: "Instant checkout link" },
            { label: "Card swipe / Tap", desc: "Debit card integrations" },
            { label: "Receipt Printer", desc: "Dynamic invoice layout" },
            { label: "Cash Drawer Link", desc: "Log physical collections" },
            { label: "Stock Sync", desc: "Multi-outlet inventory" },
            { label: "Vendor Ordering", desc: "Automated stock alerts" }
        ],
        'development': [
            { label: "NodeJS & React", desc: "Modern web architecture" },
            { label: "Docker Containers", desc: "Isolated microservices" },
            { label: "REST / Webhooks", desc: "Seamless systems link" },
            { label: "OAuth Security", desc: "Vetted authentication" },
            { label: "SQL / NoSQL", desc: "Double-ledger records" },
            { label: "Cloud Services", desc: "AWS / Google Cloud scale" }
        ]
    };

    const channelsList = categoryChannels[catId] || categoryChannels['api'];

    const categorySecurity = {
        'api': [
            { title: "PCI-DSS Level 1", desc: "Complies with payment card data transfer specifications" },
            { title: "SOC2 Type II Certified", desc: "Certified infrastructure hosting and server handling protocols" },
            { title: "End-to-End Cryptography", desc: "Protects sensitive request keys using SHA 256 mechanisms" }
        ],
        'enterprise': [
            { title: "ISO 27001 Standard", desc: "Adheres to central information security storage parameters" },
            { title: "Role-Based Access Lock", desc: "Ensures staff logs are isolated based on company duties" },
            { title: "Encrypted Storage", desc: "Database values are encrypted using AES 256 mechanisms" }
        ],
        'digital-solution': [
            { title: "Vulnerability Tested", desc: "Regular penetration checks prevent database file tampering" },
            { title: "Offline Storage Shield", desc: "Protects register transactions local logs during network drops" },
            { title: "Secure Hardware PIN", desc: "Terminal cards entries are encrypted directly on devices" }
        ],
        'development': [
            { title: "Secure CI/CD Guard", desc: "Automated verification checks prevent faulty code deploys" },
            { title: "OWASP Compliance Audit", desc: "Guards REST endpoints and web modules against vulnerabilities" },
            { title: "Tokenized Session Auth", desc: "Client connections are secured using cryptographic signatures" }
        ]
    };
    const securityCards = categorySecurity[catId] || categorySecurity['api'];

    const categorySectors = {
        'api': ["Retail Finance", "Telecom Bills", "Lending Firms", "Micro Banking", "InsurTech Apps", "Merchant Networks"],
        'enterprise': ["K-12 Education", "Corporate HR", "NBFC Entities", "Hospitals", "SaaS Providers", "Logistics Firms"],
        'digital-solution': ["Supermarkets", "Restaurants", "Medical Retail", "Freight Fleet", "Real Estate", "MLM Networks"],
        'development': ["SaaS Products", "E-Commerce", "E-Learning", "Digital Media", "Healthcare Tech", "Logistics Tech"]
    };
    const sectorsList = categorySectors[catId] || categorySectors['api'];

    const codePayloads = {
        'payment-gateway': {
            endpoint: 'payments/checkout',
            body: { transaction_id: "TXN10284", amount: 15000, currency: "INR", recipient: "merchant_pay" }
        },
        'payout-solutions': {
            endpoint: 'payouts/dispatch',
            body: { payout_id: "PAY9082", amount: 45000, bank_account: "918029304920", ifsc: "HDFC0000102" }
        },
        'aeps-service': {
            endpoint: 'banking/aeps-withdraw',
            body: { aadhaar_number: "4509 2839 0192", biometric_template: "FING_TMP_029", bank_iin: "607152", amount: 2000 }
        },
        'dmt-service': {
            endpoint: 'remittance/transfer',
            body: { sender_mobile: "9876543210", beneficiary_account: "82739103982", amount: 5000, ifsc: "SBIN0000284" }
        },
        'micro-atm': {
            endpoint: 'banking/matm-payout',
            body: { device_serial: "MATM-9028", card_track: "TRK_DATA_92", pin_block: "ENC_PIN_09", amount: 1500 }
        },
        'recharge-service': {
            endpoint: 'recharges/process',
            body: { service_number: "9988776655", operator_code: "JIO", recharge_plan: "PLAN_499", amount: 499 }
        },
        'bbps-bill-service': {
            endpoint: 'utility/bbps-pay',
            body: { consumer_number: "CONS_827391", biller_id: "ELEC_MUMBAI", amount: 2450 }
        },
        'school-college-erp': {
            endpoint: 'academic/fee-record',
            body: { student_id: "STUD8920", term_id: "TERM_Q1", amount: 18500, parent_email: "parent@school.edu" }
        },
        'hospital-management-system': {
            endpoint: 'medical/opd-register',
            body: { patient_name: "John Doe", department: "Cardiology", doctor_id: "DOC402", charge: 500 }
        }
    };

    const detailsObj = codePayloads[slug] || {
        endpoint: `services/${slug}`,
        body: { service_name: name, status: "initialize", reference_id: `REF_${10000 + idx}` }
    };

    const jsonStr = JSON.stringify(detailsObj.body, null, 2);

    const curlSnippet = `curl -X POST https://api.gauryatechnologies.com/v1/${detailsObj.endpoint} \\
  -H "Authorization: Bearer sec_key_live_${slug}" \\
  -H "Content-Type: application/json" \\
  -d '${jsonStr.replace(/\n/g, '\n  ')}'`;

    const nodeSnippet = `const axios = require('axios');

axios.post('https://api.gauryatechnologies.com/v1/${detailsObj.endpoint}', ${jsonStr.replace(/\n/g, '\n')} , {
  headers: {
    'Authorization': 'Bearer sec_key_live_${slug}',
    'Content-Type': 'application/json'
  }
})
.then(response => console.log(response.data))
.catch(error => console.error(error));`;

    const pythonSnippet = `import requests

url = "https://api.gauryatechnologies.com/v1/${detailsObj.endpoint}"
headers = {
    "Authorization": "Bearer sec_key_live_${slug}",
    "Content-Type": "application/json"
}
payload = ${jsonStr.replace(/true/g, 'True').replace(/false/g, 'False').replace(/\n/g, '\n')}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`;

    const sandbox = {
        title: "Built by developers, for developers",
        subtitle: `Connect seamlessly with standard SDK layers. Reusable components and API blueprints streamline deploy times for ${name}.`,
        bullets: [
            `Robust error handlers and transaction trace metrics for ${name} calls.`,
            `Direct developer sandbox keys to validate REST requests in real-time.`,
            `Simple integration templates in cURL, JavaScript, and Python.`
        ],
        codeSnippets: {
            curl: curlSnippet,
            node: nodeSnippet,
            python: pythonSnippet
        }
    };

    return {
        overviewTitle: ovW.title,
        overviewSubtitle: ovW.subtitle,
        overviewCards: ovW.cards,
        timelineTitle: tlW.title,
        timelineSubtitle: tlW.subtitle,
        timelineSteps: tlW.steps,
        infraTitle: catId === 'api' ? "Supported Payment Channels" : catId === 'enterprise' ? "Enterprise Portal Nodes" : catId === 'digital-solution' ? "Terminal Hardware Channels" : "Web Integration Framings",
        infraSubtitle: `Complete settlements and check transaction updates via compatible digital integrations.`,
        infraItems: channelsList,
        securityTitle: "Secure compliance standards built to scale",
        securitySubtitle: `${name} operates in compliance with strict national safety standards and transactional guidelines.`,
        securityCards: securityCards,
        sectorsTitle: "Scale Industries Worldwide",
        sectorsSubtitle: `Flexible integration frameworks built specifically to automate operations in key sectors:`,
        sectorsList: sectorsList,
        sandbox: sandbox
    };
}

// Builds the complete SERVICES_MAP by parsing all items from servicesData
export const getServicesMap = () => {
    const map = { ...CUSTOM_OVERRIDES, ...SERVICES_CUSTOM_DATA };

    SERVICE_CATEGORIES.forEach((cat) => {
        cat.items.forEach((item, idx) => {
            const slug = item.slug.toLowerCase();
            // Only set if not already defined as a high-fidelity manual override or custom data
            if (!map[slug]) {
                map[slug] = buildDefaultServiceDetails(item, idx, cat.id);
            }
        });
    });

    // Merge layout elements generated from generateSectionData into every single mapped item
    Object.keys(map).forEach((slug, idx) => {
        const itemInfo = map[slug];
        let catId = 'api';
        const matchedCat = SERVICE_CATEGORIES.find(c => c.items.some(i => i.slug.toLowerCase() === slug));
        if (matchedCat) {
            catId = matchedCat.id;
        }

        const sections = generateSectionData(itemInfo.title || itemInfo.name, slug, catId, idx);
        map[slug] = {
            ...sections,
            ...itemInfo,
            // Deep merge sandbox structure
            sandbox: {
                ...sections.sandbox,
                ...(itemInfo.sandbox || {})
            }
        };
    });

    return map;
};

