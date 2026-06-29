import { useState, useEffect } from 'react';

const TYPEWRITER_WORDS = [
  'Web Development',
  'Mobile Applications',
  'Cyber Security',
  'E-Commerce Solutions',
  'UI/UX Design',
  'Cloud Solutions',
];

const CODE_LINES = [
  { indent: 0, text: 'const CyberCodersHub = {', color: '#0A2463' },
  { indent: 1, text: 'mission: "Code. Secure. Innovate.",', color: '#00B4D8' },
  { indent: 1, text: 'services: [', color: '#1E88E5' },
  { indent: 2, text: '"Web Development",', color: '#3D5A80' },
  { indent: 2, text: '"Mobile Apps",', color: '#3D5A80' },
  { indent: 2, text: '"Cyber Security",', color: '#3D5A80' },
  { indent: 2, text: '"Cloud Solutions"', color: '#3D5A80' },
  { indent: 1, text: '],', color: '#1E88E5' },
  { indent: 1, text: 'founded: "MCA Graduates",', color: '#00B4D8' },
  { indent: 0, text: '};', color: '#0A2463' },
];

const FLOATING_TAGS = [
  { label: 'React.js', left: '10%', top: '20%', delay: '0s' },
  { label: 'Node.js', left: '80%', top: '15%', delay: '0.5s' },
  { label: 'Python', left: '88%', top: '55%', delay: '1s' },
  { label: 'AWS', left: '75%', top: '80%', delay: '1.5s' },
  { label: 'MongoDB', left: '5%', top: '70%', delay: '0.8s' },
  { label: 'Docker', left: '18%', top: '85%', delay: '0.3s' },
];

const FloatCard = ({ dot, val, label, className }) => (
  <div className={`absolute bg-white border border-[#E0EAFF] rounded-xl px-3 py-2.5
    flex items-center gap-2.5 shadow-brand-md whitespace-nowrap ${className}`}>
    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0 animate-pulse-dot" style={{ background: dot }} />
    <div>
      <div className="font-display font-bold text-text-primary text-base leading-none">{val}</div>
      <div className="text-text-muted text-[0.7rem] mt-0.5">{label}</div>
    </div>
  </div>
);

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [codeVisible, setCodeVisible] = useState([]);

  // Typewriter
  useEffect(() => {
    const word = TYPEWRITER_WORDS[wordIdx];
    let timeout;
    if (!isDeleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else {
      setIsDeleting(false);
      setWordIdx((p) => (p + 1) % TYPEWRITER_WORDS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIdx]);

  // Code reveal
  useEffect(() => {
    CODE_LINES.forEach((_, i) => {
      setTimeout(() => setCodeVisible((p) => [...p, i]), 400 + i * 150);
    });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-grad-hero pt-20"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-hero-grid animate-float-grid pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute w-[600px] h-[600px] rounded-full pointer-events-none
        top-[-100px] right-[-100px] animate-float"
        style={{ background: 'radial-gradient(circle, rgba(30,136,229,0.12) 0%, transparent 70%)' }}
      />
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none
        bottom-0 left-[100px] animate-float-rev"
        style={{ background: 'radial-gradient(circle, rgba(0,180,216,0.10) 0%, transparent 70%)' }}
      />

      {/* Floating tech tags */}
      {FLOATING_TAGS.map((tag) => (
        <div
          key={tag.label}
          className="absolute bg-white border border-[#B8D0F0] text-brand-dark
            font-mono text-[0.7rem] font-medium px-3 py-1 rounded-full
            shadow-brand-sm pointer-events-none animate-float z-0"
          style={{ left: tag.left, top: tag.top, animationDelay: tag.delay }}
        >
          {tag.label}
        </div>
      ))}

      {/* Main content */}
      <div className="section-container relative z-10 grid grid-cols-1 lg:grid-cols-2
        gap-16 items-center py-16">

        {/* ── Left: copy ── */}
        <div className="max-w-[580px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-[#B8D0F0]
            text-brand-dark font-display text-xs font-semibold px-4 py-2 rounded-full
            mb-6 shadow-brand-sm animate-fade-in-up">
            <span className="w-2 h-2 bg-[#27C93F] rounded-full animate-pulse-dot" />
            Founded by MCA Graduates
          </div>

          {/* Headline */}
          <h1 className="flex flex-col gap-1 mb-6 animate-fade-in-up [animation-delay:0.1s]">
            <span className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)]
              text-text-primary tracking-tight">We Build</span>
            <span className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)]
              text-brand-light tracking-tight min-h-[1.2em]">
              {displayed}
              <span className="animate-blink text-brand-accent">|</span>
            </span>
            <span className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)]
              text-text-primary tracking-tight">
              That <span className="text-gradient">Transforms</span> Business
            </span>
          </h1>

          <p className="text-text-secondary text-[1.05rem] leading-relaxed mb-8
            animate-fade-in-up [animation-delay:0.2s]">
            CyberCodersHub delivers cutting-edge IT solutions — from stunning websites
            to bulletproof cybersecurity. Your vision, our code, secured.
          </p>

          {/* CTA buttons */}
          <div className="flex gap-4 flex-wrap animate-fade-in-up [animation-delay:0.3s]">
            <a
              href="#services"
              className="btn-primary"
              onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <span>Explore Services</span>
            </a>
            <a
              href="#contact"
              className="btn-outline"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <span>Free Consultation</span>
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10 pt-8 border-t border-[#E0EAFF]
            animate-fade-in-up [animation-delay:0.4s]">
            {[
              { val: '150+', label: 'Projects' },
              { val: '80+', label: 'Clients' },
              { val: '5+', label: 'Years' },
              { val: '99%', label: 'Satisfaction' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <strong className="font-display font-black text-2xl text-brand-dark">{s.val}</strong>
                <span className="text-text-muted text-xs font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: code block ── */}
        <div className="relative hidden lg:block animate-[fadeInRight_0.8s_ease_0.3s_both]">
          <div className="bg-white border border-[#E0EAFF] rounded-[20px] shadow-brand-xl overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-4 px-5 py-3.5 bg-surface border-b border-[#E0EAFF]">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <span className="font-mono text-xs text-text-muted">cybercodershub.js</span>
            </div>

            {/* Code lines */}
            <div className="py-5">
              {CODE_LINES.map((line, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 px-5 py-[3px] transition-all duration-300
                    ${codeVisible.includes(i) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`}
                  style={{ paddingLeft: `${1.25 + line.indent * 1.5}rem` }}
                >
                  <span className="font-mono text-[0.7rem] text-text-muted min-w-[1.5rem] text-right select-none">
                    {i + 1}
                  </span>
                  <span className="font-mono text-[0.82rem]" style={{ color: line.color }}>
                    {line.text}
                  </span>
                </div>
              ))}
              <div className="px-5 pt-3 mt-1 border-t border-[#E0EAFF]">
                <span className="font-mono text-[0.72rem] text-[#27C93F]">● Running on port 3000</span>
              </div>
            </div>
          </div>

          {/* Floating metric cards */}
          <FloatCard dot="#27C93F" val="99.9%" label="Uptime" className="top-[-20px] right-[-20px] animate-float" />
          <FloatCard dot="#1E88E5" val="256-bit" label="SSL Encrypted" className="bottom-10 left-[-30px] animate-[float_7s_ease-in-out_infinite_1s]" />
          <FloatCard dot="#00B4D8" val="< 1s" label="Load Time" className="top-1/2 right-[-40px] -translate-y-1/2 animate-[float_6s_ease-in-out_infinite_0.5s]" />
        </div>
      </div>

      {/* Scroll indicator
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
        animate-[fadeInUp_1s_ease_1s_both]">
        <div className="w-6 h-9 border-2 border-[#B8D0F0] rounded-xl flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-brand-light rounded-full animate-scroll-wheel" />
        </div>
        <span className="text-text-muted text-[0.7rem] tracking-[0.1em] uppercase">Scroll down</span>
      </div> */}
    </section>
  );
}
