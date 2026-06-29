const WEB_SERVICES = [
  { id: 'web-dev',   title: 'Website Development',    color: '#1E88E5',
    desc: 'Professional, responsive business websites built with modern frameworks. From landing pages to enterprise portals.',
    features: ['Business Websites', 'Portfolio Sites', 'SEO Optimized', 'Mobile Responsive'] },
  { id: 'mobile',    title: 'Mobile Application',      color: '#00B4D8',
    desc: 'Native and cross-platform mobile apps for Android & iOS. Seamless user experience, pixel-perfect design.',
    features: ['Android & iOS', 'React Native', 'Cross-Platform', 'App Store Deploy'] },
  { id: 'ecomm',     title: 'E-Commerce Solutions',    color: '#0A2463',
    desc: 'Complete online store development with payment integration, inventory management, and analytics dashboards.',
    features: ['Payment Gateway', 'Inventory Mgmt', 'Admin Dashboard', 'Order Tracking'] },
  { id: 'webapp',    title: 'Web Applications',         color: '#1565C0',
    desc: 'Complex SaaS platforms, dashboards, CRM systems, and custom web applications tailored to your business.',
    features: ['SaaS Platforms', 'CRM Systems', 'API Integration', 'Real-time Data'] },
  { id: 'uiux',      title: 'UI/UX Design',             color: '#26C6DA',
    desc: 'Research-driven design that converts. Wireframes, prototypes, and pixel-perfect designs that users love.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'] },
  { id: 'seo',       title: 'SEO & Digital Marketing',  color: '#1E88E5',
    desc: 'Grow your organic reach with proven SEO strategies, content marketing, and performance tracking.',
    features: ['Technical SEO', 'Content Strategy', 'Analytics', 'Google Ads'] },
];

const CYBER_SERVICES = [
  { id: 'pentest',  title: 'Penetration Testing',       color: '#0A2463',
    desc: 'Simulate real-world cyber attacks to identify vulnerabilities before hackers do.',
    features: ['Web App Pentest', 'Network Testing', 'Social Engineering', 'Full Reports'] },
  { id: 'vapt',     title: 'Vulnerability Assessment',  color: '#1E88E5',
    desc: 'Comprehensive scanning and assessment of your infrastructure to identify and prioritize security gaps.',
    features: ['VAPT Reports', 'Risk Scoring', 'Remediation Plan', 'Compliance Check'] },
  { id: 'netsec',   title: 'Network Security',          color: '#00B4D8',
    desc: 'Firewall configuration, intrusion detection, VPN setup, and ongoing network monitoring.',
    features: ['Firewall Setup', 'IDS/IPS', 'VPN Config', '24/7 Monitoring'] },
  { id: 'consult',  title: 'Cyber Security Consulting', color: '#1565C0',
    desc: 'Strategic security advisory services to build a robust security posture and incident response framework.',
    features: ['Security Audits', 'Policy Design', 'CISO Advisory', 'Training'] },
  { id: 'comply',   title: 'Data Privacy & Compliance', color: '#0A2463',
    desc: 'GDPR, ISO 27001, and SOC 2 compliance implementation to protect your data and meet regulatory requirements.',
    features: ['GDPR', 'ISO 27001', 'SOC 2', 'HIPAA'] },
  { id: 'incident', title: 'Incident Response',         color: '#26C6DA',
    desc: 'Rapid response to security breaches — containment, forensics, recovery, and prevention.',
    features: ['24/7 Response', 'Forensics', 'Recovery', 'Post-Incident Report'] },
];

function ServiceCard({ service, index }) {
  return (
    <div
      className="card-base card-accent-top group cursor-default"
      data-delay={index * 80}
      style={{ '--accent-color': service.color }}
    >
      {/* Animated top border via ::before handled in CSS utility */}

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-5
          transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
        style={{ background: `${service.color}18`, color: service.color }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
        </svg>
      </div>

      <h3 className="font-display font-bold text-[1.1rem] text-text-primary mb-2.5">
        {service.title}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-5">{service.desc}</p>

      <ul className="flex flex-col gap-1.5 mb-6">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-[0.82rem] text-text-secondary font-medium">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: service.color }} />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 text-sm font-display font-semibold
          transition-all duration-200 hover:gap-2.5"
        style={{ color: service.color }}
        onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
      >
        Get Started →
      </a>
    </div>
  );
}

function SectionIntro({ tag, title, desc, className = '' }) {
  return (
    <div className={`text-center max-w-[700px] mx-auto mb-20 reveal ${className}`}>
      <div className="section-tag">{tag}</div>
      <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-text-primary mt-2">{title}</h2>
      <p className="text-text-secondary text-[1.1rem] mt-4 leading-relaxed">{desc}</p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="section-container">
        <SectionIntro
          tag="What We Build"
          title="IT & Development Services"
          desc="From concept to launch — we craft digital products that drive real business results."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {WEB_SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>

        <SectionIntro
          tag="What We Protect"
          title="Cyber Security Services"
          desc="Comprehensive security solutions to defend your digital assets against evolving threats."
          className="mt-24"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {CYBER_SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
