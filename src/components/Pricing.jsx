// const PLANS = [
//   {
//     id: 'starter', name: 'Starter', subtitle: 'Perfect for new businesses',
//     price: '₹15,000', period: 'one-time', highlight: false, color: '#1E88E5',
//     features: ['Up to 5 Pages','Responsive Design','Contact Form','Basic SEO Setup','WhatsApp Integration','1 Month Support','Mobile Responsive'],
//     notIncluded: ['Custom Animations','CMS / Admin Panel','E-Commerce'],
//     cta: 'Get Started',
//   },
//   {
//     id: 'professional', name: 'Professional', subtitle: 'Most popular for growing brands',
//     price: '₹40,000', period: 'one-time', highlight: true, color: '#0A2463',
//     badge: 'Most Popular',
//     features: ['Up to 15 Pages','Premium UI/UX Design','Custom Animations','CMS / Admin Panel','Advanced SEO','Social Media Integration','Performance Optimized','3 Months Support','Google Analytics'],
//     notIncluded: ['E-Commerce'],
//     cta: 'Most Popular',
//   },
//   {
//     id: 'enterprise', name: 'Enterprise', subtitle: 'For large-scale businesses',
//     price: 'Custom', period: 'project-based', highlight: false, color: '#00B4D8',
//     features: ['Unlimited Pages','Full Custom Development','E-Commerce / SaaS','Mobile App (Android + iOS)','Cyber Security Audit','Cloud Deployment','API Development','Priority Support','12 Months Maintenance','Dedicated Project Manager'],
//     notIncluded: [],
//     cta: 'Contact Us',
//   },
// ];

// export default function Pricing() {
//   return (
//     <section id="pricing" className="py-32 bg-surface">
//       <div className="section-container">

//         {/* Header */}
//         <div className="text-center max-w-[700px] mx-auto mb-20 reveal">
//           <div className="section-tag">Transparent Pricing</div>
//           <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-text-primary mt-2">
//             Simple, Honest Pricing
//           </h2>
//           <p className="text-text-secondary text-[1.1rem] mt-4 leading-relaxed">
//             No hidden fees. No surprises. Choose the plan that fits your goals and budget.
//           </p>
//         </div>

//         {/* Plans */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start mb-8">
//           {PLANS.map((plan, i) => (
//             <div
//               key={plan.id}
//               className={`relative rounded-[32px] p-8 transition-all duration-300 reveal
//                 ${plan.highlight
//                   ? 'bg-grad-primary border-0 shadow-brand-xl scale-[1.03] hover:scale-[1.03] hover:-translate-y-1'
//                   : 'bg-white border border-[#E0EAFF] hover:shadow-brand-lg hover:-translate-y-1'
//                 }`}
//               data-delay={i * 100}
//             >
//               {/* Badge */}
//               {plan.badge && (
//                 <div className="absolute top-[-12px] left-1/2 -translate-x-1/2
//                   bg-gradient-to-r from-[#FFBD2E] to-[#FF9500] text-white
//                   font-display font-bold text-[0.72rem] tracking-widest uppercase
//                   px-4 py-1 rounded-full shadow-[0_4px_12px_rgba(255,189,46,0.4)] whitespace-nowrap">
//                   {plan.badge}
//                 </div>
//               )}

//               {/* Header */}
//               <h3 className={`font-display font-extrabold text-[1.3rem] mb-1
//                 ${plan.highlight ? 'text-white' : 'text-text-primary'}`}>
//                 {plan.name}
//               </h3>
//               <p className={`text-[0.82rem] mb-5 ${plan.highlight ? 'text-white/70' : 'text-text-muted'}`}>
//                 {plan.subtitle}
//               </p>

//               <div className="flex items-baseline gap-2 mb-6">
//                 <span className={`font-display font-black text-[2rem]
//                   ${plan.highlight ? 'text-white' : 'text-brand-dark'}`}>
//                   {plan.price}
//                 </span>
//                 {plan.price !== 'Custom' && (
//                   <span className={`text-[0.8rem] ${plan.highlight ? 'text-white/60' : 'text-text-muted'}`}>
//                     {plan.period}
//                   </span>
//                 )}
//               </div>

//               <div className={`h-px mb-6 ${plan.highlight ? 'bg-white/20' : 'bg-[#E0EAFF]'}`} />

//               {/* Features */}
//               <ul className="flex flex-col gap-2.5 mb-8">
//                 {plan.features.map((f) => (
//                   <li key={f} className={`flex items-center gap-2.5 text-[0.875rem]
//                     ${plan.highlight ? 'text-white/90' : 'text-text-secondary'}`}>
//                     <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0
//                       ${plan.highlight ? 'bg-white/20' : 'bg-[#EBF2FF]'}`}
//                       style={!plan.highlight ? { color: plan.color } : {}}>
//                       <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
//                         stroke={plan.highlight ? 'white' : plan.color} strokeWidth="3">
//                         <polyline points="20 6 9 17 4 12"/>
//                       </svg>
//                     </span>
//                     {f}
//                   </li>
//                 ))}
//                 {plan.notIncluded.map((f) => (
//                   <li key={f} className={`flex items-center gap-2.5 text-[0.875rem] opacity-45
//                     ${plan.highlight ? 'text-white/90' : 'text-text-secondary'}`}>
//                     <span className="w-5 h-5 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0">
//                       <svg width="8" height="8" viewBox="0 0 24 24" fill="none"
//                         stroke="currentColor" strokeWidth="3">
//                         <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
//                       </svg>
//                     </span>
//                     {f}
//                   </li>
//                 ))}
//               </ul>

//               {/* CTA */}
//               <a
//                 href="#contact"
//                 onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
//                 className={`block text-center font-display font-bold text-[0.9rem] py-3.5 rounded-full
//                   transition-all duration-250 hover:-translate-y-0.5
//                   ${plan.highlight
//                     ? 'bg-white text-brand-dark hover:bg-white/90'
//                     : 'border-2 hover:shadow-brand-sm'
//                   }`}
//                 style={!plan.highlight
//                   ? { borderColor: plan.color, color: plan.color }
//                   : {}}
//               >
//                 {plan.cta}
//               </a>
//             </div>
//           ))}
//         </div>

//         {/* Note */}
//         <p className="text-center text-[0.85rem] text-text-muted reveal">
//           All prices are starting prices. Final cost depends on project complexity and requirements.{' '}
//           <a href="#contact" className="text-brand-light font-semibold hover:text-brand-dark transition-colors"
//             onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
//             Get a custom quote →
//           </a>
//         </p>
//       </div>
//     </section>
//   );
// }
