import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Target, 
  Flame, 
  ArrowUpRight, 
  Clock, 
  ChevronRight,
  Sparkles,
  Zap,
  Bot,
  Code2,
  Rocket,
  Palette,
  Globe,
  PieChart
} from 'lucide-react';
import { UserProfile, LearningPath, AISkillMetric } from '../types';

interface DashboardProps {
  userProfile: UserProfile | null;
  onNavigate: (tab: string) => void;
}

const FuturisticDashboard: React.FC<DashboardProps> = ({ userProfile, onNavigate }) => {
  const learningPaths: LearningPath[] = [
    { id: 'web-dev', title: 'Web Development', icon: 'Code2', progress: 65, level: 'Intermediate', coursesCount: 12, color: 'cyan' },
    { id: 'ai-eng', title: 'AI Engineering', icon: 'Bot', progress: 32, level: 'Beginner', coursesCount: 8, color: 'purple' },
    { id: 'automation', title: 'Automation', icon: 'Zap', progress: 15, level: 'Beginner', coursesCount: 5, color: 'green' },
    { id: 'entrepreneur', title: 'Entrepreneurship', icon: 'Rocket', progress: 0, level: 'Beginner', coursesCount: 7, color: 'cyan' },
  ];

  const skillMetrics: AISkillMetric[] = [
    { name: 'Architecture', score: 82, trend: 'up' },
    { name: 'Optimization', score: 64, trend: 'neutral' },
    { name: 'Deployment', score: 45, trend: 'up' },
    { name: 'AI Models', score: 28, trend: 'down' },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-6 h-6" />;
      case 'Bot': return <Bot className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Rocket': return <Rocket className="w-6 h-6" />;
      default: return <Code2 className="w-6 h-6" />;
    }
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-forge-cyan border-forge-cyan/20 bg-forge-cyan/5';
      case 'purple': return 'text-forge-purple border-forge-purple/20 bg-forge-purple/5';
      case 'green': return 'text-forge-green border-forge-green/20 bg-forge-green/5';
      default: return 'text-forge-cyan border-forge-cyan/20 bg-forge-cyan/5';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20">
      {/* Hero Section */}
      <section className="relative h-[400px] rounded-[32px] overflow-hidden flex items-center px-12 aurora-bg border border-white/5">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        
        <div className="relative z-10 max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <Sparkles className="w-3 h-3 text-forge-cyan" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-forge-cyan">AI Core Analysis Ready</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.1]"
          >
            Learn, Build, Automate, <br />
            & Launch with AI.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-forge-text-dim max-w-lg leading-relaxed"
          >
            Your path to mastering the future of technology starts here. SkillForge optimizes your learning curve with real-time AI guidance.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <button className="px-8 py-4 bg-forge-cyan text-forge-bg font-bold rounded-2xl hover:neon-glow-cyan transition-all transform hover:-translate-y-1">
              Resume Journey
            </button>
            <button className="px-8 py-4 glass text-white font-bold rounded-2xl border border-white/10 hover:bg-white/5 transition-all">
              Explore Catalyst
            </button>
          </motion.div>
        </div>

        {/* Animated AI Orb */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] flex items-center justify-center opacity-70 lg:opacity-100">
          <div className="relative w-80 h-80">
            <motion.div 
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-forge-cyan/20"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-8 rounded-full border-2 border-dotted border-forge-purple/20"
            />
            <div className="absolute inset-16 rounded-full bg-gradient-to-br from-forge-cyan to-forge-purple opacity-30 blur-3xl animate-pulse" />
            <div className="absolute inset-24 rounded-full glass flex items-center justify-center border border-white/20 shadow-2xl">
              <Bot className="w-12 h-12 text-white animate-float" />
            </div>
            
            {/* Orbiting Elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-forge-green neon-glow-green shadow-[0_0_10px_#00FFA3]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'AI Skill Score', value: '840/1000', icon: Target, color: 'cyan', trend: '+12' },
          { label: 'Learning Streak', value: '14 Days', icon: Flame, color: 'purple', trend: 'Max' },
          { label: 'Certificates', value: '06', icon: Trophy, color: 'green', trend: '+1' },
          { label: 'Weekly Goals', value: '85%', icon: PieChart, color: 'cyan', trend: 'On Track' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + (i * 0.1) }}
            className="glass-card p-6 rounded-3xl group hover:border-white/20 transition-all cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                stat.color === 'cyan' ? 'bg-forge-cyan/10 text-forge-cyan' :
                stat.color === 'purple' ? 'bg-forge-purple/10 text-forge-purple' :
                'bg-forge-green/10 text-forge-green'
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-[10px] font-bold text-forge-green bg-forge-green/10 px-2 py-0.5 rounded-full">
                {stat.trend}
              </div>
            </div>
            <div className="text-2xl font-display font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-forge-text-dim font-medium uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid: Learning Paths & AI Metrics */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Learning Paths */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-display font-bold text-white">Active Learning Paths</h2>
            <button className="text-sm text-forge-cyan font-bold hover:underline">View All</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {learningPaths.map((path, i) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="glass-card p-6 rounded-[28px] group hover:bg-white/[0.07] transition-all relative overflow-hidden"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${getColorClass(path.color)}`}>
                    {getIcon(path.icon)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{path.title}</h3>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] font-bold text-forge-text-dim uppercase tracking-wider">{path.level}</span>
                       <span className="w-1 h-1 rounded-full bg-white/20" />
                       <span className="text-[10px] font-bold text-forge-text-dim uppercase tracking-wider">{path.coursesCount} Courses</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold text-forge-text-dim uppercase">Curriculum Progress</span>
                    <span className="text-sm font-mono font-bold text-white">{path.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${path.progress}%` }}
                      className={`h-full ${
                        path.color === 'cyan' ? 'bg-forge-cyan neon-glow-cyan' :
                        path.color === 'purple' ? 'bg-forge-purple neon-glow-purple' :
                        'bg-forge-green shadow-[0_0_10px_#00FFA3]'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(m => (
                      <div key={m} className="w-6 h-6 rounded-full border-2 border-forge-bg bg-forge-bg-secondary" />
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-forge-bg bg-white/5 flex items-center justify-center text-[8px] font-bold text-white">
                      +9
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-forge-text-dim group-hover:text-forge-cyan transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Skill Metrics Sidebar */}
        <div className="glass-card p-8 rounded-[32px] space-y-8 h-fit sticky top-10">
          <div>
            <h3 className="text-xl font-display font-bold text-white mb-2">AI Skill Radar</h3>
            <p className="text-xs text-forge-text-dim leading-relaxed">
              Proprietary evaluation of your core competencies mapped to SkillForge standards.
            </p>
          </div>

          <div className="space-y-8">
            {skillMetrics.map((metric, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-widest text-forge-text-dim">{metric.name}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black ${
                      metric.trend === 'up' ? 'text-forge-green' :
                      metric.trend === 'down' ? 'text-red-400' :
                      'text-forge-text-dim'
                    }`}>
                      {metric.trend === 'up' ? '+4%' : metric.trend === 'down' ? '-2%' : '±0'}
                    </span>
                    <span className="font-mono font-bold text-white">{metric.score}</span>
                  </div>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden flex gap-0.5">
                  {[...Array(20)].map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-full flex-1 rounded-sm ${
                        idx < metric.score / 5 
                          ? 'bg-forge-cyan opacity-80' 
                          : 'bg-white/5'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5">
            <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm tracking-tight hover:bg-white/10 transition-all flex items-center justify-center gap-2 group">
              Generate Detailed Report
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Assistant Preview */}
          <div className="p-5 rounded-2xl bg-forge-purple/5 border border-forge-purple/20">
            <div className="flex items-center gap-3 mb-4">
              <Bot className="w-5 h-5 text-forge-purple" />
              <span className="text-[10px] font-black uppercase text-forge-purple tracking-widest">Nova Feedback</span>
            </div>
            <p className="text-[11px] text-forge-text-dim leading-normal italic">
              "You are excelling in Cloud Architecture, but AI model deployment logic needs more practical reps."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FuturisticDashboard;
