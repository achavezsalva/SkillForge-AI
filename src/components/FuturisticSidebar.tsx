import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Cpu, 
  Map, 
  Users, 
  ShoppingBag, 
  Settings, 
  LogOut,
  Sparkles,
  Zap,
  MessageSquare,
  Bot,
  BookOpen,
  Briefcase,
  Terminal,
  Brain,
  ShieldCheck,
  Globe,
  Rocket,
  Layers,
  Presentation
} from 'lucide-react';
import { UserProfile } from '../types';
import { StreakCounter } from './StreakCounter';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: UserProfile | null;
  onLogout: () => void;
  isAdmin?: boolean;
  isInstructor?: boolean;
  isInvestor?: boolean;
}

const FuturisticSidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, userProfile, onLogout, isAdmin, isInstructor, isInvestor }) => {
  const categories = [
    {
      title: 'Core Ecosystem',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'CATALOG', label: 'Catalog', icon: BookOpen },
        { id: 'TUTOR', label: 'AI Tutor', icon: Sparkles },
        { id: 'CAREER', label: 'Career Forge', icon: Briefcase },
        { id: 'paths', label: 'Learning Paths', icon: Map },
      ]
    },
    {
      title: 'Collaboration',
      items: [
        { id: 'PROJECTS', label: 'Project Hub', icon: Terminal },
        { id: 'community', label: 'Community', icon: Users },
        { id: 'MENTOR', label: 'Find Mentor', icon: Brain },
      ]
    },
    {
      title: 'SkillForge Portals',
      items: [
        { id: 'MARKETPLACE', label: 'Marketplace', icon: ShoppingBag },
        { id: 'TALENT_CLOUD', label: 'Talent Cloud', icon: Globe },
        { id: 'INCUBATOR', label: 'Incubator', icon: Rocket },
        { id: 'RECRUITER', label: 'Recruiters', icon: Users },
      ]
    },
    {
      title: 'Operations',
      items: [
        { id: 'DESIGN', label: 'Design System', icon: Presentation },
        { id: 'AUTOMATION', label: 'Automation', icon: Zap },
        { id: 'BUSINESS_OS', label: 'Business OS', icon: Cpu },
      ]
    }
  ];

  return (
    <div className="h-screen w-72 glass-header border-r border-white/5 flex flex-col p-6 fixed left-0 top-0 z-50">
      <div className="absolute inset-0 cyber-grid opacity-[0.02] pointer-events-none" />
      <div className="scanline opacity-10" />

      {/* Brand */}
      <div className="flex items-center gap-4 mb-12 relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-forge-bg overflow-hidden flex items-center justify-center border border-forge-cyan/20 neon-border-cyan group cursor-pointer">
          <img src="/favicon-32x32.png" alt="SkillForge" className="w-10 h-10 rounded-xl group-hover:scale-110 transition-transform" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold tracking-tighter text-white leading-none">SkillForge</h1>
          <span className="text-[10px] font-mono text-forge-cyan uppercase tracking-[0.4em] font-black glow-cyan">AI Engine_X</span>
        </div>
      </div>

      {/* AI Assistant Hook */}
      <div className="mb-10 px-5 py-6 glass-card rounded-2xl relative overflow-hidden group cursor-pointer border-forge-cyan/10 hover:border-forge-cyan/30 transition-all">
        <div className="absolute top-0 right-0 p-3 opacity-30 group-hover:opacity-100 transition-opacity">
          <Sparkles className="w-4 h-4 text-forge-cyan animate-pulse" />
        </div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-forge-purple-soft flex items-center justify-center border border-forge-purple/20">
            <Bot className="w-5 h-5 text-forge-purple" />
          </div>
          <div>
            <div className="text-[9px] text-forge-text-dim uppercase font-black tracking-[0.2em]">Learning Node</div>
            <div className="text-xs font-bold text-white uppercase tracking-tight">Ask Nova AI</div>
          </div>
        </div>
        <p className="text-[11px] text-forge-text-muted leading-relaxed font-medium italic">
          "Welcome back, {userProfile?.fullName.split(' ')[0]}. Sector synchronization complete. Ready to Forge?"
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-10 overflow-y-auto custom-scrollbar pr-2 pb-6 relative z-10">
        {categories.map((category) => (
          <div key={category.title} className="space-y-3">
            <h3 className="px-4 text-[9px] font-black uppercase text-forge-text-dim tracking-[0.3em] mb-4">
              {category.title}
            </h3>
            <div className="space-y-1.5">
              {category.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${
                    activeTab === item.id 
                      ? 'bg-forge-cyan-soft text-forge-cyan' 
                      : 'text-forge-text-muted hover:text-white hover:bg-white/5'
                  }`}
                >
                  {activeTab === item.id && (
                    <motion.div 
                      layoutId="active-pill"
                      className="absolute left-0 w-1 h-6 bg-forge-cyan rounded-r-full shadow-[0_0_15px_#00E5FF]"
                    />
                  )}
                  <item.icon className={`w-4 h-4 transition-transform ${activeTab === item.id ? 'text-forge-cyan scale-110' : 'group-hover:text-white group-hover:scale-110'}`} />
                  <span className={`text-[13px] font-bold tracking-tight ${activeTab === item.id ? 'text-white' : ''}`}>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {isInvestor && (
          <div className="pt-6 border-t border-white/5">
             <h3 className="px-4 text-[9px] font-black uppercase text-forge-orange/60 tracking-[0.3em] mb-4">
              Investor Access
            </h3>
            <button
              onClick={() => setActiveTab('INVESTOR')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${
                activeTab === 'INVESTOR' 
                  ? 'bg-forge-orange/10 text-forge-orange' 
                  : 'text-forge-text-muted hover:text-forge-orange hover:bg-forge-orange/5'
              }`}
            >
              <Layers className={`w-4 h-4 ${activeTab === 'INVESTOR' ? 'text-forge-orange scale-110' : 'group-hover:text-forge-orange group-hover:scale-110'}`} />
              <span className="text-[13px] font-bold tracking-tight">Investor Portal</span>
            </button>
          </div>
        ) || isAdmin && (
          <div className="pt-6 border-t border-white/5">
             <h3 className="px-4 text-[9px] font-black uppercase text-forge-orange/60 tracking-[0.3em] mb-4">
              Investor Portal
            </h3>
            <button
              onClick={() => setActiveTab('INVESTOR')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${
                activeTab === 'INVESTOR' 
                  ? 'bg-forge-orange/10 text-forge-orange' 
                  : 'text-forge-text-muted hover:text-forge-orange hover:bg-forge-orange/5'
              }`}
            >
              <Layers className={`w-4 h-4 ${activeTab === 'INVESTOR' ? 'text-forge-orange scale-110' : 'group-hover:text-forge-orange group-hover:scale-110'}`} />
              <span className="text-[13px] font-bold tracking-tight">Investor Portal</span>
            </button>
          </div>
        )}

        {isInstructor && (
          <div className="pt-6 border-t border-white/5">
             <h3 className="px-4 text-[9px] font-black uppercase text-forge-cyan/60 tracking-[0.3em] mb-4">
              Authorized Module
            </h3>
            <button
              onClick={() => setActiveTab('TUTOR_HUB')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${
                activeTab === 'TUTOR_HUB' 
                  ? 'bg-forge-cyan-soft text-forge-cyan' 
                  : 'text-forge-text-muted hover:text-forge-cyan hover:bg-forge-cyan/5'
              }`}
            >
              <Presentation className={`w-4 h-4 ${activeTab === 'TUTOR_HUB' ? 'text-forge-cyan scale-110' : 'group-hover:text-forge-cyan group-hover:scale-110'}`} />
              <span className="text-[13px] font-bold tracking-tight">Forge Dashboard</span>
            </button>
          </div>
        )}

        {isAdmin && (
          <div className="pt-6 border-t border-white/5">
             <h3 className="px-4 text-[9px] font-black uppercase text-forge-red/60 tracking-[0.3em] mb-4">
              Root Control
            </h3>
            <button
              onClick={() => setActiveTab('ADMIN')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${
                activeTab === 'ADMIN' 
                  ? 'bg-forge-red-soft text-forge-red' 
                  : 'text-forge-text-muted hover:text-forge-red hover:bg-forge-red/5'
              }`}
            >
              <ShieldCheck className={`w-4 h-4 ${activeTab === 'ADMIN' ? 'text-forge-red scale-110' : 'group-hover:text-forge-red group-hover:scale-110'}`} />
              <span className="text-[13px] font-bold tracking-tight">Admin Console</span>
            </button>
          </div>
        )}
      </nav>

      {/* Bottom Actions */}
      <div className="pt-6 border-t border-white/5 space-y-4">
        {userProfile && (
          <div className="px-2">
            <StreakCounter userId={userProfile.id} userProfile={userProfile} />
          </div>
        )}
        
        <div className="space-y-1">
          <button className="w-full flex items-center gap-4 px-4 py-3 text-forge-text-dim hover:text-white rounded-xl transition-all">
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Settings</span>
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/5 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Log out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FuturisticSidebar;
