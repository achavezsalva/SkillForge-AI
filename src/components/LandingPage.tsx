import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Target, 
  Zap, 
  Globe, 
  BarChart3,
  Bot,
  Search,
  Rocket
} from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { FounderInfo } from '../types';

interface LandingPageProps {
  onStart: () => void;
  onExplore: () => void;
  onCareerHub?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, onExplore, onCareerHub }) => {
  const [founder, setFounder] = useState<FounderInfo | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'system_settings', 'founder'), (snapshot) => {
      if (snapshot.exists()) {
        setFounder(snapshot.data() as FounderInfo);
      }
    }, (error) => {
      console.error("Founder sync error:", error);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="flex flex-col gap-32 pb-32 relative">
      <div className="scanline" />
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      
      {/* Hero Section */}
      <section className="relative pt-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <div className="flex flex-col items-center mb-12">
            <div className="w-24 h-24 rounded-3xl bg-forge-bg overflow-hidden flex items-center justify-center border border-forge-cyan/20 neon-border-cyan animate-float mb-8">
              <img src="/android-chrome-192x192.png" alt="SkillForge" className="w-18 h-18 rounded-2xl glow-cyan" />
            </div>
            <div className="flex items-center gap-4 justify-center">
              <span className="w-12 h-px bg-gradient-to-r from-transparent to-forge-cyan"></span>
              <span className="text-[10px] uppercase font-black tracking-[0.6em] text-forge-cyan neon-text-cyan">Sector: SkillForge AI-X</span>
              <span className="w-12 h-px bg-gradient-to-l from-transparent to-forge-cyan"></span>
            </div>
          </div>
          
          <h1 className="text-9xl font-display font-bold text-white tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/20">
            SkillForge <span className="text-forge-cyan glow-cyan">AI</span>
          </h1>
          
          <div className="flex items-center justify-center gap-12 mb-16">
            <CatchphraseWord word="Learn." />
            <CatchphraseWord word="Build." />
            <CatchphraseWord word="Automate." />
            <CatchphraseWord word="Earn." />
          </div>

          <p className="text-2xl text-forge-text-muted max-w-3xl mx-auto mb-20 leading-relaxed font-light">
            The elite AI-powered <span className="text-white font-medium">Career Operating System</span> for Filipinos. Where mastered digital skills meet high-clearance production.
          </p>

          <div className="grid md:grid-cols-5 gap-6 max-w-7xl mx-auto mb-32">
            <PillarCard 
              title="Learn" 
              description="Master AI tools, dev, & automation with adaptive roadmaps." 
              tag="Foundation"
              accent="cyan"
            />
            <PillarCard 
              title="Build" 
              description="Ship projects, apps, & SaaS products with AI assistance." 
              tag="Creation"
              accent="purple"
            />
            <PillarCard 
              title="Automate" 
              description="Deploy AI agents & high-scale digital workflows." 
              tag="Efficiency"
              accent="green"
            />
            <PillarCard 
              title="Freelance" 
              description="Connect with global clients via verified AI scores." 
              tag="Careers"
              accent="orange"
            />
            <PillarCard 
              title="Launch" 
              description="Transform SaaS ideas into investor-ready businesses." 
              tag="Startups"
              accent="white"
            />
          </div>

          <div className="flex items-center justify-center gap-8 mb-40">
            <button 
              onClick={onStart}
              className="px-16 py-6 bg-forge-cyan text-forge-bg font-black rounded-2xl uppercase tracking-[0.2em] hover:neon-glow-cyan transform hover:-translate-y-1 transition-all shadow-[0_0_50px_rgba(0,229,255,0.2)]"
            >
              Access SkillForge Portal
            </button>
            <button 
              onClick={onExplore}
              className="px-16 py-6 glass text-white font-black rounded-2xl uppercase tracking-[0.2em] hover:bg-white/5 transition-all flex items-center gap-3 border border-white/10 group"
            >
              Explore Hub <Search className="w-5 h-5 text-forge-cyan group-hover:scale-110 transition-transform" />
            </button>
          </div>

          <div className="max-w-4xl mx-auto text-center border-t border-forge-border pt-32 pb-20">
             <h2 className="text-[10px] uppercase font-black text-forge-orange tracking-[0.4em] mb-6">Mission Critical</h2>
             <p className="text-4xl font-black text-white tracking-tighter mb-10 leading-none uppercase">
                Empowering the next generation of Filipino <span className="italic font-serif normal-case text-forge-text-dim px-2">Builders & Architects</span>
             </p>
             <p className="text-lg text-forge-text-muted font-light leading-relaxed mb-12">
                "SkillForge AI is not just a learning platform. It is an AI Career OS, Startup Incubator, and Automation Platform built specifically to help Filipinos compete and win in the global digital economy."
             </p>
             <div className="flex justify-center gap-20">
                <MiniStat label="Global Users" value="45K+" />
                <MiniStat label="Startups Incubated" value="120+" />
                <MiniStat label="Jobs Matched" value="12,400" />
             </div>
          </div>
          
          <div className="mt-12">
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('nav-to-investor'))}
              className="text-[10px] text-forge-text-dim hover:text-white uppercase font-bold tracking-[0.2em] flex items-center gap-2 mx-auto transition-colors"
            >
              <Rocket className="w-3 h-3" /> Technical Architecture & Business Blueprint
            </button>
          </div>
        </motion.div>

        {/* Floating Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-forge-orange/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Stats/Market Overview Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <StatItem 
          icon={<Globe className="w-5 h-5 text-forge-orange" />}
          label="Global Market"
          value="1.8M+"
          description="OFWs & Remote Workers"
        />
        <StatItem 
          icon={<Zap className="w-5 h-5 text-forge-orange" />}
          label="Success Rate"
          value="94%"
          description="Certification pass rate"
        />
        <StatItem 
          icon={<BarChart3 className="w-5 h-5 text-forge-orange" />}
          label="Avg. Salary"
          value="$2.5K"
          description="Starting monthly pay"
        />
        <StatItem 
          icon={<ShieldCheck className="w-5 h-5 text-forge-orange" />}
          label="Partners"
          value="250+"
          description="Hiring agencies"
        />
      </section>

      {/* Feature Bento Grid */}
      <section>
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl font-serif italic text-white mb-4">Investment-Grade Technology</h2>
          <p className="text-forge-text-muted text-center max-w-lg">We've integrated the most advanced AI primitives into a single cohesive learning experience.</p>
        </div>

        <div className="grid grid-cols-12 gap-6 h-[700px]">
          <FeatureCard 
            className="col-span-12 md:col-span-8 bg-gradient-to-br from-[#111] to-forge-card"
            icon={<Bot className="w-10 h-10 text-forge-orange" />}
            title="Smarter AI Instruction"
            description="Our AI Tutor doesn't just give answers. It guides, explains, and assesses your progress using Gemini 1.5 Pro's advanced reasoning capabilities."
            badge="LIVE LABS"
          />
          <FeatureCard 
            className="col-span-12 md:col-span-4 border border-forge-orange/20"
            icon={<Target className="w-10 h-10 text-forge-orange" />}
            title="Personalized Roadmaps"
            description="Input your career goal, and our Career Roadmap Generator builds a step-by-step path tailored to your current skill level."
            badge="AI COACH"
          />
          <FeatureCard 
            className="col-span-12 md:col-span-4 bg-black/40 cursor-pointer"
            onClick={onCareerHub}
            icon={<BarChart3 className="w-10 h-10 text-white" />}
            title="Portfolio Forge"
            description="Automatic generation of industry-standard portfolios and resumes based on your course completions."
            badge="CAREER"
          />
          <FeatureCard 
            className="col-span-12 md:col-span-8 bg-forge-nav"
            icon={<Zap className="w-10 h-10 text-forge-orange" />}
            title="SkillForge Certification"
            description="Verified digital credentials powered by blockchain, making your skills recognized by top international agencies."
            badge="TRUST"
          />
        </div>
      </section>

      {/* Target Market Section */}
      <section className="bg-forge-card border border-forge-border p-16 rounded-2xl relative overflow-hidden">
        <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter">Localized for the Filipino Spirit</h2>
            <p className="text-xl text-forge-text-muted mb-8 leading-relaxed">
              We understand the unique challenges of the Filipino workforce. From power outages to bandwidth constraints, our offline-first architecture and localized content for Amazon VAs, OFWs, and local developers are built for the Philippines.
            </p>
            <div className="flex flex-col gap-4">
              <MarketPill text="Specialized tracks for Amazon VAs & SEOs" />
              <MarketPill text="OFW Transition Programs" />
              <MarketPill text="TESDA-Aligned Curriculum" />
              <MarketPill text="Mobile-Responsive Lite Mode" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <MarketImage src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop" />
            <MarketImage src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400&auto=format&fit=crop" />
            <MarketImage src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=400&auto=format&fit=crop" />
            <MarketImage src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=400&auto=format&fit=crop" />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-forge-orange/5 blur-[100px]"></div>
      </section>

      {/* Founder's Vision / Investor Note */}
      <section className="text-center max-w-4xl mx-auto">
        <div className="mb-12">
          <Sparkles className="w-12 h-12 text-forge-orange mx-auto mb-6" />
          <h2 className="text-5xl font-black text-white tracking-tight mb-8">Ready to Scale.</h2>
          <p className="text-lg text-forge-text-muted italic font-serif">
            "{founder?.bio || "SkillForge AI is more than a platform—it's a mission to empower every Filipino with the skills to compete globally. Our architecture is designed for 1M+ users, featuring multi-region distribution and localized edge computing."}"
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-forge-border mb-4 border border-forge-orange/30 overflow-hidden grayscale">
            <img src={founder?.imageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop"} alt="Founder" className="w-full h-full object-cover" />
          </div>
          <p className="font-bold text-white uppercase tracking-widest text-[10px]">{founder?.name || "Founder & CEO"}</p>
          <p className="text-forge-text-dim text-[10px] uppercase font-bold mt-1">{founder?.role || "Founder & CEO"} @ {founder?.company || "SkillForge AI Inc."}</p>
        </div>
      </section>
    </div>
  );
};

function PillarCard({ title, description, tag, accent = 'cyan' }: { title: string, description: string, tag: string, accent?: string }) {
  const accentClass = 
    accent === 'cyan' ? 'hover:border-forge-cyan/30 group-hover:text-forge-cyan' :
    accent === 'purple' ? 'hover:border-forge-purple/30 group-hover:text-forge-purple' :
    accent === 'orange' ? 'hover:border-forge-orange/30 group-hover:text-forge-orange' :
    accent === 'green' ? 'hover:border-forge-green/30 group-hover:text-forge-green' :
    'hover:border-white/30 group-hover:text-white';

  const barClass = 
    accent === 'cyan' ? 'via-forge-cyan' :
    accent === 'purple' ? 'via-forge-purple' :
    accent === 'orange' ? 'via-forge-orange' :
    accent === 'green' ? 'via-forge-green' :
    'via-white';

  return (
    <div className={`glass-card border border-white/5 p-8 rounded-3xl text-left transition-all group relative overflow-hidden ${accentClass}`}>
       <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent ${barClass} to-transparent opacity-0 group-hover:opacity-100 transition-all`} />
       <div className="text-[9px] font-black uppercase text-forge-text-dim tracking-[0.3em] mb-6 border-b border-white/5 pb-3 transition-all">
          {tag}
       </div>
       <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tighter mb-4">{title}</h3>
       <p className="text-[13px] text-forge-text-muted leading-relaxed font-light">{description}</p>
    </div>
  );
}

function MiniStat({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-center group">
       <p className="text-3xl font-black text-white mb-2 uppercase tracking-tighter group-hover:text-forge-cyan transition-colors">{value}</p>
       <p className="text-[10px] text-forge-text-dim uppercase font-black tracking-[0.3em]">{label}</p>
    </div>
  );
}

function CatchphraseWord({ word }: { word: string }) {
  return (
    <motion.span 
      whileHover={{ scale: 1.1, color: 'var(--color-forge-orange)' }}
      className="text-5xl font-display font-medium italic text-white/30 transition-colors cursor-default"
    >
      {word}
    </motion.span>
  );
}

function StatItem({ icon, label, value, description }: { icon: React.ReactNode, label: string, value: string, description: string }) {
  return (
    <div className="bg-forge-card border border-forge-border p-8 rounded-sm hover:border-forge-orange/30 transition-all group">
      <div className="mb-4">{icon}</div>
      <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest mb-1">{label}</p>
      <h3 className="text-4xl font-black text-white mb-2 group-hover:text-forge-orange transition-colors">{value}</h3>
      <p className="text-[10px] text-forge-text-muted uppercase tracking-wider">{description}</p>
    </div>
  );
}

function FeatureCard({ className, icon, title, description, badge, onClick }: { className: string, icon: React.ReactNode, title: string, description: string, badge: string, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`p-10 border border-forge-border flex flex-col justify-between group overflow-hidden relative transition-all ${className} ${onClick ? 'hover:border-forge-orange' : ''}`}
    >
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
        <ArrowRight className="w-6 h-6 text-forge-orange" />
      </div>
      <div>
        <div className="inline-block px-3 py-1 border border-forge-border rounded-full text-[9px] font-bold text-forge-text-dim mb-10 group-hover:border-forge-orange group-hover:text-forge-orange transition-colors">
          {badge}
        </div>
        <div className="mb-6">{icon}</div>
        <h3 className="text-3xl font-black text-white mb-4 tracking-tighter leading-none">{title}</h3>
        <p className="text-forge-text-muted leading-relaxed font-light">{description}</p>
      </div>
    </div>
  );
}

function MarketPill({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-1.5 h-1.5 rounded-full bg-forge-orange"></div>
      <span className="text-sm text-forge-text-muted">{text}</span>
    </div>
  );
}

function MarketImage({ src }: { src: string }) {
  return (
    <div className="aspect-square grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden border border-forge-border">
      <img src={src} alt="Market" className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700" />
    </div>
  );
}
