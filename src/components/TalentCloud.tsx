import React from 'react';
import { motion } from 'motion/react';
import { Globe, ShieldCheck, Star, Search, Filter, ArrowRight, UserCheck, BarChart } from 'lucide-react';
import { TalentPassport } from '../types';

const MOCK_TALENT: TalentPassport[] = [
  {
    id: '1',
    userId: 'u1',
    fullName: 'Artchie Salva',
    headline: 'Full Stack Engineer & AI Specialist',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',
    scores: {
      frontend: 92,
      backend: 91,
      va: 75,
      marketing: 82
    },
    verifiedScore: 91,
    badges: ['Verfied Expert', 'Top 1% React', 'AI Architect'],
    isPremium: true
  },
  {
    id: '2',
    userId: 'u2',
    fullName: 'Maria Clarice',
    headline: 'Senior Amazon VA | PPC Specialist',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
    scores: {
      frontend: 20,
      backend: 15,
      va: 98,
      marketing: 94
    },
    verifiedScore: 96,
    badges: ['Amazon PPC Expert', 'Elite VA', 'Master Communicator'],
    isPremium: true
  },
  {
    id: '3',
    userId: 'u3',
    fullName: 'Kevin Reyes',
    headline: 'Backend Architect & Cloud Specialist',
    scores: {
      frontend: 65,
      backend: 94,
      va: 40,
      marketing: 30
    },
    verifiedScore: 89,
    badges: ['Cloud Certified', 'PostgreSQL Expert'],
    isPremium: false
  }
];

export const TalentCloud: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto pb-20">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-6 h-6 text-forge-orange" />
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">SkillForge Talent Cloud</h1>
          </div>
          <p className="text-forge-text-muted">The definitive directory of verified Filipino digital talent powered by SkillForge AI scoring.</p>
        </div>
        <div className="flex items-center gap-6">
           <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Global Reach</p>
              <p className="text-xl font-mono text-white">42,500+</p>
           </div>
           <div className="h-10 w-[1px] bg-forge-border"></div>
           <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Verified Talent</p>
              <p className="text-xl font-mono text-emerald-500">12,800</p>
           </div>
        </div>
      </div>

      {/* Global Search */}
      <div className="relative">
         <Search className="w-6 h-6 absolute left-6 top-1/2 -translate-y-1/2 text-forge-text-dim" />
         <input 
           type="text" 
           placeholder="Search for developers, VAs, designers, or specific AI verified scores..."
           className="w-full bg-[#111] border-2 border-forge-border pl-16 pr-6 py-6 text-lg text-white focus:border-forge-orange/50 outline-none transition-all shadow-2xl"
         />
      </div>

      <div className="grid grid-cols-12 gap-10">
        <aside className="col-span-12 lg:col-span-3 space-y-8">
           <div className="bg-forge-card border border-forge-border p-6 rounded-lg">
              <h4 className="text-[10px] uppercase font-black text-forge-orange tracking-widest mb-6">Talent Filters</h4>
              <div className="space-y-6">
                 <FilterSection title="Skill Proficiency" options={['Expert (90+)', 'Advanced (75+)', 'Intermediate (50+)']} />
                 <FilterSection title="Specialization" options={['Full Stack', 'Amazon VA', 'UI/UX Design', 'Data Entry']} />
                 <FilterSection title="Verification Status" options={['SkillForge Verified', 'Certified Only']} />
              </div>
           </div>

           <div className="bg-gradient-to-br from-indigo-900/20 to-forge-card border border-forge-border p-8 text-center rounded-lg">
              <ShieldCheck className="w-10 h-10 text-forge-orange mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Verified Hire</h4>
              <p className="text-xs text-forge-text-dim mb-6 italic leading-relaxed">"SkillForge Verified scores are calculated using live lab assessments and real-world project commits."</p>
              <button className="text-[10px] font-bold text-forge-orange uppercase tracking-widest hover:underline">Download Verification PDF</button>
           </div>
        </aside>

        <section className="col-span-12 lg:col-span-9 grid gap-6">
           {MOCK_TALENT.map(talent => (
             <TalentCard key={talent.id} talent={talent} />
           ))}
        </section>
      </div>
    </div>
  );
};

function FilterSection({ title, options }: { title: string, options: string[] }) {
  return (
    <div className="space-y-3">
       <p className="text-[9px] font-black uppercase text-forge-text-dim tracking-widest">{title}</p>
       <div className="space-y-2">
          {options.map(opt => (
            <label key={opt} className="flex items-center gap-3 cursor-pointer group">
               <div className="w-3.5 h-3.5 border border-forge-border group-hover:border-forge-orange transition-colors"></div>
               <span className="text-xs text-forge-text-muted group-hover:text-white transition-colors">{opt}</span>
            </label>
          ))}
       </div>
    </div>
  );
}

function TalentCard({ talent }: { talent: TalentPassport, key?: string }) {
  return (
    <div className="bg-forge-card border border-forge-border p-8 rounded-lg hover:border-forge-orange/30 transition-all flex gap-8">
       <div className="shrink-0 flex flex-col items-center gap-4">
          <div className="relative">
             <div className="w-24 h-24 rounded-full bg-forge-nav border-2 border-forge-border overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                {talent.avatarUrl && <img src={talent.avatarUrl} alt={talent.fullName} className="w-full h-full object-cover" />}
             </div>
             {talent.isPremium && (
               <div className="absolute -top-1 -right-1 bg-forge-orange p-1 rounded-full border-4 border-forge-card shadow-lg">
                  <Star className="w-3 h-3 text-black fill-black" />
               </div>
             )}
          </div>
          <div className="text-center">
             <p className="text-[10px] font-black text-forge-orange uppercase tracking-[0.2em] mb-1">AI SCORE</p>
             <p className="text-3xl font-black text-white">{talent.verifiedScore}%</p>
          </div>
       </div>

       <div className="flex-1 space-y-4">
          <div className="flex justify-between items-start">
             <div>
                <h3 className="text-2xl font-black text-white tracking-tight">{talent.fullName}</h3>
                <p className="text-sm text-forge-text-muted italic">{talent.headline}</p>
             </div>
             <button className="bg-white text-black px-6 py-2 text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5" /> Book Interview
             </button>
          </div>

          <div className="grid grid-cols-4 gap-4 pb-4">
             <StatBox label="Frontend" value={talent.scores.frontend} />
             <StatBox label="Backend" value={talent.scores.backend} />
             <StatBox label="V.A." value={talent.scores.va} />
             <StatBox label="Marketing" value={talent.scores.marketing} />
          </div>

          <div className="flex flex-wrap gap-2">
             {talent.badges.map(badge => (
               <span key={badge} className="px-3 py-1 bg-[#111] border border-forge-border rounded-full text-[9px] font-bold text-forge-text-dim uppercase tracking-widest">
                  {badge}
               </span>
             ))}
          </div>
          
          <div className="pt-4 border-t border-forge-border flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
             <div className="flex items-center gap-4 text-forge-text-dim">
                <span className="flex items-center gap-1"><BarChart className="w-3 h-3" /> Ranked Top 5%</span>
                <span className="flex items-center gap-1 text-emerald-500"><ShieldCheck className="w-3 h-3" /> Background Verified</span>
             </div>
             <button className="text-forge-text-dim hover:text-white transition-all flex items-center gap-2">
                Full Profile <ArrowRight className="w-3 h-3" />
             </button>
          </div>
       </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string, value: number }) {
  const getColor = (v: number) => {
    if (v >= 90) return 'text-emerald-500';
    if (v >= 70) return 'text-forge-orange';
    return 'text-forge-text-dim';
  };

  return (
    <div className="bg-black/20 p-3 border border-forge-border/50 text-center">
       <p className="text-[9px] uppercase font-bold text-forge-text-dim mb-1">{label}</p>
       <p className={`text-lg font-black font-mono ${getColor(value)}`}>{value}%</p>
    </div>
  );
}
