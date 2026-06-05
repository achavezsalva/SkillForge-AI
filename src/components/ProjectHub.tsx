import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Sparkles, Code, Layout, Database, FolderTree, Rocket, ArrowRight, Play } from 'lucide-react';

export const ProjectHub: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<null | {
    title: string;
    tech: string[];
    arch: string;
  }>(null);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    // Simulation for UI testing
    setTimeout(() => {
      setResult({
        title: 'Cloud Pharmacy System',
        tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
        arch: 'A multi-tenant architecture with isolated database schemas for each pharmacy location, using Redis for real-time inventory caching.'
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-5 h-5 text-forge-orange" />
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">AI Project Builder</h1>
          </div>
          <p className="text-forge-text-muted">Instantly architect and generate starter boilerplate for production-level software.</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Generator Controls */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
           <div className="bg-forge-nav border border-forge-border p-8 rounded-lg">
              <p className="text-[10px] uppercase font-bold text-forge-orange tracking-[0.2em] mb-6">Forge Project Idea</p>
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Project Description</label>
                    <textarea 
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g., A hospital management system with role-based access control and patient billing..."
                      className="w-full bg-black/40 border border-forge-border p-4 text-xs text-white h-32 focus:border-forge-orange/50 outline-none transition-colors resize-none"
                    />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <OptionToggle label="Full Stack" active />
                    <OptionToggle label="API Only" />
                    <OptionToggle label="Web Design" />
                    <OptionToggle label="Database Only" />
                 </div>

                 <button 
                   onClick={handleGenerate}
                   disabled={isGenerating}
                   className="w-full bg-forge-orange text-black h-12 font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all text-xs disabled:opacity-50"
                 >
                   {isGenerating ? <Sparkles className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
                   {isGenerating ? 'Architecting...' : 'Build Project Blueprint'}
                 </button>
              </div>
           </div>

           <div className="bg-[#111] border border-forge-border p-6 rounded-lg">
              <h4 className="text-[10px] font-black uppercase text-white tracking-widest mb-4">Saved Templates</h4>
              <div className="space-y-3">
                 <SavedItem title="E-Commerce Starter" tech="React/Supabase" />
                 <SavedItem title="SaaS Dashboard" tech="Next.js/Tailwind" />
                 <SavedItem title="Portfolio Grid" tech="Motion/Vite" />
              </div>
           </div>
        </div>

        {/* Output Visualization */}
        <div className="col-span-12 lg:col-span-7">
           <AnimatePresence mode="wait">
             {result ? (
               <motion.div 
                 key="result"
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="bg-forge-card border border-forge-orange/20 rounded-lg overflow-hidden flex flex-col h-full"
               >
                  <div className="bg-forge-nav border-b border-forge-border p-6 flex justify-between items-center">
                     <div className="flex items-center gap-3">
                        <FolderTree className="w-5 h-5 text-forge-orange" />
                        <h3 className="text-xl font-bold text-white">{result.title}</h3>
                     </div>
                     <button className="bg-white text-black px-5 py-2 text-[10px] font-bold uppercase flex items-center gap-2 hover:bg-white/90">
                        <Play className="w-3 h-3 fill-black" /> Deploy Preview
                     </button>
                  </div>
                  
                  <div className="p-8 flex-1 space-y-10">
                     <section>
                        <h4 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-4 flex items-center gap-2">
                           <Layout className="w-4 h-4 text-forge-orange" /> System Architecture
                        </h4>
                        <p className="text-sm text-slate-300 leading-relaxed bg-black/30 p-6 border border-forge-border font-mono italic">
                           {result.arch}
                        </p>
                     </section>

                     <section>
                        <h4 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-4 flex items-center gap-2">
                           <Database className="w-4 h-4 text-forge-orange" /> Technical Stack
                        </h4>
                        <div className="flex gap-3">
                           {result.tech.map(t => (
                             <div key={t} className="px-4 py-2 bg-forge-nav border border-forge-border text-xs text-white font-bold">
                                {t}
                             </div>
                           ))}
                        </div>
                     </section>

                     <div className="mt-10 p-6 border-t border-forge-border flex justify-between items-center">
                        <div className="flex gap-4">
                           <button className="flex items-center gap-2 text-[10px] font-bold text-forge-text-muted hover:text-white transition-all uppercase">
                              <Code className="w-4 h-4" /> Download Boilerplate
                           </button>
                           <button className="flex items-center gap-2 text-[10px] font-bold text-forge-text-muted hover:text-white transition-all uppercase">
                              <Layout className="w-4 h-4" /> Export ERD
                           </button>
                        </div>
                        <span className="text-[9px] text-forge-orange font-bold uppercase tracking-widest">Architected in 2.4s</span>
                     </div>
                  </div>
               </motion.div>
             ) : (
               <div className="h-full border-2 border-dashed border-forge-border rounded-lg flex flex-col items-center justify-center p-20 text-center">
                  <Terminal className="w-16 h-16 text-forge-border mb-6" />
                  <h3 className="text-xl font-bold text-forge-text-dim mb-4">Awaiting Project Definition</h3>
                  <p className="text-sm text-forge-text-muted max-w-sm">Describe your dream application on the left to start the AI Architect engine.</p>
               </div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

function OptionToggle({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className={`p-4 border ${active ? 'border-forge-orange bg-forge-orange/10 text-forge-orange' : 'border-forge-border text-forge-text-dim'} text-[10px] font-bold uppercase tracking-widest text-center cursor-pointer transition-all hover:border-forge-orange`}>
       {label}
    </div>
  );
}

function SavedItem({ title, tech }: { title: string, tech: string }) {
  return (
    <div className="flex justify-between items-center group cursor-pointer border-b border-forge-border/50 pb-3 hover:border-forge-orange transition-all">
       <div>
          <p className="text-xs text-white font-bold group-hover:text-forge-orange transition-colors">{title}</p>
          <p className="text-[9px] text-forge-text-dim uppercase">{tech}</p>
       </div>
       <ArrowRight className="w-4 h-4 text-forge-text-dim group-hover:text-forge-orange translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
    </div>
  );
}
