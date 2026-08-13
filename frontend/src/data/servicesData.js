export const SERVICE_CATEGORIES = [
  {
    id: 'api',
    title: 'API',
    description: 'Payment gateways, payouts, banking APIs, verification & digital banking.',
    badge: 'APIs',
    items: [
      { name: 'Payment Gateway', slug: 'payment-gateway', desc: 'Accept online payments via UPI, Cards, Net Banking & EMI.', icon: 'CreditCard' },
      { name: 'Payout Solutions', slug: 'payout-solutions', desc: 'Instant vendor payouts, salary disbursements & bulk transfers.', icon: 'Send' },
      { name: 'UPI Payment Solutions', slug: 'upi-payment-solutions', desc: 'Static & Dynamic QR, UPI Collect, Intent & Recurring Mandates.', icon: 'QrCode' },
      { name: 'Merchant Management', slug: 'merchant-acquisition-management', desc: 'Digital KYC, settlement reports & risk monitoring.', icon: 'Users' },
      { name: 'Banking APIs', slug: 'banking-apis', desc: 'Open banking APIs for Gateways, Payouts, UPI & Virtual Accounts.', icon: 'Code' },
      { name: 'Digital Banking (AEPS/DMT)', slug: 'digital-banking-services', desc: 'AEPS, Micro ATM, DMT & Virtual Account solutions.', icon: 'Landmark' },
      { name: 'Verification APIs', slug: 'verification-apis', desc: 'Aadhaar e-KYC, PAN, GST, Bank Penny Drop & CKYC APIs.', icon: 'ShieldCheck' },
      { name: 'BBPS & Recharge Platform', slug: 'bbps-recharge-platform', desc: 'Bharat Bill Payment System, Mobile & DTH Recharge.', icon: 'Zap' },
      { name: 'Lending & Financials', slug: 'lending-financial-services', desc: 'Business Loans, Working Capital & Loan Origination.', icon: 'Banknote' },
      { name: 'Insurance Services', slug: 'insurance-services', desc: 'Health, Life, Motor & Travel digital issuance APIs.', icon: 'Shield' }
    ]
  },
  {
    id: 'enterprise',
    title: 'Enterprise',
    description: 'Custom business software, ERP, CRM, HRMS, LMS & NBFC suites.',
    badge: 'Enterprise Suite',
    items: [
      { name: 'B2B FinTech Platform', slug: 'b2b-fintech-platform', desc: 'Portal integrating AEPS, DMT, BBPS, Recharge & Payouts.', icon: 'Grid' },
      { name: 'B2B Recharge Platform', slug: 'b2b-recharge-bbps-platform', desc: 'Super Distributor, Distributor & Retailer panels.', icon: 'Smartphone' },
      { name: 'CRM System', slug: 'crm-system', desc: 'Lead management, sales pipeline, support tickets & automation.', icon: 'UserCheck' },
      { name: 'ERP System', slug: 'erp-system', desc: 'Finance, Inventory, Procurement, Sales, HR & Payroll ERP.', icon: 'Briefcase' },
      { name: 'HRMS & Payroll', slug: 'hrms-payroll-management', desc: 'Biometric attendance, leave management & automated payroll.', icon: 'Award' },
      { name: 'Inventory & Warehouse', slug: 'inventory-warehouse-management', desc: 'Real-time stock tracking & warehouse automation.', icon: 'Box' },
      { name: 'Manufacturing ERP', slug: 'manufacturing-erp', desc: 'Production planning, Bill of Materials (BOM) & QC.', icon: 'Cpu' },
      { name: 'Loan Management (LMS)', slug: 'loan-management-software', desc: 'Onboarding, KYC, EMI tracking & collections.', icon: 'FileText' },
      { name: 'NBFC Software Suite', slug: 'nbfc-software-suite', desc: 'End-to-end lending suite (LOS, LMS & compliance).', icon: 'Building2' },
      { name: 'School & College ERP', slug: 'school-college-erp', desc: 'Admissions, fees, exams, online classes & parent portal.', icon: 'GraduationCap' },
      { name: 'Hospital Management', slug: 'hospital-management-system', desc: 'OPD/IPD, doctor scheduling, pharmacy & EMR.', icon: 'Activity' },
      { name: 'Learning System (LMS)', slug: 'learning-management-system', desc: 'Online portal with live classes & certification.', icon: 'BookOpen' }
    ]
  },
  {
    id: 'digital-solution',
    title: 'Digital Solution',
    description: 'Retail POS, Restaurant POS, E-Commerce, Travel, Cab & Marketplaces.',
    badge: 'Digital Solutions',
    items: [
      { name: 'Retail POS & Billing', slug: 'retail-pos-billing-software', desc: 'Barcode scanning, inventory, GST invoicing & loyalty.', icon: 'ShoppingCart' },
      { name: 'Restaurant POS', slug: 'restaurant-pos-solution', desc: 'Kitchen Order Tickets (KOT), tables & online ordering.', icon: 'Utensils' },
      { name: 'Pharmacy Software', slug: 'pharmacy-management-software', desc: 'Inventory control, GST billing & expiry alerts.', icon: 'Cross' },
      { name: 'Logistics & Fleet', slug: 'logistics-fleet-management', desc: 'GPS tracking, route optimization & fleet monitoring.', icon: 'Truck' },
      { name: 'Real Estate CRM', slug: 'real-estate-crm', desc: 'Property inventory, site visit tracking & bookings.', icon: 'Home' },
      { name: 'Travel Portal', slug: 'travel-portal', desc: 'Flight, Bus, Hotel, Packages & Booking Engine.', icon: 'Plane' },
      { name: 'E-Commerce Platform', slug: 'e-commerce-platform', desc: 'Single & Multi-Vendor Marketplace with payments.', icon: 'ShoppingBag' },
      { name: 'Food Delivery Platform', slug: 'food-delivery-platform', desc: 'Restaurant panel, driver app & live GPS tracking.', icon: 'PieChart' },
      { name: 'Cab Booking Solution', slug: 'cab-booking-solution', desc: 'Customer app, Driver app & Dispatcher panel.', icon: 'Navigation' },
      { name: 'Service Marketplace', slug: 'service-marketplace-platform', desc: 'On-demand home services & repair booking.', icon: 'Wrench' },
      { name: 'MLM Software', slug: 'mlm-software', desc: 'Binary, Matrix, Generation plans & automated payouts.', icon: 'GitPullRequest' }
    ]
  },
  {
    id: 'development',
    title: 'Development',
    description: 'Custom software, mobile apps, cloud, AI automation & DevOps.',
    badge: 'Development',
    items: [
      { name: 'Custom Software Dev', slug: 'custom-software-development', desc: 'Bespoke enterprise software systems engineered to scale.', icon: 'Code2' },
      { name: 'Web Application Dev', slug: 'web-application-development', desc: 'High-performance React/Node web applications.', icon: 'Globe' },
      { name: 'Enterprise Portals', slug: 'enterprise-portal-development', desc: 'Role-based portals for clients, employees & distributors.', icon: 'Layout' },
      { name: 'Mobile App Development', slug: 'mobile-app-development', desc: 'Native iOS/Android & cross-platform Flutter/React Native.', icon: 'Smartphone' },
      { name: 'SaaS Product Dev', slug: 'saas-product-development', desc: 'Multi-tenant cloud platform development & billing.', icon: 'Cloud' },
      { name: 'Cloud Application Dev', slug: 'cloud-application-development', desc: 'Cloud-native microservices & AWS/Azure deployment.', icon: 'CloudLightning' },
      { name: 'API Dev & Integration', slug: 'api-development-integration', desc: 'RESTful API design, open banking & webhooks.', icon: 'Share2' },
      { name: 'AI & Automation', slug: 'ai-automation-solutions', desc: 'Machine learning, NLP engines & intelligent bots.', icon: 'Sparkles' },
      { name: 'UI/UX Design Service', slug: 'ui-ux-design-service', desc: 'Wireframing, prototypes & Figma design systems.', icon: 'Palette' },
      { name: 'Data Analytics & BI', slug: 'data-analytics-bi', desc: 'Real-time data pipelines & executive dashboards.', icon: 'BarChart3' },
      { name: 'Software AMC & Support', slug: 'software-maintenance-amc', desc: '24/7 monitoring, security upgrades & bug fixes.', icon: 'Settings' },
      { name: 'DevOps & Cloud Audit', slug: 'devops-cloud-deployment', desc: 'CI/CD automation, Docker & Kubernetes security.', icon: 'Terminal' }
    ]
  }
];

export const INDUSTRIES_WE_EMPOWER = [
  { name: 'FinTech & Banking', count: '100+ Systems' },
  { name: 'NBFCs & Lending', count: 'LOS/LMS Ready' },
  { name: 'Insurance Companies', count: 'Instant Issuance' },
  { name: 'Healthcare & Hospitals', count: 'EMR Integrated' },
  { name: 'Education & EdTech', count: 'LMS Platform' },
  { name: 'Retail & E-Commerce', count: 'Omnichannel POS' },
  { name: 'Logistics & Fleet', count: 'GPS Tracked' },
  { name: 'Manufacturing', count: 'BOM / ERP' },
  { name: 'Real Estate', count: 'Property CRM' },
  { name: 'Startups & MSMEs', count: 'Fast Launch' },
  { name: 'Large Enterprises', count: '99.99% Uptime' }
];

export const WHY_CHOOSE_GAURYA = [
  {
    title: 'Enterprise-Grade Technology',
    desc: 'Built with enterprise security, high concurrency handling, and cloud resilience.'
  },
  {
    title: 'API-First Architecture',
    desc: 'Seamless open APIs for fast third-party integration and modular extensibility.'
  },
  {
    title: 'White-Label & Customizable',
    desc: 'Complete white-label capability tailored with your brand identity and custom workflows.'
  },
  {
    title: 'High Security & Compliance',
    desc: 'Adheres to PCI-DSS, ISO 27001 standards, e-KYC guidelines, and encrypted data rails.'
  },
  {
    title: 'Fast Deployment & Scaling',
    desc: 'Rapid project execution with continuous support, monitoring, and auto-scaling.'
  },
  {
    title: 'Dedicated 24/7 Technical Support',
    desc: 'Expert support engineers and technical account managers dedicated to your success.'
  }
];

