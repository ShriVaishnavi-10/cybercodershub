import { useState, useEffect } from 'react';

const TESTIMONIALS = [
  { id: 1, name: 'Rajesh Mehta',   role: 'CEO, TechVista Solutions',  initials: 'RM', color: '#1E88E5',
    quote: 'CyberCodersHub delivered our entire SaaS platform in 6 weeks — on time, on budget, and exceeding our expectations. The code quality is exceptional.', rating: 5 },
  { id: 2, name: 'Priya Sharma',   role: 'Founder, StyleBazaar',      initials: 'PS', color: '#00B4D8',
    quote: "Our e-commerce sales tripled after their redesign and SEO work. They don't just build websites — they build growth engines.", rating: 5 },
  { id: 3, name: 'Amit Verma',     role: 'CTO, SecureBank India',     initials: 'AV', color: '#0A2463',
    quote: 'Their penetration testing revealed 40+ critical vulnerabilities we had no idea about. Their detailed report and remediation plan saved us from a potential disaster.', rating: 5 },
  { id: 4, name: 'Sneha Patel',    role: 'Product Manager, EduLearn', initials: 'SP', color: '#1565C0',
    quote: 'The React app they built handles 10,000 concurrent users flawlessly. Their architecture decisions are thoughtful and scalable.', rating: 5 },
  { id: 5, name: 'Vikram Singh',   role: 'Owner, FashionHub',         initials: 'VS', color: '#26C6DA',
    quote: 'From the first call to final delivery — professional, responsive, and skilled. My mobile app got 4.8 stars on the Play Store within a month.', rating: 5 },
];

export default function Testimonials() {
  const [current,   setCurrent]   = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => { setCurrent(idx); setAnimating(false); }, 300);
  };

  useEffect(() => {
    const interval = setInterval(() => goTo((current + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(interval);
  }, [current]);

  const t = TESTIMONIALS[current];

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="section-container">

        {/* Header */}
        <div className="text-center max-w-[700px] mx-auto mb-16 reveal">
          <div className="section-tag">Client Stories</div>
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-text-primary mt-2">
            What Our Clients Say
          </h2>
          <p className="text-text-secondary text-[1.1rem] mt-4 leading-relaxed">
            Real words from real clients — businesses that trusted us to build and secure their digital future.
          </p>
        </div>

        {/* Main card */}
        <div className="max-w-[720px] mx-auto bg-white border border-[#E0EAFF] rounded-[32px]
          p-10 shadow-brand-lg min-h-[300px] flex items-center mb-8">
          <div className={`w-full transition-all duration-300
            ${animating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
            {/* Quote icon */}
            <svg className="mb-5 opacity-20" width="40" height="40" viewBox="0 0 24 24" fill="#1E88E5">
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
              <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
            </svg>

            <p className="text-text-primary text-[1.1rem] leading-[1.8] italic mb-5">
              "{t.quote}"
            </p>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FFBD2E">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              ))}
            </div>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center
                font-display font-bold text-base text-white flex-shrink-0"
                style={{ background: t.color }}>
                {t.initials}
              </div>
              <div>
                <div className="font-display font-bold text-[0.95rem] text-text-primary">{t.name}</div>
                <div className="text-text-muted text-[0.8rem]">{t.role}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dot navigation */}
        <div className="flex justify-center gap-2 mb-10">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300
                ${i === current ? 'w-6 bg-brand-light' : 'w-2 bg-[#B8D0F0]'}`}
            />
          ))}
        </div>

        {/* Mini selector cards */}
        <div className="flex gap-3 justify-center flex-wrap">
          {TESTIMONIALS.map((test, i) => (
            <button
              key={test.id}
              onClick={() => goTo(i)}
              className={`flex items-center gap-2.5 bg-white border rounded-xl px-4 py-2.5
                transition-all duration-250 text-left cursor-pointer
                ${i === current
                  ? 'border-brand-light bg-[#EBF2FF] shadow-[0_0_0_3px_rgba(30,136,229,0.1)]'
                  : 'border-[#E0EAFF] hover:border-[#B8D0F0] hover:shadow-brand-sm'
                }`}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center
                font-display font-bold text-xs text-white flex-shrink-0"
                style={{ background: test.color }}>
                {test.initials}
              </div>
              <div>
                <div className="font-display font-semibold text-[0.8rem] text-text-primary">{test.name}</div>
                <div className="text-[0.7rem] text-text-muted">{test.role}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
