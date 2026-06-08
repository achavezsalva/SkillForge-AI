import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  Plus, 
  Video, 
  FileText, 
  HelpCircle, 
  ClipboardList, 
  Edit, 
  Trash2, 
  GripVertical,
  Save,
  X,
  Layers,
  FolderPlus
} from 'lucide-react';
import { Course, Lesson, CourseModule } from '../types';
import { courseService } from '../services/courseService';

interface CourseContentManagerProps {
  course: Course;
  onBack: () => void;
}

export const CourseContentManager: React.FC<CourseContentManagerProps> = ({ course, onBack }) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddingLesson, setIsAddingLesson] = useState(false);
  const [isAddingModule, setIsAddingModule] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [moduleTitle, setModuleTitle] = useState('');
  const [lessonFormData, setLessonFormData] = useState<Omit<Lesson, 'id' | 'courseId'>>({
    title: '',
    contentType: 'VIDEO',
    videoUrl: '',
    markdownContent: '',
    sortOrder: 0,
    moduleId: ''
  });

  const modules = course.modules || [];

  useEffect(() => {
    fetchLessons();
  }, [course.id]);

  const fetchLessons = async () => {
    setLoading(true);
    try {
      const fetched = await courseService.getLessons(course.id);
      setLessons(fetched.sort((a, b) => a.sortOrder - b.sortOrder));
    } catch (err) {
      console.error('Error fetching lessons', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLesson = async () => {
    if (!lessonFormData.title) return;
    try {
      await courseService.createLesson(course.id, {
        ...lessonFormData,
        sortOrder: lessons.length
      });
      setIsAddingLesson(false);
      setLessonFormData({
        title: '',
        contentType: 'VIDEO',
        videoUrl: '',
        markdownContent: '',
        sortOrder: 0,
        moduleId: ''
      });
      fetchLessons();
    } catch (err) {
      console.error('Error creating lesson', err);
    }
  };

  const handleAddModule = async () => {
    if (!moduleTitle) return;
    try {
      await courseService.addModule(course.id, {
        title: moduleTitle,
        sortOrder: modules.length
      });
      setModuleTitle('');
      setIsAddingModule(false);
      // We might need to refresh the course object or just let the parent handle it if it's passed as prop
      // For now, let's assume parent will refresh or we just alert user
      window.location.reload(); // Quick fix to refresh course data from Firestore if not reactive
    } catch (err) {
      console.error('Error adding module', err);
    }
  };

  const handleUpdateLesson = async () => {
    if (!editingLesson || !lessonFormData.title) return;
    try {
      await courseService.updateLesson(course.id, editingLesson.id, lessonFormData);
      setEditingLesson(null);
      setLessonFormData({
        title: '',
        contentType: 'VIDEO',
        videoUrl: '',
        markdownContent: '',
        sortOrder: 0
      });
      fetchLessons();
    } catch (err) {
      console.error('Error updating lesson', err);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!window.confirm('Delete this unit?')) return;
    try {
      await courseService.deleteLesson(course.id, lessonId);
      fetchLessons();
    } catch (err) {
      console.error('Error deleting lesson', err);
    }
  };

  const startEdit = (lesson: Lesson) => {
    setEditingLesson(lesson);
    setLessonFormData({
      title: lesson.title,
      contentType: lesson.contentType,
      videoUrl: lesson.videoUrl || '',
      markdownContent: lesson.markdownContent || '',
      sortOrder: lesson.sortOrder
    });
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-forge-text-dim hover:text-white transition-colors mb-8 group"
      >
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-[10px] font-black uppercase tracking-widest">Back to Console</span>
      </button>

      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">Curriculum Logic</h1>
          <p className="text-forge-text-dim italic">Architecting knowledge for: <span className="text-forge-cyan">{course.title}</span></p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAddingModule(true)}
            className="border border-forge-purple/30 text-forge-purple px-6 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-forge-purple/10 transition-all flex items-center gap-2"
          >
            <FolderPlus className="w-4 h-4" /> Add Module
          </button>
          <button 
            onClick={() => setIsAddingLesson(true)}
            className="bg-forge-cyan text-forge-bg px-6 py-2 text-[10px] font-black uppercase tracking-widest hover:neon-glow-cyan transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Active Unit
          </button>
        </div>
      </div>

      {isAddingModule && (
        <div className="glass-card border border-forge-purple/20 p-8 rounded-2xl mb-10 animate-in fade-in slide-in-from-top-4">
           <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">New Curriculum Module</h3>
           <div className="flex gap-4">
              <input 
                type="text"
                value={moduleTitle}
                onChange={e => setModuleTitle(e.target.value)}
                className="flex-1 bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-purple/50 outline-none transition-colors"
                placeholder="e.g. Module 1: Foundations"
              />
              <button 
                onClick={handleAddModule}
                className="bg-forge-purple text-white px-8 py-3 text-[10px] font-black uppercase tracking-widest"
              >
                Create Module
              </button>
              <button 
                onClick={() => setIsAddingModule(false)}
                className="px-4 py-3 text-[10px] font-bold uppercase text-forge-text-dim"
              >
                Cancel
              </button>
           </div>
        </div>
      )}

      {(isAddingLesson || editingLesson) && (
        <div className="glass-card border border-forge-cyan/20 p-8 rounded-2xl mb-10 animate-in fade-in slide-in-from-top-4 duration-500">
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">
            {editingLesson ? 'Edit Unit' : 'New Active Unit'}
          </h3>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Unit Title</label>
                <input 
                  type="text"
                  value={lessonFormData.title}
                  onChange={e => setLessonFormData({...lessonFormData, title: e.target.value})}
                  className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-cyan/50 outline-none transition-colors"
                  placeholder="e.g. Introduction to Quantum Circuits"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Assign to Module</label>
                <select 
                  value={lessonFormData.moduleId}
                  onChange={e => setLessonFormData({...lessonFormData, moduleId: e.target.value})}
                  className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-cyan/50 outline-none transition-colors appearance-none"
                >
                  <option value="">No Module (Flat List)</option>
                  {modules.map(m => (
                    <option key={m.id} value={m.id}>{m.title}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Content Type</label>
                <select 
                  value={lessonFormData.contentType}
                  onChange={e => setLessonFormData({...lessonFormData, contentType: e.target.value as any})}
                  className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-cyan/50 outline-none transition-colors appearance-none"
                >
                  <option value="VIDEO">Video Lecture</option>
                  <option value="TEXT">Technical Reading</option>
                  <option value="QUIZ">Skill Evaluation</option>
                  <option value="ASSIGNMENT">Practical Forge</option>
                </select>
              </div>
            </div>

            {lessonFormData.contentType === 'VIDEO' && (
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Video URL (YouTube/Vimeo)</label>
                <input 
                  type="text"
                  value={lessonFormData.videoUrl}
                  onChange={e => setLessonFormData({...lessonFormData, videoUrl: e.target.value})}
                  className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-cyan/50 outline-none transition-colors"
                  placeholder="https://..."
                />
              </div>
            )}

            {lessonFormData.contentType === 'TEXT' && (
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Knowledge Content (Markdown)</label>
                <textarea 
                  rows={10}
                  value={lessonFormData.markdownContent}
                  onChange={e => setLessonFormData({...lessonFormData, markdownContent: e.target.value})}
                  className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-cyan/50 outline-none transition-colors resize-none font-mono"
                  placeholder="# Enter technical documentation here..."
                />
              </div>
            )}

            <div className="flex justify-end gap-4 pt-4 border-t border-white/5">
              <button 
                onClick={() => {
                  setIsAddingLesson(false);
                  setEditingLesson(null);
                }}
                className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-forge-text-dim hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={editingLesson ? handleUpdateLesson : handleCreateLesson}
                className="bg-forge-cyan text-forge-bg px-8 py-2 text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> {editingLesson ? 'Deploy Changes' : 'Forging Unit'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="glass-card border border-white/5 rounded-2xl overflow-hidden">
        <div className="bg-white/[0.02] p-6 border-b border-white/5">
          <h3 className="text-[10px] font-black uppercase text-forge-text-dim tracking-[0.3em] flex items-center gap-2">
            <ClipboardList className="w-4 h-4" /> Active Pipeline 
            <span className="text-white ml-2">[{lessons.length} Units]</span>
          </h3>
        </div>

        <div className="divide-y divide-white/5">
          {loading ? (
            <div className="p-20 text-center text-forge-text-dim italic animate-pulse">Syncing pipeline data...</div>
          ) : lessons.length === 0 && modules.length === 0 ? (
            <div className="p-20 text-center">
              <p className="text-forge-text-dim mb-4 italic font-serif">"The void is where creation begins."</p>
              <button 
                onClick={() => setIsAddingLesson(true)}
                className="text-white border border-white/10 px-6 py-2 text-[10px] font-bold uppercase tracking-widest hover:border-forge-cyan transition-all rounded-lg"
              >
                Initialize First Unit
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {/* Modules Grouping */}
              {modules.sort((a, b) => a.sortOrder - b.sortOrder).map(module => {
                const moduleLessons = lessons.filter(l => l.moduleId === module.id);
                return (
                  <div key={module.id} className="relative">
                    <div className="bg-forge-purple/5 p-4 border-b border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Layers className="w-4 h-4 text-forge-purple" />
                        <h4 className="text-[10px] font-black uppercase text-white tracking-widest">{module.title}</h4>
                      </div>
                      <span className="text-[8px] font-bold text-forge-text-dim uppercase tracking-tighter">[{moduleLessons.length} UNITS]</span>
                    </div>
                    <div className="divide-y divide-white/5 bg-white/[0.01]">
                      {moduleLessons.map((lesson, idx) => (
                        <div key={lesson.id} className="p-5 pl-12 flex items-center justify-between group hover:bg-white/[0.02] transition-all">
                          <div className="flex items-center gap-4">
                            <div className="w-6 h-6 rounded bg-black/40 border border-white/5 flex items-center justify-center">
                              <span className="text-[8px] font-bold text-forge-text-dim">{idx + 1}</span>
                            </div>
                            <div className="p-1.5 bg-white/5 rounded">
                              {lesson.contentType === 'VIDEO' && <Video className="w-3.5 h-3.5 text-forge-cyan" />}
                              {lesson.contentType === 'TEXT' && <FileText className="w-3.5 h-3.5 text-forge-purple" />}
                              {lesson.contentType === 'QUIZ' && <HelpCircle className="w-3.5 h-3.5 text-forge-green" />}
                              {lesson.contentType === 'ASSIGNMENT' && <ClipboardList className="w-3.5 h-3.5 text-forge-orange" />}
                            </div>
                            <div>
                               <h5 className="text-xs font-bold text-white group-hover:text-forge-cyan transition-colors">{lesson.title}</h5>
                               <p className="text-[8px] uppercase font-black text-forge-text-dim tracking-widest">{lesson.contentType}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button onClick={() => startEdit(lesson)} className="p-2 text-forge-text-dim hover:text-white transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                             <button onClick={() => handleDeleteLesson(lesson.id)} className="p-2 text-forge-text-dim hover:text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Unassigned Lessons */}
              {lessons.filter(l => !l.moduleId || !modules.find(m => m.id === l.moduleId)).length > 0 && (
                <div>
                   <div className="bg-white/5 p-4 border-b border-white/5">
                      <h4 className="text-[10px] font-black uppercase text-forge-text-dim tracking-widest">Unassigned Units</h4>
                   </div>
                   <div className="divide-y divide-white/5">
                     {lessons.filter(l => !l.moduleId || !modules.find(m => m.id === l.moduleId)).map((lesson, idx) => (
                       <div key={lesson.id} className="p-5 pl-12 flex items-center justify-between group hover:bg-white/[0.02] transition-all">
                          <div className="flex items-center gap-4">
                            <div className="w-6 h-6 rounded bg-black/40 border border-white/5 flex items-center justify-center">
                              <span className="text-[8px] font-bold text-forge-text-dim">{idx + 1}</span>
                            </div>
                            <div className="p-1.5 bg-white/5 rounded">
                              {lesson.contentType === 'VIDEO' && <Video className="w-3.5 h-3.5 text-forge-cyan" />}
                              {lesson.contentType === 'TEXT' && <FileText className="w-3.5 h-3.5 text-forge-purple" />}
                              {lesson.contentType === 'QUIZ' && <HelpCircle className="w-3.5 h-3.5 text-forge-green" />}
                              {lesson.contentType === 'ASSIGNMENT' && <ClipboardList className="w-3.5 h-3.5 text-forge-orange" />}
                            </div>
                            <div>
                               <h5 className="text-xs font-bold text-white group-hover:text-forge-cyan transition-colors">{lesson.title}</h5>
                               <p className="text-[8px] uppercase font-black text-forge-text-dim tracking-widest">{lesson.contentType}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button onClick={() => startEdit(lesson)} className="p-2 text-forge-text-dim hover:text-white transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                             <button onClick={() => handleDeleteLesson(lesson.id)} className="p-2 text-forge-text-dim hover:text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                       </div>
                     ))}
                   </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
