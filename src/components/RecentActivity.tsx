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
      <div className="bg-forge-card border border-forge-border p-8 text-center animate-pulse">
        <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest italic">Syncing Pulse...</p>
      </div>
    );
  }

  return (
    <div className="bg-forge-card border border-forge-border overflow-hidden">
      <div className="p-6 border-b border-forge-border bg-[#111] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Zap className="w-5 h-5 text-forge-orange" />
          <h3 className="text-sm font-bold text-white uppercase tracking-widest">Platform Pulse</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[9px] uppercase font-bold text-emerald-500 tracking-wider">Live System Sync</span>
        </div>
      </div>

      <div className="divide-y divide-forge-border/30">
        {activities.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-xs text-forge-text-muted italic">Static waters. No recent activity detected.</p>
          </div>
        ) : (
          activities.map((activity) => (
            <div key={activity.id} className="p-5 hover:bg-white/[0.02] transition-colors group">
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded border ${
                    activity.type === 'SIGNUP' 
                    ? 'bg-blue-500/5 border-blue-500/20 text-blue-400' 
                    : 'bg-forge-orange/5 border-forge-orange/20 text-forge-orange'
                  }`}>
                  {activity.type === 'SIGNUP' ? <UserPlus className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs font-bold text-white uppercase tracking-tight">{activity.title}</p>
                    <div className="flex items-center gap-1.5 text-[9px] text-forge-text-dim uppercase font-bold">
                      <Clock className="w-3 h-3" />
                      {formatTime(activity.timestamp)}
                    </div>
                  </div>
                  <p className="text-sm text-forge-text-muted truncate">
                    {activity.description}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-4 bg-black/40 border-t border-forge-border/40 text-center">
        <button className="text-[9px] uppercase font-bold text-forge-text-dim hover:text-white transition-colors tracking-widest">
          View full logs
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
