import React from 'react';
import { motion } from 'motion/react';
import { Brain, TrendingUp, Target, Calendar, Award, AlertTriangle, ArrowRight, Zap, GraduationCap } from 'lucide-react';

export const MentorHub: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-6 h-6 text-forge-orange" />
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">AI Career Mentor</h1>
          </div>
          <p className="text-forge-text-muted">High-precision learning analytics and personalized career steering.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Mentor Alignment</p>
              <p className="text-xl font-mono text-emerald-500">92.4%</p>
           </div>
           <Award className="w-10 h-10 text-forge-orange" />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left: Mastery & Weaknesses */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
           <div className="bg-forge-card border border-forge-border p-10 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                 <TrendingUp className="w-5 h-5 text-forge-orange" /> Advanced Skill Metrics
              </h3>
              
              <div className="grid md:grid-cols-2 gap-12">
                 <div className="space-y-6">
                    <SkillBar label="React Pattern Mastery" value={85} />
                    <SkillBar label="Node.js Scalability" value={62} />
                    <SkillBar label="Database Architecture" value={78} />
                    <SkillBar label="TypeScript Safety" value={91} />
                 </div>
                 
                 <div className="bg-[#111] border border-forge-border p-6 rounded-lg">
                    <h4 className="text-[10px] font-black uppercase text-forge-orange tracking-widest mb-4 flex items-center gap-2">
                       <AlertTriangle className="w-4 h-4" /> Detected Weaknesses
                    </h4>
                    <div className="space-y-4">
                       <WeaknessItem 
                         title="JS Closures" 
                         desc="Memory management gaps identified in Labs 04 & 05." 
                         track="JavaScript Intermediate"
                       />
                       <WeaknessItem 
                         title="SQL Indexed Views" 
                         desc="Query optimization latency noted in project build." 
                         track="SQL Optimization Lab"
                       />
                    </div>
                 </div>
              </div>
           </div>

           {/* Career Path Prediction */}
           <div className="bg-gradient-to-br from-indigo-950/20 to-forge-card border border-forge-border p-10 rounded-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-10">
                 <Zap className="w-32 h-32 text-forge-orange" />
              </div>
              <div className="relative z-10">
                 <h3 className="text-xl font-bold text-white mb-6">Autonomous Career Prediction</h3>
                 <div className="grid md:grid-cols-3 gap-8">
                    <PredictionModule 
                      label="Current Path" 
                      value="Frontend Engineer" 
                    />
                    <PredictionModule 
                      label="Est. Job Ready" 
                      value="4 Months" 
                    />
                    <PredictionModule 
                      label="Prob. Match" 
                      value="88.5%" 
                    />
                 </div>
                 <div className="mt-8 pt-8 border-t border-forge-border flex justify-between items-center">
                    <p className="text-sm text-forge-text-muted italic max-w-lg">"Based on your current commit frequency and quiz scores, you are tracking 12 days ahead of the average senior transition path."</p>
                    <button className="flex items-center gap-2 text-[10px] font-bold text-forge-orange hover:gap-3 transition-all uppercase">
                       View Roadmap Adjustments <ArrowRight className="w-4 h-4" />
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Goals & Tasks */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
           <div className="bg-forge-nav border border-forge-border p-8 rounded-lg">
              <h4 className="text-[10px] font-black uppercase text-white tracking-widest mb-8 flex items-center gap-2">
                 <Calendar className="w-4 h-4 text-forge-orange" /> Weekly Learning Plan
              </h4>
              <div className="space-y-6">
                 <TaskItem title="Master React Query Hydration" status="COMPLETED" />
                 <TaskItem title="Refactor Auth Logic to Middleware" status="IN_PROGRESS" />
                 <TaskItem title="Complete VPC Networking Module" status="TODO" />
                 <TaskItem title="Mentor AMA: Career Branding" status="TODO" />
              </div>
              <button className="w-full mt-10 bg-white text-black py-4 text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all">
                 Forge New Weekly Goals
              </button>
           </div>

           <div className="bg-forge-card border border-forge-border p-8 rounded-lg flex flex-col items-center text-center">
              <GraduationCap className="w-12 h-12 text-forge-text-dim mb-4" />
              <h4 className="text-white font-bold mb-2">Certification Eligibility</h4>
              <p className="text-[10px] text-forge-text-dim uppercase tracking-widest leading-loose">You are eligible for the <span className="text-forge-orange">Advanced React</span> certification exam in 45xp.</p>
              <div className="w-full h-1 bg-forge-border mt-6">
                 <div className="w-[85%] h-full bg-forge-orange"></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

function SkillBar({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-2">
       <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
          <span className="text-forge-text-dim">{label}</span>
          <span className="text-white">{value}%</span>
       </div>
       <div className="h-1 bg-forge-border">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            className="h-full bg-forge-orange"
          />
       </div>
    </div>
  );
}

function WeaknessItem({ title, desc, track }: { title: string, desc: string, track: string }) {
  return (
    <div className="space-y-1">
       <p className="text-xs text-white font-bold">{title}</p>
       <p className="text-[10px] text-forge-text-dim leading-relaxed">{desc}</p>
       <button className="text-[9px] text-forge-orange uppercase font-bold hover:underline">Launch Boost Track: {track}</button>
    </div>
  );
}

function PredictionModule({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-black/30 p-4 border border-forge-border">
       <p className="text-[9px] uppercase font-bold text-forge-text-dim tracking-widest mb-1">{label}</p>
       <p className="text-xl font-black text-white">{value}</p>
    </div>
  );
}

function TaskItem({ title, status }: { title: string, status: 'COMPLETED' | 'IN_PROGRESS' | 'TODO' }) {
  return (
    <div className="flex items-center gap-4 group">
       <div className={`w-4 h-4 border ${status === 'COMPLETED' ? 'bg-forge-orange border-forge-orange' : 'border-forge-border'} flex items-center justify-center shrink-0`}>
          {status === 'COMPLETED' && <div className="w-1.5 h-1.5 bg-black" />}
       </div>
       <p className={`text-[11px] ${status === 'COMPLETED' ? 'text-forge-text-dim line-through' : 'text-slate-200'} font-medium`}>{title}</p>
    </div>
  );
}
