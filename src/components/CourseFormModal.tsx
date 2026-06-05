import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Course, Category } from '../types';
import { categoryService } from '../services/categoryService';
import { useFirebase } from '../contexts/FirebaseContext';

interface CourseFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (courseData: Omit<Course, 'id' | 'createdAt' | 'enrollmentCount' | 'rating'>) => void;
}

export const CourseFormModal: React.FC<CourseFormModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const { userProfile } = useFirebase();
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    category: '',
    price: 0,
    thumbnailUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop',
    isPublished: true
  });

  useEffect(() => {
    if (isOpen) {
      if (userProfile && !formData.instructor) {
        setFormData(prev => ({ ...prev, instructor: userProfile.fullName }));
      }
      const fetchCategories = async () => {
        setLoadingCategories(true);
        try {
          const fetched = await categoryService.getAllCategories();
          setCategories(fetched);
          if (fetched.length > 0 && !formData.category) {
            setFormData(prev => ({ ...prev, category: fetched[0].name }));
          }
        } catch (error) {
          console.error('Error fetching categories:', error);
        } finally {
          setLoadingCategories(false);
        }
      };
      fetchCategories();
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsCustomCategory(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      instructor: userProfile?.fullName || formData.instructor
    };
    onSubmit(finalData);
    handleClose();
    setFormData({
      title: '',
      description: '',
      instructor: userProfile?.fullName || '',
      category: 'E-Commerce',
      price: 0,
      thumbnailUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop',
      isPublished: true
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-forge-bg border border-forge-border overflow-hidden"
          >
            <div className="p-8 border-b border-forge-border flex justify-between items-center bg-[#111]">
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">Forge New Course</h2>
              <button onClick={handleClose} className="p-2 hover:bg-forge-border transition-colors">
                <X className="w-5 h-5 text-forge-text-dim" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Course Title</label>
                  <input 
                    required
                    type="text" 
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    placeholder="e.g. Mastering Technical SEO"
                    className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Category</label>
                    <button 
                      type="button"
                      onClick={() => setIsCustomCategory(!isCustomCategory)}
                      className="text-[9px] uppercase font-bold text-forge-orange hover:text-white transition-colors"
                    >
                      {isCustomCategory ? 'Use Presets' : 'Add Custom'}
                    </button>
                  </div>
                  {isCustomCategory ? (
                    <input 
                      required
                      type="text" 
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      placeholder="e.g. Technical SEO"
                      className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                    />
                  ) : (
                    <div className="relative">
                      <select 
                        required
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                        className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors appearance-none"
                      >
                        {loadingCategories ? (
                          <option>Loading categories...</option>
                        ) : categories.length === 0 ? (
                          <option>No categories found</option>
                        ) : (
                          categories.map(cat => (
                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                          ))
                        )}
                      </select>
                      {loadingCategories && (
                        <Loader2 className="w-3 h-3 animate-spin absolute right-10 top-1/2 -translate-y-1/2 text-forge-orange" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Price (PHP)</label>
                  <input 
                    required
                    type="number" 
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
                    placeholder="0.00"
                    className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2 opacity-60">
                  <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Instructor (Automatic)</label>
                  <div className="w-full bg-black/20 border border-forge-border px-4 py-3 text-sm text-forge-text-dim italic">
                    {userProfile?.fullName || 'Detecting Identity...'}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Description</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="What will students learn in this course?"
                  className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Thumbnail URL</label>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <input 
                      type="text" 
                      value={formData.thumbnailUrl}
                      onChange={e => setFormData({...formData, thumbnailUrl: e.target.value})}
                      className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                    />
                  </div>
                  <div className="w-24 h-[46px] border border-forge-border bg-black flex items-center justify-center overflow-hidden">
                    {formData.thumbnailUrl ? (
                      <img src={formData.thumbnailUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-forge-text-dim" />
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-6 flex justify-end gap-4">
                <button 
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-forge-text-dim hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-forge-orange text-black px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Save className="w-4 h-4" /> Save Course
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
