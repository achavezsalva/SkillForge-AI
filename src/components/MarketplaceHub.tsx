import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Search, Filter, Globe, Star, MapPin, DollarSign, ArrowUpRight } from 'lucide-react';
import { Job } from '../types';

const MOCK_JOBS: Job[] = [
  {
    id: '1',
    employerId: 'emp1',
    title: 'Senior Amazon VA',
    companyName: 'Global Brands Ltd.',
    description: 'Looking for an elite Amazon VA to manage FBA listings and PPC.',
    category: 'Virtual Assistant',
    type: 'REMOTE',
    salaryRange: '$1,200 - $2,500',
    requiredSkills: ['PPC', 'FBA', 'Inventory Management'],
    status: 'OPEN',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    employerId: 'emp2',
    title: 'React Developer (Frontend)',
    companyName: 'TechForge PH',
    description: 'Help us build the next generation of EdTech tools.',
    category: 'Development',
    type: 'REMOTE',
    salaryRange: '₱80,000 - ₱120,000',
    requiredSkills: ['React', 'TypeScript', 'Tailwind'],
    status: 'OPEN',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    employerId: 'emp3',
    title: 'SEO Specialist',
    companyName: 'Growth Labs',
    description: 'Optimize high-traffic blogs for international clients.',
    category: 'Marketing',
    type: 'FREELANCE',
    salaryRange: '$15/hr',
    requiredSkills: ['Ahrefs', 'Technical SEO', 'Content Strategy'],
    status: 'OPEN',
    createdAt: new Date().toISOString()
  }
];

export const MarketplaceHub: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">AI Career Marketplace</h1>
          <p className="text-forge-text-muted">Connect with global employers and secure your next high-income digital role.</p>
        </div>
        <div className="flex bg-[#111] p-1 rounded border border-[#222]">
           <button className="px-6 py-2 text-[10px] font-bold uppercase text-white bg-forge-border rounded shadow-lg">Job Board</button>
           <button className="px-6 py-2 text-[10px] font-bold uppercase text-forge-text-dim hover:text-white transition-all">Talent Profiles</button>
        </div>
      </div>

      {/* Matching Banner */}
      <div className="bg-gradient-to-r from-forge-orange/20 to-transparent border border-forge-orange/30 p-8 rounded-lg flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-forge-orange/20 rounded-full flex items-center justify-center border border-forge-orange/50">
             <Star className="w-8 h-8 text-forge-orange" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">AI Job Matching Active</h3>
            <p className="text-sm text-forge-text-dim max-w-md">Our algorithm has found 12 roles that match your current certifications and portfolio strength.</p>
          </div>
        </div>
        <button className="bg-white text-black px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all">View My Matches</button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Filters */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-forge-card border border-forge-border p-6 rounded-lg">
             <div className="flex items-center gap-2 mb-6">
                <Filter className="w-4 h-4 text-forge-orange" />
                <h4 className="text-[10px] uppercase font-bold text-white tracking-widest">Filters</h4>
             </div>
             
             <div className="space-y-6">
                <FilterGroup title="Role Type" options={['Remote', 'Local', 'Freelance']} />
                <FilterGroup title="Category" options={['Development', 'VA', 'Design', 'Marketing']} />
                <FilterGroup title="Experience" options={['Entry', 'Mid', 'Senior']} />
             </div>
          </div>
        </div>

        {/* Listings */}
        <div className="col-span-12 lg:col-span-9 space-y-4">
           <div className="relative mb-8">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-forge-text-dim" />
              <input 
                type="text" 
                placeholder="Search by role, company, or skill..."
                className="w-full bg-[#111] border border-forge-border pl-12 pr-6 py-4 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
              />
           </div>

           <div className="space-y-4">
              {MOCK_JOBS.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

function FilterGroup({ title, options }: { title: string, options: string[] }) {
  return (
    <div className="space-y-3">
      <p className="text-[9px] font-bold text-forge-text-dim uppercase tracking-widest">{title}</p>
      <div className="flex flex-col gap-2">
        {options.map(opt => (
          <label key={opt} className="flex items-center gap-2 cursor-pointer group">
             <div className="w-3 h-3 border border-forge-border group-hover:border-forge-orange transition-colors"></div>
             <span className="text-[11px] text-forge-text-muted group-hover:text-white transition-colors">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function JobCard({ job }: { job: Job, key?: string }) {
  return (
    <div className="bg-forge-card border border-forge-border p-6 hover:border-forge-orange/30 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-[#111] border border-forge-border flex items-center justify-center font-bold text-white group-hover:border-forge-orange transition-colors">
              {job.companyName.charAt(0)}
           </div>
           <div>
              <h3 className="text-lg font-bold text-white group-hover:text-forge-orange transition-colors">{job.title}</h3>
              <div className="flex items-center gap-3 mt-1">
                 <span className="text-[10px] text-forge-text-dim flex items-center gap-1"><Globe className="w-3 h-3" /> {job.companyName}</span>
                 <span className="text-forge-border">/</span>
                 <span className="text-[10px] text-forge-text-dim flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.type}</span>
              </div>
           </div>
        </div>
        <button className="p-2 border border-forge-border hover:border-forge-orange transition-all">
           <ArrowUpRight className="w-5 h-5 text-forge-text-dim group-hover:text-forge-orange" />
        </button>
      </div>
      
      <p className="text-sm text-forge-text-muted mb-6 leading-relaxed">
        {job.description}
      </p>

      <div className="flex justify-between items-center">
         <div className="flex gap-2">
            {job.requiredSkills.map(skill => (
              <span key={skill} className="text-[9px] uppercase font-bold text-forge-text-dim border border-forge-border px-2 py-1 bg-black/20 group-hover:border-forge-orange/30 transition-colors">
                {skill}
              </span>
            ))}
         </div>
         <div className="flex items-center gap-1 text-white font-mono text-sm">
            <DollarSign className="w-3 h-3 text-forge-orange" />
            {job.salaryRange}
         </div>
      </div>
    </div>
  );
}
