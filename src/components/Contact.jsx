import { useState } from 'react';

const SERVICES = ['Website Development','Mobile App Development','E-Commerce Solution','Web Application','UI/UX Design','SEO & Digital Marketing','Penetration Testing','Vulnerability Assessment','Network Security','Cyber Security Consulting','Data Privacy & Compliance','Incident Response','Other'];
const BUDGETS   = ['Under ₹10,000','₹10,000 – ₹30,000','₹30,000 – ₹75,000','₹75,000 – ₹2,00,000','Above ₹2,00,000','Not Sure / Let\'s Discuss'];
const REFERRALS = ['Google Search','Social Media (Instagram / Facebook)','LinkedIn','Word of Mouth','YouTube','Online Ad','Other'];
const TIMELINES = ['ASAP (Within 2 weeks)','1 Month','2–3 Months','3–6 Months','Flexible'];

const CONTACT_INFO = [
  { label: 'Call Us',   value: '8760306705',                  sub: 'Mon–Sat, 9AM–7PM IST' },
  { label: 'Email Us',  value: 'hello@cybercodershub.com',    sub: 'We reply within 24 hours' },
  { label: 'Location',  value: 'India (Remote & On-site)',    sub: 'Serving clients worldwide' },
];

const INPUT = "w-full bg-[#F5F8FF] border-[1.5px] border-[#E0EAFF] rounded-xl text-text-primary font-body text-[0.9rem] px-4 py-3 outline-none transition-all duration-200 focus:border-brand-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(30,136,229,0.1)]";
const INPUT_ERR = "border-[#E53935] shadow-[0_0_0_3px_rgba(229,57,53,0.1)]";
const LABEL = "font-display font-semibold text-[0.85rem] text-text-primary mb-1.5";

export default function Contact() {
  const [form, setForm] = useState({
    fullName:'', email:'', phone:'', company:'', service:'',
    budget:'', timeline:'', message:'', referral:'', agree: false,
  });
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email is required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g,''))) e.phone = 'Valid 10-digit phone required';
    if (!form.service) e.service = 'Please select a service';
    if (!form.message.trim() || form.message.trim().length < 20) e.message = 'Describe your project (min 20 chars)';
    if (!form.agree) e.agree = 'Please agree to continue';
    return e;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1800);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({ fullName:'',email:'',phone:'',company:'',service:'',budget:'',timeline:'',message:'',referral:'',agree:false });
  };

  if (submitted) return (
    <section id="contact" className="py-32 bg-surface">
      <div className="section-container">
        <div className="max-w-[500px] mx-auto text-center bg-white border border-[#E0EAFF]
          rounded-[32px] p-16 shadow-brand-lg animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-grad-primary flex items-center justify-center
            mx-auto mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h2 className="font-display font-extrabold text-[1.8rem] text-text-primary mb-4">Message Sent!</h2>
          <p className="text-text-secondary leading-relaxed mb-8">
            Thank you, <strong className="text-brand-dark">{form.fullName}</strong>! We've received your request and will get back to you within <strong className="text-brand-dark">24 hours</strong>.
          </p>
          <button onClick={reset} className="btn-primary mx-auto"><span>Send Another Request</span></button>
        </div>
      </div>
    </section>
  );

  return (
    <section id="contact" className="py-32 bg-surface overflow-hidden">
      <div className="section-container">

        {/* Header */}
        <div className="text-center max-w-[700px] mx-auto mb-20 reveal">
          <div className="section-tag">Get In Touch</div>
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-text-primary mt-2">
            Start Your Project Today
          </h2>
          <p className="text-text-secondary text-[1.1rem] mt-4 leading-relaxed">
            Fill in the details below and our team will reach out within 24 hours with a tailored proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10 items-start">

          {/* ── Info panel ── */}
          <div className="lg:sticky lg:top-24 reveal-left">
            <div className="bg-grad-primary rounded-[24px] p-10 text-white">
              <h3 className="font-display font-extrabold text-2xl text-white mb-3">Let's Build Together</h3>
              <p className="text-white/75 text-[0.9rem] leading-[1.7] mb-8">
                Whether you need a stunning website, a powerful mobile app, or a comprehensive security audit — we're ready to help.
              </p>

              {CONTACT_INFO.map((info) => (
                <div key={info.label} className="py-4 border-b border-white/10 last:border-0">
                  <div className="text-[0.68rem] uppercase tracking-[0.1em] text-white/50 mb-1">{info.label}</div>
                  <div className="font-display font-semibold text-[0.95rem] text-white">{info.value}</div>
                  <div className="text-[0.75rem] text-white/55 mt-0.5">{info.sub}</div>
                </div>
              ))}

              <div className="h-px bg-white/15 my-6" />
              <p className="text-[0.82rem] text-white/65 mb-2">Or call us directly:</p>
              <a href="tel:8760306705" className="font-display font-black text-[1.8rem] text-white
                tracking-wide block mb-5 hover:opacity-85 transition-opacity">8760306705</a>
              <p className="text-[0.72rem] text-white/45 text-center tracking-[0.05em]">
                Founded by MCA Graduates · Code · Secure · Innovate
              </p>
            </div>
          </div>

          {/* ── Form ── */}
          <div className="bg-white border border-[#E0EAFF] rounded-[24px] p-10 shadow-brand-md reveal-right">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="fullName" className={LABEL}>Full Name <span className="text-[#E53935]">*</span></label>
                  <input id="fullName" name="fullName" type="text"
                    className={`${INPUT} ${errors.fullName ? INPUT_ERR : ''}`}
                    placeholder="John Doe" value={form.fullName} onChange={handleChange} />
                  {errors.fullName && <span className="text-[#E53935] text-[0.78rem] font-medium mt-1">{errors.fullName}</span>}
                </div>
                <div className="flex flex-col">
                  <label htmlFor="email" className={LABEL}>Email Address <span className="text-[#E53935]">*</span></label>
                  <input id="email" name="email" type="email"
                    className={`${INPUT} ${errors.email ? INPUT_ERR : ''}`}
                    placeholder="john@company.com" value={form.email} onChange={handleChange} />
                  {errors.email && <span className="text-[#E53935] text-[0.78rem] font-medium mt-1">{errors.email}</span>}
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="phone" className={LABEL}>Phone Number <span className="text-[#E53935]">*</span></label>
                  <input id="phone" name="phone" type="tel"
                    className={`${INPUT} ${errors.phone ? INPUT_ERR : ''}`}
                    placeholder="9876543210" value={form.phone} onChange={handleChange} />
                  {errors.phone && <span className="text-[#E53935] text-[0.78rem] font-medium mt-1">{errors.phone}</span>}
                </div>
                <div className="flex flex-col">
                  <label htmlFor="company" className={LABEL}>Company / Organization</label>
                  <input id="company" name="company" type="text"
                    className={INPUT}
                    placeholder="Your Company (optional)" value={form.company} onChange={handleChange} />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="service" className={LABEL}>Service Required <span className="text-[#E53935]">*</span></label>
                  <select id="service" name="service"
                    className={`${INPUT} appearance-none ${errors.service ? INPUT_ERR : ''}`}
                    value={form.service} onChange={handleChange}>
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.service && <span className="text-[#E53935] text-[0.78rem] font-medium mt-1">{errors.service}</span>}
                </div>
                <div className="flex flex-col">
                  <label htmlFor="budget" className={LABEL}>Project Budget</label>
                  <select id="budget" name="budget" className={`${INPUT} appearance-none`}
                    value={form.budget} onChange={handleChange}>
                    <option value="">Select budget range...</option>
                    {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="timeline" className={LABEL}>Expected Timeline</label>
                  <select id="timeline" name="timeline" className={`${INPUT} appearance-none`}
                    value={form.timeline} onChange={handleChange}>
                    <option value="">When do you need it?</option>
                    {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="flex flex-col">
                  <label htmlFor="referral" className={LABEL}>How Did You Find Us?</label>
                  <select id="referral" name="referral" className={`${INPUT} appearance-none`}
                    value={form.referral} onChange={handleChange}>
                    <option value="">Select an option...</option>
                    {REFERRALS.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className={LABEL}>Project Description <span className="text-[#E53935]">*</span></label>
                <textarea id="message" name="message" rows={5}
                  className={`${INPUT} resize-y min-h-[120px] ${errors.message ? INPUT_ERR : ''}`}
                  placeholder="Tell us about your project — what you need, your goals, specific requirements..."
                  value={form.message} onChange={handleChange} />
                <div className="text-[0.72rem] text-text-muted text-right mt-1">
                  {form.message.length} / 1000 characters
                </div>
                {errors.message && <span className="text-[#E53935] text-[0.78rem] font-medium">{errors.message}</span>}
              </div>

              {/* Checkbox */}
              <div className="flex flex-col gap-1">
                <label className="flex items-start gap-2.5 cursor-pointer text-[0.85rem] text-text-secondary leading-relaxed">
                  <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange}
                    className="w-4.5 h-4.5 accent-brand-light flex-shrink-0 mt-0.5 cursor-pointer" />
                  <span>I agree to be contacted by CyberCodersHub regarding my request and accept the{' '}
                    <a href="#" className="text-brand-light underline">Privacy Policy</a>.
                  </span>
                </label>
                {errors.agree && <span className="text-[#E53935] text-[0.78rem] font-medium">{errors.agree}</span>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="submit-contact-form"
                disabled={loading}
                className={`btn-primary w-full justify-center text-base py-4 ${loading ? 'opacity-80 cursor-not-allowed pointer-events-none' : ''}`}
              >
                <span>{loading ? 'Sending...' : 'Send My Request'}</span>
                {loading && (
                  <svg className="animate-spin-slow w-5 h-5 ml-2" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                )}
              </button>

              <p className="text-center text-[0.78rem] text-text-muted">
                We'll respond within 24 hours. No spam, no unsolicited calls.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
