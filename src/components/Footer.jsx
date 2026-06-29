import logo from '../assets/logo.png';

const SERVICES_LIST = ['Website Development', 'Mobile App Development', 'E-Commerce Solutions', 'UI/UX Design', 'SEO & Marketing', 'Penetration Testing', 'Network Security', 'Cyber Security Audit'];
const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  // { label: 'Pricing',   href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];
const scroll = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    )
  },
  {
    name: 'Instagram',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )
  },
  {
    name: 'Twitter',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  {
    name: 'GitHub',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    )
  }
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-dark text-white">

      {/* Top */}
      <div className="section-container py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12">

          {/* Brand */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="CyberCodersHub" className="h-10 w-auto object-contain brightness-0 invert" />
              <div className="flex flex-col leading-none">
                <span className="font-display font-extrabold text-base">
                  <span className="text-brand-accent-light">Cyber</span>
                  <span className="text-white">Coders</span>
                  <span className="text-white/70">Hub</span>
                </span>
                <span className="text-[0.6rem] text-white/40 tracking-[0.08em] uppercase mt-0.5">
                  Code · Secure · Innovate
                </span>
              </div>
            </div>

            <p className="text-white/60 text-[0.875rem] leading-[1.75] mb-6">
              Professional IT solutions & cybersecurity services. Founded by MCA graduates
              committed to building secure, scalable digital products.
            </p>

            {[
              { label: 'Phone', value: '8760306705', href: 'tel:8760306705' },
              { label: 'Email', value: 'hello@cybercodershub.com', href: 'mailto:hello@cybercodershub.com' },
            ].map((c) => (
              <div key={c.label} className="mb-3">
                <span className="block text-[0.68rem] uppercase tracking-[0.08em] text-white/40 mb-0.5">{c.label}</span>
                <a href={c.href} className="font-display font-semibold text-[0.9rem] text-white hover:text-brand-accent-light transition-colors">
                  {c.value}
                </a>
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-[0.85rem] uppercase tracking-[0.05em] text-white mb-5
              pb-3 relative after:absolute after:bottom-0 after:left-0 after:w-6 after:h-0.5
              after:bg-brand-accent after:rounded-full">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}
                    className="text-white/55 text-[0.875rem] transition-all duration-200
                      hover:text-white hover:pl-1 inline-block"
                    onClick={(e) => { e.preventDefault(); scroll(l.href); }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-[0.85rem] uppercase tracking-[0.05em] text-white mb-5
              pb-3 relative after:absolute after:bottom-0 after:left-0 after:w-6 after:h-0.5
              after:bg-brand-accent after:rounded-full">
              Our Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {SERVICES_LIST.map((s) => (
                <li key={s}>
                  <a href="#services"
                    className="text-white/55 text-[0.875rem] transition-all duration-200
                      hover:text-white hover:pl-1 inline-block"
                    onClick={(e) => { e.preventDefault(); scroll('#services'); }}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA + Social */}
          <div>
            <h4 className="font-display font-bold text-[0.85rem] uppercase tracking-[0.05em] text-white mb-5
              pb-3 relative after:absolute after:bottom-0 after:left-0 after:w-6 after:h-0.5
              after:bg-brand-accent after:rounded-full">
              Start a Project
            </h4>
            <p className="text-white/60 text-[0.875rem] leading-relaxed mb-5">
              Ready to build something amazing? Let's talk about your next project.
            </p>
            <a href="#contact"
              className="block text-center font-display font-bold text-[0.9rem] py-3 rounded-full
                bg-white text-brand-dark transition-all duration-250 hover:bg-white/90
                hover:-translate-y-0.5 mb-6"
              onClick={(e) => { e.preventDefault(); scroll('#contact'); }}>
              Get a Free Quote
            </a>

            {/* Social */}
            <div className="flex gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.name} href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/15
                    flex items-center justify-center text-white/65
                    transition-all duration-200 hover:bg-brand-accent hover:border-brand-accent
                    hover:text-white hover:-translate-y-0.5">
                  {s.svg}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-5 flex flex-col sm:flex-row items-center
          justify-between gap-3 flex-wrap">
          <p className="text-white/40 text-[0.82rem]">© {year} CyberCodersHub. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((l) => (
              <a key={l} href="#"
                className="text-white/40 text-[0.8rem] hover:text-white/75 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
