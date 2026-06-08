import React, { useMemo } from 'react';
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
  PieChart,
  FileJson,
  FileText,
  Download,
  BookOpen, 
  CheckCircle2,
  Circle
} from 'lucide-react';
import { UserProfile, LearningPath, AISkillMetric, Course, Enrollment, CourseModule } from '../types';

interface DashboardProps {
  userProfile: UserProfile | null;
  onNavigate: (tab: string) => void;
  enrollments: Enrollment[];
  courses: Course[];
  onLaunchCourse: (courseId: string) => void;
  viewMode?: 'FULL' | 'PATHS_ONLY';
}

const FuturisticDashboard: React.FC<DashboardProps> = ({ 
  userProfile, 
  onNavigate, 
  enrollments, 
  courses,
  onLaunchCourse,
  viewMode = 'FULL'
}) => {
  // Sort enrollments by last accessed to find active course
  const activeEnrollment = useMemo(() => {
    if (!enrollments.length) return null;
    return [...enrollments].sort((a, b) => 
      new Date(b.lastAccessedAt).getTime() - new Date(a.lastAccessedAt).getTime()
    )[0];
  }, [enrollments]);

  const activeCourse = useMemo(() => {
    if (!activeEnrollment) return null;
    return courses.find(c => c.id === activeEnrollment.courseId);
  }, [activeEnrollment, courses]);

  const learningPaths: LearningPath[] = useMemo(() => {
    if (enrollments.length > 0) {
      return enrollments.map(en => {
        const course = courses.find(c => c.id === en.courseId);
        return {
          id: en.courseId,
          title: course?.title || 'Unknown Course',
          icon: 'Code2',
          progress: en.progress,
          level: 'Intermediate',
          coursesCount: course?.modules?.length || 0,
          color: en.progress > 50 ? 'cyan' : 'purple'
        };
      });
    }

    return [
      { id: 'web-dev', title: 'Web Development', icon: 'Code2', progress: 65, level: 'Intermediate', coursesCount: 12, color: 'cyan' },
      { id: 'ai-eng', title: 'AI Engineering', icon: 'Bot', progress: 32, level: 'Beginner', coursesCount: 8, color: 'purple' },
    ];
  }, [enrollments, courses]);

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

  const currentModules = activeCourse?.modules || [];

  const handleExportResume = (format: 'json' | 'text') => {
    if (!userProfile) return;

    const completedEnrollments = enrollments.filter(e => e.progress === 100);
    const certifiedCourses = completedEnrollments.map(en => {
      const course = courses.find(c => c.id === en.courseId);
      return {
        title: course?.title || 'Unknown Course',
        completionDate: en.lastAccessedAt,
        id: en.courseId
      };
    });

    const resumeData = {
      profile: {
        fullName: userProfile.fullName,
        username: userProfile.username,
        role: userProfile.role,
        email: userProfile.email,
        location: userProfile.location,
        bio: userProfile.bio,
        learningStreak: userProfile.learningStreak
      },
      skills: skillMetrics.map(m => ({ name: m.name, score: m.score })),
      certifications: certifiedCourses
    };

    let content = '';
    let fileName = `skillforge_resume_${userProfile.username || 'user'}`;
    let mimeType = '';

    if (format === 'json') {
      content = JSON.stringify(resumeData, null, 2);
      fileName += '.json';
      mimeType = 'application/json';
    } else {
      content = `
SKILLFORGE AI - PROFESSIONAL RESUME BLOCK
==========================================

NAME: ${userProfile.fullName}
ROLE: ${userProfile.role}
EMAIL: ${userProfile.email}
LOCATION: ${userProfile.location || 'N/A'}

SUMMARY:
${userProfile.bio || 'SkillForge Elite Practitioner'}

NEURAL SKILLS:
${skillMetrics.map(m => `- ${m.name}: ${m.score}% Mastery`).join('\n')}

CERTIFICATIONS & CLEARANCES:
${certifiedCourses.length > 0 
  ? certifiedCourses.map(c => `- ${c.title} (Synchronized: ${new Date(c.completionDate).toLocaleDateString()})`).join('\n')
  : '- No public certifications forged yet.'}

LEARNING STREAK: ${userProfile.learningStreak || 0} Cycles
GENERATED ON: ${new Date().toLocaleString()}
      `.trim();
      fileName += '.txt';
      mimeType = 'text/plain';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-24 relative">
      <div className="scanline opacity-10" />
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />



      {/* Learning Trail Section */}
      {viewMode === 'FULL' && activeCourse && currentModules.length > 0 && (
         <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between">
               <div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-widest">Active Learning Trail</h2>
                  <p className="text-[10px] font-black text-forge-text-dim uppercase tracking-[0.4em] mt-1">Modular Execution Path</p>
               </div>
               <div className="flex items-center gap-4 text-[10px] font-black text-forge-cyan uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Synchronized</span>
                  <span className="flex items-center gap-1.5 text-white/30"><Circle className="w-3.5 h-3.5" /> Awaiting</span>
               </div>
            </div>
            <div className="glass-card p-8 rounded-[40px] relative overflow-hidden group">
               <div className="overflow-x-auto no-scrollbar relative py-4">
                  <div className="flex justify-between relative z-10 px-4 min-w-max gap-12">
                     {currentModules.sort((a,b) => a.sortOrder - b.sortOrder).map((mod, idx) => {
                       const progress = activeEnrollment?.progress || 0;
                       const isCompleted = idx < (currentModules.length * progress / 100);
                       const isCurrent = !isCompleted && idx === Math.floor(currentModules.length * progress / 100);
                       
                       return (
                         <div key={mod.id} className="flex flex-col items-center gap-6 group/step">
                            <div className={`w-12 h-12 rounded-full border-2 transition-all duration-500 flex items-center justify-center relative ${
                              isCurrent ? 'bg-forge-cyan border-forge-cyan scale-110 shadow-[0_0_25px_rgba(0,229,255,0.4)] ring-4 ring-forge-cyan/10' :
                              isCompleted ? 'bg-forge-cyan/20 border-forge-cyan text-forge-cyan' :
                              'bg-white/5 border-white/10 group-hover/step:border-white/20'
                            }`}>
                               {isCompleted ? (
                                 <CheckCircle2 className="w-5 h-5" />
                               ) : (
                                 <span className={`text-[10px] font-black ${isCurrent ? 'text-forge-bg' : 'text-forge-text-dim'}`}>{String(idx + 1).padStart(2, '0')}</span>
                               )}
                               
                               {isCurrent && (
                                 <div className="absolute -inset-2 rounded-full border border-forge-cyan/30 animate-pulse pointer-events-none" />
                               )}
                            </div>
                            <div className="text-center w-36 shrink-0">
                               <p className={`text-[10px] font-bold uppercase tracking-widest leading-tight transition-colors mb-2 line-clamp-2 min-h-[20px] ${isCurrent || isCompleted ? 'text-white' : 'text-forge-text-dim'}`}>
                                  {mod.title}
                               </p>
                               <div className={`text-[8px] font-black px-3 py-1 rounded-lg inline-block uppercase tracking-widest transition-all ${
                                 isCurrent ? 'bg-forge-cyan/10 text-forge-cyan border border-forge-cyan/20' : 
                                 isCompleted ? 'bg-emerald-500/5 text-emerald-500/70' : 
                                 'text-forge-text-muted'
                               }`}>
                                  {isCurrent ? 'Synchronizing' : isCompleted ? 'Verified' : 'Locked'}
                               </div>
                            </div>
                         </div>
                       );
                     })}
                  </div>
               </div>
            </div>
         </section>
      )}

      {/* Statistics Section */}
      {viewMode === 'FULL' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {[
            { label: 'Neural Streak', value: `${userProfile?.learningStreak || 0} Cycles`, icon: Flame, accent: 'purple', trend: 'MAX' },
            { label: 'Active Progress', value: `${activeEnrollment?.progress || 0}%`, icon: Target, accent: 'cyan', trend: activeEnrollment ? 'SYNC_ACTIVE' : 'IDLE' },
            { label: 'Forged Clearances', value: enrollments.filter(e => e.progress === 100).length.toString().padStart(2, '0'), icon: Trophy, accent: 'green', trend: '+0' },
            { label: 'Total Nodes', value: courses.length.toString().padStart(2, '0'), icon: Rocket, accent: 'orange', trend: 'STABLE' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + (i * 0.1) }}
                className="glass-card p-8 rounded-[32px] group hover:border-white/20 transition-all cursor-default relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-forge-${stat.accent} to-transparent opacity-20 group-hover:opacity-100 transition-opacity`} />
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 bg-forge-${stat.accent}-soft text-forge-${stat.accent}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className={`text-[10px] font-black font-mono px-3 py-1 rounded-full bg-forge-${stat.accent}-soft text-forge-${stat.accent} border border-forge-${stat.accent}/20`}>
                    {stat.trend}
                  </div>
                </div>
                <div className="text-3xl font-display font-bold text-white mb-2 tracking-tighter uppercase">{stat.value}</div>
                <div className="text-[10px] text-forge-text-dim font-black uppercase tracking-[0.2em]">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Main Grid: Learning Paths & AI Metrics */}
      {viewMode === 'FULL' && (
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 relative z-10">
        {/* Learning Paths */}
        <div className="xl:col-span-2 space-y-10">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-3xl font-display font-bold text-white tracking-tight uppercase">High-Clearance Tracks</h2>
              <p className="text-[10px] font-black text-forge-text-dim uppercase tracking-[0.4em] mt-1">Authorized Specializations</p>
            </div>
            <button 
              onClick={() => onNavigate('CATALOG')}
              className="text-[10px] font-black text-forge-cyan uppercase tracking-widest hover:neon-text-cyan transition-all border-b border-forge-cyan/20 pb-0.5"
            >
              Explore Global Catalog
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {learningPaths.map((path, i) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
                className="glass-card p-8 rounded-[40px] group hover:bg-white/[0.08] transition-all relative overflow-hidden"
              >
                <div className="flex items-center gap-6 mb-8">
                  <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-transform group-hover:scale-110 border ${
                    path.color === 'cyan' ? 'border-forge-cyan/20 bg-forge-cyan-soft text-forge-cyan' :
                    path.color === 'purple' ? 'border-forge-purple/20 bg-forge-purple-soft text-forge-purple' :
                    'border-forge-green/20 bg-forge-green-soft text-forge-green'
                  }`}>
                    {getIcon(path.icon)}
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-white mb-1 uppercase tracking-tight">{path.title}</h3>
                    <div className="flex items-center gap-3">
                       <span className="text-[9px] font-black text-forge-text-dim uppercase tracking-[0.2em]">{path.level} ACCESS</span>
                       <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                       <span className="text-[9px] font-black text-forge-text-muted uppercase tracking-[0.2em]">{path.coursesCount} Specialized Nodes</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest">Synchronization Progress</span>
                    <span className="text-sm font-mono font-black text-white">{path.progress}%</span>
                  </div>
                  <div className="h-2.5 bg-white/5 rounded-full overflow-hidden p-0.5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${path.progress}%` }}
                      className={`h-full rounded-full transition-all duration-1000 ${
                        path.color === 'cyan' ? 'bg-forge-cyan shadow-[0_0_15px_#00E5FF]' :
                        path.color === 'purple' ? 'bg-forge-purple shadow-[0_0_15px_#7C3AED]' :
                        'bg-forge-green shadow-[0_0_15px_#00FFA3]'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(m => (
                      <div key={m} className="w-7 h-7 rounded-full border-2 border-forge-bg bg-forge-surface ring-1 ring-white/10" />
                    ))}
                  </div>
                  <button 
                    onClick={() => onLaunchCourse(path.id)}
                    className="flex items-center gap-2 text-[10px] font-black text-forge-text-dim group-hover:text-forge-cyan transition-all uppercase tracking-widest cursor-pointer"
                  >
                    Initiate Sequence <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Skill Metrics Sidebar */}
        <div className="glass-card p-10 rounded-[48px] space-y-10 h-fit sticky top-10 border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <PieChart className="w-24 h-24" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-display font-bold text-white mb-2 uppercase tracking-tight">Skill Radar</h3>
            <p className="text-[11px] text-forge-text-muted leading-relaxed font-medium">
              Proprietary neural evaluation of your core competencies mapped to SkillForge elite protocols.
            </p>
          </div>

          <div className="space-y-10 relative z-10">
            {skillMetrics.map((metric, i) => (
              <div key={i} className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-forge-text-dim">{metric.name}</span>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-mono font-black border px-2 py-0.5 rounded ${
                      metric.trend === 'up' ? 'text-forge-green border-forge-green/20' :
                      metric.trend === 'down' ? 'text-forge-red border-forge-red/20' :
                      'text-forge-text-dim border-white/10'
                    }`}>
                      {metric.trend === 'up' ? '+4%' : metric.trend === 'down' ? '-2%' : '±0'}
                    </span>
                    <span className="text-sm font-mono font-black text-white">{metric.score}</span>
                  </div>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden flex gap-1">
                  {[...Array(20)].map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-full flex-1 rounded-sm transition-all duration-500`}
                      style={{ 
                        backgroundColor: idx < metric.score / 5 ? 'var(--color-forge-cyan)' : 'rgba(255,255,255,0.05)',
                        opacity: idx < metric.score / 5 ? 1 - (idx * 0.03) : 1
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-white/5 relative z-10 space-y-4">
            <button className="w-full py-5 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.4em] hover:bg-white/10 transition-all flex items-center justify-center gap-3 group">
              Neural Performance Report
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleExportResume('json')}
                className="py-4 rounded-xl bg-white/5 border border-white/10 text-white/60 font-black text-[9px] uppercase tracking-[0.2em] hover:bg-forge-cyan/10 hover:text-forge-cyan hover:border-forge-cyan/20 transition-all flex items-center justify-center gap-2 group"
              >
                <FileJson className="w-3 h-3" />
                Export JSON
              </button>
              <button 
                onClick={() => handleExportResume('text')}
                className="py-4 rounded-xl bg-white/5 border border-white/10 text-white/60 font-black text-[9px] uppercase tracking-[0.2em] hover:bg-forge-orange/10 hover:text-forge-orange hover:border-forge-orange/20 transition-all flex items-center justify-center gap-2 group"
              >
                <FileText className="w-3 h-3" />
                Export TEXT
              </button>
            </div>
          </div>

          {/* Assistant Preview */}
          <div className="p-6 rounded-3xl bg-forge-purple-soft border border-forge-purple/20 relative z-10 group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles className="w-8 h-8 text-forge-purple" />
            </div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-forge-purple/10 flex items-center justify-center border border-forge-purple/30">
                <Bot className="w-6 h-6 text-forge-purple" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-forge-purple tracking-[0.3em]">Nova Logic AI</span>
                <p className="text-[9px] text-forge-text-dim font-black uppercase tracking-widest">Active Analysis</p>
              </div>
            </div>
            <p className="text-xs text-forge-text-muted leading-relaxed font-medium italic">
              "Your optimization logic in <span className="text-white">Cloud Architecture</span> is peaking. Shift focus to practical deployment reps for parity."
            </p>
          </div>
        </div>
      </div>
      )}

      {/* Empty State when no courses active */}
      {!activeCourse && viewMode === 'FULL' && (
        <div className="glass-card p-20 rounded-[40px] text-center space-y-6 animate-in fade-in zoom-in duration-700">
          <div className="inline-flex p-6 bg-forge-cyan/5 rounded-full border border-forge-cyan/10">
            <Target className="w-12 h-12 text-forge-cyan opacity-40" />
          </div>
          <h2 className="text-2xl font-display font-bold text-white uppercase tracking-tighter">No Active Neural Trail</h2>
          <p className="text-forge-text-muted max-w-md mx-auto">Initialize a module from the Catalyst Hub to begin your specialized synchronization.</p>
          <button 
            onClick={() => onNavigate('CATALOG')}
            className="px-10 py-4 bg-white/5 hover:bg-white/10 text-white font-black rounded-2xl border border-white/10 transition-all uppercase tracking-widest text-[10px]"
          >
            Open Catalyst Hub
          </button>
        </div>
      )}

      {/* Learning Paths Section - Only shown in PATHS_ONLY mode */}
      {viewMode === 'PATHS_ONLY' && (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-display font-bold text-white tracking-tighter uppercase">High-Clearance Tracks</h2>
              <p className="text-[10px] font-black text-forge-text-dim uppercase tracking-[0.4em] mt-2">Authorized Neural Specializations</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => onNavigate('CATALOG')}
                className="glass-card p-8 rounded-[40px] group hover:bg-white/[0.05] transition-all cursor-pointer border border-white/5 hover:border-forge-cyan/30"
              >
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-forge-cyan/10 flex items-center justify-center border border-forge-cyan/20 text-forge-cyan group-hover:bg-forge-cyan group-hover:text-forge-bg transition-all">
                    <Rocket className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-tight">{course.title}</h3>
                    <p className="text-[9px] text-forge-text-dim font-black uppercase tracking-widest">{course.level} Clearance</p>
                  </div>
                </div>
                <p className="text-sm text-forge-text-muted leading-relaxed mb-8 line-clamp-3">{course.description}</p>
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-forge-cyan" />
                      <span className="text-[10px] font-black text-white px-2 py-0.5 rounded bg-white/5">{course.duration}</span>
                   </div>
                   <div className="flex items-center gap-2 text-[10px] font-black text-forge-cyan uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      Inspect Node <ChevronRight className="w-4 h-4" />
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FuturisticDashboard;
