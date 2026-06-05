import React, { useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Enrollment, Course } from '../types';
import { format, parseISO, startOfDay, eachDayOfInterval, subDays } from 'date-fns';

interface AnalyticsViewProps {
  enrollments: Enrollment[];
  courses: Course[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ enrollments, courses }) => {
  
  // 1. Enrollment Trends (Last 14 days)
  const trendData = useMemo(() => {
    const today = new Date();
    const range = eachDayOfInterval({
      start: subDays(today, 13),
      end: today
    });

    return range.map(date => {
      const dayStr = format(date, 'yyyy-MM-dd');
      const count = enrollments.filter(e => {
        try {
          return format(parseISO(e.enrolledAt), 'yyyy-MM-dd') === dayStr;
        } catch {
          return false;
        }
      }).length;

      return {
        date: format(date, 'MMM dd'),
        count
      };
    });
  }, [enrollments]);

  // 2. Average Progress per Course
  const performanceData = useMemo(() => {
    return courses.map(course => {
      const courseEnrollments = enrollments.filter(e => e.courseId === course.id);
      const avgProgress = courseEnrollments.length > 0
        ? courseEnrollments.reduce((acc, curr) => acc + curr.progress, 0) / courseEnrollments.length
        : 0;
      
      return {
        name: course.title.length > 20 ? course.title.substring(0, 20) + '...' : course.title,
        progress: Math.round(avgProgress),
        students: courseEnrollments.length
      };
    }).sort((a, b) => b.progress - a.progress);
  }, [courses, enrollments]);

  const COLORS = ['#FF4D00', '#FF7A45', '#FFA987', '#FFD8BF'];

  return (
    <div className="space-y-10">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard 
          title="Total Enrollments" 
          value={enrollments.length} 
          label="Cumulative student count"
        />
        <KPICard 
          title="Avg. Completion" 
          value={`${Math.round(enrollments.reduce((acc, curr) => acc + curr.progress, 0) / (enrollments.length || 1))}%`} 
          label="Overall student progress"
        />
        <KPICard 
          title="Active Courses" 
          value={courses.length} 
          label="Published curriculum items"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Enrollment Trend */}
        <div className="bg-forge-card border border-forge-border p-8 rounded-sm">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-8 border-l-2 border-forge-orange pl-4">
            Enrollment Trends
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4D00" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF4D00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222" />
                <XAxis 
                  dataKey="date" 
                  stroke="#666" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#666" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #333', fontSize: '12px' }}
                  itemStyle={{ color: '#FF4D00' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#FF4D00" 
                  fillOpacity={1} 
                  fill="url(#colorCount)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Completion Rates */}
        <div className="bg-forge-card border border-forge-border p-8 rounded-sm">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-8 border-l-2 border-forge-orange pl-4">
            Avg. Course Completion
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#222" />
                <XAxis 
                  type="number" 
                  domain={[0, 100]} 
                  stroke="#666" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#666" 
                  fontSize={10} 
                  width={120}
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #333', fontSize: '12px' }}
                />
                <Bar dataKey="progress" fill="#FF4D00" radius={[0, 4, 4, 0]} barSize={20}>
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.progress > 50 ? '#FF4D00' : '#444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

function KPICard({ title, value, label }: { title: string; value: string | number; label: string }) {
  return (
    <div className="bg-forge-card border border-forge-border p-8 rounded-sm">
      <p className="text-[10px] uppercase font-bold text-forge-text-dim tracking-widest mb-1">{title}</p>
      <p className="text-4xl font-serif italic text-white mb-2">{value}</p>
      <p className="text-[10px] text-forge-text-muted">{label}</p>
    </div>
  );
}
