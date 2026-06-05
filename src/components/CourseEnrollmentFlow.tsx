import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Star, Clock, Users, PlayCircle, ShieldCheck, CheckCircle2, ChevronRight, Share2, Heart, Info, Globe, Languages, Layout } from 'lucide-react';

export const CourseEnrollmentFlow: React.FC<{ onEnroll: (id: string) => void }> = ({ onEnroll }) => {
  const [activeStep, setActiveStep] = useState<'DETAILS' | 'CHECKOUT' | 'SUCCESS'>('DETAILS');

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
       {/* Breadcrumbs */}
       <div className="flex items-center gap-2 text-[10px] uppercase font-black tracking-widest text-forge-text-dim mb-8">
          <span>Catalog</span>
          <ChevronRight className="w-3 h-3" />
          <span>Advanced Tech</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">Distributed Architect</span>
       </div>

       {activeStep === 'DETAILS' && (
         <div className="grid grid-cols-12 gap-12">
            <div className="col-span-12 lg:col-span-8 space-y-12">
               {/* Hero Banner */}
               <section className="relative h-96 rounded-2xl overflow-hidden border border-forge-border group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200" 
                    alt="Course Preview" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                  />
                  <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                     <span className="bg-forge-orange text-black px-3 py-1 text-[10px] font-black uppercase tracking-widest self-start mb-4">Elite Certification</span>
                     <h1 className="text-5xl font-black text-white tracking-tighter uppercase mb-4 max-w-2xl">Architecting Distributed Systems with Go & Kubernetes</h1>
                     <div className="flex items-center gap-6">
                        <Metric icon={<Star className="w-4 h-4 text-forge-orange" />} value="4.9 (2.4k ratings)" />
                        <Metric icon={<Users className="w-4 h-4 text-white" />} value="12,840 Students" />
                        <Metric icon={<Languages className="w-4 h-4 text-white" />} value="English / Tagalog" />
                     </div>
                  </div>
               </section>

               {/* Meta Info */}
               <section className="grid grid-cols-3 gap-6">
                  <InfoIconCard icon={<Clock className="w-5 h-5" />} label="Duration" value="24 Hours Content" />
                  <InfoIconCard icon={<ShieldCheck className="w-5 h-5" />} label="Accreditation" value="SkillForge Certified" />
                  <InfoIconCard icon={<Globe className="w-5 h-5" />} label="Access" value="Lifetime Portal" />
               </section>

               {/* Description */}
               <section className="space-y-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-forge-orange pl-4">Course Intelligence</h3>
                  <p className="text-lg text-forge-text-muted leading-relaxed font-serif italic">
                     Master the art of building scalable, resilient backends used by global SaaS leaders. From consensus algorithms to automated orchestration, we forge you into a senior-ready architect.
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {['Designing for Failure', 'RAFT & Paxos Implementation', 'Service Mesh Architectures', 'Prometheus Monitoring Flow'].map(point => (
                       <li key={point} className="flex items-center gap-3 text-sm text-white/80">
                          <CheckCircle2 className="w-4 h-4 text-forge-orange" /> {point}
                       </li>
                     ))}
                  </ul>
               </section>
            </div>

            <aside className="col-span-12 lg:col-span-4">
               <div className="sticky top-10 bg-forge-card border border-forge-border p-8 rounded-xl shadow-2xl space-y-8">
                  <div className="flex justify-between items-end">
                     <div>
                        <p className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-1">Standard Program</p>
                        <h2 className="text-4xl font-mono text-white">₱4,999</h2>
                     </div>
                     <span className="text-forge-orange text-xs font-bold bg-forge-orange/10 px-3 py-1 rounded">20% OFF Early Forge</span>
                  </div>

                  <div className="space-y-4">
                     <button 
                       onClick={() => setActiveStep('CHECKOUT')}
                       className="w-full bg-forge-orange text-black py-4 text-xs font-black uppercase tracking-widest hover:scale-[1.02] transition-all shadow-xl shadow-forge-orange/10"
                     >
                       Enroll for Mastery
                     </button>
                     <button className="w-full bg-white/5 border border-white/10 text-white py-4 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                       Download Syllabus
                     </button>
                  </div>

                  <div className="pt-6 border-t border-forge-border space-y-4">
                     <p className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest">Included for Students</p>
                     <div className="grid grid-cols-2 gap-4">
                        <Feature icon={<Brain className="w-3 h-3 text-forge-orange" />} label="24/7 AI Tutor" />
                        <Feature icon={<FileText className="w-3 h-3 text-forge-orange" />} label="Resume Audit" />
                        <Feature icon={<Layout className="w-3 h-3 text-forge-orange" />} label="Job Referrals" />
                        <Feature icon={<PlayCircle className="w-3 h-3 text-forge-orange" />} label="Lab Access" />
                     </div>
                  </div>
               </div>
            </aside>
         </div>
       )}

       {activeStep === 'CHECKOUT' && (
         <div className="max-w-4xl mx-auto bg-forge-card border border-forge-border rounded-xl overflow-hidden flex flex-col md:flex-row">
            <div className="flex-1 p-12 border-r border-forge-border">
               <h2 className="text-2xl font-black uppercase tracking-tighter text-white mb-8 border-l-2 border-forge-orange pl-4">Secure Checkout</h2>
               <div className="space-y-6">
                  <div>
                     <label className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest block mb-2">Payment Method</label>
                     <div className="grid grid-cols-2 gap-4">
                        <PaymentBox id="GCASH" active label="GCash" />
                        <PaymentBox id="MAYA" label="Maya" />
                        <PaymentBox id="CARD" label="Debit / Credit" />
                        <PaymentBox id="CRYPTO" label="USDC" />
                     </div>
                  </div>
                  <button 
                     onClick={() => setActiveStep('SUCCESS')}
                     className="w-full bg-forge-orange text-black py-4 text-xs font-black uppercase tracking-widest mt-8"
                  >
                     Confirm Enrollment
                  </button>
               </div>
            </div>
            <div className="w-full md:w-80 bg-black/40 p-12 space-y-12">
               <div>
                  <h4 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-4">Summary</h4>
                  <div className="flex justify-between text-sm mb-2">
                     <span className="text-forge-text-muted">Distributed Architect</span>
                     <span className="text-white">₱6,249</span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-forge-text-muted">Promotion</span>
                     <span className="text-emerald-500">-₱1,250</span>
                  </div>
                  <div className="h-px bg-forge-border my-6" />
                  <div className="flex justify-between items-end">
                     <span className="text-forge-text-dim text-xs">Total due</span>
                     <span className="text-2xl font-mono text-white">₱4,999</span>
                  </div>
               </div>
            </div>
         </div>
       )}

       {activeStep === 'SUCCESS' && (
         <div className="max-w-xl mx-auto py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto mb-8 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
               <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-black uppercase text-white tracking-tighter mb-4">You are Forged!</h2>
            <p className="text-forge-text-muted font-serif italic mb-12">"Achievement begins with the decision to try." - Your welcome packet is waiting in your dashboard.</p>
            <button className="bg-forge-orange text-black px-12 py-4 text-xs font-black uppercase tracking-widest shadow-2xl">Enter Student Dashboard</button>
         </div>
       )}
    </div>
  );
};

const Metric: React.FC<{ icon: React.ReactNode, value: string }> = ({ icon, value }) => (
  <div className="flex items-center gap-2">
     {icon}
     <span className="text-xs font-bold text-white/90">{value}</span>
  </div>
);

const Feature: React.FC<{ icon: React.ReactNode, label: string }> = ({ icon, label }) => (
  <div className="flex items-center gap-2">
     <div className="bg-forge-orange/5 p-1.5 rounded">{icon}</div>
     <span className="text-[9px] font-black uppercase text-forge-text-muted tracking-widest">{label}</span>
  </div>
);

const PaymentBox: React.FC<{ id: string, label: string, active?: boolean }> = ({ label, active }) => (
  <div className={`p-4 border text-center transition-all cursor-pointer rounded-lg ${active ? 'border-forge-orange bg-forge-orange/5 text-forge-orange' : 'border-forge-border text-forge-text-dim hover:border-white/20'}`}>
     <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
  </div>
);

const InfoIconCard: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="bg-forge-card border border-forge-border p-6 rounded-xl flex items-center gap-4 group hover:border-forge-orange transition-all">
     <div className="text-forge-text-dim group-hover:text-forge-orange transition-colors">{icon}</div>
     <div>
        <p className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest mb-1">{label}</p>
        <p className="text-sm font-bold text-white">{value}</p>
     </div>
  </div>
);

function Brain(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M9.5 2t5 0a5 5 0 0 1 5 5v1a2.5 2.5 0 0 1 0 5v1a5 5 0 0 1 -5 5h-5a5 5 0 0 1 -5 -5v-1a2.5 2.5 0 0 1 0 -5v-1a5 5 0 0 1 5 -5z"/>
      <path d="M12 2v18"/>
      <path d="M7 11h10"/>
    </svg>
  );
}

function FileText(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <line x1="10" y1="9" x2="8" y2="9"/>
    </svg>
  );
}
