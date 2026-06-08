/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  GraduationCap, 
  Home, 
  Layout, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  User, 
  ArrowRight,
  LogOut,
  LogIn,
  Presentation,
  Briefcase,
  Terminal,
  Users,
  Brain,
  Globe,
  SearchCode,
  Rocket,
  Cpu,
  Layers,
  Lock,
  Unlock
} from 'lucide-react';
import { useFirebase } from './contexts/FirebaseContext';
import { askTutor } from './api/tutor';
import { ChatMessage, Course, Enrollment, Lesson, Roadmap } from './types';
import { CourseCard } from './components/CourseCard';
import { courseService } from './services/courseService';
import { MOCK_COURSES, MOCK_LESSONS } from './data/mockData';
import { LessonViewer } from './components/LessonViewer';
import { generateRoadmap } from './api/tutor';
import { RoadmapView } from './components/RoadmapView';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginModal } from './components/LoginModal';
import { LandingPage } from './components/LandingPage';
import { InvestorPortal } from './components/InvestorPortal';
import { MarketplaceHub } from './components/MarketplaceHub';
import { ProjectHub } from './components/ProjectHub';
import { CommunityHub } from './components/CommunityHub';
import { MentorHub } from './components/MentorHub';
import { TalentCloud } from './components/TalentCloud';
import { RecruiterPortal } from './components/RecruiterPortal';
import { IncubatorHub } from './components/IncubatorHub';
import { StreakCounter } from './components/StreakCounter';
import { AutomationStudio } from './components/AutomationStudio';
import { BusinessOS } from './components/BusinessOS';

import { InstructorDashboard } from './components/InstructorDashboard';
import { CourseContentManager } from './components/CourseContentManager';
import { DesignSystem } from './components/DesignSystem';
import { AITutorInteraction } from './components/AITutorInteraction';
import { CareerHub } from './components/CareerHub';
import { CourseEnrollmentFlow } from './components/CourseEnrollmentFlow';
import { RefinedDashboard } from './components/RefinedDashboard';
import FuturisticDashboard from './components/FuturisticDashboard';
import FuturisticSidebar from './components/FuturisticSidebar';

import { ThemeProvider } from './contexts/ThemeContext';
import { AuthTransition } from './components/AuthTransition';

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { user, userProfile, loading, signIn, logout } = useFirebase();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [activeTab, setActiveTab] = useState<'LANDING' | 'dashboard' | 'learning-hub' | 'CATALOG' | 'LESSON' | 'ROADMAP' | 'ADMIN' | 'INVESTOR' | 'MARKETPLACE' | 'PROJECTS' | 'community' | 'MENTOR' | 'TALENT_CLOUD' | 'RECRUITER' | 'INCUBATOR' | 'AUTOMATION' | 'BUSINESS_OS' | 'TUTOR_HUB' | 'DESIGN' | 'CAREER' | 'TUTOR' | 'paths' | 'COURSE_EDITOR'>('LANDING');

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [generatedRoadmap, setGeneratedRoadmap] = useState<Roadmap | null>(null);
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);
  const [roadmapGoal, setRoadmapGoal] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  // Ping learning activity to update streak based on Enrollments
  useEffect(() => {
    if (user && enrollments.length > 0) {
      const pingActivity = async () => {
        const LAST_PING_KEY = `sf_streak_ping_${user.uid}`;
        const lastPing = localStorage.getItem(LAST_PING_KEY);
        const now = Date.now();
        
        // Throttled to once every 4 hours to avoid over-reporting
        if (lastPing && now - parseInt(lastPing) < 14400000) return;

        try {
          const active = enrollments[0];
          await courseService.updateEnrollmentProgress(active.id, active.progress, active.completedLessonIds);
          localStorage.setItem(LAST_PING_KEY, now.toString());
        } catch (e) {
          console.error('Streak ping error', e);
        }
      };

      pingActivity();
    }
  }, [user, enrollments]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleNav = () => setActiveTab('INVESTOR');
    window.addEventListener('nav-to-investor', handleNav);
    return () => window.removeEventListener('nav-to-investor', handleNav);
  }, []);

  const isAdmin = userProfile?.role === 'ADMIN' || 
                  user?.email === 'achavezsalva@gmail.com';
  const isInstructor = userProfile?.role === 'INSTRUCTOR' || 
                       user?.email === 'artchiechavez0803@gmail.com';
  const isInvestor = userProfile?.role === 'INVESTOR';

  useEffect(() => {
    if (!loading && !user && activeTab !== 'LANDING') {
      setActiveTab('LANDING');
    }
  }, [user, loading, activeTab]);

  useEffect(() => {
    if (user && userProfile) {
      if (isAdmin && activeTab === 'LANDING') {
        setActiveTab('ADMIN');
      } else if (isInstructor && activeTab === 'LANDING') {
        setActiveTab('TUTOR_HUB');
      } else if (isInvestor && activeTab === 'LANDING') {
        setActiveTab('INVESTOR');
      } else if (!isAdmin && !isInstructor && !isInvestor && activeTab === 'LANDING') {
        setActiveTab('dashboard');
      }
    }
  }, [user, userProfile, activeTab, isAdmin, isInstructor]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedCourses = await courseService.getPublishedCourses();
        setCourses(fetchedCourses.length > 0 ? fetchedCourses : MOCK_COURSES);
        
        if (user) {
          const userEnrollments = await courseService.getUserEnrollments(user.uid);
          setEnrollments(userEnrollments);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setCourses(MOCK_COURSES);
      }
    };
    
    if (!loading) fetchData();
  }, [loading, user, activeTab]);

  const handleLessonLaunch = async (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    setSelectedCourse(course);
    setActiveTab('LESSON');

    try {
      const fetchedLessons = await courseService.getLessons(courseId);
      const initialLessons = fetchedLessons.length > 0 ? fetchedLessons : (MOCK_LESSONS[courseId] || []);
      setLessons(initialLessons);
      if (initialLessons.length > 0) {
        setActiveLessonId(initialLessons[0].id);
      }
    } catch (error) {
      console.error('Error launching lessons:', error);
      const mock = MOCK_LESSONS[courseId] || [];
      setLessons(mock);
      if (mock.length > 0) setActiveLessonId(mock[0].id);
    }
  };

  const handleEnroll = async (courseId: string) => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    
    try {
      if (enrollments.some(e => e.courseId === courseId)) {
        alert('You are already enrolled in this course!');
        return;
      }
      
      await courseService.enrollInCourse(user.uid, courseId);
      const updatedEnrollments = await courseService.getUserEnrollments(user.uid);
      setEnrollments(updatedEnrollments);
      alert('Enrolled successfully! Check your dashboard.');
      setActiveTab('dashboard');
    } catch (error) {
      console.error('Enrollment error:', error);
    }
  };

  const handleForgeRoadmap = async () => {
    if (!roadmapGoal.trim()) return;
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }

    setIsGeneratingRoadmap(true);
    try {
      const roadmap = await generateRoadmap(roadmapGoal);
      setGeneratedRoadmap(roadmap);
      setActiveTab('ROADMAP');
      setRoadmapGoal('');
    } catch (error) {
      console.error('Roadmap error:', error);
      alert('Failed to generate roadmap. Please try again.');
    } finally {
      setIsGeneratingRoadmap(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isAsking) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsAsking(true);

    try {
      const response = await askTutor(input, 'Full-Stack Web Development (PostgreSQL & Supabase)');
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Tutor Error:', error);
    } finally {
      setIsAsking(false);
    }
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      // Reset user-specific states
      setEnrollments([]);
      setMessages([]);
      setGeneratedRoadmap(null);
      setSelectedCourse(null);
      setLessons([]);
      setActiveLessonId(null);
      setActiveTab('LANDING');
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
    }
  };

  if (loading || isLoggingOut) {
    return (
      <AuthTransition 
        type={isLoggingOut ? 'logout' : 'loading'} 
        onComplete={isLoggingOut ? () => setIsLoggingOut(false) : undefined}
      />
    );
  }

  return (
    <div className="flex h-screen bg-forge-bg text-white font-sans overflow-hidden">
      {/* Premium AI Hub Sidebar */}
      {user && activeTab !== 'LANDING' && (
        <FuturisticSidebar 
          activeTab={activeTab}
          setActiveTab={(tab) => {
            if (tab === 'CATALOG') setSelectedCourse(null);
            setActiveTab(tab as any);
          }}
          userProfile={userProfile}
          onLogout={handleLogout}
          isAdmin={isAdmin}
          isInstructor={isInstructor}
          isInvestor={isInvestor}
        />
      )}

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col overflow-hidden relative ${user && activeTab !== 'LANDING' ? 'ml-72' : ''}`}>
        <div className="absolute inset-0 aurora-bg opacity-30 pointer-events-none" />
        
        {/* Simplified Header for Portal Routing */}
        {(!user || activeTab === 'LANDING') && (
           <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-forge-bg/80 shrink-0 fixed top-0 w-full z-50 backdrop-blur-xl">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center border border-white/10 neon-glow-cyan bg-forge-bg">
                 <img src="/favicon-32x32.png" alt="SkillForge" className="w-6 h-6 rounded-md" />
               </div>
               <span className="font-display font-bold text-white tracking-tight text-lg">SkillForge <span className="text-forge-cyan">AI</span></span>
             </div>
             <div className="flex items-center gap-4">
               {user ? (
                 <button 
                   onClick={() => setActiveTab('dashboard')}
                   className="px-6 py-2.5 bg-forge-cyan text-forge-bg font-bold rounded-xl text-[10px] uppercase tracking-[0.2em] hover:neon-glow-cyan transition-all flex items-center gap-2"
                 >
                   Open Dashboard <ArrowRight className="w-3 h-3" />
                 </button>
               ) : (
                 <button 
                   onClick={() => setIsLoginModalOpen(true)}
                   className="px-6 py-2.5 bg-forge-cyan text-forge-bg font-bold rounded-xl text-[10px] uppercase tracking-[0.2em] hover:neon-glow-cyan transition-all flex items-center gap-2"
                 >
                   <LogIn className="w-3.5 h-3.5" /> Login / Access SkillForge
                 </button>
               )}
             </div>
           </header>
        )}

        {/* Content Grid */}
        <main className={`flex-1 overflow-y-auto ${activeTab === 'LANDING' ? '' : 'pt-10 px-10'}`}>
          {activeTab === 'LANDING' ? (
            <LandingPage 
              onStart={() => setIsLoginModalOpen(true)}
              onExplore={() => setActiveTab('CATALOG')}
              onCareerHub={() => setActiveTab('CAREER')}
            />
          ) : (activeTab === 'TUTOR_HUB' || (activeTab === 'dashboard' && isInstructor)) && isInstructor ? (
            <InstructorDashboard 
              onManageContent={(course) => {
                setSelectedCourse(course);
                setActiveTab('COURSE_EDITOR');
              }}
            />
          ) : activeTab === 'COURSE_EDITOR' && selectedCourse && isInstructor ? (
            <CourseContentManager 
              course={selectedCourse}
              onBack={() => {
                setSelectedCourse(null);
                setActiveTab('TUTOR_HUB');
              }}
            />
          ) : activeTab === 'DESIGN' ? (
            <DesignSystem />
          ) : activeTab === 'CAREER' ? (
            <CareerHub 
              courses={courses} 
              enrollments={enrollments} 
              user={user}
              userProfile={userProfile}
            />
          ) : activeTab === 'TUTOR' ? (
            <AITutorInteraction />
          ) : activeTab === 'ADMIN' && isAdmin ? (
            <AdminDashboard user={user} userProfile={userProfile} />
          ) : activeTab === 'INVESTOR' ? (
            <InvestorPortal />
          ) : activeTab === 'MARKETPLACE' ? (
            <MarketplaceHub />
          ) : activeTab === 'PROJECTS' ? (
            <ProjectHub />
          ) : activeTab === 'community' ? (
            <CommunityHub />
          ) : activeTab === 'TALENT_CLOUD' ? (
            <TalentCloud />
          ) : activeTab === 'AUTOMATION' ? (
            <AutomationStudio />
          ) : activeTab === 'BUSINESS_OS' ? (
            <BusinessOS />
          ) : activeTab === 'RECRUITER' ? (
            <RecruiterPortal />
          ) : activeTab === 'INCUBATOR' ? (
            <IncubatorHub />
          ) : activeTab === 'MENTOR' ? (
            <MentorHub />
          ) : activeTab === 'ROADMAP' && generatedRoadmap ? (
            <RoadmapView 
              roadmap={generatedRoadmap} 
              onBack={() => setActiveTab('dashboard')} 
            />
          ) : activeTab === 'LESSON' && selectedCourse && activeLessonId ? (
            <LessonViewer 
              course={selectedCourse}
              lessons={lessons}
              activeLessonId={activeLessonId}
              onLessonSelect={setActiveLessonId}
              onBack={() => setActiveTab('dashboard')}
              onComplete={(id) => console.log('Completed lesson:', id)}
              completedLessonIds={enrollments.find(e => e.courseId === selectedCourse.id)?.completedLessonIds || []}
            />
          ) : (activeTab === 'dashboard' || activeTab === 'learning-hub' || activeTab === 'paths') ? (
            <FuturisticDashboard 
              viewMode={activeTab === 'paths' ? 'PATHS_ONLY' : 'FULL'}
              onNavigate={(tab) => setActiveTab(tab as any)} 
              userProfile={userProfile}
              enrollments={enrollments}
              courses={courses}
              onLaunchCourse={handleLessonLaunch}
            />
          ) : activeTab === 'CATALOG' ? (
            <div className="flex flex-col gap-10 max-w-6xl mx-auto pb-20">
              {selectedCourse ? (
                <CourseEnrollmentFlow 
                  course={selectedCourse}
                  onEnroll={handleEnroll}
                  onBack={() => setSelectedCourse(null)}
                  isEnrolled={enrollments.some(e => e.courseId === selectedCourse.id)}
                />
              ) : (
                <>
                  <div className="flex justify-between items-end">
                    <div>
                      <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">SkillForge AI Catalog</h2>
                      <p className="text-forge-text-dim">High-standard certification programs optimized by AI.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {courses.map(course => (
                      <CourseCard 
                        key={course.id} 
                        course={course} 
                        onEnroll={() => setSelectedCourse(course)} 
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-10 max-w-6xl mx-auto">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter text-glow">SkillForge Intelligence</h2>
                  <p className="text-forge-text-dim">Accessing unauthorized sectors...</p>
                </div>
              </div>
              <div className="p-20 text-center glass-card border border-white/5 rounded-3xl">
                <p className="text-forge-text-muted italic">Sector synchronization in progress. Please use the navigation module.</p>
              </div>
            </div>
          )}
        </main>
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
}

function PortalTab({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-md text-[9px] font-black uppercase tracking-widest transition-all ${
        active 
          ? 'bg-forge-nav text-white shadow-lg border border-forge-border' 
          : 'text-forge-text-dim hover:text-white hover:bg-white/5'
      }`}
    >
      {label}
    </button>
  );
}

function CareerProgress({ label, value, status, color, isItalic = false }: { 
  label: string, 
  value: number, 
  status: string, 
  color: string,
  isItalic?: boolean 
}) {
  const barColor = color === 'forge-orange' ? 'bg-forge-orange' : 'bg-white';
  
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-[11px]">
        <span className="text-forge-text-muted">{label}</span>
        <span className={`text-white ${isItalic ? 'italic' : ''}`}>{status}</span>
      </div>
      <div className="h-1 bg-forge-border">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${barColor}`} 
        />
      </div>
    </div>
  );
}

function EarningsStep({ step, text, isDim = false }: { step: string, text: string, isDim?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 border border-[#222] flex items-center justify-center text-[10px] text-forge-text-muted shrink-0">
        {step}
      </div>
      <div className={`text-[11px] ${isDim ? 'text-forge-text-dim' : 'text-slate-200'}`}>
        {text}
      </div>
    </div>
  );
}

