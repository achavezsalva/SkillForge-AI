import React from 'react';
import { motion } from 'motion/react';
import { Layout, Sparkles, BookOpen, Clock, Award, Briefcase, ChevronRight, Zap, Target, TrendingUp, Presentation, MessageSquare } from 'lucide-react';

import { User } from 'firebase/auth';
import { UserProfile } from '../types';

export const RefinedDashboard: React.FC<{ 
  onNavigate: (tab: any) => void,
  user: User | null,
  userProfile: UserProfile | null
}> = ({ onNavigate, user, userProfile }) => {
  const fullName = userProfile?.fullName || user?.displayName || 'Apprentice';
  const nameParts = fullName.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-32">
       {/* Identity & Welcome */}
       <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-forge-card border border-forge-border p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-forge-orange rounded-full blur-[140px] opacity-10 pointer-events-none" />
          <div className="relative z-10">
             <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-forge-orange" />
                <h2 className="text-[10px] uppercase font-black text-forge-orange tracking-widest">Student Operating System</h2>
             </div>
             <h1 className="text-6xl font-black text-white tracking-tighter uppercase leading-none">
                {firstName} <span className="text-forge-orange">{lastName}</span>
             </h1>
             <p className="mt-2 text-forge-orange font-mono text-sm uppercase tracking-widest font-bold">
                @{userProfile?.username || user?.email?.split('@')[0]}
             </p>
             <p className="mt-4 text-forge-text-muted font-serif italic text-lg max-w-lg leading-relaxed">
                You are currently tracking for a Senior Placement by Q4 2026. Your consistency is at an all-time high.
             </p>
          </div>
          <div className="flex gap-4 relative z-10">
             <TabMetric label="Current Rank" value="Elite Forge" icon={<Award className="w-4 h-4" />} />
             <TabMetric label="Study Streak" value="42 Days" icon={<Zap className="w-4 h-4" />} />
          </div>
       </header>

       {/* Core Training Focus */}
       <div className="grid grid-cols-12 gap-8">
          {/* Active Course Card */}
          <div className="col-span-12 lg:col-span-8">
             <div className="bg-forge-nav border border-forge-border rounded-xl p-10 flex flex-col md:flex-row gap-12 group hover:border-forge-orange/30 transition-all">
                <div className="w-full md:w-64 h-64 bg-black rounded-lg overflow-hidden border border-forge-border">
                   <img 
                     src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600" 
                     className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                     alt="Course"
                   />
                </div>
                <div className="flex-1 flex flex-col">
                   <div className="flex justify-between items-start mb-4">
                      <span className="bg-forge-orange/10 text-forge-orange px-3 py-1 text-[9px] font-black uppercase tracking-widest border border-forge-orange/20">Active Unit: L04</span>
                      <span className="text-3xl font-mono text-white">78%</span>
                   </div>
                   <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Architecting with PostgreSQL & Supabase</h2>
                   <p className="text-forge-text-muted font-serif italic text-sm mb-10 leading-relaxed">
                      "Managing complex state and real-time data flow in distributed environments."
                   </p>
                   
                   <div className="mt-auto flex gap-4">
                      <button className="flex-1 bg-forge-orange text-black py-4 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-all">
                        Resume Lab <ChevronRight className="w-4 h-4" />
                      </button>
                      <button className="px-6 border border-forge-border text-white hover:border-white transition-all">
                        <Presentation className="w-4 h-4" />
                      </button>
                   </div>
                </div>
             </div>

             {/* Secondary Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <MiniInfoCard 
                  title="Next Goal" 
                  value="Consensus Prot. Quiz" 
                  description="Required for Certification" 
                  icon={<Target className="text-forge-orange" />}
                />
                <MiniInfoCard 
                  title="Knowledge Pulse" 
                  value="94.2/100" 
                  description="System Mastery Score" 
                  icon={<TrendingUp className="text-emerald-500" />}
                />
             </div>
          </div>

          {/* Side Utils */}
          <div className="col-span-12 lg:col-span-4 space-y-8">
             <div className="bg-forge-card border border-forge-border p-8 rounded-xl">
                <h3 className="text-xs font-black uppercase tracking-widest text-white mb-8 border-l-2 border-forge-orange pl-4">Career Vector</h3>
                <div className="space-y-8">
                   <LineProgress label="Portfolio Strength" value={82} />
                   <LineProgress label="Resume ATS Density" value={100} />
                   <LineProgress label="Interview Readiness" value={65} />
                </div>
                <button 
                  onClick={() => onNavigate('CAREER')}
                  className="w-full mt-12 bg-white/5 border border-white/10 text-white py-4 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                   <Briefcase className="w-4 h-4" /> Manage Career Hub
                </button>
             </div>

             <div className="bg-gradient-to-tr from-forge-nav to-forge-card border border-forge-border p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-forge-orange rounded-full blur-[80px] opacity-10" />
                <h3 className="text-xs font-black uppercase tracking-widest text-white mb-6">AI Mentor Sync</h3>
                <div className="flex gap-4 items-start mb-6">
                   <div className="w-10 h-10 rounded bg-forge-orange p-2 flex items-center justify-center text-black shrink-0">
                      <MessageSquare className="w-6 h-6" />
                   </div>
                   <p className="text-xs text-forge-text-muted leading-relaxed font-serif italic">
                      "Found 3 new internship roles matching your specific Go & Postgres technical arsenal. Recommended application: Qilin Tech."
                   </p>
                </div>
                <button className="text-[10px] font-black text-forge-orange uppercase tracking-widest hover:underline">Chat with Mentor</button>
             </div>
          </div>
       </div>

       {/* Learning Roadmap Wireframe */}
       <section className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-2">
             <BookOpen className="w-4 h-4 text-forge-orange" /> Learning Trail
          </h3>
          <div className="bg-forge-card border border-forge-border rounded-xl p-10">
             <div className="flex justify-between relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-forge-border -translate-y-1/2" />
                <TrailStop active title="Fundamentals" status="Completed" />
                <TrailStop active title="Data Structures" status="Completed" />
                <TrailStop current title="Dist. Systems" status="78% Done" />
                <TrailStop title="Elite Capstone" status="Locked" />
                <TrailStop title="Career Forge" status="Locked" />
             </div>
          </div>
       </section>
    </div>
  );
};

const TabMetric: React.FC<{ label: string, value: string, icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="bg-black/40 border border-white/5 backdrop-blur-md px-8 py-4 rounded-2xl flex flex-col items-center min-w-[140px]">
     <div className="text-forge-text-dim mb-1">{icon}</div>
     <p className="text-[9px] font-black uppercase text-forge-text-dim tracking-widest mb-1">{label}</p>
     <p className="text-sm font-black text-white whitespace-nowrap">{value}</p>
  </div>
);

const LineProgress: React.FC<{ label: string, value: number }> = ({ label, value }) => (
  <div className="space-y-2">
     <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
        <span className="text-forge-text-dim">{label}</span>
        <span className="text-white">{value}%</span>
     </div>
     <div className="h-1 w-full bg-forge-border rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className={`h-full ${value < 100 ? 'bg-forge-orange' : 'bg-emerald-500'}`} 
        />
     </div>
  </div>
);

const MiniInfoCard: React.FC<{ title: string, value: string, description: string, icon: React.ReactNode }> = ({ title, value, description, icon }) => (
  <div className="bg-forge-card border border-forge-border p-8 rounded-xl flex items-center gap-6 group hover:border-white/20 transition-all">
     <div className="w-12 h-12 bg-black flex items-center justify-center rounded-lg border border-forge-border">
        {icon}
     </div>
     <div>
        <h4 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-1">{title}</h4>
        <p className="text-lg font-bold text-white tracking-tight">{value}</p>
        <p className="text-[10px] text-forge-text-muted mt-1">{description}</p>
     </div>
  </div>
);

const TrailStop: React.FC<{ title: string, status: string, active?: boolean, current?: boolean }> = ({ title, status, active, current }) => (
  <div className="flex flex-col items-center gap-3 relative z-10 text-center">
     <div className={`w-4 h-4 rounded-full border-4 transition-all ${
       current ? 'bg-forge-orange border-forge-orange scale-150 ring-8 ring-forge-orange/10 shadow-[0_0_15px_#f27d26]' : 
       active ? 'bg-emerald-500 border-white/5' : 
       'bg-[#1a1a1a] border-[#0d0d0d]'
     }`} />
     <div>
        <p className={`text-[10px] font-black uppercase tracking-widest ${active || current ? 'text-white' : 'text-forge-text-dim'}`}>{title}</p>
        <p className={`text-[9px] font-bold ${current ? 'text-forge-orange' : 'text-forge-text-muted'}`}>{status}</p>
     </div>
  </div>
);
