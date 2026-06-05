import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle, Play, FileText, ChevronRight } from 'lucide-react';
import { Course, Lesson } from '../types';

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
  const activeLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];

  return (
    <div className="flex flex-col h-full bg-forge-bg overflow-hidden">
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
              <h1 className="text-4xl font-serif italic text-white mb-6">{activeLesson?.title}</h1>
              <div className="text-forge-text-muted leading-relaxed text-lg whitespace-pre-wrap">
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
            <p className="text-xs text-white font-medium">{lessons.length} Modules</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {lessons.map((lesson, idx) => (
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
                    <p className="text-[9px] uppercase font-bold text-forge-text-dim mb-1">Module {idx + 1}</p>
                    <p className={`text-xs font-semibold leading-tight ${activeLessonId === lesson.id ? 'text-forge-orange' : 'text-slate-300'}`}>
                      {lesson.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
