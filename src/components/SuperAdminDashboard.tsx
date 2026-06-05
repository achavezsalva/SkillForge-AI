import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Users, TrendingUp, DollarSign, Activity, AlertTriangle, Globe, ArrowUpRight, ArrowDownRight, MoreVertical, Trash2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { userService } from '../services/userService';
import { UserProfile } from '../types';
import { ConfirmationModal } from './ConfirmationModal';

const data = [
  { name: 'Mon', users: 4000, revenue: 2400 },
  { name: 'Tue', users: 3000, revenue: 1398 },
  { name: 'Wed', users: 2000, revenue: 9800 },
  { name: 'Thu', users: 2780, revenue: 3908 },
  { name: 'Fri', users: 1890, revenue: 4800 },
  { name: 'Sat', users: 2390, revenue: 3800 },
  { name: 'Sun', users: 3490, revenue: 4300 },
];

export const SuperAdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<'OPERATIONS' | 'DIRECTORY' | 'DIAGNOSTICS'>('OPERATIONS');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const fetched = await userService.getAllUsers();
      setUsers(fetched);
    } catch (e) {
      console.error('Error fetching users:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async (id: string) => {
    setUserToDelete(id);
  };

  const confirmDeleteUser = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    try {
      await userService.deleteUser(userToDelete);
      setUsers(prev => prev.filter(u => u.id !== userToDelete));
      setUserToDelete(null);
    } catch (e) {
      console.error('Error deleting user:', e);
      alert('Failed to delete user from core database.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10 pb-32">
       {/* Header */}
       <div className="flex justify-between items-center bg-forge-card border border-forge-border p-10 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-forge-orange rounded-full blur-[140px] opacity-10 pointer-events-none" />
          <div className="relative z-10">
             <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-6 h-6 text-forge-orange" />
                <h2 className="text-[10px] uppercase font-black text-forge-orange tracking-widest">Master Systems Access</h2>
             </div>
             <h1 className="text-5xl font-black text-white tracking-tighter uppercase mb-2">Core Citadel</h1>
             <p className="text-forge-text-muted font-serif italic max-w-lg">Monitoring global education throughput, financial integrity, and AI model health.</p>
          </div>
          <div className="flex gap-4 relative z-10">
             <nav className="flex bg-black/40 p-1.5 rounded-xl border border-forge-border">
                <AdminTab 
                   active={activeAdminTab === 'OPERATIONS'} 
                   onClick={() => setActiveAdminTab('OPERATIONS')} 
                   label="Operations"
                />
                <AdminTab 
                   active={activeAdminTab === 'DIRECTORY'} 
                   onClick={() => setActiveAdminTab('DIRECTORY')} 
                   label="Directory"
                />
                <AdminTab 
                   active={activeAdminTab === 'DIAGNOSTICS'} 
                   onClick={() => setActiveAdminTab('DIAGNOSTICS')} 
                   label="Diagnostics"
                />
             </nav>
          </div>
       </div>

       <AnimatePresence mode="wait">
          {activeAdminTab === 'OPERATIONS' && (
             <motion.div 
                key="ops"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-10"
             >
                {/* Top Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                   <StatCard title="Total Revenue" value="₱1.2M" change="+12.5%" trend="up" icon={<DollarSign className="w-5 h-5" />} />
                   <StatCard title="Active Students" value="48,290" change="+4.2%" trend="up" icon={<Users className="w-5 h-5" />} />
                   <StatCard title="Course Completion" value="68%" change="-1.4%" trend="down" icon={<TrendingUp className="w-5 h-5" />} />
                   <StatCard title="System Alerts" value="0" change="Stable" trend="up" icon={<AlertTriangle className="w-5 h-5" />} />
                </div>

                <div className="bg-forge-card border border-forge-border rounded-xl p-8">
                   <div className="flex justify-between items-center mb-10">
                      <h3 className="text-white font-bold uppercase tracking-widest flex items-center gap-2">
                         <Activity className="w-4 h-4 text-forge-orange" /> Growth & Revenue (Weekly)
                      </h3>
                      <div className="flex bg-black p-1 rounded-lg">
                         <button className="px-4 py-1.5 text-[9px] font-black uppercase text-white bg-white/10 rounded-md">Users</button>
                         <button className="px-4 py-1.5 text-[9px] font-black uppercase text-forge-text-dim hover:text-white transition-colors">Growth</button>
                      </div>
                   </div>
                   <div className="h-[400px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={data}>
                            <defs>
                               <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#F27D26" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#F27D26" stopOpacity={0}/>
                               </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                            <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                            <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} dx={-10} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                              itemStyle={{ color: '#F27D26' }}
                            />
                            <Area type="monotone" dataKey="users" stroke="#F27D26" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                         </AreaChart>
                      </ResponsiveContainer>
                   </div>
                </div>
             </motion.div>
          )}

          {activeAdminTab === 'DIRECTORY' && (
             <motion.div 
                key="dir"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
             >
                <div className="bg-forge-nav border border-forge-border rounded-xl overflow-hidden">
                   <div className="p-8 border-b border-forge-border flex justify-between items-center">
                      <div>
                         <h3 className="text-white font-bold uppercase tracking-widest text-lg">User Directory</h3>
                         <p className="text-[10px] text-forge-text-dim uppercase tracking-widest mt-1">Found {users.length} authenticated identities</p>
                      </div>
                      <div className="flex gap-4">
                         <input type="text" placeholder="Filter by UID or Role..." className="bg-black border border-forge-border px-4 py-2 text-[10px] font-mono text-white focus:outline-none focus:border-forge-orange w-64" />
                         <button onClick={fetchUsers} className="px-4 py-2 bg-white/5 border border-white/10 text-[10px] font-black uppercase text-white hover:bg-white/10 transition-all tracking-widest">Re-Sync</button>
                      </div>
                   </div>
                   <table className="w-full text-left">
                      <thead className="bg-[#111] border-b border-forge-border">
                         <tr>
                            <Th>User</Th>
                            <Th>Role</Th>
                            <Th>Status</Th>
                            <Th>Join Date</Th>
                            <Th className="text-right">Actions</Th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-forge-border">
                         {loading ? (
                           <tr>
                             <td colSpan={5} className="px-8 py-20 text-center text-[10px] font-black uppercase text-forge-text-dim tracking-[0.2em] animate-pulse">
                               Synchronizing User Database...
                             </td>
                           </tr>
                         ) : (
                           <AnimatePresence mode="popLayout">
                             {users.map((user) => (
                               <Tr 
                                 key={user.id}
                                 id={user.id}
                                 name={user.fullName || 'Anonymous'}
                                 username={user.username}
                                 email={user.email}
                                 role={user.role}
                                 status="Active"
                                 date={new Date(user.createdAt).toLocaleDateString()}
                                 onDelete={() => handleDeleteUser(user.id)}
                               />
                             ))}
                           </AnimatePresence>
                         )}
                      </tbody>
                   </table>
                </div>
             </motion.div>
          )}

          {activeAdminTab === 'DIAGNOSTICS' && (
             <motion.div 
                key="diag"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-12 gap-8"
             >
                <div className="col-span-12 lg:col-span-4 space-y-6">
                   <div className="bg-forge-card border border-forge-border rounded-xl p-8">
                      <h3 className="text-white font-bold uppercase tracking-widest mb-8 border-l-2 border-forge-orange pl-4">System Health</h3>
                      <div className="space-y-6">
                         <VectorRow label="API Response Time" value="12ms" status="OPTIMAL" />
                         <VectorRow label="User Retention" value="84%" status="HIGH" />
                         <VectorRow label="Server Cost" value="$1.4k" status="NORMAL" />
                         <VectorRow label="Student Satisfaction" value="4.9" status="ELITE" />
                      </div>
                   </div>

                   <div className="bg-forge-card border border-forge-border rounded-xl p-8">
                      <h3 className="text-white font-bold uppercase tracking-widest mb-6">Regional Load</h3>
                      <div className="space-y-4">
                         <QuickStatus icon={<Activity className="w-4 h-4" />} label="System Load" value="22%" color="text-emerald-500" />
                         <QuickStatus icon={<Globe className="w-4 h-4" />} label="Active Regions" value="14" color="text-white" />
                      </div>
                   </div>
                </div>

                <div className="col-span-12 lg:col-span-8 bg-forge-card border border-forge-border rounded-xl p-8 overflow-hidden">
                   <h3 className="text-white font-bold uppercase tracking-widest mb-8 flex items-center justify-between">
                      System Event Logs
                      <span className="text-[10px] font-mono text-forge-text-dim">STREAM: ACTIVE</span>
                   </h3>
                   <div className="space-y-6">
                      <div className="space-y-4">
                         <SystemEvent time="2m ago" text="New instructor validated: TechVanguard" type="SUCCESS" />
                         <SystemEvent time="15m ago" text="Heavy load detected in SG-Cloud region" type="WARNING" />
                         <SystemEvent time="1h ago" text="Database backup optimization completed" type="SUCCESS" />
                         <SystemEvent time="3h ago" text="Model distillation update: Core-L v2.1 deployed" type="SUCCESS" />
                         <SystemEvent time="5h ago" text="Security patch v4.0.1 applied successfully" type="SUCCESS" />
                         <SystemEvent time="8h ago" text="Unauthorized access attempt blocked from IP 192.x.x.x" type="WARNING" />
                         <SystemEvent time="12h ago" text="Talent Cloud synchronization finalized" type="SUCCESS" />
                      </div>
                   </div>
                </div>
             </motion.div>
          )}
       </AnimatePresence>

       <ConfirmationModal 
         isOpen={userToDelete !== null}
         onClose={() => setUserToDelete(null)}
         onConfirm={confirmDeleteUser}
         isLoading={isDeleting}
         title="Terminal Termination"
         message="You are about to purge this core identity from the neural architecture. This intervention is final and will collapse all associated data structures."
         confirmLabel="EXECUTE PURGE"
       />
    </div>
  );
};

function AdminTab({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
   return (
      <button
         onClick={onClick}
         className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
            active 
               ? 'bg-forge-nav text-forge-orange shadow-lg border border-forge-border' 
               : 'text-forge-text-dim hover:text-white hover:bg-white/5'
         }`}
      >
         {label}
      </button>
   );
}


const StatCard: React.FC<{ title: string, value: string, change: string, trend: 'up' | 'down', icon: React.ReactNode }> = ({ title, value, change, trend, icon }) => (
  <div className="bg-forge-card border border-forge-border p-8 rounded-xl relative overflow-hidden group">
    <div className="flex justify-between items-start mb-6">
       <div className="w-10 h-10 rounded bg-forge-bg border border-forge-border flex items-center justify-center text-forge-text-dim group-hover:text-forge-orange group-hover:border-forge-orange transition-all">
          {icon}
       </div>
       <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${trend === 'up' ? 'text-emerald-500' : 'text-forge-error'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
       </div>
    </div>
    <h4 className="text-[10px] font-black text-forge-text-dim uppercase tracking-widest mb-1">{title}</h4>
    <p className="text-3xl font-mono text-white group-hover:text-forge-orange transition-colors">{value}</p>
    <div className="absolute bottom-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
       <Globe className="w-16 h-16" />
    </div>
  </div>
);

const QuickStatus: React.FC<{ icon: React.ReactNode, label: string, value: string, color: string }> = ({ icon, label, value, color }) => (
  <div className="text-center px-6 py-4 bg-white/5 border border-white/5 rounded-2xl">
     <div className="flex items-center gap-2 text-forge-text-dim justify-center mb-1">
        {icon}
        <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
     </div>
     <p className={`text-xl font-mono font-bold ${color}`}>{value}</p>
  </div>
);

const VectorRow: React.FC<{ label: string, value: string, status: string }> = ({ label, value, status }) => (
  <div className="flex items-center justify-between group">
     <div>
        <h5 className="text-[10px] uppercase font-black text-forge-text-dim tracking-widest group-hover:text-white transition-colors">{label}</h5>
        <span className="text-xs font-mono text-forge-orange">{value}</span>
     </div>
     <div className="text-[9px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded border border-emerald-500/20">{status}</div>
  </div>
);

const SystemEvent: React.FC<{ time: string, text: string, type: 'SUCCESS' | 'WARNING' }> = ({ time, text, type }) => (
  <div className="flex gap-3">
     <div className={`w-1 h-full rounded-full ${type === 'SUCCESS' ? 'bg-emerald-500' : 'bg-forge-orange'}`} />
     <div>
        <p className="text-[11px] text-white leading-tight mb-1">{text}</p>
        <span className="text-[9px] font-mono text-forge-text-dim">{time}</span>
     </div>
  </div>
);

const Th: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <th className={`px-8 py-4 text-[10px] font-black uppercase text-forge-text-dim tracking-widest ${className}`}>{children}</th>
);

const Tr: React.FC<{ id: string, name: string, username?: string, email: string, role: string, status: string, date: string, onDelete: () => void }> = ({ id, name, username, email, role, status, date, onDelete }) => (
  <motion.tr 
    layout
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20, backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
    className="hover:bg-white/[0.02] transition-colors group"
  >
     <td className="px-8 py-6">
        <p className="text-sm font-bold text-white uppercase tracking-tight">{name}</p>
        <p className="text-[10px] text-forge-text-muted">{email}</p>
        <p className="text-[9px] font-mono text-forge-orange mt-1 italic">@{username || email.split('@')[0]}</p>
     </td>
     <td className="px-8 py-6">
        <span className="text-[10px] font-black uppercase tracking-widest text-forge-text-muted">{role}</span>
     </td>
     <td className="px-8 py-6">
        <div className="flex items-center gap-2">
           <div className={`w-1.5 h-1.5 rounded-full ${status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-forge-orange'}`} />
           <span className="text-[10px] font-black uppercase tracking-widest text-white">{status}</span>
        </div>
     </td>
     <td className="px-8 py-6 text-[10px] font-mono text-forge-text-dim">{date}</td>
     <td className="px-8 py-6 text-right">
        <div className="flex justify-end gap-2">
           <button className="p-2 text-forge-text-dim hover:text-white transition-all"><MoreVertical className="w-4 h-4" /></button>
           <button 
             onClick={onDelete}
             className="p-2 text-forge-text-dim hover:text-forge-error hover:bg-forge-error/10 rounded transition-all"
           >
             <Trash2 className="w-4 h-4" />
           </button>
        </div>
     </td>
  </motion.tr>
);
