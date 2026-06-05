import React from 'react';
import { motion } from 'motion/react';
import { SearchCode, Users, FileSearch, GraduationCap, BarChart4, Filter, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

export const RecruiterPortal: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto pb-20">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <SearchCode className="w-6 h-6 text-forge-orange" />
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Recruiter Intelligence</h1>
          </div>
          <p className="text-forge-text-muted">AI-powered candidate ranking, resume screening, and automated quality assessment.</p>
        </div>
        <div className="flex bg-[#111] p-1 rounded border border-[#222]">
           <button className="px-6 py-2 text-[10px] font-bold uppercase text-white bg-forge-border rounded shadow-lg">Candidate Feed</button>
           <button className="px-6 py-2 text-[10px] font-bold uppercase text-forge-text-dim hover:text-white transition-all">My Pipelines</button>
           <button className="px-6 py-2 text-[10px] font-bold uppercase text-forge-text-dim hover:text-white transition-all">Hiring Analytics</button>
        </div>
      </div>

      {/* Recruiter Overview Stats */}
      <div className="grid grid-cols-4 gap-6">
         <RecStat icon={<Users className="w-5 h-5 text-forge-orange" />} label="Total Candidates" value="2,450" />
         <RecStat icon={<FileSearch className="w-5 h-5 text-forge-orange" />} label="AI Screened" value="1,840" />
         <RecStat icon={<GraduationCap className="w-5 h-5 text-forge-orange" />} label="Verified Skills" value="942" />
         <RecStat icon={<BarChart4 className="w-5 h-5 text-forge-orange" />} label="Success Rate" value="89%" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        <section className="col-span-12 lg:col-span-8 space-y-6">
           <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-white uppercase tracking-widest flex items-center gap-2">
                 <div className="w-2 h-2 bg-forge-orange animate-pulse rounded-full"></div> Top Ranked Matches
              </h2>
              <div className="flex items-center gap-2">
                 <span className="text-[10px] text-forge-text-dim uppercase font-bold tracking-widest">Sort By:</span>
                 <select className="bg-transparent text-[10px] font-bold uppercase text-white border-none focus:ring-0 cursor-pointer">
                    <option>AI Match Score</option>
                    <option>Experience</option>
                    <option>Verification Date</option>
                 </select>
              </div>
           </div>

           <div className="space-y-4">
              <CandidateRow 
                name="Arjun dela Cruz" 
                role="Senior Web Developer" 
                score={98.5} 
                skills={['React', 'PostgreSQL', 'Go']} 
                status="MATCHED"
              />
              <CandidateRow 
                name="Serafin Montes" 
                role="Amazon VA Lead" 
                score={94.2} 
                skills={['FBA', 'PPC', 'SEO']} 
                status="INTERVIEWING"
              />
              <CandidateRow 
                name="Larnie P. Santos" 
                role="UI Designer" 
                score={89.1} 
                skills={['Figma', 'Prototyping']} 
                status="REJECTED"
                isRed
              />
              <CandidateRow 
                name="Miguel Ocampo" 
                role="Node.js Expert" 
                score={88.4} 
                skills={['Microservices', 'K8s']} 
                status="MATCHED"
              />
           </div>
        </section>

        <aside className="col-span-12 lg:col-span-4 space-y-6">
           <div className="bg-forge-nav border border-forge-border p-8 rounded-lg">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Filter className="w-4 h-4 text-forge-orange" /> Intelligence Filter
              </h3>
              <div className="space-y-6">
                 <div>
                    <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest mb-3">Min. AI Match Score</p>
                    <input type="range" className="w-full accent-forge-orange" min="0" max="100" defaultValue="85" />
                    <div className="flex justify-between mt-2 text-[10px] font-mono text-forge-text-muted">
                       <span>0%</span>
                       <span>85% (Active)</span>
                       <span>100%</span>
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                    <Checkbox label="Verified Skills Only" checked />
                    <Checkbox label="Past Certification Score > 90%" />
                    <Checkbox label="Available for Full-time" checked />
                 </div>
              </div>
           </div>

           <div className="bg-gradient-to-br from-[#111] to-forge-card border border-forge-border p-8 rounded-lg group hover:border-forge-orange/30 transition-all">
              <TrendingUp className="w-8 h-8 text-forge-orange mb-4" />
              <h4 className="text-white font-bold mb-2">Automated Interview Analysis</h4>
              <p className="text-xs text-forge-text-muted leading-relaxed mb-6 italic">"Our AI analyzes interview recordings for sentiment, technical accuracy, and cultural alignment scores."</p>
              <button className="w-full py-3 bg-white/5 border border-white/10 text-[10px] font-black uppercase text-white hover:bg-white/10 transition-all">Launch AI Analyzer</button>
           </div>
        </aside>
      </div>
    </div>
  );
};

function RecStat({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-forge-card border border-forge-border p-6 rounded-lg text-center hover:border-forge-orange/30 transition-all">
       <div className="mx-auto w-10 h-10 bg-white/5 rounded-full flex items-center justify-center mb-4">
          {icon}
       </div>
       <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest mb-1">{label}</p>
       <p className="text-2xl font-black text-white">{value}</p>
    </div>
  );
}

function CandidateRow({ name, role, score, skills, status, isRed = false }: { name: string, role: string, score: number, skills: string[], status: string, isRed?: boolean }) {
  return (
    <div className="bg-forge-card border border-forge-border p-6 hover:border-white/10 transition-all flex items-center justify-between group">
       <div className="flex items-center gap-6">
          <div className="w-12 h-12 bg-white/5 rounded-full border border-forge-border flex items-center justify-center font-bold text-white group-hover:border-forge-orange transition-colors">
             {name.split(' ')[0][0]}{name.split(' ')[1]?.[0] || ''}
          </div>
          <div>
             <h4 className="text-lg font-bold text-white group-hover:text-forge-orange transition-colors">{name}</h4>
             <p className="text-xs text-forge-text-dim italic">{role}</p>
          </div>
       </div>

       <div className="flex items-center gap-10">
          <div className="text-center">
             <p className="text-[9px] uppercase font-bold text-forge-text-dim tracking-widest mb-1">Match</p>
             <p className={`text-lg font-black font-mono ${isRed ? 'text-red-500' : 'text-emerald-500'}`}>{score}%</p>
          </div>
          
          <div className="flex gap-2 max-w-[200px] flex-wrap justify-end">
             {skills.map(s => (
               <span key={s} className="px-2 py-0.5 border border-forge-border text-[9px] font-bold text-forge-text-dim uppercase">{s}</span>
             ))}
          </div>

          <div className={`px-4 py-2 border rounded text-[9px] font-black uppercase tracking-widest ${isRed ? 'border-red-500/30 text-red-500' : 'border-emerald-500/30 text-emerald-500'}`}>
             {status}
          </div>
       </div>
    </div>
  );
}

function Checkbox({ label, checked = false }: { label: string, checked?: boolean }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
       <div className={`w-4 h-4 border ${checked ? 'bg-forge-orange border-forge-orange' : 'border-forge-border group-hover:border-forge-orange'} transition-all`}></div>
       <span className="text-xs text-forge-text-muted group-hover:text-white transition-colors">{label}</span>
    </label>
  );
}
