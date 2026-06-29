import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home', 'services', 'about', 'portfolio', 'contact'];
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300
        ${scrolled
          ? 'py-2 bg-white/97 shadow-[0_4px_30px_rgba(10,36,99,0.08)] border-b border-[#E0EAFF]'
          : 'py-4 bg-white/85 backdrop-blur-md'
        }`}
    >
      <div className="section-container flex items-center gap-8">

        {/* ── Logo ── */}
        <a
          href="#home"
          className="flex items-center gap-3 flex-shrink-0"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
        >
          <img src={logo} alt="CyberCodersHub" className="h-10 w-auto object-contain" />
          <div className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-base tracking-wide">
              <span className="text-brand-dark">Cyber</span>
              <span className="text-brand-light">Coders</span>
              <span className="text-text-primary">Hub</span>
            </span>
            <span className="font-body text-[0.6rem] text-text-muted tracking-[0.08em] uppercase mt-0.5">
              Code · Secure · Innovate
            </span>
          </div>
        </a>

        {/* ── Desktop nav ── */}
        <ul className="hidden lg:flex items-center gap-1 ml-auto">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`relative font-display text-[0.9rem] font-medium px-3 py-1.5 rounded-lg
                    transition-colors duration-200 group
                    ${isActive ? 'text-brand-dark font-semibold' : 'text-text-secondary hover:text-brand-dark'}`}
                >
                  {link.label}
                  {/* animated underline */}
                  <span
                    className={`absolute bottom-[-2px] left-1/2 -translate-x-1/2 h-0.5 rounded-full
                      bg-gradient-to-r from-brand-accent to-brand-light
                      transition-all duration-300
                      ${isActive ? 'w-[60%]' : 'w-0 group-hover:w-[60%]'}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* ── CTA ── */}
        <a
          href="#contact"
          className="hidden lg:inline-flex btn-primary text-sm px-6 py-2.5 ml-2"
          onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
        >
          <span>Get a Quote</span>
        </a>

        {/* ── Hamburger ── */}
        <button
          className="flex lg:hidden flex-col gap-[5px] w-8 ml-auto p-1 bg-transparent"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 bg-brand-dark rounded-full transition-all duration-300
            ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block h-0.5 bg-brand-dark rounded-full transition-all duration-300
            ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block h-0.5 bg-brand-dark rounded-full transition-all duration-300
            ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* ── Mobile menu ── */}
      <div
        className={`flex lg:hidden flex-col items-center gap-1 px-6 overflow-hidden
          transition-all duration-400
          ${menuOpen ? 'max-h-[400px] pb-6 pt-2' : 'max-h-0'}`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-display text-base font-medium text-text-secondary w-full text-center
              py-3 px-6 rounded-lg transition-all duration-200 hover:bg-[#EBF2FF] hover:text-brand-dark"
            onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn-primary w-full justify-center mt-2"
          onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
        >
          <span>Get a Quote</span>
        </a>
      </div>
    </nav>
  );
}
