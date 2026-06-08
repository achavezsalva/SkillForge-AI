import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, Image as ImageIcon, Loader2, Plus, Trash2 } from 'lucide-react';
import { Course, Category, CourseCustomField } from '../types';
import { categoryService } from '../services/categoryService';
import { useFirebase } from '../contexts/FirebaseContext';

interface CourseFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (courseData: any) => void;
  initialData?: Course | null;
}

export const CourseFormModal: React.FC<CourseFormModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit,
  initialData 
}) => {
  const { userProfile } = useFirebase();
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    whatYouWillLearn: '',
    whoThisCourseIsFor: '',
    courseOutcome: '',
    instructor: '',
    category: '',
    price: 0,
    thumbnailUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop',
    isPublished: true,
    customFields: [] as CourseCustomField[]
  });

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
          whatYouWillLearn: initialData.whatYouWillLearn || '',
          whoThisCourseIsFor: initialData.whoThisCourseIsFor || '',
          courseOutcome: initialData.courseOutcome || '',
          instructor: initialData.instructorId || '', // instructorId is used differently in Course type, but for UI we might want names
          category: initialData.category || '',
          price: initialData.price || 0,
          thumbnailUrl: initialData.thumbnailUrl || '',
          isPublished: initialData.isPublished ?? true,
          customFields: initialData.customFields || []
        });
      } else if (userProfile) {
        setFormData(prev => ({ 
          ...prev, 
          instructor: userProfile.fullName,
          title: '',
          description: '',
          whatYouWillLearn: '',
          whoThisCourseIsFor: '',
          courseOutcome: '',
          price: 0,
          customFields: []
        }));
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
      whatYouWillLearn: '',
      whoThisCourseIsFor: '',
      courseOutcome: '',
      instructor: userProfile?.fullName || '',
      category: 'E-Commerce',
      price: 0,
      thumbnailUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop',
      isPublished: true,
      customFields: []
    });
  };

  const addCustomField = () => {
    setFormData(prev => ({
      ...prev,
      customFields: [...prev.customFields, { name: '', value: '' }]
    }));
  };

  const updateCustomField = (index: number, field: Partial<CourseCustomField>) => {
    setFormData(prev => ({
      ...prev,
      customFields: prev.customFields.map((f, i) => i === index ? { ...f, ...field } : f)
    }));
  };

  const removeCustomField = (index: number) => {
    setFormData(prev => ({
      ...prev,
      customFields: prev.customFields.filter((_, i) => i !== index)
    }));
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
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">
                {initialData ? 'Re-Forge Course' : 'Forge New Course'}
              </h2>
              <button onClick={handleClose} className="p-2 hover:bg-forge-border transition-colors">
                <X className="w-5 h-5 text-forge-text-dim" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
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

              <div className="space-y-4 pt-4 border-t border-forge-border/30">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Course Description</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="Brief overview of the course content."
                    className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors resize-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">What You Will Learn</label>
                    <span className="text-[8px] text-forge-orange tracking-widest uppercase">One item per line for bullets</span>
                  </div>
                  <textarea 
                    required
                    rows={3}
                    value={formData.whatYouWillLearn}
                    onChange={e => setFormData({...formData, whatYouWillLearn: e.target.value})}
                    placeholder="Enter each skill on a new line..."
                    className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Who This Course Is For</label>
                    <span className="text-[8px] text-forge-orange tracking-widest uppercase">One group per line for bullets</span>
                  </div>
                  <textarea 
                    required
                    rows={3}
                    value={formData.whoThisCourseIsFor}
                    onChange={e => setFormData({...formData, whoThisCourseIsFor: e.target.value})}
                    placeholder="Enter each audience group on a new line..."
                    className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Course Outcome</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.courseOutcome}
                    onChange={e => setFormData({...formData, courseOutcome: e.target.value})}
                    placeholder="What can students achieve after completion?"
                    className="w-full bg-black/40 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors resize-none"
                  />
                </div>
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

              {/* Custom Fields Section */}
              <div className="space-y-4 pt-6 border-t border-forge-border/30">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest">Additional Fields</label>
                  <button 
                    type="button"
                    onClick={addCustomField}
                    className="text-[9px] uppercase font-bold text-forge-cyan hover:text-white transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Add Custom Field
                  </button>
                </div>
                
                {formData.customFields.length > 0 ? (
                  <div className="space-y-3">
                    {formData.customFields.map((field, index) => (
                      <div key={index} className="flex gap-3 group">
                        <div className="flex-1">
                          <input 
                            type="text" 
                            placeholder="Field Name"
                            value={field.name}
                            onChange={(e) => updateCustomField(index, { name: e.target.value })}
                            className="w-full bg-black/40 border border-forge-border px-3 py-2 text-[10px] text-white focus:border-forge-orange/50 outline-none transition-colors"
                          />
                        </div>
                        <div className="flex-[2]">
                          <input 
                            type="text" 
                            placeholder="Field Value"
                            value={field.value}
                            onChange={(e) => updateCustomField(index, { value: e.target.value })}
                            className="w-full bg-black/40 border border-forge-border px-3 py-2 text-[10px] text-white focus:border-forge-orange/50 outline-none transition-colors"
                          />
                        </div>
                        <button 
                          type="button"
                          onClick={() => removeCustomField(index)}
                          className="p-2 text-forge-text-dim hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[9px] text-forge-text-dim italic">No custom fields defined. Add them for metadata like duration, level, or credentials.</p>
                )}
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
