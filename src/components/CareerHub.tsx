import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Layout, FileUser, Edit, Eye, Save, Plus, Trash2, Award, ExternalLink, Download, X, Check, Camera, Upload, GraduationCap, Rocket, Loader2 } from 'lucide-react';
import { ResumeData, ResumeExperience, ResumeEducation, Course, Enrollment, UserProfile } from '../types';
import { User } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import html2pdf from 'html2pdf.js';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

type CareerTab = 'RESUME' | 'PORTFOLIO';

interface CareerHubProps {
  courses: Course[];
  enrollments: Enrollment[];
  user: User | null;
  userProfile: UserProfile | null;
}

export const CareerHub: React.FC<CareerHubProps> = ({ courses, enrollments, user, userProfile }) => {
  const [activeTab, setActiveTab] = useState<CareerTab>('RESUME');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState('');
  const resumeRef = useRef<HTMLDivElement>(null);

  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('forge_resume_data');
    let data: ResumeData;

    function getDefaultData(u: User | null, up: UserProfile | null): ResumeData {
      return {
        id: 'res-001',
        userId: u?.uid || 'user-001',
        personalInfo: {
          fullName: up?.fullName || u?.displayName || 'Student User',
          headline: up?.role === 'INSTRUCTOR' ? 'Senior Technical Instructor' : 'Career Forge Scholar',
          email: u?.email || 'user@skillforge.ai',
          phone: '+63 912 345 6789',
          location: 'Manila, PH',
          website: 'portfolio.io',
          github: 'github.com/forge',
          profilePictureUrl: u?.photoURL || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200'
        },
        summary: 'Highly motivated student forging a career path in technical excellence. Specialized in building distributed systems and high-concurrency AI applications.',
        skills: ['React', 'TypeScript', 'Node.js', 'Go', 'Docker', 'Kubernetes'],
        experience: [{ id: 'exp-1', role: 'Lead Capstone Developer', company: 'SkillForge Incubator', location: 'Remote', period: 'Jan 2026 - Present', description: 'Developing industry-ready prototypes and scaling complex systems within the SkillForge ecosystem.' }],
        education: [{ id: 'edu-1', degree: 'Elite Fullstack Certification', school: 'SkillForge Academy', period: '2025' }],
        certifications: [],
        updatedAt: new Date().toISOString()
      };
    }

    if (saved) {
      try {
        data = JSON.parse(saved);
        if (user && (data.personalInfo.fullName === 'Alex Chavez' || !data.userId || data.userId === 'user-001' || data.personalInfo.fullName === 'System Admin')) {
           data.personalInfo.fullName = userProfile?.fullName || user.displayName || 'Student User';
           data.personalInfo.email = user.email || 'user@skillforge.ai';
           data.userId = user.uid;
        }
      } catch (e) {
        data = getDefaultData(user, userProfile);
      }
    } else {
      data = getDefaultData(user, userProfile);
    }
    return data;
  });

  const handleExportPDF = async () => {
    if (!resumeRef.current || isExporting) return;
    
    setIsExporting(true);
    setExportProgress(10);
    setExportStatus('Initializing Forge...');
    
    const element = resumeRef.current;
    const filename = `SkillForge_Credential_${userProfile?.username || 'user'}_${new Date().getTime()}.pdf`;

    try {
      // Step 1: Sync to Cloud (Non-blocking)
      if (user && userProfile) {
         setExportStatus('Syncing State...');
         const resumeDoc = doc(db, 'resumes', user.uid);
         setDoc(resumeDoc, { 
            ...resumeData,
            userId: user.uid,
            updatedAt: new Date().toISOString()
         }, { merge: true }).catch(err => console.error('Persistence Delayed:', err));
      }
      
      setExportProgress(30);
      setExportStatus('Forging PDF Artifact...');

      // Using html2pdf directly as it is more robust for HTML-to-PDF conversion
      const opt = {
        margin: 0,
        filename: filename,
        image: { type: 'jpeg' as const, quality: 0.95 },
        html2canvas: { 
          scale: 1.5, 
          useCORS: true, 
          logging: false,
          scrollY: 0,
          windowWidth: document.documentElement.offsetWidth
        },
        jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const, compress: true }
      };

      setExportProgress(60);
      setExportStatus('Generating Layout...');

      // Execute the forge
      await html2pdf().from(element).set(opt).save();
      
      setExportProgress(100);
      setExportStatus('SAFE & SECURED');

    } catch (error) {
      console.error('CRITICAL: PDF Forge Error:', error);
      setExportStatus('PDF FAILED - SAVING IMAGE...');
      
      try {
        // Fallback: Save as high-quality image if PDF fails
        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff'
        });
        
        const dataURL = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `SkillForge_Credential_${Date.now()}.png`;
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setExportStatus('DOWNLOADED AS IMAGE');
        setExportProgress(100);
      } catch (fallbackError) {
        console.error('Fallback failed:', fallbackError);
        setExportStatus('FORGE FAILED');
      }
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
        setExportStatus('');
      }, 1500);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-end mb-12">
        <div>
           <div className="flex items-center gap-2 mb-2">
              <Briefcase className="w-5 h-5 text-forge-orange" />
              <h2 className="text-[10px] uppercase font-black text-forge-orange tracking-widest">Career Readiness</h2>
           </div>
           <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Professional Forge</h1>
        </div>

        <div className="flex bg-forge-card border border-forge-border p-1 rounded-xl">
           <TabButton 
             active={activeTab === 'RESUME'} 
             onClick={() => setActiveTab('RESUME')} 
             label="Resume Builder" 
             icon={<FileUser className="w-4 h-4" />} 
           />
           <TabButton 
             active={activeTab === 'PORTFOLIO'} 
             onClick={() => setActiveTab('PORTFOLIO')} 
             label="Portfolio Showcase" 
             icon={<Layout className="w-4 h-4" />} 
           />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-10">
        {activeTab === 'RESUME' ? (
          <ResumeBuilder 
            resumeRef={resumeRef} 
            onExport={handleExportPDF} 
            isExporting={isExporting} 
            exportProgress={exportProgress}
            exportStatus={exportStatus}
            courses={courses}
            enrollments={enrollments}
            user={user}
            userProfile={userProfile}
            resumeData={resumeData}
            setResumeData={setResumeData}
          />
        ) : (
          <PortfolioShowcase />
        )}
      </div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean, onClick: () => void, label: string, icon: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg ${active ? 'bg-forge-orange text-black' : 'text-forge-text-dim hover:text-white'}`}
  >
    {icon} {label}
  </button>
);

const ResumeBuilder: React.FC<{ 
  resumeRef: React.RefObject<HTMLDivElement>, 
  onExport: () => void, 
  isExporting: boolean,
  exportProgress: number,
  exportStatus: string,
  courses: Course[],
  enrollments: Enrollment[],
  user: User | null,
  userProfile: UserProfile | null,
  resumeData: ResumeData,
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>
}> = ({ resumeRef, onExport, isExporting, exportProgress, exportStatus, courses, enrollments, user, userProfile, resumeData, setResumeData }) => {
  const [autoSaveStatus, setAutoSaveStatus] = useState<'IDLE' | 'SAVING' | 'SAVED'>('IDLE');
  const [isSyncing, setIsSyncing] = useState(false);

  // Effect to handle identity change when user logs in/out or profile updates
  useEffect(() => {
    if (user) {
      const currentName = userProfile?.fullName || user.displayName || 'Student User';
      const currentEmail = user.email || 'user@skillforge.ai';
      
      // Only sync if the current resume identity is generic or empty
      const defaultNames = ['System Admin', 'Administrator', 'Alex Chavez', 'Forge User', 'Apprentice', 'Student User'];
      if (defaultNames.includes(resumeData.personalInfo.fullName) || !resumeData.personalInfo.fullName || resumeData.userId === 'user-001') {
        setResumeData(prev => ({
          ...prev,
          userId: user.uid,
          personalInfo: {
            ...prev.personalInfo,
            fullName: currentName,
            email: currentEmail,
            profilePictureUrl: user.photoURL || prev.personalInfo.profilePictureUrl
          }
        }));
      }
    }
  }, [user, userProfile]);

  // Load from Firestore first, fallback to localStorage
  useEffect(() => {
    const loadResume = async () => {
      if (user) {
        try {
           const resumeDoc = doc(db, 'resumes', user.uid);
           const snap = await getDoc(resumeDoc);
           if (snap.exists()) {
              const cloudData = snap.data() as ResumeData;
              // If the cloud name is a default one, attempt to upgrade it with profile name
              const defaultNames = ['System Admin', 'Administrator', 'Alex Chavez', 'Forge User', 'Apprentice'];
              if (userProfile && defaultNames.includes(cloudData.personalInfo.fullName)) {
                 cloudData.personalInfo.fullName = userProfile.fullName || cloudData.personalInfo.fullName;
              }
              setResumeData(cloudData);
           } else if (userProfile) {
              // Initialize with user profile if no resume exists
              setResumeData(prev => ({
                ...prev,
                userId: user.uid,
                personalInfo: {
                  ...prev.personalInfo,
                  fullName: userProfile.fullName || userProfile.username || 'Student User',
                  email: userProfile.email || '',
                  title: 'Career Forge Scholar'
                }
              }));
           }
        } catch (err) {
           console.error('Failed to load cloud resume', err);
        }
      }
    };
    loadResume();
  }, [user, userProfile]);

  // Sync profile changes to resume if it's still generic
  useEffect(() => {
    const defaultNames = ['System Admin', 'Administrator', 'Alex Chavez', 'Forge User', 'Apprentice'];
    if (userProfile && (defaultNames.includes(resumeData.personalInfo.fullName) || !resumeData.personalInfo.fullName)) {
       setResumeData(prev => ({
          ...prev,
          personalInfo: {
             ...prev.personalInfo,
             fullName: userProfile.fullName || userProfile.username || 'Student User',
             email: userProfile.email || prev.personalInfo.email,
             title: prev.personalInfo.title === 'Professional Title' || prev.personalInfo.title === 'Career Forge Scholar' 
                ? (userProfile.role === 'INSTRUCTOR' ? 'Senior Technical Instructor' : 'Career Forge Scholar')
                : prev.personalInfo.title
          }
       }));
    }
  }, [userProfile, resumeData.personalInfo.fullName]);

  // Auto-save logic: Every 30 seconds to Firestore
  useEffect(() => {
    const interval = setInterval(async () => {
      if (!user) return;
      
      setAutoSaveStatus('SAVING');
      localStorage.setItem('forge_resume_data', JSON.stringify(resumeData));
      
      try {
         const resumeDoc = doc(db, 'resumes', user.uid);
         await setDoc(resumeDoc, { ...resumeData, updatedAt: new Date().toISOString() });
         setAutoSaveStatus('SAVED');
      } catch (err) {
         console.error('Background Forge Sync Failed', err);
         setAutoSaveStatus('IDLE');
      }
      
      setTimeout(() => setAutoSaveStatus('IDLE'), 2000);
    }, 45000);

    return () => clearInterval(interval);
  }, [resumeData, user]);

  const [activeModal, setActiveModal] = useState<'PERSONAL' | 'SUMMARY' | 'SKILLS' | 'EXPERIENCE' | 'EDUCATION' | 'CERTIFICATIONS' | 'PREVIEW' | null>(null);

  const updatePersonalInfo = (info: Partial<ResumeData['personalInfo']>) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info }
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          // Resize image to 300x300 to keep state lightweight and PDF generation fast
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 300;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
          updatePersonalInfo({ profilePictureUrl: compressedBase64 });
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const updateSummary = (summary: string) => {
    setResumeData(prev => ({ ...prev, summary }));
  };

  const syncLearningData = () => {
    setIsSyncing(true);
    
    // Artificial delay for "Forge" feel
    setTimeout(() => {
      const completedCourseIds = enrollments
        .filter(e => e.progress === 100)
        .map(e => e.courseId);
      
      const newCertifications = courses
        .filter(c => completedCourseIds.includes(c.id))
        .map(c => `Certificate of Achievement: ${c.title}`)
        .filter(cert => !resumeData.certifications.includes(cert));

      // Extract skills from courses if they aren't already there
      const potentialSkills = courses
        .filter(c => completedCourseIds.includes(c.id))
        .flatMap(c => c.title.split(' '))
        .filter(word => word.length > 3 && !resumeData.skills.includes(word));
      
      const uniqueNewSkills = Array.from(new Set(potentialSkills)).slice(0, 5);

      if (newCertifications.length > 0 || uniqueNewSkills.length > 0) {
        setResumeData(prev => ({
          ...prev,
          certifications: [...prev.certifications, ...newCertifications],
          skills: [...prev.skills, ...uniqueNewSkills]
        }));
        alert(`Forge Synced: Added ${newCertifications.length} certificates and ${uniqueNewSkills.length} relevant skill tags.`);
      } else {
        alert('Universal Check Complete: Your resume is already synced with your latest learning milestones.');
      }
      
      setIsSyncing(false);
    }, 1500);
  };

  return (
    <>
      <aside className="col-span-12 lg:col-span-4 space-y-8">
        <div className="bg-forge-card border border-forge-border p-8 rounded-xl relative overflow-hidden">
           {/* Auto-save Indicator */}
           <div className="absolute top-0 right-0 p-2 z-10">
              <AnimatePresence mode="wait">
                 {autoSaveStatus === 'SAVING' && (
                    <motion.div 
                      key="saving"
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-1.5"
                    >
                       <div className="w-1.5 h-1.5 bg-forge-orange rounded-full animate-pulse" />
                       <span className="text-[8px] font-black text-forge-orange uppercase tracking-[0.2em]">Forging Backup...</span>
                    </motion.div>
                 )}
                 {autoSaveStatus === 'SAVED' && (
                    <motion.div 
                      key="saved"
                      initial={{ opacity: 0, scale: 0.8 }} 
                      animate={{ opacity: 1, scale: 1 }} 
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-1.5"
                    >
                       <Check className="w-2.5 h-2.5 text-green-500" />
                       <span className="text-[8px] font-black text-green-500 uppercase tracking-[0.2em]">Armor Secured</span>
                    </motion.div>
                 )}
              </AnimatePresence>
           </div>

           <div className="flex justify-between items-center mb-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-forge-orange pl-4">Builder Tools</h3>
              <button 
                onClick={() => setActiveModal('PREVIEW')}
                className="text-[9px] font-black uppercase text-forge-orange tracking-widest hover:underline flex items-center gap-1"
              >
                <Eye className="w-3 h-3" /> Full Preview
              </button>
           </div>
           
           <div className="space-y-4">
              <button 
                onClick={syncLearningData}
                disabled={isSyncing}
                className="w-full bg-forge-orange/10 border border-forge-orange/30 text-forge-orange p-4 text-[10px] font-black uppercase tracking-widest mb-4 flex items-center justify-center gap-2 hover:bg-forge-orange/20 transition-all disabled:opacity-50"
              >
                {isSyncing ? (
                  <>
                    <div className="w-3 h-3 border-2 border-forge-orange border-t-transparent rounded-full animate-spin" />
                    Scanning System...
                  </>
                ) : (
                  <>
                    <Rocket className="w-4 h-4" /> Sync Learning History
                  </>
                )}
              </button>

              <ToolButton 
                icon={<Edit className="w-4 h-4" />} 
                label="Edit Personal Info" 
                onClick={() => setActiveModal('PERSONAL')}
              />
              <ToolButton 
                icon={<Edit className="w-4 h-4" />} 
                label="Refine Summary" 
                onClick={() => setActiveModal('SUMMARY')}
              />
              <ToolButton 
                icon={<Plus className="w-4 h-4" />} 
                label="Manage Skills" 
                onClick={() => setActiveModal('SKILLS')}
              />
              <ToolButton 
                icon={<Briefcase className="w-4 h-4" />} 
                label="Add Experience" 
                onClick={() => setActiveModal('EXPERIENCE')}
              />
              <ToolButton 
                icon={<GraduationCap className="w-4 h-4" />} 
                label="Add Education" 
                onClick={() => setActiveModal('EDUCATION')}
              />
              <ToolButton 
                icon={<Award className="w-4 h-4" />} 
                label="Add Certification" 
                onClick={() => setActiveModal('CERTIFICATIONS')}
              />
              <div className="h-px bg-forge-border my-6" />
              <div className="space-y-4">
                 <button 
                   onClick={onExport}
                   disabled={isExporting}
                   className={`w-full py-4 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl ${
                     isExporting 
                       ? 'bg-forge-nav text-forge-text-dim cursor-wait opacity-80' 
                       : 'bg-forge-orange text-black shadow-forge-orange/10 hover:scale-[1.02] active:scale-95'
                   }`}
                 >
                    {isExporting ? (
                      <>
                        <div className="w-3 h-3 border-2 border-forge-text-dim border-t-forge-orange rounded-full animate-spin" />
                        Forging PDF...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" /> Save & Download PDF
                      </>
                    )}
                 </button>

                 <AnimatePresence>
                    {isExporting && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-2 overflow-hidden"
                      >
                         <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                            <span className="text-forge-orange">{exportStatus}</span>
                            <span className="text-white">{exportProgress}%</span>
                         </div>
                         <div className="h-1 w-full bg-forge-border rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${exportProgress}%` }}
                              className="h-full bg-forge-orange shadow-[0_0_10px_#f27d26]"
                            />
                         </div>
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>
           </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-xl">
           <h4 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest mb-4">AI Assistant</h4>
           <p className="text-xs text-forge-text-muted leading-relaxed font-serif italic">
             "I've updated your tech stack based on your latest course completion. Would you like to re-word your 'Experience' section to highlight your new Go proficiency?"
           </p>
           <button className="mt-4 text-[10px] font-black text-forge-orange uppercase tracking-widest hover:underline">Apply AI Suggestion</button>
        </div>
      </aside>

      <main id="resume-editor-main" className="col-span-12 lg:col-span-8">
        <div 
          ref={resumeRef} 
          className="bg-white p-12 shadow-2xl min-h-[1000px] text-zinc-900 font-sans relative overflow-hidden"
        >
           {/* Visual Guide Borders */}
           <div className="absolute top-0 left-0 w-2 h-full bg-forge-orange" />
           
           <header className="mb-12 border-b-2 border-zinc-200 pb-8 flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-extrabold uppercase tracking-tighter text-black mb-2">{resumeData.personalInfo.fullName}</h1>
                <p className="text-forge-orange font-bold uppercase tracking-widest text-xs">{resumeData.personalInfo.headline}</p>
                <div className="flex flex-wrap gap-4 mt-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                   <span>{resumeData.personalInfo.location}</span>
                   <span>•</span>
                   <span>{resumeData.personalInfo.email}</span>
                   {resumeData.personalInfo.website && (
                     <>
                       <span>•</span>
                       <span>{resumeData.personalInfo.website}</span>
                     </>
                   )}
                   {resumeData.personalInfo.github && (
                     <>
                       <span>•</span>
                       <span>{resumeData.personalInfo.github}</span>
                     </>
                   )}
                </div>
              </div>
              
              {resumeData.personalInfo.profilePictureUrl && (
                <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-forge-orange shadow-lg shrink-0">
                  <img 
                    src={resumeData.personalInfo.profilePictureUrl} 
                    alt="Profile" 
                    className="w-full h-full object-cover" 
                    crossOrigin="anonymous"
                  />
                </div>
              )}
           </header>

           <section className="space-y-12">
              <ResumeSection title="Executive Summary">
                 <p className="text-sm leading-relaxed text-zinc-600 italic font-serif">
                    {resumeData.summary}
                 </p>
              </ResumeSection>

              <ResumeSection title="Technical Arsenal">
                 <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map(skill => (
                      <span key={skill} className="bg-zinc-100 px-3 py-1 text-[9px] font-black text-zinc-900 uppercase tracking-widest">{skill}</span>
                    ))}
                 </div>
              </ResumeSection>

              <ResumeSection title="Forge Experience">
                 <div className="space-y-8">
                    {resumeData.experience.map(exp => (
                      <ExperienceItem 
                        key={exp.id}
                        title={exp.role} 
                        org={exp.company} 
                        period={exp.period}
                        desc={exp.description}
                      />
                    ))}
                 </div>
              </ResumeSection>

              {resumeData.education.length > 0 && (
                <ResumeSection title="Education">
                   <div className="space-y-6">
                      {resumeData.education.map(edu => (
                        <div key={edu.id}>
                           <div className="flex justify-between items-start">
                              <h4 className="font-bold text-sm text-black">{edu.degree}</h4>
                              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{edu.period}</span>
                           </div>
                           <p className="text-[10px] font-black text-forge-text-dim uppercase tracking-widest">{edu.school}</p>
                        </div>
                      ))}
                   </div>
                </ResumeSection>
              )}
           </section>
        </div>
      </main>

      {/* Modals */}
      <AnimatePresence>
        {activeModal === 'PERSONAL' && (
          <ResumeModal title="Personal Information" onClose={() => setActiveModal(null)}>
            <div className="space-y-6">
              <div className="flex items-center gap-6 p-4 bg-black border border-forge-border rounded-xl">
                 <div className="w-20 h-20 bg-forge-nav rounded-lg flex items-center justify-center relative overflow-hidden border border-forge-border group">
                    {resumeData.personalInfo.profilePictureUrl ? (
                      <img src={resumeData.personalInfo.profilePictureUrl} className="w-full h-full object-cover" crossOrigin="anonymous" />
                    ) : (
                      <Camera className="w-6 h-6 text-forge-text-dim" />
                    )}
                    <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                       <Upload className="w-4 h-4 text-white" />
                       <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                 </div>
                 <div>
                    <h4 className="text-xs font-black text-white uppercase tracking-widest">Profile Identity</h4>
                    <p className="text-[10px] text-forge-text-dim mt-1">Upload a professional headshot. JPEG/PNG supported.</p>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Full Name" value={resumeData.personalInfo.fullName} onChange={v => updatePersonalInfo({ fullName: v })} />
                <Input label="Headline" value={resumeData.personalInfo.headline} onChange={v => updatePersonalInfo({ headline: v })} />
                <Input label="Email" value={resumeData.personalInfo.email} onChange={v => updatePersonalInfo({ email: v })} />
                <Input label="Phone" value={resumeData.personalInfo.phone} onChange={v => updatePersonalInfo({ phone: v })} />
                <Input label="Location" value={resumeData.personalInfo.location} onChange={v => updatePersonalInfo({ location: v })} />
                <Input label="GitHub" value={resumeData.personalInfo.github || ''} onChange={v => updatePersonalInfo({ github: v })} />
              </div>
            </div>
          </ResumeModal>
        )}

        {activeModal === 'SUMMARY' && (
          <ResumeModal title="Executive Summary" onClose={() => setActiveModal(null)}>
            <textarea 
              className="w-full bg-black border border-forge-border p-4 text-sm text-white font-serif italic h-40 focus:outline-none focus:border-forge-orange"
              value={resumeData.summary}
              onChange={e => updateSummary(e.target.value)}
            />
          </ResumeModal>
        )}

        {activeModal === 'SKILLS' && (
          <ResumeModal title="Technical Arsenal" onClose={() => setActiveModal(null)}>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, i) => (
                  <span key={i} className="flex items-center gap-2 bg-forge-orange/10 border border-forge-orange/20 px-3 py-1 text-[10px] font-black text-forge-orange uppercase tracking-widest">
                    {skill}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setResumeData(prev => ({ ...prev, skills: prev.skills.filter((_, idx) => idx !== i) }))} />
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Add skill (e.g. Terraform)"
                  className="flex-1 bg-black border border-forge-border px-4 py-2 text-xs text-white"
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      const val = e.currentTarget.value.trim();
                      if (val) {
                        setResumeData(prev => ({ ...prev, skills: [...prev.skills, val] }));
                        e.currentTarget.value = '';
                      }
                    }
                  }}
                />
              </div>
            </div>
          </ResumeModal>
        )}

        {activeModal === 'EXPERIENCE' && (
          <ResumeModal title="Work Forge" onClose={() => setActiveModal(null)}>
             <div className="space-y-8">
                {resumeData.experience.map((exp, i) => (
                   <div key={exp.id} className="p-4 border border-forge-border relative group">
                      <button 
                        onClick={() => setResumeData(prev => ({ ...prev, experience: prev.experience.filter((_, idx) => idx !== i) }))}
                        className="absolute top-2 right-2 text-forge-text-dim hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                         <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                         <Input label="Role" value={exp.role} onChange={v => {
                            const newExp = [...resumeData.experience];
                            newExp[i].role = v;
                            setResumeData(prev => ({ ...prev, experience: newExp }));
                         }} />
                         <Input label="Company" value={exp.company} onChange={v => {
                            const newExp = [...resumeData.experience];
                            newExp[i].company = v;
                            setResumeData(prev => ({ ...prev, experience: newExp }));
                         }} />
                         <Input label="Period" value={exp.period} onChange={v => {
                            const newExp = [...resumeData.experience];
                            newExp[i].period = v;
                            setResumeData(prev => ({ ...prev, experience: newExp }));
                         }} />
                         <Input label="Location" value={exp.location} onChange={v => {
                            const newExp = [...resumeData.experience];
                            newExp[i].location = v;
                            setResumeData(prev => ({ ...prev, experience: newExp }));
                         }} />
                      </div>
                      <div className="mt-4">
                         <label className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest block mb-2">Description</label>
                         <textarea 
                           className="w-full bg-black border border-forge-border p-3 text-xs text-white h-24 focus:outline-none focus:border-forge-orange"
                           value={exp.description}
                           onChange={e => {
                              const newExp = [...resumeData.experience];
                              newExp[i].description = e.target.value;
                              setResumeData(prev => ({ ...prev, experience: newExp }));
                           }}
                         />
                      </div>
                   </div>
                ))}
                
                <button 
                  onClick={() => setResumeData(prev => ({ 
                    ...prev, 
                    experience: [...prev.experience, {
                      id: `exp-${Date.now()}`,
                      role: 'New Role',
                      company: 'New Company',
                      location: 'Remote',
                      period: '2026 - Present',
                      description: 'Describe your achievements...'
                    }] 
                  }))}
                  className="w-full py-4 border-2 border-dashed border-forge-border text-forge-text-dim text-[10px] font-black uppercase tracking-widest hover:border-forge-orange hover:text-forge-orange transition-all"
                >
                   + Add New Position
                </button>
             </div>
          </ResumeModal>
        )}

        {activeModal === 'EDUCATION' && (
          <ResumeModal title="Academic Forge" onClose={() => setActiveModal(null)}>
             <div className="space-y-8">
                {resumeData.education.map((edu, i) => (
                   <div key={edu.id} className="p-4 border border-forge-border relative group">
                      <button 
                        onClick={() => setResumeData(prev => ({ ...prev, education: prev.education.filter((_, idx) => idx !== i) }))}
                        className="absolute top-2 right-2 text-forge-text-dim hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                         <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                         <Input label="Degree / Certificate" value={edu.degree} onChange={v => {
                            const newEdu = [...resumeData.education];
                            newEdu[i].degree = v;
                            setResumeData(prev => ({ ...prev, education: newEdu }));
                         }} />
                         <Input label="School / Institution" value={edu.school} onChange={v => {
                            const newEdu = [...resumeData.education];
                            newEdu[i].school = v;
                            setResumeData(prev => ({ ...prev, education: newEdu }));
                         }} />
                         <Input label="Period" value={edu.period} onChange={v => {
                            const newEdu = [...resumeData.education];
                            newEdu[i].period = v;
                            setResumeData(prev => ({ ...prev, education: newEdu }));
                         }} />
                      </div>
                   </div>
                ))}
                
                <button 
                  onClick={() => setResumeData(prev => ({ 
                    ...prev, 
                    education: [...prev.education, {
                      id: `edu-${Date.now()}`,
                      degree: 'Elite Certification',
                      school: 'SkillForge Academy',
                      period: '2026'
                    }] 
                  }))}
                  className="w-full py-4 border-2 border-dashed border-forge-border text-forge-text-dim text-[10px] font-black uppercase tracking-widest hover:border-forge-orange hover:text-forge-orange transition-all"
                >
                   + Add Academic Milestone
                </button>
             </div>
          </ResumeModal>
        )}

        {activeModal === 'CERTIFICATIONS' && (
          <ResumeModal title="Honors & Credentials" onClose={() => setActiveModal(null)}>
             <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {resumeData.certifications.map((cert, i) => (
                    <span key={i} className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                      {cert}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => setResumeData(prev => ({ ...prev, certifications: prev.certifications.filter((_, idx) => idx !== i) }))} />
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Add certification (e.g. AWS Cloud Practitioner)"
                    className="flex-1 bg-black border border-forge-border px-4 py-2 text-xs text-white"
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        const val = e.currentTarget.value.trim();
                        if (val) {
                          setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, val] }));
                          e.currentTarget.value = '';
                        }
                      }
                    }}
                  />
                </div>
             </div>
          </ResumeModal>
        )}

        {activeModal === 'PREVIEW' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-forge-nav border border-forge-border w-full max-w-5xl rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col h-[90vh]"
            >
               <div className="px-8 py-6 border-b border-forge-border flex justify-between items-center bg-forge-card">
                  <div className="flex items-center gap-4">
                     <FileUser className="w-6 h-6 text-forge-orange" />
                     <h3 className="text-xl font-black uppercase tracking-tighter text-white">Resume Forge Preview</h3>
                  </div>
                  <div className="flex items-center gap-4">
                     <button 
                       onClick={onExport}
                       disabled={isExporting}
                       className="bg-forge-orange text-black px-6 py-2.5 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
                     >
                        {isExporting ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Download className="w-4 h-4" />
                        )}
                        {isExporting ? (exportStatus || 'Forging...') : 'Download PDF'}
                     </button>
                     <button onClick={() => setActiveModal(null)} className="p-2 hover:bg-white/5 rounded-full text-white">
                        <X className="w-6 h-6" />
                     </button>
                  </div>
               </div>
               
               <div className="flex-1 overflow-y-auto p-12 bg-black/40 relative">
                 {isExporting && (
                   <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none">
                      <div className="bg-forge-nav border border-forge-border p-8 rounded-2xl flex flex-col items-center gap-6 shadow-2xl">
                         <Loader2 className="w-12 h-12 text-forge-orange animate-spin" />
                         <div className="flex flex-col items-center gap-2">
                            <span className="text-white font-black uppercase tracking-[0.2em] text-sm">{exportStatus}</span>
                            <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
                               <motion.div 
                                 initial={{ width: 0 }}
                                 animate={{ width: `${exportProgress}%` }}
                                 className="h-full bg-forge-orange shadow-[0_0_10px_#FF5722]"
                               />
                            </div>
                            <span className="text-forge-text-dim font-mono text-[10px]">{exportProgress}% FORGED</span>
                         </div>
                      </div>
                   </div>
                 )}
                  <div className="max-w-[210mm] mx-auto bg-white shadow-2xl relative">
                     {/* We replicate the resume view here or just use the existing logic */}
                     <div className="p-12 text-zinc-900 font-sans relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2 h-full bg-forge-orange" />
                        <header className="mb-12 border-b-2 border-zinc-200 pb-8 flex justify-between items-start text-left">
                          <div>
                            <h1 className="text-4xl font-extrabold uppercase tracking-tighter text-black mb-2">{resumeData.personalInfo.fullName}</h1>
                            <p className="text-forge-orange font-bold uppercase tracking-widest text-xs">{resumeData.personalInfo.headline}</p>
                            <div className="flex flex-wrap gap-4 mt-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                               <span>{resumeData.personalInfo.location}</span>
                               <span>•</span>
                               <span>{resumeData.personalInfo.email}</span>
                               <span>•</span>
                               <span>{resumeData.personalInfo.phone}</span>
                               {resumeData.personalInfo.website && (
                                 <>
                                   <span>•</span>
                                   <span>{resumeData.personalInfo.website}</span>
                                 </>
                               )}
                               {resumeData.personalInfo.github && (
                                 <>
                                   <span>•</span>
                                   <span>{resumeData.personalInfo.github}</span>
                                 </>
                               )}
                            </div>
                          </div>
                          {resumeData.personalInfo.profilePictureUrl && (
                            <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-forge-orange shadow-lg shrink-0">
                              <img src={resumeData.personalInfo.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" crossOrigin="anonymous" />
                            </div>
                          )}
                        </header>
                        <div className="space-y-12 text-left">
                          <ResumeSection title="Executive Summary">
                             <p className="text-sm leading-relaxed text-zinc-600 italic font-serif">{resumeData.summary}</p>
                          </ResumeSection>

                          <ResumeSection title="Technical Arsenal">
                             <div className="flex flex-wrap gap-2">
                                {resumeData.skills.map(skill => (
                                  <span key={skill} className="bg-zinc-100 px-3 py-1 text-[9px] font-black text-zinc-900 uppercase tracking-widest">{skill}</span>
                                ))}
                             </div>
                          </ResumeSection>

                          <ResumeSection title="Forge Experience">
                             <div className="space-y-8">
                                {resumeData.experience.map(exp => (
                                  <ExperienceItem key={exp.id} title={exp.role} org={exp.company} period={exp.period} desc={exp.description} />
                                ))}
                             </div>
                          </ResumeSection>

                          {resumeData.education.length > 0 && (
                            <ResumeSection title="Education">
                               <div className="space-y-6">
                                  {resumeData.education.map(edu => (
                                    <div key={edu.id}>
                                       <div className="flex justify-between items-start">
                                          <h4 className="font-bold text-sm text-black">{edu.degree}</h4>
                                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{edu.period}</span>
                                       </div>
                                       <p className="text-[10px] font-black text-forge-text-dim uppercase tracking-widest">{edu.school}</p>
                                    </div>
                                  ))}
                               </div>
                            </ResumeSection>
                          )}

                          {resumeData.certifications.length > 0 && (
                            <ResumeSection title="Milestones & Credentials">
                               <div className="flex flex-wrap gap-4">
                                  {resumeData.certifications.map(cert => (
                                    <div key={cert} className="flex items-center gap-2 text-[10px] font-bold text-zinc-700 uppercase tracking-widest group">
                                       <Award className="w-3 h-3 text-forge-orange" />
                                       {cert}
                                    </div>
                                  ))}
                               </div>
                            </ResumeSection>
                          )}
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

const ResumeModal: React.FC<{ title: string, onClose: () => void, children: React.ReactNode }> = ({ title, onClose, children }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
  >
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="bg-forge-card border border-forge-border w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
    >
      <div className="px-8 py-6 border-b border-forge-border flex justify-between items-center">
        <h3 className="text-lg font-black uppercase tracking-tighter text-white border-l-4 border-forge-orange pl-4">{title}</h3>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-forge-text-dim hover:text-white transition-all">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-8">
        {children}
        <div className="mt-10 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-forge-orange text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-forge-orange/10"
          >
            Finished Editing
          </button>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const Input: React.FC<{ label: string, value: string, onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <div className="space-y-2">
    <label className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest">{label}</label>
    <input 
      type="text" 
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-black border border-forge-border px-4 py-3 text-sm text-white focus:outline-none focus:border-forge-orange transition-all font-mono"
    />
  </div>
);

const PortfolioShowcase: React.FC = () => {
  return (
    <div className="col-span-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProjectCard 
          image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800"
          title="Neural SkillForge"
          category="AI Infrastructure"
          description="A distributed backend for training large language models on edge devices."
        />
        <ProjectCard 
          image="https://images.unsplash.com/photo-1551288049-bbda38a594a0?q=80&w=800"
          title="Data Forge"
          category="Visualization"
          description="Interactive real-time 3D data dashboard built with Three.js and D3."
        />
        <AddProjectCard />
      </div>
    </div>
  );
};

const ResumeSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4">
    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-black border-b border-zinc-200 pb-2">{title}</h3>
    {children}
  </div>
);

const ExperienceItem: React.FC<{ title: string, org: string, period: string, desc: string }> = ({ title, org, period, desc }) => (
  <div>
    <div className="flex justify-between items-start mb-2">
      <h4 className="font-bold text-sm text-black">{title}</h4>
      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{period}</span>
    </div>
    <p className="text-[10px] font-black text-forge-orange uppercase tracking-widest mb-2">{org}</p>
    <p className="text-[12px] text-zinc-600 leading-relaxed font-sans">{desc}</p>
  </div>
);

const ToolButton: React.FC<{ icon: React.ReactNode, label: string, onClick?: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between px-6 py-4 bg-white/[0.03] border border-white/5 text-forge-text-dim hover:text-white hover:bg-white/[0.08] transition-all group outline-none focus:border-white/20"
  >
     <div className="flex items-center gap-3">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
     </div>
     <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
  </button>
);

const ProjectCard: React.FC<{ image: string, title: string, category: string, description: string }> = ({ image, title, category, description }) => (
  <motion.div whileHover={{ y: -10 }} className="bg-forge-card border border-forge-border rounded-xl overflow-hidden group">
    <div className="h-48 relative overflow-hidden">
       <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all z-10" />
       <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" crossOrigin="anonymous" />
       <div className="absolute top-4 left-4 z-20">
          <span className="bg-forge-orange text-black px-3 py-1 text-[8px] font-black uppercase tracking-widest">{category}</span>
       </div>
    </div>
    <div className="p-8">
       <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tight">{title}</h3>
       <p className="text-forge-text-muted text-sm line-clamp-2 leading-relaxed mb-6 font-serif italic">{description}</p>
       <div className="flex justify-between items-center">
          <button className="text-[10px] font-black text-forge-orange uppercase tracking-widest flex items-center gap-2 hover:underline">
             <Edit className="w-3 h-3" /> Manage Case Study
          </button>
          <div className="flex gap-3">
             <ExternalLink className="w-4 h-4 text-forge-text-dim hover:text-white cursor-pointer" />
             <Trash2 className="w-4 h-4 text-forge-text-dim hover:text-red-500 cursor-pointer" />
          </div>
       </div>
    </div>
  </motion.div>
);

const AddProjectCard: React.FC = () => (
  <button className="border-2 border-dashed border-forge-border rounded-xl h-full min-h-[300px] flex flex-col items-center justify-center gap-4 text-forge-text-dim hover:border-forge-orange hover:text-forge-orange transition-all group">
     <div className="w-12 h-12 rounded-full border-2 border-dashed border-current flex items-center justify-center group-hover:scale-110 transition-transform">
        <Plus className="w-6 h-6" />
     </div>
     <span className="text-[10px] font-black uppercase tracking-widest">Forge New Project</span>
  </button>
);

function ChevronRight(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
