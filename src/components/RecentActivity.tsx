import React, { useEffect, useState } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  limit, 
  onSnapshot 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { PlatformActivity, Course, UserProfile } from '../types';
import { 
  UserPlus, 
  Zap, 
  ArrowRight,
  Clock 
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface RecentActivityProps {
  courses: Course[];
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ courses }) => {
  const [activities, setActivities] = useState<PlatformActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to latest enrollments
    const enrollmentsQuery = query(
      collection(db, 'enrollments'),
      orderBy('enrolledAt', 'desc'),
      limit(10)
    );

    // Listen to latest signups
    const usersQuery = query(
      collection(db, 'users'),
      orderBy('createdAt', 'desc'),
      limit(10)
    );

    let enrollments: PlatformActivity[] = [];
    let users: PlatformActivity[] = [];

    const unsubscribeEnrollments = onSnapshot(enrollmentsQuery, (snapshot) => {
      enrollments = snapshot.docs.map(doc => {
        const data = doc.data();
        const course = courses.find(c => c.id === data.courseId);
        return {
          id: doc.id,
          type: 'ENROLLMENT',
          timestamp: data.enrolledAt,
          userId: data.userId,
          title: 'Course Enrollment',
          description: `New student enrolled in ${course?.title || 'a specialized track'}`,
          metadata: { courseId: data.courseId }
        } as PlatformActivity;
      });
      combineActivities(enrollments, users);
    }, (error) => {
      console.error("Enrollments Snapshot Error:", error);
    });

    const unsubscribeUsers = onSnapshot(usersQuery, (snapshot) => {
      users = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          type: 'SIGNUP',
          timestamp: data.createdAt,
          userId: doc.id,
          title: 'Account Creation',
          description: `User ${data.fullName || data.email || 'Anonymous'} joined the platform`,
        } as PlatformActivity;
      });
      combineActivities(enrollments, users);
    }, (error) => {
      console.error("Users Snapshot Error:", error);
    });

    const combineActivities = (e: PlatformActivity[], u: PlatformActivity[]) => {
      const combined = [...e, ...u]
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, 10);
      setActivities(combined);
      setLoading(false);
    };

    return () => {
      unsubscribeEnrollments();
      unsubscribeUsers();
    };
  }, [courses]);

  if (loading) {
    return (
      <div className="glass-card border border-white/5 p-12 text-center animate-pulse rounded-3xl">
        <p className="text-[10px] uppercase font-black text-forge-cyan tracking-[0.6em] italic animate-pulse">Syncing Pulse Track...</p>
      </div>
    );
  }

  return (
    <div className="glass-card border border-white/5 overflow-hidden rounded-3xl relative">
      <div className="absolute inset-0 cyber-grid opacity-[0.05] pointer-events-none" />
      
      <div className="p-8 border-b border-white/5 glass-header flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-forge-orange-soft rounded-lg">
            <Zap className="w-5 h-5 text-forge-orange" />
          </div>
          <div>
            <h3 className="text-sm font-display font-black text-white uppercase tracking-[0.2em]">Platform Pulse</h3>
            <p className="text-[9px] text-forge-text-dim font-black uppercase tracking-widest mt-0.5">Real-time Stream</p>
          </div>
        </div>
        <div className="flex items-center gap-3 px-3 py-1.5 glass rounded-full border border-forge-green/20">
          <span className="w-2 h-2 rounded-full bg-forge-green animate-pulse shadow-[0_0_8px_#00FFA3]"></span>
          <span className="text-[9px] uppercase font-mono font-black text-forge-green tracking-widest">LIVE_SYNC_X</span>
        </div>
      </div>

      <div className="divide-y divide-white/5 relative z-10">
        {activities.length === 0 ? (
          <div className="p-16 text-center">
            <p className="text-xs text-forge-text-muted font-medium italic opacity-40">Static waters. No recent activity detected in this sector.</p>
          </div>
        ) : (
          activities.map((activity) => (
            <div key={activity.id} className="p-6 hover:bg-white/[0.03] transition-all group cursor-default">
              <div className="flex items-start gap-5">
                <div className={`p-3 rounded-2xl border transition-all group-hover:scale-110 ${
                    activity.type === 'SIGNUP' 
                    ? 'bg-forge-cyan-soft border-forge-cyan/20 text-forge-cyan neon-border-cyan' 
                    : 'bg-forge-orange-soft border-forge-orange/20 text-forge-orange neon-border-orange'
                  }`}>
                  {activity.type === 'SIGNUP' ? <UserPlus className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs font-display font-bold text-white uppercase tracking-wider group-hover:text-forge-cyan transition-colors">{activity.title}</p>
                    <div className="flex items-center gap-2 text-[9px] text-forge-text-dim uppercase font-mono font-black bg-white/5 px-2 py-0.5 rounded">
                      <Clock className="w-3 h-3" />
                      {formatTime(activity.timestamp)}
                    </div>
                  </div>
                  <p className="text-sm text-forge-text-muted leading-relaxed font-light">
                    {activity.description}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-6 bg-white/[0.02] border-t border-white/5 text-center relative z-10">
        <button className="text-[10px] uppercase font-black text-forge-text-dim hover:text-forge-cyan transition-all tracking-[0.4em] hover:neon-text-cyan">
          Access Full Access Logs
        </button>
      </div>
    </div>
  );
};

function formatTime(timestamp: string) {
  try {
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true })
      .replace('about ', '')
      .replace('less than a minute ago', 'just now');
  } catch {
    return 'just now';
  }
}
