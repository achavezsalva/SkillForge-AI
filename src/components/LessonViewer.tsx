import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle, Play, FileText, ChevronRight, Sparkles, X } from 'lucide-react';
import { Course, Lesson } from '../types';
import { AITutorInteraction } from './AITutorInteraction';

interface LessonViewerProps {
  course: Course;
  lessons: Lesson[];
  activeLessonId: string;
  onLessonSelect: (lessonId: string) => void;
  onBack: () => void;
  onComplete: (lessonId: string) => void;
  completedLessonIds: string[];
}

export const LessonViewer: React.FC<LessonViewerProps> = ({ 
  course, 
  lessons, 
  activeLessonId, 
  onLessonSelect, 
  onBack,
  onComplete,
  completedLessonIds
}) => {
  const [isAITutorOpen, setIsAITutorOpen] = useState(false);
  const activeLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];

  return (
    <div className="flex flex-col h-full bg-forge-bg overflow-hidden relative">
      {/* Header */}
      <div className="h-16 border-b border-forge-border flex items-center px-6 justify-between shrink-0 bg-forge-nav">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-forge-border rounded-lg transition-colors text-white">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-forge-orange tracking-widest">{course.title}</span>
            <span className="text-sm font-semibold text-white">{activeLesson?.title}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsAITutorOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded bg-forge-orange/10 text-forge-orange border border-forge-orange/20 text-xs font-bold uppercase hover:bg-forge-orange/20 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            AI Mentor
          </button>
          <button 
            onClick={() => onComplete(activeLessonId)}
            className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-bold uppercase transition-all ${
              completedLessonIds.includes(activeLessonId)
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                : 'bg-white text-black hover:bg-white/90'
            }`}
          >
            {completedLessonIds.includes(activeLessonId) ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Completed
              </>
            ) : 'Mark as Complete'}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Lesson Content */}
        <div className="flex-1 overflow-y-auto p-10 bg-forge-bg">
          <div className="max-w-4xl mx-auto">
            {activeLesson?.contentType === 'VIDEO' && (
              <div className="aspect-video bg-black rounded-xl border border-forge-border mb-10 flex items-center justify-center group cursor-pointer relative overflow-hidden">
                <div className="absolute inset-0 bg-forge-orange/5 group-hover:bg-forge-orange/10 transition-colors" />
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white scale-100 group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-current" />
                </div>
                <div className="absolute bottom-6 left-6 text-[10px] uppercase font-bold text-white tracking-widest opacity-60">
                  Video Lesson • 12:40
                </div>
              </div>
            )}

            <div className="prose prose-invert max-w-none">
              <h1 className="text-4xl font-black text-white mb-8 tracking-tighter uppercase">{activeLesson?.title}</h1>
              <div className="text-forge-text-muted leading-relaxed text-lg whitespace-pre-wrap text-justify break-words">
                {activeLesson?.markdownContent || 'No content available for this lesson.'}
              </div>
            </div>

            <div className="mt-20 pt-10 border-t border-forge-border flex justify-between">
              <button className="text-forge-text-dim hover:text-white transition-colors text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                Previous Lesson
              </button>
              <button className="text-forge-orange hover:gap-3 transition-all text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                Next Lesson <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Lesson Sidebar */}
        <div className="w-80 border-l border-forge-border bg-forge-nav/30 flex flex-col shrink-0">
          <div className="p-6 border-b border-forge-border">
            <h3 className="text-[10px] uppercase font-bold text-forge-text-dim tracking-[0.2em] mb-1">Course Curriculum</h3>
            <p className="text-xs text-white font-medium">
              {course.modules?.length || 1} {course.modules?.length === 1 ? 'Module' : 'Modules'} • {lessons.length} Units
            </p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {course.modules && course.modules.length > 0 ? (
              course.modules.sort((a, b) => a.sortOrder - b.sortOrder).map((module, mIdx) => {
                const moduleLessons = lessons.filter(l => l.moduleId === module.id);
                return (
                  <div key={module.id} className="border-b border-forge-border/50">
                    <div className="bg-forge-border/5 px-6 py-3 flex items-center justify-between">
                       <span className="text-[9px] font-black uppercase text-forge-text-dim tracking-widest">
                         Module {mIdx + 1}: {module.title}
                       </span>
                    </div>
                    <div className="divide-y divide-forge-border/20">
                      {moduleLessons.map((lesson, lIdx) => {
                        const isSandbox = lesson.title.toLowerCase().includes('sandbox') || lesson.title.toLowerCase().includes('lab');
                        return (
                          <div 
                            key={lesson.id}
                            onClick={() => onLessonSelect(lesson.id)}
                            className={`p-5 pl-8 cursor-pointer transition-all hover:bg-forge-border/20 group ${
                              activeLessonId === lesson.id ? 'bg-forge-border/30 border-l-2 border-l-forge-orange' : ''
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`mt-0.5 ${completedLessonIds.includes(lesson.id) ? 'text-emerald-500' : 'text-forge-text-dim'}`}>
                                {completedLessonIds.includes(lesson.id) ? (
                                  <CheckCircle className="w-4 h-4" />
                                ) : (
                                  lesson.contentType === 'VIDEO' ? <Play className="w-4 h-4" /> : <FileText className="w-4 h-4" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                   <p className={`text-xs font-semibold leading-tight break-words ${activeLessonId === lesson.id ? 'text-forge-orange' : 'text-slate-300'}`}>
                                     {lesson.title}
                                   </p>
                                   {isSandbox && (
                                     <span className="text-[8px] bg-forge-purple/20 text-forge-purple px-1.5 py-0.5 rounded border border-forge-purple/30 font-black uppercase tracking-tighter">Sandbox</span>
                                   )}
                                </div>
                                <p className="text-[8px] uppercase font-bold text-forge-text-dim">{lesson.contentType}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            ) : (
              lessons.map((lesson, idx) => (
                <div 
                  key={lesson.id}
                  onClick={() => onLessonSelect(lesson.id)}
                  className={`p-5 border-b border-forge-border/50 cursor-pointer transition-all hover:bg-forge-border/20 group ${
                    activeLessonId === lesson.id ? 'bg-forge-border/30 border-l-2 border-l-forge-orange' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`mt-0.5 ${completedLessonIds.includes(lesson.id) ? 'text-emerald-500' : 'text-forge-text-dim'}`}>
                      {completedLessonIds.includes(lesson.id) ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        lesson.contentType === 'VIDEO' ? <Play className="w-4 h-4" /> : <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-[9px] uppercase font-bold text-forge-text-dim mb-1">Unit {idx + 1}</p>
                      <p className={`text-xs font-semibold leading-tight break-words ${activeLessonId === lesson.id ? 'text-forge-orange' : 'text-slate-300'}`}>
                        {lesson.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* AI Tutor Slide-over */}
      <AnimatePresence>
        {isAITutorOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAITutorOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-full max-w-2xl bg-forge-bg border-l border-forge-border z-50 flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="p-4 border-b border-forge-border flex justify-between items-center bg-forge-nav">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-forge-orange" />
                  <span className="text-sm font-bold text-white uppercase tracking-widest">Forge Intelligence Assistant</span>
                </div>
                <button 
                  onClick={() => setIsAITutorOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg text-forge-text-dim hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-hidden p-6">
                <AITutorInteraction courseContext={`${course.title} - ${activeLesson?.title}`} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
