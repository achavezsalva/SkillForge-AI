import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Plus, BookOpen, Users, Clock, Edit, Trash2, Send } from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import { courseService } from '../services/courseService';
import { Course } from '../types';
import { CourseFormModal } from './CourseFormModal';

export const InstructorDashboard: React.FC = () => {
  const { user } = useFirebase();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      if (!user) return;
      try {
        const fetched = await courseService.getInstructorCourses(user.uid);
        setCourses(fetched);
      } catch (err) {
        console.error('Error fetching instructor courses', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [user]);

  const handleCreateCourse = async (courseData: any) => {
    if (!user) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const courseId = await courseService.createCourse({
        ...courseData,
        instructorId: user.uid,
        enrollmentCount: 0,
        isPublished: true
      });
      
      if (!courseId) {
        throw new Error('Failed to create course. Please check all fields.');
      }

      const updated = await courseService.getInstructorCourses(user.uid);
      setCourses(updated);
      setIsFormOpen(false);
    } catch (err: any) {
      console.error('Error creating course', err);
      setError(err.message || 'Operation failed. System refusal detected.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-5 h-5 text-forge-cyan" />
            <h2 className="text-[10px] uppercase font-black text-forge-cyan tracking-[0.3em]">Knowledge Architecture Console</h2>
          </div>
          <h1 className="text-5xl font-display font-bold text-white tracking-tighter uppercase">
            Forge <span className="text-forge-cyan">Master</span>
          </h1>
          <p className="text-forge-text-dim mt-2">Oversee intellectual property, apprentice progression, and curriculum logic.</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          {error && <div className="text-[10px] font-bold text-red-500 uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded border border-red-500/20">{error}</div>}
          <button 
            onClick={() => setIsFormOpen(true)}
            className="bg-forge-cyan text-forge-bg px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:neon-glow-cyan transition-all shadow-xl shadow-forge-cyan/10 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Forge New Course
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <aside className="col-span-12 lg:col-span-3 space-y-6">
           <div className="glass-card border border-white/5 p-8 rounded-2xl">
              <h4 className="text-[10px] uppercase font-black text-forge-cyan tracking-widest mb-6">Tutor Metrics</h4>
              <div className="space-y-4">
                 <MetricRow icon={<Users className="w-4 h-4" />} label="Total Apprentices" value="1,240" />
                 <MetricRow icon={<Clock className="w-4 h-4" />} label="Watch Time" value="14k min" />
                 <MetricRow icon={<BookOpen className="w-4 h-4" />} label="Avg Rating" value="4.9/5" />
              </div>
           </div>

           <div className="bg-[#111] border border-white/5 p-8 rounded-2xl">
              <h4 className="text-white font-bold text-sm mb-4">Payout Balance</h4>
              <p className="text-3xl font-mono text-forge-green mb-2">₱45,600.00</p>
              <p className="text-[10px] text-forge-text-dim uppercase font-bold tracking-widest mb-6 italic">Next withdrawal: 15 June</p>
              <button className="w-full bg-white/5 border border-white/10 text-white py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all rounded-xl">Withdraw Funds</button>
           </div>
        </aside>

        <section className="col-span-12 lg:col-span-9">
           <div className="glass-card border border-white/5 rounded-2xl">
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                 <h3 className="text-white font-bold uppercase tracking-widest flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-forge-cyan" /> Your Courses
                 </h3>
                 <span className="text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">{courses.length} active units</span>
              </div>
              
              <div className="divide-y divide-white/5">
                 {loading ? (
                    <div className="p-20 text-center text-forge-text-dim italic">Scanning the archives...</div>
                 ) : courses.length === 0 ? (
                    <div className="p-20 text-center">
                       <p className="text-forge-text-dim mb-6">You haven't forged any courses yet.</p>
                       <button 
                         onClick={() => setIsFormOpen(true)}
                         className="text-white border border-white/10 px-6 py-2 text-[10px] font-bold uppercase tracking-widest hover:border-forge-cyan transition-all rounded-lg"
                       >
                         Start Forging
                       </button>
                    </div>
                 ) : (
                    courses.map(course => (
                       <InstructorCourseRow key={course.id} course={course} />
                    ))
                 )}
              </div>
           </div>
        </section>
      </div>

      <CourseFormModal 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleCreateCourse} 
      />
    </div>
  );
};

const MetricRow: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => {
  return (
    <div className="flex justify-between items-center py-2 border-b border-forge-border/30">
       <div className="flex items-center gap-3 text-forge-text-dim">
          {icon}
          <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
       </div>
       <span className="text-sm font-mono text-white">{value}</span>
    </div>
  );
};

const InstructorCourseRow: React.FC<{ course: Course }> = ({ course }) => {
   return (
    <div className="p-6 flex items-center justify-between group hover:bg-white/[0.02] transition-all">
       <div className="flex items-center gap-6">
          <div className="w-16 h-10 bg-black border border-white/10 overflow-hidden rounded-lg">
             <img src={course.thumbnailUrl || 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=100'} alt="" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all shadow-lg" />
          </div>
          <div>
             <h4 className="text-sm font-bold text-white group-hover:text-forge-cyan transition-colors">{course.title}</h4>
             <div className="flex items-center gap-4 mt-1 text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">
                <span>{course.category}</span>
                <span>•</span>
                <span className="text-forge-green">₱{course.price || 0}</span>
                <span>•</span>
                <span>{course.enrollmentCount} Apprentices</span>
             </div>
          </div>
       </div>
       <div className="flex items-center gap-4">
          <button className="p-2 text-forge-text-dim hover:text-white transition-colors">
             <Edit className="w-4 h-4 text-forge-cyan/60" />
          </button>
          <button className="p-2 text-forge-text-dim hover:text-white transition-colors">
             <Trash2 className="w-4 h-4 text-red-500/60" />
          </button>
          <div className="h-6 w-[1px] bg-white/5 mx-2"></div>
          <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 text-[10px] font-bold text-white uppercase tracking-widest hover:border-forge-cyan hover:text-forge-cyan transition-all rounded-lg">
             <Send className="w-3 h-3" /> Manage Content
          </button>
       </div>
    </div>
  );
};
