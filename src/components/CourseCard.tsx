import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Users, Clock, ArrowUpRight } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onEnroll }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-forge-card border border-forge-border p-6 flex flex-col group hover:border-forge-orange/30 transition-all"
    >
      <div 
        onClick={() => onEnroll?.(course.id)}
        className="aspect-video bg-[#111] mb-6 overflow-hidden relative border border-forge-border cursor-pointer rounded-xl"
      >
        {course.thumbnailUrl ? (
          <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-20">
             <BookOpen className="w-12 h-12" />
          </div>
        )}
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-forge-orange/10 px-2 py-1 rounded text-[8px] uppercase font-bold text-forge-orange border border-forge-orange/20 tracking-widest text-nowrap">
            {course.category}
          </span>
          <span className="text-[8px] text-forge-text-dim uppercase font-bold tracking-widest">SkillForge Certified</span>
        </div>
        <h3 className="text-xl font-black text-white mb-2 group-hover:text-forge-orange transition-colors uppercase tracking-tighter">
          {course.title}
        </h3>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-forge-border">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-[10px] text-forge-text-dim uppercase font-bold">
            <Clock className="w-3 h-3" />
            12 Hours
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-forge-text-dim uppercase font-bold">
            <Users className="w-3 h-3" />
            {course.enrollmentCount} Ready
          </div>
        </div>
        <button 
          onClick={() => onEnroll?.(course.id)}
          className="text-white hover:text-forge-orange transition-colors"
        >
          <ArrowUpRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};
