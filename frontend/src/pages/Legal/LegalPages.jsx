import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEOMeta from '../../seomanagement/SEOMeta'

const LegalLayout = ({ title, subtitle, sections, children }) => (
  <div className="min-h-screen bg-[#f7f8fa] header-clearance pb-32 font-montserrat">

    {/* ── Hero – Matching site-wide navy theme ── */}
    <section className="relative px-6 md:px-12 py-28 md:py-36 bg-[#0a192f] overflow-hidden">
      {/* Decorative grid overlay */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
      {/* Orange glow */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-[#ff5a1f]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-[#ff5a1f]/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          {/* Orange pill badge */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ff5a1f]/40 bg-[#ff5a1f]/10 text-[#ff5a1f] text-[10px] font-black uppercase tracking-[0.3em] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a1f] inline-block" />
            Legal & Compliance
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 tracking-tight">
            {title}
          </h1>
          <p className="text-base md:text-lg text-white/55 font-medium leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>

    {/* ── Content + Sidebar ── */}
    <section className="px-6 md:px-12 -mt-12 relative z-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[290px_1fr] gap-10 items-start">

        {/* ── Sidebar ── */}
        <aside className="hidden lg:flex flex-col gap-6 sticky top-28">
          {/* Sections nav */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h4 className="text-[10px] font-black text-[#ff5a1f] uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-3 h-[2px] bg-[#ff5a1f] inline-block rounded-full" />
              On This Page
            </h4>
            <nav className="space-y-0.5">
              {sections.map((section, idx) => (
                <a
                  key={idx}
                  href={`#section-${idx}`}
                  className="flex items-center gap-3 px-3 py-2.5 text-[12px] font-semibold text-slate-500 hover:text-[#0a192f] hover:bg-orange-50 rounded-lg transition-all group"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-[#ff5a1f] transition-colors flex-shrink-0" />
                  {section}
                </a>
              ))}
            </nav>
          </div>

          {/* Help card */}
          <div className="bg-[#0a192f] rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff5a1f]/15 blur-[60px] rounded-full pointer-events-none" />
            <h4 className="text-sm font-black mb-3 text-white relative z-10">Have Questions?</h4>
            <p className="text-[12px] text-white/60 mb-6 leading-relaxed relative z-10">
              Our compliance team is available for detailed clarifications on any legal matter.
            </p>
            <Link
              to="/contact-us"
              className="relative z-10 flex items-center justify-center w-full py-3 bg-[#ff5a1f] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#e04e18] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </aside>

        {/* ── Main Content Card ── */}
        <div className="bg-white rounded-2xl md:rounded-3xl p-8 md:p-16 shadow-sm border border-slate-100 legal-content-card">
          <style dangerouslySetInnerHTML={{
            __html: `
            .legal-content-card h2 {
              font-size: 1.5rem;
              font-weight: 900;
              color: #0a192f;
              margin-top: 2.5rem;
              margin-bottom: 1rem;
              padding-bottom: 0.75rem;
              border-bottom: 2px solid #f1f5f9;
              line-height: 1.25;
              font-family: 'Montserrat', sans-serif;
            }
            .legal-content-card h3 {
              font-size: 1.1rem;
              font-weight: 800;
              color: #ff5a1f;
              margin: 1.5rem 0 0.75rem;
              font-family: 'Montserrat', sans-serif;
            }
            .legal-content-card p {
              font-size: 0.9rem;
              color: #475569;
              line-height: 1.8;
              margin-bottom: 1rem;
            }
            .legal-content-card ul {
              margin: 0.75rem 0 1rem 1.25rem;
              list-style-type: disc;
            }
            .legal-content-card li {
              font-size: 0.9rem;
              color: #475569;
              line-height: 1.8;
              margin-bottom: 0.4rem;
            }
            .legal-content-card strong {
              color: #0a192f;
              font-weight: 800;
            }
            @media (max-width: 768px) {
              .legal-content-card h2 { font-size: 1.25rem; }
            }
          ` }} />

          {/* Date bar */}
          <div className="flex items-center gap-3 mb-10 pb-8 border-b border-slate-100">
            <span className="w-1 h-8 rounded-full bg-[#ff5a1f] inline-block flex-shrink-0" />
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Effective Date: May 17, 2026 &nbsp;|&nbsp; Revision 2.0
            </p>
          </div>

          {children}
        </div>

      </div>
    </section>
  </div>
)


export const PrivacyPolicy = () => (
  <>
    <SEOMeta
      title="Privacy Policy | Gaurya Technologies - DPDP Standards"
      description="Read how Gaurya Technologies collects, stores, and secures your business data under DPDP standards. Covers API keys, KYC data, transaction logs, and cookie policies."
      keywords="Gaurya Technologies privacy policy, DPDP data protection fintech India, API key data security, KYC data storage policy, payment portal privacy"
      ogTitle="Privacy Policy | Gaurya Technologies – B2B FinTech"
      ogDescription="Gaurya Technologies is fully DPDP-compliant. Learn how we handle API key data, merchant records, and KYC information securely."
    />
    <LegalLayout
      title="Privacy Policy"
      subtitle="A comprehensive overview of how Gaurya Technologies manages, secures, and respects your data."
      sections={[
        'Executive Summary',
        'Data We Collect',
        'Processing Rationale',
        'Data Sharing Protocol',
        'Security Infrastructure',
        'Cookies & Analytics',
        'Regulatory Rights',
        'Data Retention',
        'Policy Governance'
      ]}
    >
      <div id="section-0">
        <h2>1. Executive Summary & Scope</h2>
        <p>At Gaurya Technologies Pvt. Ltd. (“Company”, “we”, “our”, or “us”), privacy is integrated into our core infrastructure architecture. This Privacy Policy serves as a legally binding document detailing our commitment to the Digital Personal Data Protection (DPDP) standards. We specialize in FinTech and SaaS solutions, meaning the data we handle is critical. This policy applies to all users of our platforms, API consumers, and corporate clients.</p>
      </div>

      <div id="section-1">
        <h2>2. Detailed Information Collection</h2>
        <h3>2.1 Explicit Personal Identifiers</h3>
        <p>We collect information that identifies you as an individual or business entity when you register for our services or request a demo. This includes:</p>
        <ul>
          <li><strong>Identity Data:</strong> Full legal name, business registration certificates, and professional titles.</li>
          <li><strong>Contact Data:</strong> Business email addresses, verified phone numbers, and physical office locations.</li>
          <li><strong>Communication Data:</strong> Records of support tickets, email correspondence, and interaction logs with our team.</li>
        </ul>
        <h3>2.2 Financial & Transactional Data</h3>
        <p>Given our FinTech focus, we process high-sensitivity data through rigorous security layers:</p>
        <ul>
          <li><strong>Billing Details:</strong> GST numbers, billing addresses, and payment history.</li>
          <li><strong>Transaction Metadata:</strong> When using our APIs (AEPS, DMT, Payouts), we process transaction IDs, amounts, and beneficiary identifiers.</li>
          <li><strong>PCI-DSS Compliance:</strong> All credit/debit card processing is handled by Tier-1 payment gateways. We never store raw card numbers, CVVs, or biometric data on our internal servers.</li>
        </ul>
        <h3>2.3 Automated Technical Tracking</h3>
        <p>Our servers automatically log information about your digital footprint to optimize platform performance:</p>
        <ul>
          <li><strong>Device Fingerprinting:</strong> IP addresses, browser engine details, and operating system versions.</li>
          <li><strong>Geolocation:</strong> Approximate location data used for fraud prevention and regional compliance.</li>
          <li><strong>Usage Metrics:</strong> Clickstream data, session durations, and API latency reports.</li>
        </ul>
      </div>

      <div id="section-2">
        <h2>3. Processing Rationale & Usage</h2>
        <p>We do not process data without a specific legal basis. Our usage includes:</p>
        <ul>
          <li><strong>Service Fulfillment:</strong> Managing your Gaurya account, enabling API integrations, and processing SaaS subscriptions.</li>
          <li><strong>Platform Security:</strong> Monitoring for unauthorized login attempts, preventing fraudulent AEPS transactions, and maintaining system integrity.</li>
          <li><strong>Service Optimization:</strong> Using anonymized usage data to identify bottlenecks in our software and improve the user interface.</li>
          <li><strong>Legal Compliance:</strong> Fulfilling KYC requirements as mandated by financial regulators and reporting to law enforcement when legally obligated.</li>
        </ul>
      </div>

      <div id="section-3">
        <h2>4. Data Sharing & Third-Party Protocols</h2>
        <p>We maintain a strict "No Sale of Data" policy. Sharing occurs only under these strictly defined conditions:</p>
        <ul>
          <li><strong>Strategic Service Providers:</strong> We share data with cloud hosting providers (AWS/Azure), transaction SMS gateways, and analytics partners who are contractually bound to our privacy standards.</li>
          <li><strong>Financial Intermediaries:</strong> Data is shared with banking partners and clearing houses necessary to complete your DMT or Payout requests.</li>
          <li><strong>Legal Mandates:</strong> If required by the Reserve Bank of India (RBI) or other statutory bodies, we may disclose information to comply with judicial proceedings.</li>
        </ul>
      </div>

      <div id="section-4">
        <h2>5. Advanced Security Infrastructure</h2>
        <p>Gaurya Technologies employs a multi-layered security defense strategy:</p>
        <ul>
          <li><strong>End-to-End Encryption:</strong> Data in transit is protected via TLS 1.3, and sensitive data at rest is encrypted using AES-256 standards.</li>
          <li><strong>Access Control:</strong> We follow the "Principle of Least Privilege" (PoLP). Only authorized personnel with MFA (Multi-Factor Authentication) can access production databases.</li>
          <li><strong>Regular Audits:</strong> We conduct periodic vulnerability assessments and penetration testing (VAPT) to identify and mitigate potential threats.</li>
        </ul>
      </div>

      <div id="section-5">
        <h2>6. Cookies & Behavioral Tracking</h2>
        <p>We use cookies to distinguish you from other users. This helps us provide you with a customized experience. We categorize our cookies into:</p>
        <ul>
          <li><strong>Essential:</strong> Required for account login and secure session management.</li>
          <li><strong>Functional:</strong> Used to remember your preferences (e.g., language or theme settings).</li>
          <li><strong>Performance:</strong> Aggregated data provided by Google Analytics to help us understand page traffic patterns.</li>
        </ul>
      </div>

      <div id="section-6">
        <h2>7. Regulatory Rights & Empowerment</h2>
        <p>In alignment with global data protection laws, you possess the following rights:</p>
        <ul>
          <li><strong>Right to Rectification:</strong> You can update your business or personal details at any time through the dashboard.</li>
          <li><strong>Right to Erasure (Right to be Forgotten):</strong> You may request the deletion of your data, provided it is not required for legal/financial record-keeping.</li>
          <li><strong>Right to Data Portability:</strong> You can request a copy of your transactional data in a machine-readable format.</li>
          <li><strong>Withdrawal of Consent:</strong> You can opt-out of marketing communications by clicking "Unsubscribe" in any of our emails.</li>
        </ul>
      </div>

      <div id="section-7">
        <h2>8. Data Retention Policy</h2>
        <p>We retain your data only as long as your account is active or as needed to provide you services. In specific cases, we are legally required to retain transaction logs for up to 7 years to comply with financial auditing and anti-money laundering (AML) regulations.</p>
      </div>

      <div id="section-8">
        <h2>9. Policy Governance & Updates</h2>
        <p>Gaurya Technologies reserves the right to modify this policy. Significant changes will be notified via email or a prominent dashboard notification. Your continued use of our services post-update constitutes acceptance of the revised terms.</p>
      </div>
    </LegalLayout>
  </>
)

export const TermsOfUse = () => (
  <>
    <SEOMeta
      title="Terms & Conditions | Gaurya Technologies Agreement"
      description="Review the legally binding terms and conditions for using Gaurya Technologies' AePS portals, DMT platforms, NBFC software, and SaaS API ecosystems."
      keywords="Gaurya Technologies terms of service, B2B SaaS usage policy India, AePS service agreement, merchant portal terms conditions, API usage agreement fintech"
      ogTitle="Terms & Conditions | Gaurya Technologies – B2B FinTech"
      ogDescription="Legal terms governing use of Gaurya Technologies software platforms, APIs, portals, and B2B fintech services. Read before proceeding."
    />
    <LegalLayout
      title="Terms & Conditions"
      subtitle="The comprehensive legal framework governing the use of Gaurya Technologies software and services."
      sections={[
        'Binding Agreement',
        'Scope of Services',
        'Operational Obligations',
        'Payment Governance',
        'Intellectual Property',
        'Confidentiality',
        'Liability Limits',
        'Service Termination'
      ]}
    >
      <div id="section-0">
        <h2>1. Binding Acceptance of Terms</h2>
        <p>This document constitutes a legally binding agreement between you (the "User" or "Client") and Gaurya Technologies Pvt. Ltd. By accessing our website, purchasing our SaaS services, or integrating our APIs, you acknowledge that you have read, understood, and agreed to be bound by these Terms & Conditions. If you do not agree, you must immediately cease all use of our services.</p>
      </div>

      <div id="section-1">
        <h2>2. Detailed Scope of Services</h2>
        <p>Gaurya Technologies specializes in high-end digital solutions, including but not limited to:</p>
        <ul>
          <li><strong>Enterprise Software:</strong> Custom-built ERP, CRM, and business automation tools.</li>
          <li><strong>FinTech Infrastructure:</strong> AEPS, DMT, BBPS, and Payout API gateways.</li>
          <li><strong>Web & Mobile:</strong> Full-stack development using modern frameworks.</li>
          <li><strong>Consultancy:</strong> Strategic IT advisory and digital transformation roadmaps.</li>
        </ul>
      </div>

      <div id="section-2">
        <h2>3. Operational Obligations</h2>
        <p>As a user of our platform, you agree to the following standards:</p>
        <ul>
          <li><strong>Account Integrity:</strong> You are responsible for maintaining the secrecy of your login credentials and API keys. Any action taken through your account is deemed your legal responsibility.</li>
          <li><strong>Lawful Use:</strong> You shall not use our FinTech services for money laundering, terrorism financing, or any activity that violates RBI guidelines.</li>
          <li><strong>API Usage:</strong> You shall not attempt to reverse-engineer our code, bypass security throttling, or engage in any "scraping" of our data.</li>
        </ul>
      </div>

      <div id="section-3">
        <h2>4. Payment Governance & Taxes</h2>
        <p>All financial engagements follow these protocols:</p>
        <ul>
          <li><strong>Milestone Payments:</strong> For custom projects, payments are due upon the completion of predefined milestones (e.g., Wireframing, Beta, Launch).</li>
          <li><strong>Late Fees:</strong> We reserve the right to charge interest on overdue invoices or suspend API access for non-payment.</li>
          <li><strong>Taxation:</strong> Prices quoted are exclusive of GST. Applicable taxes will be added to the invoice as per the prevailing laws of the Government of India.</li>
        </ul>
      </div>

      <div id="section-4">
        <h2>5. Intellectual Property (IP) Rights</h2>
        <p>Unless explicitly stated in a project-specific contract:</p>
        <ul>
          <li><strong>Company IP:</strong> All code, designs, documentation, and logic within the Gaurya platform are the exclusive property of Gaurya Technologies.</li>
          <li><strong>License Grant:</strong> Upon full payment, clients are granted a non-exclusive, non-transferable license to use the delivered software for their specific business needs.</li>
          <li><strong>Restrictions:</strong> You may not resell our software components or white-label our proprietary tools without written consent.</li>
        </ul>
      </div>

      <div id="section-5">
        <h2>6. Strict Confidentiality</h2>
        <p>Both parties agree that during the course of business, sensitive information regarding business strategy, pricing, and technical logic will be shared. Both Gaurya and the Client agree to keep such information strictly confidential and not disclose it to any third party for a period of 5 years post-engagement.</p>
      </div>

      <div id="section-6">
        <h2>7. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, Gaurya Technologies shall not be liable for:</p>
        <ul>
          <li><strong>Indirect Losses:</strong> Loss of profits, data corruption, or business interruption.</li>
          <li><strong>Third-Party Failure:</strong> Issues caused by external banking partners, hosting providers, or internet service providers.</li>
          <li><strong>Maximum Liability:</strong> Our total liability for any claim shall not exceed the amount paid by you for the specific service in the 3 months preceding the claim.</li>
        </ul>
      </div>

      <div id="section-7">
        <h2>8. Service Termination & Suspension</h2>
        <p>We reserve the right to terminate or suspend your access immediately, without prior notice, if you breach these Terms. Upon termination, your right to use the service will cease, and any outstanding payments become immediately due.</p>
      </div>
    </LegalLayout>
  </>
)

export const RefundPolicy = () => (
  <>
    <SEOMeta
      title="Refund & Cancellation Policy | Gaurya Technologies"
      description="Understand the refund and cancellation terms for Gaurya Technologies software licenses, API keys, ERP modules, and custom SaaS development projects."
      keywords="Gaurya Technologies refund policy, B2B software cancellation policy, SaaS subscription refund India, API key non-refundable, fintech portal refund terms"
      ogTitle="Refund & Cancellation Policy | Gaurya Technologies B2B"
      ogDescription="Clear guidelines on cancellations, partial refunds, and non-refundable segments for Gaurya Technologies B2B software products and digital services."
    />
    <LegalLayout
      title="Refund & Cancellation"
      subtitle="Our structured policy regarding service cancellations and financial refund requests."
      sections={[
        'Refund Principles',
        'Cancellation Protocol',
        'Non-Refundable Costs',
        'Dispute Resolution'
      ]}
    >
      <div id="section-0">
        <h2>1. Refund Principles</h2>
        <p>At Gaurya Technologies, we provide digital services and custom software which involve significant human capital and resource allocation. As a general rule, all payments made are **non-refundable**. However, we value our clients and may consider refund requests in the following specific scenarios:</p>
        <ul>
          <li><strong>Billing Errors:</strong> Duplicate payments or incorrect invoice amounts.</li>
          <li><strong>Non-Delivery:</strong> If the company fails to initiate the project within the agreed-upon grace period after the initial payment.</li>
        </ul>
        <p>Approved refunds are processed through the original payment method within **7–15 business days**.</p>
      </div>

      <div id="section-1">
        <h2>2. Cancellation Protocol</h2>
        <p>We understand that business priorities change. If you wish to cancel an ongoing project or subscription:</p>
        <ul>
          <li><strong>Written Notice:</strong> Cancellation requests must be submitted via your registered email to our billing department.</li>
          <li><strong>Prorated Charges:</strong> Clients are liable to pay for all work completed up to the official date of cancellation. This includes research, design work, and early-stage development.</li>
          <li><strong>Notice Period:</strong> For recurring SaaS subscriptions, a 30-day notice is required to prevent the next billing cycle.</li>
        </ul>
      </div>

      <div id="section-2">
        <h2>3. Strictly Non-Refundable Services</h2>
        <p>Certain costs incurred by the company on your behalf cannot be recovered and are therefore non-refundable under any circumstances:</p>
        <ul>
          <li><strong>Custom Software Development:</strong> Once the development sprint has commenced.</li>
          <li><strong>Infrastructure Costs:</strong> Domain registrations, SSL certificates, and third-party hosting fees.</li>
          <li><strong>API License Keys:</strong> Once the API keys have been generated and shared with the client.</li>
          <li><strong>Consultancy Fees:</strong> Charges for professional advisory sessions already conducted.</li>
        </ul>
      </div>

      <div id="section-3">
        <h2>4. Dispute Resolution</h2>
        <p>Before initiating a chargeback through your bank, we encourage you to contact our support team. Most issues can be resolved through project adjustments or credit for future services. Unauthorized chargebacks will lead to immediate account suspension and blacklisting from our API networks.</p>
      </div>
    </LegalLayout>
  </>
)

export const DeliveryPolicy = () => (
  <>
    <SEOMeta
      title="Delivery Policy | Gaurya Technologies Software Delivery"
      description="Learn how Gaurya Technologies delivers AePS portals, ERP platforms, and custom SaaS software — including sprint timelines, handoff protocols, and force majeure clauses."
      keywords="Gaurya Technologies software delivery, fintech portal go-live timeline, ERP delivery India, SaaS product handoff policy, custom software delivery schedule"
      ogTitle="Software Delivery Policy | Gaurya Technologies India"
      ogDescription="Delivery timelines, handoff methodology, client responsibilities, and force majeure clauses for all Gaurya Technologies B2B software products."
    />
    <LegalLayout
      title="Delivery Policy"
      subtitle="Understanding the timelines and methodologies for our digital project delivery."
      sections={[
        'Delivery Framework',
        'Methodology',
        'Mitigating Delays',
        'Client Responsibilities'
      ]}
    >
      <div id="section-0">
        <h2>1. Project Delivery Framework</h2>
        <p>Gaurya Technologies follows a structured delivery lifecycle to ensure quality and precision. Timelines are finalized during the Discovery phase and are based on:</p>
        <ul>
          <li><strong>Scope Complexity:</strong> Number of features, integrations, and unique UI components.</li>
          <li><strong>Resource Allocation:</strong> The size of the dedicated team assigned to the project.</li>
          <li><strong>Approval Cycles:</strong> The speed at which the client provides feedback on design and beta versions.</li>
        </ul>
      </div>

      <div id="section-1">
        <h2>2. Methodology & Handoff</h2>
        <p>Since we deal with digital services, delivery is executed through the following channels:</p>
        <ul>
          <li><strong>Source Code Control:</strong> Access to private repositories (GitHub/GitLab) for custom projects.</li>
          <li><strong>Cloud Deployment:</strong> Direct deployment to the client's staging or production servers (AWS, GCP, or private servers).</li>
          <li><strong>Digital Handover:</strong> Credentials, API documentation, and user manuals sent via secure, encrypted email channels.</li>
        </ul>
      </div>

      <div id="section-2">
        <h2>3. Mitigating Delays & Force Majeure</h2>
        <p>We strive to meet every deadline, but delays may occur due to:</p>
        <ul>
          <li><strong>Scope Creep:</strong> Requests for new features mid-development will naturally extend delivery dates.</li>
          <li><strong>Third-Party Dependencies:</strong> Delays in banking API approvals or hosting provider downtimes.</li>
          <li><strong>Force Majeure:</strong> Events beyond our control, such as natural disasters, government regulations, or large-scale internet outages.</li>
        </ul>
      </div>

      <div id="section-3">
        <h2>4. Client Responsibilities for Timely Delivery</h2>
        <p>A successful delivery is a collaborative effort. We require clients to provide timely feedback, necessary API documentation from their side, and access to the required infrastructure. Failure to provide these within 72 hours of a request may result in a shift of the final delivery date.</p>
      </div>
    </LegalLayout>
  </>
)

