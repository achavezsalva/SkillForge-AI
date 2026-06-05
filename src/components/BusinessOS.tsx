import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, CreditCard, LayoutDashboard, Settings, UserPlus, FileText, CheckSquare, BarChart3, Clock, TrendingUp } from 'lucide-react';

export const BusinessOS: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className="w-6 h-6 text-forge-orange" />
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">SkillForge Business OS</h1>
          </div>
          <p className="text-forge-text-muted">The unified operating system for Filipino agencies and freelancers to manage growth.</p>
        </div>
        <div className="flex items-center gap-6">
           <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Revenue (MTD)</p>
              <p className="text-xl font-mono text-emerald-500">₱245,600</p>
           </div>
           <div className="h-10 w-[1px] bg-forge-border"></div>
           <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Active Clients</p>
              <p className="text-xl font-mono text-white">24</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <aside className="col-span-12 lg:col-span-3">
           <div className="bg-forge-nav border border-forge-border rounded-lg overflow-hidden">
              <div className="p-6 border-b border-forge-border bg-black/20">
                 <h4 className="text-[10px] uppercase font-black text-forge-orange tracking-widest">OS Navigation</h4>
              </div>
              <div className="flex flex-col">
                 <NavButton icon={<LayoutDashboard className="w-4 h-4" />} label="Overview" active />
                 <NavButton icon={<UserPlus className="w-4 h-4" />} label="CRM & Clients" />
                 <NavButton icon={<CheckSquare className="w-4 h-4" />} label="Task Engine" />
                 <NavButton icon={<CreditCard className="w-4 h-4" />} label="Payments & Invoices" />
                 <NavButton icon={<BarChart3 className="w-4 h-4" />} label="Analytics" />
                 <NavButton icon={<Settings className="w-4 h-4" />} label="Settings" />
              </div>
           </div>
        </aside>

        <section className="col-span-12 lg:col-span-9 space-y-8">
           <div className="grid md:grid-cols-3 gap-6">
              <DashboardCard icon={<Clock className="w-5 h-5 text-forge-orange" />} label="Unbilled Hours" value="44.5" subtext="₱12,500 pending" />
              <DashboardCard icon={<FileText className="w-5 h-5 text-forge-orange" />} label="Pending Proposals" value="8" subtext="₱450k potential" />
              <DashboardCard icon={<TrendingUp className="w-5 h-5 text-forge-orange" />} label="Client Satisfaction" value="4.9/5" subtext="Top 1% of Network" />
           </div>

           <div className="bg-forge-card border border-forge-border rounded-xl">
              <div className="p-8 border-b border-forge-border flex justify-between items-center">
                 <h3 className="text-white font-bold uppercase tracking-widest flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-forge-orange" /> Priority Deliverables
                 </h3>
                 <button className="text-[10px] font-bold text-forge-text-dim hover:text-white uppercase tracking-widest">View Workspace</button>
              </div>
              <div className="divide-y divide-forge-border">
                 <TaskItem title="SaaS Dashboard UI Refinement" client="GlobalTech Inc" deadline="Today" priority="HIGH" />
                 <TaskItem title="AI Agent Integration (Production)" client="Serene Apps" deadline="Tomorrow" priority="CRITICAL" />
                 <TaskItem title="Database Migration Audit" client="LocalMarket PH" deadline="27 May" priority="MEDIUM" />
                 <TaskItem title="Client Onboarding Call" client="New Ventures" deadline="Next Week" priority="LOW" />
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

function NavButton({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-4 px-6 py-4 transition-all border-l-2 ${active ? 'bg-forge-orange/5 border-forge-orange text-white' : 'border-transparent text-forge-text-dim hover:bg-white/5 hover:text-white'}`}>
       {icon}
       <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}

function DashboardCard({ icon, label, value, subtext }: { icon: React.ReactNode, label: string, value: string, subtext: string }) {
  return (
    <div className="bg-forge-card border border-forge-border p-8 rounded-xl hover:border-forge-orange/30 transition-all group">
       <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          {icon}
       </div>
       <p className="text-[10px] uppercase font-bold text-forge-text-dim mb-1">{label}</p>
       <p className="text-3xl font-black text-white mb-2">{value}</p>
       <p className="text-[10px] text-forge-text-muted italic">{subtext}</p>
    </div>
  );
}

function TaskItem({ title, client, deadline, priority }: { title: string, client: string, deadline: string, priority: string }) {
  const getPriorityColor = (p: string) => {
     if (p === 'CRITICAL') return 'text-red-500 border-red-500/30';
     if (p === 'HIGH') return 'text-forge-orange border-forge-orange/30';
     return 'text-forge-text-dim border-forge-border';
  };

  return (
    <div className="p-6 flex items-center justify-between group hover:bg-white/[0.02] transition-all">
       <div className="flex items-center gap-6">
          <div className="w-2 h-2 rounded-full bg-forge-orange/20 border border-forge-orange/50"></div>
          <div>
             <h4 className="text-sm font-bold text-white group-hover:text-forge-orange transition-colors">{title}</h4>
             <p className="text-xs text-forge-text-dim uppercase tracking-widest mt-1">{client}</p>
          </div>
       </div>
       <div className="flex items-center gap-8">
          <div className="text-right">
             <p className="text-[9px] uppercase font-bold text-forge-text-dim mb-1">Deadline</p>
             <p className="text-xs font-bold text-white">{deadline}</p>
          </div>
          <div className={`px-4 py-1 border text-[9px] font-black rounded uppercase tracking-widest ${getPriorityColor(priority)}`}>
             {priority}
          </div>
       </div>
    </div>
  );
}
