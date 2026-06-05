import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  PieChart, 
  TrendingUp, 
  Shield, 
  Target, 
  Presentation,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  TrendingDown,
  DollarSign,
  Users,
  BrainCircuit,
  Rocket,
  Layout
} from 'lucide-react';

export const InvestorPortal: React.FC = () => {
  const [activeView, setActiveView] = useState<'PLAN' | 'DECK' | 'FINANCIALS' | 'ARCHITECTURE'>('PLAN');

  return (
    <div className="flex flex-col gap-12 max-w-6xl mx-auto py-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">Investor Strategy Room</h1>
          <p className="text-forge-text-muted">Direct access to the SkillForge AI growth blueprint and financial ecosystem.</p>
        </div>
        <div className="flex bg-[#111] p-1 rounded border border-[#222]">
          <TabButton active={activeView === 'PLAN'} onClick={() => setActiveView('PLAN')} icon={<FileText className="w-3.5 h-3.5" />} label="Business Plan" />
          <TabButton active={activeView === 'DECK'} onClick={() => setActiveView('DECK')} icon={<Presentation className="w-3.5 h-3.5" />} label="Pitch Deck" />
          <TabButton active={activeView === 'FINANCIALS'} onClick={() => setActiveView('FINANCIALS')} icon={<TrendingUp className="w-3.5 h-3.5" />} label="Financials" />
          <TabButton active={activeView === 'ARCHITECTURE'} onClick={() => setActiveView('ARCHITECTURE')} icon={<Shield className="w-3.5 h-3.5" />} label="Architecture" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeView === 'PLAN' && <PlanView key="plan" />}
        {activeView === 'DECK' && <DeckView key="deck" />}
        {activeView === 'FINANCIALS' && <FinancialsView key="fin" />}
        {activeView === 'ARCHITECTURE' && <ArchitectureView key="arch" />}
      </AnimatePresence>
    </div>
  );
};

function PlanView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      <div className="md:col-span-2 space-y-12">
        <section>
          <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
             <div className="w-2 h-2 bg-forge-orange rounded-full"></div> Executive Summary
          </h2>
          <div className="bg-forge-card border border-forge-border p-8 rounded-lg space-y-6">
            <p className="text-slate-300 leading-relaxed">
              SkillForge AI is an <span className="text-forge-orange font-bold">AI-powered SaaS learning ecosystem</span> specifically localized for the Filipino workforce. We bridge the gap between traditional education and high-income global remote careers.
            </p>
            <div className="grid grid-cols-2 gap-6">
               <SummaryPoint title="Mission" text="Empowering 1M+ Filipinos with elite digital skills by 2030." />
               <SummaryPoint title="Vision" text="The standard for AI-driven vocational education in SEA." />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
             <div className="w-2 h-2 bg-forge-orange rounded-full"></div> The Opportunity
          </h2>
          <div className="bg-forge-card border border-forge-border p-8 rounded-lg space-y-8">
            <div className="grid grid-cols-3 gap-6 text-center">
               <div>
                  <p className="text-3xl font-black text-white">$12.4B</p>
                  <p className="text-[10px] text-forge-text-dim uppercase font-bold">TAM (SEA EdTech)</p>
               </div>
               <div>
                  <p className="text-3xl font-black text-white">$450M</p>
                  <p className="text-[10px] text-forge-text-dim uppercase font-bold">SAM (PH Digital Skills)</p>
               </div>
               <div>
                  <p className="text-3xl font-black text-white">$42M</p>
                  <p className="text-[10px] text-forge-text-dim uppercase font-bold">SOM (Year 3 Target)</p>
               </div>
            </div>
          </div>
        </section>
      </div>

      <div className="space-y-8">
        <div className="bg-[#111] border border-forge-border p-6 rounded-lg">
           <h3 className="text-[10px] font-black uppercase text-forge-orange tracking-widest mb-4">Unique Value Prop</h3>
           <ul className="space-y-4">
              <VantagePoint text="AI-Matched Roadmaps" />
              <VantagePoint text="Localized VA Curriculum" />
              <VantagePoint text="Blockchain Certification" />
              <VantagePoint text="ATS-Guided Portfolios" />
           </ul>
        </div>
        
        <div className="bg-forge-orange p-6 rounded-lg text-black">
           <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-70">Funding Goal</h3>
           <p className="text-4xl font-black">$750K<span className="text-sm font-medium"> Seed</span></p>
           <p className="text-[10px] font-bold uppercase mt-2">Valuation: $4M Post-Money</p>
        </div>
      </div>
    </motion.div>
  );
}

function DeckView() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { title: "Title Slide", content: "SkillForge AI: The Future of Filipino Education" },
    { title: "The Problem", content: "1.8M OFWs looking for remote transitions but lack specialized tech skills." },
    { title: "The Solution", content: "One-click AI mentorship & career coaching ecosystem." },
    { title: "Market Size", content: "$2.5B PH Digital Economy Growth Target for 2028." },
    { title: "Technology", content: "Multi-agent AI architecture using Gemini Flash and Pro." }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-forge-card border border-forge-border aspect-video rounded-2xl flex flex-col items-center justify-center relative p-20 text-center"
    >
      <h3 className="text-forge-orange uppercase font-black text-[10px] tracking-[0.4em] mb-6">Slide {currentSlide + 1} of {slides.length}: {slides[currentSlide].title}</h3>
      <h2 className="text-5xl font-black text-white tracking-tight leading-tight">{slides[currentSlide].content}</h2>
      
      <div className="absolute bottom-10 left-10 right-10 flex justify-between items-center">
        <button 
          onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
          className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i === currentSlide ? 'bg-forge-orange' : 'bg-forge-border'}`}></div>
          ))}
        </div>
        <button 
          onClick={() => setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))}
          className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </motion.div>
  );
}

function FinancialsView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      <div className="bg-forge-card border border-forge-border p-8 rounded-lg">
        <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-8">Revenue Forecast (3YR)</h3>
        <div className="space-y-6">
          <FinStat label="Year 1 ARR" value="$420,000" sub="Initial Market Penetration" />
          <FinStat label="Year 2 ARR" value="$1,850,000" sub="Scale Across PH & Vietnam" />
          <FinStat label="Year 3 ARR" value="$5,200,000" sub="SEA Leadership Position" />
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-6">
           <SmallFinStat label="CAC" value="$42" isGreen={false} />
           <SmallFinStat label="LTV" value="$1,240" isGreen={true} />
        </div>
        
        <div className="bg-forge-card border border-forge-border p-8 rounded-lg">
           <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Unit Economics</h3>
           <div className="space-y-4">
              <EconomicModule label="Subscription" text="85% Gross Margin" />
              <EconomicModule label="Certification" text="95% Gross Margin" />
              <EconomicModule label="Enterprise" text="B2B High Retention" />
           </div>
        </div>
      </div>
    </motion.div>
  );
}

function ArchitectureView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-[#0a0a0a] border border-forge-border p-12 rounded-2xl"
    >
      <div className="flex items-center gap-4 mb-12">
        <Rocket className="w-10 h-10 text-forge-orange" />
        <div>
          <h3 className="text-2xl font-bold text-white">Full-Stack AI Mesh</h3>
          <p className="text-forge-text-dim">Engineered for high concurrency and personalized learning nodes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <ArchNode title="Frontend" tech="React / TS / Vite" icon={<Layout className="w-5 h-5" />} />
        <ArchNode title="API Layer" tech="Express / Node.js" icon={<Users className="w-5 h-5" />} />
        <ArchNode title="AI Engine" tech="Gemini Flash 1.5" icon={<BrainCircuit className="w-5 h-5" />} />
        <ArchNode title="Persistence" tech="Firebase / Cloud SQL" icon={<DollarSign className="w-5 h-5" />} />
      </div>

      <div className="mt-12 p-8 border border-white/5 bg-white/[0.02] rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-forge-orange/10 rounded-lg">
             <Shield className="w-6 h-6 text-forge-orange" />
          </div>
          <div>
            <h4 className="text-white font-bold">Military-Grade Security</h4>
            <p className="text-xs text-forge-text-muted mt-1">End-to-end encryption for student portfolios and mentor interactions.</p>
          </div>
        </div>
        <button className="text-[10px] font-bold uppercase tracking-widest text-forge-orange bg-[#111] px-6 py-2 border border-[#222] hover:border-forge-orange transition-all">
          View DevOps Pipeline
        </button>
      </div>
    </motion.div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`px-4 py-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded ${active ? 'bg-forge-border text-white shadow-lg' : 'text-forge-text-dim hover:text-white'}`}
    >
      {icon} {label}
    </button>
  );
}

function SummaryPoint({ title, text }: { title: string, text: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[9px] font-black uppercase text-forge-orange tracking-[0.2em]">{title}</p>
      <p className="text-xs text-slate-400">{text}</p>
    </div>
  );
}

function VantagePoint({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-2 text-xs text-forge-text-dim">
      <CheckCircle2 className="w-3.5 h-3.5 text-forge-orange" /> {text}
    </li>
  );
}

function FinStat({ label, value, sub }: { label: string, value: string, sub: string }) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <p className="text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">{label}</p>
        <p className="text-[9px] text-forge-text-muted italic">{sub}</p>
      </div>
      <p className="text-2xl font-black text-white">{value}</p>
    </div>
  );
}

function SmallFinStat({ label, value, isGreen }: { label: string, value: string, isGreen: boolean }) {
  return (
    <div className="bg-forge-card border border-forge-border p-5 rounded-lg flex flex-col items-center">
      <p className="text-[9px] font-bold text-forge-text-dim uppercase mb-1">{label}</p>
      <p className={`text-xl font-black ${isGreen ? 'text-emerald-500' : 'text-forge-orange'}`}>{value}</p>
    </div>
  );
}

function EconomicModule({ label, text }: { label: string, text: string }) {
  return (
    <div className="flex justify-between text-xs border-b border-forge-border pb-3 last:border-0 last:pb-0">
      <span className="text-white font-bold">{label}</span>
      <span className="text-forge-text-muted italic">{text}</span>
    </div>
  );
}

function ArchNode({ title, tech, icon }: { title: string, tech: string, icon: React.ReactNode }) {
  return (
    <div className="p-6 bg-forge-nav border border-white/5 rounded-lg text-center hover:border-forge-orange/30 transition-all">
      <div className="mx-auto w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center mb-4 text-forge-orange">
        {icon}
      </div>
      <h5 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-1">{title}</h5>
      <p className="text-xs text-white font-mono">{tech}</p>
    </div>
  );
}
