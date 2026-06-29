import { useState } from 'react';

const CATEGORIES = ['All', 'Web', 'Mobile', 'Cyber Security', 'E-Commerce'];

const PROJECTS = [
  { id: 1, title: 'FinTech Dashboard',   category: 'Web',           tech: ['React', 'Node.js', 'MongoDB'],      desc: 'Real-time financial analytics platform with live market data and portfolio tracking.',                         gradient: 'linear-gradient(135deg,#0A2463,#1E88E5)', letter: 'F' },
  { id: 2, title: 'ShopEase Mobile',     category: 'Mobile',        tech: ['React Native', 'Firebase'],          desc: 'Cross-platform e-commerce app with AR try-on feature and instant checkout.',                               gradient: 'linear-gradient(135deg,#00B4D8,#0A2463)', letter: 'S' },
  { id: 3, title: 'SecureBank Audit',    category: 'Cyber Security',tech: ['Pentest', 'VAPT', 'ISO 27001'],     desc: 'Comprehensive security audit for a regional bank — 40+ critical vulnerabilities patched.',                  gradient: 'linear-gradient(135deg,#1565C0,#00B4D8)', letter: 'B' },
  { id: 4, title: 'MedStore Online',     category: 'E-Commerce',    tech: ['Next.js', 'Stripe', 'PostgreSQL'],  desc: 'Full-featured pharmaceutical e-commerce with prescription management system.',                             gradient: 'linear-gradient(135deg,#1E88E5,#26C6DA)', letter: 'M' },
  { id: 5, title: 'EduLearn Platform',   category: 'Web',           tech: ['React', 'Python', 'AWS'],            desc: 'LMS platform serving 10,000+ students with live classes and AI-driven recommendations.',                    gradient: 'linear-gradient(135deg,#0A2463,#26C6DA)', letter: 'E' },
  { id: 6, title: 'RideApp Driver',      category: 'Mobile',        tech: ['Flutter', 'Google Maps', 'Node.js'],desc: 'Driver-facing app for a ride-hailing startup — GPS tracking, earnings dashboard.',                         gradient: 'linear-gradient(135deg,#00B4D8,#1565C0)', letter: 'R' },
  { id: 7, title: 'Corporate VAPT',      category: 'Cyber Security',tech: ['Network Scan', 'Social Eng.'],      desc: 'Full vulnerability assessment for a 500-employee IT company. Zero breaches post-audit.',                   gradient: 'linear-gradient(135deg,#0A2463,#1E88E5)', letter: 'C' },
  { id: 8, title: 'FashionHub Store',    category: 'E-Commerce',    tech: ['Shopify', 'React', 'SEO'],           desc: 'Fashion brand online store with 3× conversion improvement through UX redesign.',                         gradient: 'linear-gradient(135deg,#1E88E5,#0A2463)', letter: 'H' },
  { id: 9, title: 'HR Management SaaS', category: 'Web',            tech: ['Vue.js', 'Django', 'Docker'],       desc: 'Cloud-based HRMS with payroll, attendance, and performance management modules.',                           gradient: 'linear-gradient(135deg,#1565C0,#26C6DA)', letter: 'H' },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-32 bg-surface">
      <div className="section-container">

        {/* Header */}
        <div className="text-center max-w-[700px] mx-auto mb-16 reveal">
          <div className="section-tag">Our Work</div>
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-text-primary mt-2">
            Projects That Speak
          </h2>
          <p className="text-text-secondary text-[1.1rem] mt-4 leading-relaxed">
            A snapshot of our work across industries — each project delivered with precision and passion.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 justify-center flex-wrap mb-12 reveal">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-display text-sm font-medium px-5 py-2 rounded-full border
                transition-all duration-250 cursor-pointer
                ${active === cat
                  ? 'bg-grad-primary border-transparent text-white shadow-[0_4px_16px_rgba(30,136,229,0.3)]'
                  : 'bg-white border-[#E0EAFF] text-text-secondary hover:border-brand-light hover:text-brand-dark'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className="bg-white border border-[#E0EAFF] rounded-[20px] overflow-hidden
                transition-all duration-300 hover:-translate-y-1.5 hover:shadow-brand-xl
                hover:border-transparent cursor-pointer group reveal"
              data-delay={i * 60}
            >
              {/* Visual */}
              <div className="relative h-48 flex items-center justify-center overflow-hidden"
                style={{ background: p.gradient }}>
                <span className="font-display font-black text-[6rem] text-white/15 select-none
                  transition-transform duration-400 group-hover:scale-110">
                  {p.letter}
                </span>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-dark/70 backdrop-blur-sm
                  flex items-center justify-center opacity-0 group-hover:opacity-100
                  transition-opacity duration-300">
                  <span className="bg-white text-brand-dark font-display font-bold text-sm
                    px-6 py-2 rounded-full translate-y-2.5 group-hover:translate-y-0
                    transition-transform duration-300">
                    View Project
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                  <span className="text-[0.72rem] font-semibold text-brand-light uppercase tracking-widest">
                    {p.category}
                  </span>
                  <div className="flex gap-1.5 flex-wrap">
                    {p.tech.map((t) => (
                      <span key={t}
                        className="bg-surface text-text-muted font-mono text-[0.68rem]
                          px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="font-display font-bold text-[1.05rem] text-text-primary mb-1.5">{p.title}</h3>
                <p className="text-text-secondary text-[0.82rem] leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
