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
}

const FuturisticSidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, userProfile, onLogout, isAdmin, isInstructor }) => {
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
        { id: 'INVESTOR', label: 'Investor', icon: Layers },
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
    <div className="h-screen w-72 glass border-r border-white/5 flex flex-col p-6 fixed left-0 top-0 z-50">
      {/* Brand */}
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 rounded-xl bg-forge-bg overflow-hidden flex items-center justify-center border border-white/10 neon-glow-cyan">
          <img src="/favicon-32x32.png" alt="SkillForge" className="w-8 h-8 rounded-lg" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold tracking-tight text-white leading-none">SkillForge</h1>
          <span className="text-[10px] font-mono text-forge-cyan uppercase tracking-[0.2em] font-bold">SkillForge AI</span>
        </div>
      </div>

      {/* AI Assistant Hook */}
      <div className="mb-10 px-4 py-5 glass-card rounded-2xl relative overflow-hidden group cursor-pointer border-forge-cyan/20">
        <div className="absolute top-0 right-0 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
          <Sparkles className="w-4 h-4 text-forge-cyan" />
        </div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-forge-purple/20 flex items-center justify-center border border-forge-purple/30">
            <Bot className="w-5 h-5 text-forge-purple" />
          </div>
          <div>
            <div className="text-[10px] text-forge-text-dim uppercase font-bold tracking-wider">Learning Coach</div>
            <div className="text-xs font-bold text-white">Ask Nova AI</div>
          </div>
        </div>
        <p className="text-[11px] text-forge-text-dim leading-relaxed">
          "Welcome back, {userProfile?.fullName.split(' ')[0]}. Ready to scale your skills today?"
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8 overflow-y-auto custom-scrollbar pr-2 pb-6">
        {categories.map((category) => (
          <div key={category.title} className="space-y-2">
            <h3 className="px-4 text-[10px] font-black uppercase text-forge-text-dim tracking-[0.2em] mb-4">
              {category.title}
            </h3>
            <div className="space-y-1">
              {category.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-xl transition-all group relative ${
                    activeTab === item.id 
                      ? 'bg-forge-cyan/10 text-forge-cyan' 
                      : 'text-forge-text-dim hover:text-white hover:bg-white/5'
                  }`}
                >
                  {activeTab === item.id && (
                    <motion.div 
                      layoutId="active-pill"
                      className="absolute left-0 w-1 h-5 bg-forge-cyan rounded-r-full"
                    />
                  )}
                  <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-forge-cyan' : 'group-hover:text-white'}`} />
                  <span className="text-[13px] font-bold">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {isInstructor && (
          <div className="pt-4">
             <h3 className="px-4 text-[10px] font-black uppercase text-forge-cyan/60 tracking-[0.2em] mb-4">
              Instructor Module
            </h3>
            <button
              onClick={() => setActiveTab('TUTOR_HUB')}
              className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-xl transition-all group relative ${
                activeTab === 'TUTOR_HUB' 
                  ? 'bg-forge-cyan/10 text-forge-cyan' 
                  : 'text-forge-text-dim hover:text-forge-cyan hover:bg-forge-cyan/5'
              }`}
            >
              <Presentation className={`w-4 h-4 ${activeTab === 'TUTOR_HUB' ? 'text-forge-cyan' : 'group-hover:text-forge-cyan'}`} />
              <span className="text-[13px] font-bold">Forge Dashboard</span>
            </button>
          </div>
        )}

        {isAdmin && (
          <div className="pt-4">
             <h3 className="px-4 text-[10px] font-black uppercase text-red-400/60 tracking-[0.2em] mb-4">
              Root Control
            </h3>
            <button
              onClick={() => setActiveTab('ADMIN')}
              className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-xl transition-all group relative ${
                activeTab === 'ADMIN' 
                  ? 'bg-red-400/10 text-red-400' 
                  : 'text-forge-text-dim hover:text-red-400 hover:bg-red-400/5'
              }`}
            >
              <ShieldCheck className={`w-4 h-4 ${activeTab === 'ADMIN' ? 'text-red-400' : 'group-hover:text-red-400'}`} />
              <span className="text-[13px] font-bold">Admin Panel</span>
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
