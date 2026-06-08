import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Star, Clock, Users, PlayCircle, ShieldCheck, CheckCircle2, ChevronRight, Share2, Heart, Info, Globe, Languages, Layout, FileText, Brain, Zap } from 'lucide-react';
import { Course } from '../types';

export const CourseEnrollmentFlow: React.FC<{ 
  course: Course;
  onEnroll: (id: string) => void;
  onBack: () => void;
  isEnrolled?: boolean;
}> = ({ course, onEnroll, onBack, isEnrolled }) => {
  const [activeStep, setActiveStep] = useState<'DETAILS' | 'CHECKOUT' | 'SUCCESS'>('DETAILS');

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
       {/* Breadcrumbs */}
       <div className="flex items-center gap-2 text-[10px] uppercase font-black tracking-widest text-forge-text-dim mb-8">
          <button onClick={onBack} className="hover:text-white transition-colors">Catalog</button>
          <ChevronRight className="w-3 h-3" />
          <span>{course.category}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">{course.title}</span>
       </div>

       {activeStep === 'DETAILS' && (
         <div className="grid grid-cols-12 gap-12">
            <div className="col-span-12 lg:col-span-8 space-y-12">
               {/* Hero Banner */}
               <section className="space-y-6">
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-forge-border group">
                     <img 
                       src={course.thumbnailUrl || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200"} 
                       alt={course.title} 
                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                     />
                     <div className="absolute top-4 left-4 z-20">
                        <span className="bg-forge-orange text-black px-3 py-1 text-[10px] font-black uppercase tracking-widest">Elite Certification</span>
                     </div>
                  </div>
                  
                  <div className="space-y-4">
                     <h1 className="text-3xl font-black text-white tracking-tighter uppercase max-w-2xl">{course.title}</h1>
                     <div className="flex items-center gap-6 pb-6 border-b border-forge-border/30">
                        <Metric icon={<Star className="w-4 h-4 text-forge-orange" />} value="4.9 (Live ratings)" />
                        <Metric icon={<Users className="w-4 h-4 text-white" />} value={`${course.enrollmentCount} Students`} />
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

                {/* Description sections */}
                <section className="space-y-10">
                  <div className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-forge-orange pl-4">Course Intelligence</h3>
                    <p className="text-base text-forge-text-muted leading-relaxed font-serif italic whitespace-pre-wrap text-justify">
                      {course.description}
                    </p>
                  </div>
                  
                  {course.whatYouWillLearn && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                      <h4 className="text-[10px] font-black uppercase text-forge-orange tracking-[0.2em] flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-forge-orange rounded-full" /> What You Will Learn
                      </h4>
                      <ul className="space-y-3 pl-3.5 border-l border-white/5">
                        {course.whatYouWillLearn.split('\n').filter(line => line.trim()).map((point, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-forge-text-muted leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-forge-orange shrink-0 mt-0.5" />
                            <span>{point.trim()}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {course.whoThisCourseIsFor && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                      <h4 className="text-[10px] font-black uppercase text-forge-orange tracking-[0.2em] flex items-center gap-2">
                         <div className="w-1.5 h-1.5 bg-forge-orange rounded-full" /> Who This Course Is For
                      </h4>
                      <ul className="space-y-3 pl-3.5 border-l border-white/5">
                        {course.whoThisCourseIsFor.split('\n').filter(line => line.trim()).map((point, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-forge-text-muted leading-relaxed">
                            <Users className="w-4 h-4 text-forge-cyan shrink-0 mt-0.5" />
                            <span>{point.trim()}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {course.courseOutcome && (
                    <div className="flex flex-col w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                      <h4 className="text-[10px] font-black uppercase text-forge-orange tracking-[0.2em] flex items-center gap-2">
                         <div className="w-1.5 h-1.5 bg-forge-orange rounded-full" /> Forge Outcome
                      </h4>
                      <div className="flex flex-col w-full bg-gradient-to-br from-forge-orange/10 to-transparent border border-forge-orange/20 p-8 rounded-2xl relative overflow-hidden group">
                         <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Zap className="w-24 h-24 text-forge-orange" />
                         </div>
                         <div className="flex flex-col w-full">
                           <p className="text-sm md:text-base text-white/90 leading-relaxed whitespace-pre-wrap text-justify relative z-10 font-medium w-full">
                              {course.courseOutcome}
                           </p>
                         </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-6 border-t border-white/5">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {['Designing for Failure', 'Neural Architecture Flows', 'Consensus Algorithm Logic', 'Automated Orchestration'].map(point => (
                         <li key={point} className="flex items-center gap-3 text-sm text-white/80">
                            <CheckCircle2 className="w-4 h-4 text-forge-orange" /> {point}
                         </li>
                       ))}
                    </ul>
                  </div>
                </section>
            </div>

            {!isEnrolled && (
              <aside className="col-span-12 lg:col-span-4">
               <div className="sticky top-10 bg-forge-card border border-forge-border p-8 rounded-xl shadow-2xl space-y-8">
                  <div className="flex justify-between items-end">
                     <div>
                        <p className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-1">Standard Program</p>
                        <h2 className="text-4xl font-mono text-white">₱{course.price || '4,999'}</h2>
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
            )}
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
                     onClick={() => {
                        onEnroll(course.id);
                        setActiveStep('SUCCESS');
                     }}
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
                     <span className="text-forge-text-muted">{course.title}</span>
                     <span className="text-white">₱{course.price || '4,999'}</span>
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
            <button 
               onClick={onBack}
               className="bg-forge-orange text-black px-12 py-4 text-xs font-black uppercase tracking-widest shadow-2xl"
            >
               Enter Student Dashboard
            </button>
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


