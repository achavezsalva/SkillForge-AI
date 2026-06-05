import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Star, Trophy, Sparkles } from 'lucide-react';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Enrollment, UserProfile } from '../types';
import confetti from 'canvas-confetti';

interface StreakCounterProps {
  userId: string;
  userProfile: UserProfile | null;
}

export const StreakCounter: React.FC<StreakCounterProps> = ({ userId, userProfile }) => {
  const [streak, setStreak] = useState(userProfile?.learningStreak || 0);
  const [showMilestone, setShowMilestone] = useState(false);
  const [milestoneType, setMilestoneType] = useState<number | null>(null);

  const triggerCelebration = (days: number) => {
    setMilestoneType(days);
    setShowMilestone(true);
    
    // Confetti burst
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    setTimeout(() => setShowMilestone(false), 5000);
  };

  useEffect(() => {
    const calculateStreak = async () => {
      if (!userId) return;

      try {
        // Fetch all enrollments for this user
        const enrollmentsRef = collection(db, 'enrollments');
        const q = query(enrollmentsRef, where('userId', '==', userId));
        const snapshot = await getDocs(q);
        
        const enrollments = snapshot.docs.map(d => d.data() as Enrollment);
        
        if (enrollments.length === 0) return;

        // Get the most recent 'lastAccessedAt'
        const lastActivityDates = enrollments
          .filter(e => e.lastAccessedAt)
          .map(e => new Date(e.lastAccessedAt).toDateString());
        
        if (lastActivityDates.length === 0) return;

        // Remove duplicates and sort descending
        const uniqueDates = Array.from(new Set(lastActivityDates))
          .map(d => new Date(d))
          .sort((a, b) => b.getTime() - a.getTime());

        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        let currentStreak = 0;
        
        // If the most recent activity is today or yesterday, we have a potentially active streak
        const latestActivity = uniqueDates[0].toDateString();
        const isActive = latestActivity === today || latestActivity === yesterday;

        if (!isActive) {
          // Streak broken
          if (userProfile?.learningStreak !== 0) {
            await updateDoc(doc(db, 'users', userId), { learningStreak: 0 });
            setStreak(0);
          }
          return;
        }

        // Calculate consecutive days
        currentStreak = 1;
        for (let i = 0; i < uniqueDates.length - 1; i++) {
          const d1 = uniqueDates[i];
          const d2 = uniqueDates[i+1];
          const diffInMs = d1.getTime() - d2.getTime();
          const diffInDays = Math.round(diffInMs / 86400000);
          
          if (diffInDays === 1) {
            currentStreak++;
          } else {
            break;
          }
        }

        // Detect Milestone Reach
        const milestones = [7, 30, 100];
        if (currentStreak > (streak || 0) && milestones.includes(currentStreak)) {
           triggerCelebration(currentStreak);
        }

        if (currentStreak !== userProfile?.learningStreak) {
          await updateDoc(doc(db, 'users', userId), { 
            learningStreak: currentStreak,
            lastActivityAt: new Date().toISOString()
          });
          setStreak(currentStreak);
        }
      } catch (error) {
        console.error('Error calculating streak:', error);
      }
    };

    calculateStreak();
  }, [userId, userProfile?.learningStreak, streak]);

  return (
    <div className="relative">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex items-center gap-2 bg-forge-orange/10 border border-forge-orange/30 px-4 py-1.5 rounded-full cursor-default"
      >
        <div className="relative">
          <Flame className={`w-4 h-4 ${streak > 0 ? 'text-forge-orange fill-forge-orange' : 'text-forge-text-dim'}`} />
          {streak > 0 && (
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-forge-orange blur-lg -z-10"
            />
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-white leading-none">
            {streak} DAY STREAK
          </span>
          <span className="text-[8px] text-forge-orange font-bold uppercase tracking-widest text-center">
            {streak >= 100 ? 'LEGEND' : streak >= 30 ? 'Elite' : streak >= 7 ? 'Pro' : 'Starter'}
          </span>
        </div>
        {streak >= 5 && <Trophy className="w-3 h-3 text-forge-orange ml-1" />}
      </motion.div>

      <AnimatePresence>
        {showMilestone && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="absolute top-12 right-0 bg-forge-card border border-forge-orange p-6 rounded-lg shadow-2xl z-[100] w-64 text-center"
          >
             <div className="bg-forge-orange/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 border border-forge-orange/50">
                <Sparkles className="w-6 h-6 text-forge-orange" />
             </div>
             <h3 className="text-white font-black uppercase tracking-tighter text-xl mb-1">Milestone Reached!</h3>
             <p className="text-forge-text-dim text-[10px] uppercase font-bold tracking-[0.2em] mb-4">
               {milestoneType} DAY STREAK
             </p>
             <p className="text-xs text-forge-text-muted italic">
               "Your dedication to the Forge is unmatched. Keep building your future."
             </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

