import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Rocket, Sparkles, FileText, Presentation, Search, Code, Briefcase, TrendingUp, Lightbulb, Users, ArrowRight } from 'lucide-react';

export const IncubatorHub: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [isIncubating, setIsIncubating] = useState(false);
  const [blueprint, setBlueprint] = useState<null | {
    name: string;
    description: string;
    model: string;
    forecast: string;
  }>(null);

  const startIncubation = () => {
    if (!idea.trim()) return;
    setIsIncubating(true);
    setTimeout(() => {
      setBlueprint({
        name: 'EcoWash SaaS',
        description: 'An AI-powered laundry booking system for dense urban areas in Manila, optimizing for pickup/delivery efficiency.',
        model: 'Subscription-based B2B for laundromats + commission per booking.',
        forecast: 'Year 1: ₱2.4M ARR | 15% WoW growth'
      });
      setIsIncubating(false);
    }, 2500);
  };

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto pb-20">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Rocket className="w-8 h-8 text-forge-orange" />
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Startup Incubator</h1>
          </div>
          <p className="text-forge-text-muted">Transform your ideas into investor-ready SaaS startups using the SkillForge SaaS Factory.</p>
        </div>
        <div className="flex items-center gap-3 bg-forge-orange/10 border border-forge-orange/30 px-6 py-3 rounded-full">
           <Users className="w-4 h-4 text-forge-orange" />
           <span className="text-[10px] uppercase font-black text-forge-orange tracking-widest">Global Investor Network: Online</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-10">
        <section className="col-span-12 lg:col-span-5 space-y-8">
           <div className="bg-forge-nav border border-forge-border p-10 rounded-xl relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-forge-orange/5 blur-[60px] group-hover:bg-forge-orange/10 transition-all"></div>
              
              <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                 <Lightbulb className="w-5 h-5 text-forge-orange" /> Incubate New Idea
              </h2>
              
              <div className="space-y-6 relative z-10">
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Business Concept</label>
                    <textarea 
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      placeholder="e.g., A subscription-based accounting software for small Filipino retailers..."
                      className="w-full bg-black/40 border border-forge-border p-5 text-sm text-white h-40 focus:border-forge-orange/50 outline-none transition-all resize-none font-light leading-relaxed"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <IncubatorButton label="B2B SaaS" active />
                    <IncubatorButton label="Marketplace" />
                    <IncubatorButton label="EdTech" />
                    <IncubatorButton label="E-Commerce" />
                 </div>

                 <button 
                   onClick={startIncubation}
                   disabled={isIncubating}
                   className="w-full bg-forge-orange text-black py-5 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-forge-orange/20 disabled:opacity-50"
                 >
                   {isIncubating ? <Sparkles className="w-5 h-5 animate-spin" /> : <Rocket className="w-5 h-5" />}
                   {isIncubating ? 'Synthesizing Ecosystem...' : 'Generate Startup Blueprint'}
                 </button>
              </div>
           </div>

           <div className="bg-forge-card border border-forge-border p-8 rounded-xl">
              <h4 className="text-[10px] font-black uppercase text-white tracking-widest mb-6">Incubator Resources</h4>
              <div className="space-y-4">
                 <ResourceItem icon={<FileText className="w-4 h-4" />} title="SEC Registration Guide" />
                 <ResourceItem icon={<Presentation className="w-4 h-4" />} title="Seed Round Pitch Deck Template" />
                 <ResourceItem icon={<Search className="w-4 h-4" />} title="Market Intelligence Report (PH)" />
              </div>
           </div>
        </section>

        <section className="col-span-12 lg:col-span-7">
           <AnimatePresence mode="wait">
             {blueprint ? (
               <motion.div 
                 key="blueprint"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="space-y-8"
               >
                  <div className="bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/30 p-8 rounded-xl flex justify-between items-center">
                     <div>
                        <p className="text-[10px] font-black uppercase text-emerald-500 tracking-[0.3em] mb-1">Launch Ready</p>
                        <h3 className="text-3xl font-black text-white">{blueprint.name}</h3>
                     </div>
                     <button className="bg-white text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all">
                        Launch Factory
                     </button>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                     <BlueprintModule title="Business Plan" text={blueprint.description} icon={<FileText className="w-5 h-5" />} />
                     <BlueprintModule title="Revenue Model" text={blueprint.model} icon={<Briefcase className="w-5 h-5" />} />
                  </div>

                  <div className="bg-forge-card border border-forge-border p-8 rounded-xl">
                     <h4 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-6 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-forge-orange" /> Financial Projections
                     </h4>
                     <p className="text-2xl font-mono text-white mb-8">{blueprint.forecast}</p>
                     
                     <div className="grid grid-cols-3 gap-6 pt-8 border-t border-forge-border">
                        <div className="text-center">
                           <p className="text-[9px] uppercase font-bold text-forge-text-dim mb-1">Burn Rate</p>
                           <p className="text-sm font-bold text-white">Low-Cap</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[9px] uppercase font-bold text-forge-text-dim mb-1">Time to MVP</p>
                           <p className="text-sm font-bold text-white">4 Weeks</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[9px] uppercase font-bold text-forge-text-dim mb-1">Market Fit</p>
                           <p className="text-sm font-bold text-emerald-500">High</p>
                        </div>
                     </div>
                  </div>

                  <div className="flex gap-4">
                     <ActionBtn icon={<Code className="w-4 h-4" />} text="Export MVC Boilerplate" />
                     <ActionBtn icon={<Presentation className="w-4 h-4" />} text="Generate Slide Deck" />
                  </div>
               </motion.div>
             ) : (
               <div className="h-full border-4 border-dashed border-forge-border rounded-xl flex flex-col items-center justify-center p-20 text-center text-forge-text-dim">
                  <Rocket className="w-20 h-20 mb-8 opacity-20" />
                  <h3 className="text-2xl font-bold mb-4">Incubation Node Idle</h3>
                  <p className="text-sm max-w-sm">Input your business idea to the left. Our AI will analyze the Filipino market opportunity and generate a full startup blueprint.</p>
               </div>
             )}
           </AnimatePresence>
        </section>
      </div>
    </div>
  );
};

function IncubatorButton({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className={`py-4 border text-[10px] font-black uppercase tracking-widest text-center cursor-pointer transition-all ${active ? 'bg-forge-orange/10 border-forge-orange text-forge-orange' : 'border-forge-border text-forge-text-dim hover:border-forge-orange hover:text-white'}`}>
       {label}
    </div>
  );
}

function ResourceItem({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <div className="flex items-center gap-4 group cursor-pointer">
       <div className="p-2 bg-[#111] border border-forge-border text-forge-text-dim group-hover:text-forge-orange group-hover:border-forge-orange transition-all">
          {icon}
       </div>
       <span className="text-xs text-forge-text-muted group-hover:text-white transition-colors">{title}</span>
    </div>
  );
}

function BlueprintModule({ title, text, icon }: { title: string, text: string, icon: React.ReactNode }) {
  return (
    <div className="bg-[#111] border border-forge-border p-6 rounded-lg space-y-4">
       <div className="flex items-center gap-3">
          {icon}
          <h4 className="text-[10px] uppercase font-black text-white tracking-widest">{title}</h4>
       </div>
       <p className="text-xs text-forge-text-muted leading-relaxed font-light">{text}</p>
    </div>
  );
}

function ActionBtn({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <button className="flex-1 flex items-center justify-center gap-3 py-4 border border-forge-border text-[9px] font-black uppercase text-forge-text-dim hover:text-white hover:border-white transition-all">
       {icon} {text}
    </button>
  );
}
