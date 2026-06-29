import { useState, useEffect, useRef } from 'react';

const STATS = [
  { val: 150, suffix: '+', label: 'Projects Delivered', desc: 'Across web, mobile & security' },
  { val: 80,  suffix: '+', label: 'Happy Clients',      desc: 'From startups to enterprises' },
  { val: 5,   suffix: '+', label: 'Years Experience',   desc: 'Building digital solutions' },
  { val: 99,  suffix: '%', label: 'Client Satisfaction',desc: 'We measure success by yours' },
];

const REASONS = [
  { title: 'MCA Graduate Team',     desc: 'Founded and led by MCA graduates with deep technical expertise.' },
  { title: 'Full-Stack Capability', desc: 'We handle everything from design to deployment, one team.' },
  { title: 'Security-First Approach',desc: 'Every solution we build has security baked in from day one.' },
  { title: 'Agile & Transparent',   desc: 'Regular updates, clear timelines, no surprises.' },
  { title: 'Post-Launch Support',   desc: '3 months free support after every project delivery.' },
  { title: 'Scalable Architecture', desc: 'Built to grow with your business, not just for today.' },
];

const TECH_CATEGORIES = [
  {
    name: 'Frontend',
    techs: [
      {
        name: 'React',
        color: '#61DAFB',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="6">
            <circle cx="50" cy="50" r="10" fill="currentColor"/>
            <ellipse cx="50" cy="50" rx="38" ry="14" transform="rotate(0 50 50)"/>
            <ellipse cx="50" cy="50" rx="38" ry="14" transform="rotate(60 50 50)"/>
            <ellipse cx="50" cy="50" rx="38" ry="14" transform="rotate(120 50 50)"/>
          </svg>
        )
      },
      {
        name: 'Next.js',
        color: '#000000',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M50 0a50 50 0 1 0 0 100A50 50 0 0 0 50 0zm-18 28h8v12l16-16h10L50 42l18 30h-10L44 48l-12 12V28zm18 16V28h8v16h-8z"/>
          </svg>
        )
      },
      {
        name: 'TypeScript',
        color: '#3178C6',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <rect width="90" height="90" x="5" y="5" rx="10" />
            <text x="35" y="65" fill="white" fontSize="36" fontFamily="Inter, sans-serif" fontWeight="900">T</text>
            <text x="58" y="65" fill="white" fontSize="36" fontFamily="Inter, sans-serif" fontWeight="900">S</text>
          </svg>
        )
      },
      {
        name: 'Tailwind',
        color: '#38BDF8',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M50 30c-8.8 0-14 4.4-15.6 13.2C38 38.8 42.4 38 47.6 40.8c5.2 2.8 8.8 6.4 12 9.6 4.8 4.8 10.4 8.8 18 8.8 8.8 0 14-4.4 15.6-13.2-3.6 4.4-8 5.2-13.2 2.4-5.2-2.8-8.8-6.4-12-9.6-4.8-4.8-10.4-8.8-18-8.8zM24 52c-8.8 0-14 4.4-15.6 13.2 3.6-4.4 8-5.2 13.2-2.4 5.2 2.8 8.8 6.4 12 9.6 4.8 4.8 10.4 8.8 18 8.8 8.8 0 14-4.4 15.6-13.2-3.6 4.4-8 5.2-13.2 2.4-5.2-2.8-8.8-6.4-12-9.6-4.8-4.8-10.4-8.8-18-8.8z"/>
          </svg>
        )
      },
      {
        name: 'Vue.js',
        color: '#4FC08D',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <polygon points="50,15 82,70 66,70 50,42 34,70 18,70" />
            <polygon points="50,38 72,70 61,70 50,52 39,70 28,70" fill="white" />
            <polygon points="50,52 61,70 39,70" fill="#35495E" />
          </svg>
        )
      },
      {
        name: 'Angular',
        color: '#DD0031',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <polygon points="50,10 88,24 80,75 50,92 20,75 12,24" />
            <polygon points="50,16 80,27 73,70 50,84 27,70 20,27" fill="#C3002F" />
            <path d="M50 22L30 68h8l5-12h14l5 12h8L50 22zm-5 28l5-12 5 12H45z" fill="white" />
          </svg>
        )
      }
    ]
  },
  {
    name: 'Backend',
    techs: [
      {
        name: 'Node.js',
        color: '#339933',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M50 10L15 30v40l35 20 35-20V30L50 10zm-5 70.3L23 66.8V37.2l22 13.5v39.6zm10 0V50.7l22-13.5v29.6l-22 13.5zM50 42.6L27 28.5l23-14.1 23 14.1-23 14.1z"/>
          </svg>
        )
      },
      {
        name: 'Python',
        color: '#3776AB',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M50 8C26.8 8 28 28 28 28h11v3.3H23.7C13.2 31.3 8 38 8 50.3c0 12.3 8.3 19 19.3 19h7v-9.5c0-11 9-20.2 20-20.2h19.5v-11s.5-20.6-23.8-20.6z"/>
            <path d="M50 92c23.2 0 22-20 22-20H61v-3.3h15.3c10.5 0 15.7-6.7 15.7-19 0-12.3-8.3-19-19.3-19h-7v9.5c0 11-9 20.2-20 20.2H26.2v11s-.5 20.6 23.8 20.6z"/>
          </svg>
        )
      },
      {
        name: 'Laravel',
        color: '#FF2D20',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="6">
            <path d="M15 15l25 15v40L15 85V15z"/>
            <path d="M45 25l25 15v35L45 90V25z"/>
          </svg>
        )
      },
      {
        name: 'AWS',
        color: '#FF9900',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M50 15c-18 0-33 12-33 28 0 10 7 19 18 24l-3 8 10-5c3 1 6 1 8 1 18 0 33-12 33-28S68 15 50 15z" fill="none" stroke="currentColor" strokeWidth="5"/>
            <path d="M25 78c15 8 35 10 50 2" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round"/>
            <path d="M72 74l6 8-8 2" stroke="currentColor" strokeWidth="5" fill="none"/>
          </svg>
        )
      },
      {
        name: '.NET',
        color: '#512BD4',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="6">
            <circle cx="50" cy="50" r="42" />
            <path d="M35 50c0-8 15-8 15 0s15 8 15 0s-15-8-15 0s-15 8-15 0z" strokeWidth="5" />
          </svg>
        )
      },
      {
        name: 'Java',
        color: '#ED8B00',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="5">
            <path d="M30 45h35c0 15-8 25-17.5 25S30 60 30 45z" fill="currentColor" stroke="none" />
            <path d="M30 45h35c0 15-8 25-17.5 25S30 60 30 45zm35 5c6 0 10 4 10 8s-4 8-10 8" />
            <path d="M25 75h45" strokeWidth="6" strokeLinecap="round" />
            <path d="M40 35c2-6-2-12 0-18M50 35c2-6-2-12 0-18" strokeWidth="4" strokeLinecap="round" />
          </svg>
        )
      }
    ]
  },
  {
    name: 'Database',
    techs: [
      {
        name: 'MongoDB',
        color: '#47A248',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M50 5C50 5 25 25 25 50c0 20 15 35 25 45c10-10 25-25 25-45C75 25 50 5 50 5zm0 80c-6-10-15-22-15-35c0-15 15-33 15-33s15 18 15 33c0 13-9 25-15 35z"/>
          </svg>
        )
      },
      {
        name: 'PostgreSQL',
        color: '#4169E1',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="5">
            <path d="M30 25C20 35 20 65 30 75c8 8 22 8 30 0c8-8 8-22 0-30L45 30"/>
            <circle cx="50" cy="50" r="35"/>
          </svg>
        )
      },
      {
        name: 'MySQL',
        color: '#00758F',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="5">
            <path d="M20 70s15-15 30-15 30 15 30 15M50 20C40 30 40 50 50 60s20 10 20-20-10-30-20-40z" fill="currentColor"/>
          </svg>
        )
      },
      {
        name: 'Redis',
        color: '#DC382D',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M50 10L15 28l35 18 35-18-35-18zm0 24L18 50l32 16 32-16-32-16zm0 24L18 72l32 16 32-16-32-16z"/>
          </svg>
        )
      },
      {
        name: 'Firebase',
        color: '#FFCA28',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M15 70l35-30 35 30-35 15L15 70z" fill="#FFCA28"/>
            <path d="M15 70l35-30V85L15 70z" fill="#FFA000"/>
            <path d="M18 68l26-45 6 10-18 35 12-25 12 10-18 20L18 68z" fill="#F57C00"/>
          </svg>
        )
      },
      {
        name: 'Oracle',
        color: '#F80000',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="8">
            <ellipse cx="50" cy="50" rx="38" ry="28" />
          </svg>
        )
      }
    ]
  },
  {
    name: 'Cyber Security',
    techs: [
      {
        name: 'Kali Linux',
        color: '#557C93',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M82 25c-5 1-25 15-32 30s-15 25-32 27c15-5 35-20 40-35s8-20 24-22z"/>
            <path d="M18 75c10-10 20-30 32-30s25 15 32 30" stroke="currentColor" strokeWidth="4" fill="none"/>
          </svg>
        )
      },
      {
        name: 'Wireshark',
        color: '#1679A7',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M15 70c20-10 40-20 50-45s10-15 5-20c-5-2-12 10-25 25S20 60 15 70z"/>
            <path d="M85 80c-20 2-40-5-50-20S20 40 30 30" stroke="currentColor" strokeWidth="4" fill="none"/>
          </svg>
        )
      },
      {
        name: 'Metasploit',
        color: '#0F2C59',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="6">
            <path d="M50 10L15 45v40l35 10 35-10V45L50 10z"/>
            <path d="M50 30L25 55h50L50 30z" fill="currentColor"/>
          </svg>
        )
      },
      {
        name: 'OWASP / VAPT',
        color: '#0A2463',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="6">
            <rect x="25" y="40" width="50" height="40" rx="5"/>
            <path d="M35 40v-10c0-8 6-15 15-15s15 7 15 15v10"/>
          </svg>
        )
      },
      {
        name: 'Nmap',
        color: '#2F80ED',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="5">
            <circle cx="50" cy="50" r="42" />
            <circle cx="50" cy="50" r="28" />
            <circle cx="50" cy="50" r="14" />
            <line x1="50" y1="8" x2="50" y2="92" />
            <line x1="8" y1="50" x2="92" y2="50" />
            <path d="M50 50L80 20" strokeWidth="6" strokeLinecap="round" />
          </svg>
        )
      },
      {
        name: 'Burp Suite',
        color: '#FF6633',
        svg: (
          <svg viewBox="0 0 100 100" className="w-5 h-5" fill="currentColor">
            <path d="M10 30L50 10l40 20v40L50 90L10 70V30z" fill="none" stroke="currentColor" strokeWidth="6" />
            <circle cx="35" cy="40" r="6" />
            <circle cx="65" cy="40" r="6" />
            <circle cx="50" cy="65" r="8" />
            <path d="M35 40h30v25H35z" fill="none" stroke="currentColor" strokeWidth="4" />
          </svg>
        )
      }
    ]
  }
];

function StatCounter({ stat, visible }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const duration = 2000;
    const startTime = performance.now();
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * stat.val));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(stat.val);
    };
    requestAnimationFrame(step);
  }, [visible, stat.val]);

  return (
    <div className="bg-white border border-[#E0EAFF] rounded-[20px] p-8 text-center
      relative overflow-hidden transition-all duration-300 hover:shadow-brand-lg
      hover:-translate-y-1 group">
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-grad-primary
        scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
      <div className="font-display font-black text-[2.8rem] text-gradient-primary leading-none mb-2">
        {count}{stat.suffix}
      </div>
      <div className="font-display font-bold text-[0.95rem] text-text-primary mb-1">{stat.label}</div>
      <div className="text-[0.78rem] text-text-muted">{stat.desc}</div>
    </div>
  );
}

export default function About() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-32 bg-surface overflow-hidden">
      <div className="section-container">

        {/* Header */}
        <div className="text-center max-w-[700px] mx-auto mb-20 reveal">
          <div className="section-tag">Who We Are</div>
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-text-primary mt-2">
            About CyberCodersHub
          </h2>
          <p className="text-text-secondary text-[1.1rem] mt-4 leading-relaxed">
            We are a passionate team of developers, designers, and security experts united by one mission:
            to deliver premium websites, mobile applications, and custom software that are completely secured,
            fully audited, and accompanied by detailed penetration testing (VAPT) reports.
          </p>
        </div>

        {/* Stats grid */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {STATS.map((s) => (
            <StatCounter key={s.label} stat={s} visible={statsVisible} />
          ))}
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">

          {/* Left: Story */}
          <div className="reveal-left">
            <div className="section-tag">Our Story</div>
            <h3 className="font-display font-bold text-[1.6rem] text-text-primary mb-4">
              Built by Coders, Secured by Experts
            </h3>
            <p className="text-text-secondary text-[0.95rem] leading-[1.8] mb-4">
              CyberCodersHub was founded by a group of MCA graduates who saw a gap in the market —
              companies needed tech partners who understood both{' '}
              <strong className="text-brand-dark">development</strong> and{' '}
              <strong className="text-brand-dark">security</strong>. We built this agency to bridge that gap.
            </p>
            <p className="text-text-secondary text-[0.95rem] leading-[1.8] mb-8">
              Today, we serve clients across India and internationally — from solo entrepreneurs
              launching their first website to established companies needing enterprise-grade security audits.
            </p>

            {/* Tagline */}
            <div className="flex items-center gap-4 pt-6 border-t border-[#E0EAFF]">
              {['Code', 'Secure', 'Innovate'].map((word, i) => (
                <>
                  <span key={word} className="font-display font-black text-[1.1rem] text-brand-dark
                    tracking-[0.05em] uppercase">{word}</span>
                  {i < 2 && <span className="w-1.5 h-1.5 bg-brand-accent rounded-full" />}
                </>
              ))}
            </div>
          </div>

          {/* Right: Why Choose Us */}
          <div className="reveal-right">
            <div className="section-tag">Why Choose Us</div>
            <h3 className="font-display font-bold text-[1.6rem] text-text-primary mb-4">
              What Sets Us Apart
            </h3>
            <div className="flex flex-col gap-3">
              {REASONS.map((r) => (
                <div key={r.title}
                  className="flex items-start gap-3 p-3 rounded-xl transition-colors
                    duration-200 hover:bg-[#EBF2FF]">
                  <div className="w-6 h-6 rounded-full bg-grad-primary flex items-center
                    justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                      stroke="white" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-display font-bold text-[0.9rem] text-text-primary mb-0.5">
                      {r.title}
                    </div>
                    <div className="text-[0.82rem] text-text-muted leading-relaxed">{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="reveal mt-24">
          <div className="text-center mb-12">
            <div className="section-tag">Our Stack</div>
            <h3 className="font-display font-bold text-[clamp(1.5rem,3vw,2.2rem)] text-text-primary mt-2">
              Technologies We Work With
            </h3>
            <p className="text-text-secondary text-[1rem] mt-3 max-w-[600px] mx-auto leading-relaxed">
              We leverage modern tools, frameworks, and security suites to build fast, secure, and reliable digital ecosystems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {TECH_CATEGORIES.map((cat) => (
              <div key={cat.name} className="bg-white border border-[#E0EAFF] rounded-[24px] p-6 shadow-brand-sm hover:shadow-brand-md transition-all duration-300 relative group">
                <h4 className="font-display font-bold text-sm text-text-primary uppercase tracking-wider mb-4 border-b border-[#E0EAFF] pb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-light animate-pulse-dot"></span>
                  {cat.name}
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {cat.techs.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex items-center gap-2.5 p-2 rounded-xl border border-transparent hover:border-[#B8D0F0] hover:bg-[#F5F8FF] transition-all duration-200 group/item cursor-default"
                    >
                      <div className="transition-transform duration-300 group-hover/item:scale-110 flex-shrink-0" style={{ color: tech.color }}>
                        {tech.svg}
                      </div>
                      <span className="font-display text-[0.8rem] font-semibold text-text-secondary group-hover/item:text-text-primary transition-colors">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
