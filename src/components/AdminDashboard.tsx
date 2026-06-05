import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  BookOpen, 
  TrendingUp, 
  Activity, 
  Database,
  Lock,
  Cpu,
  Globe,
  Trash2,
  AlertTriangle,
  UserCheck,
  UserCog,
  X
} from 'lucide-react';
import { collection, query, onSnapshot, deleteDoc, doc, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { User } from 'firebase/auth';
import { UserProfile } from '../types';

import { userService } from '../services/userService';
import { AnimatePresence, motion } from 'motion/react';

interface AdminDashboardProps {
  user: User | null;
  userProfile: UserProfile | null;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, userProfile }) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  // Security Gate
  const isAuthorized = userProfile?.role === 'ADMIN' || 
                      user?.email === 'achavezsalva@gmail.com';

  if (!isAuthorized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 bg-forge-bg">
        <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mb-6 border border-red-500/20">
          <ShieldCheck className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Access Denied</h2>
        <p className="text-forge-text-dim max-w-md text-sm leading-relaxed">
          Authorization Level: <span className="text-red-500 font-mono">RESTRICTED_ACCESS</span><br />
          Your credentials do not meet the security clearance required for SkillForge Admin Console.
        </p>
      </div>
    );
  }
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; userId: string; userName: string } | null>(null);
  const [activeUserTab, setActiveUserTab] = useState<'STUDENT' | 'INSTRUCTOR' | 'ADMIN' | 'EMPLOYER'>('STUDENT');

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userList = snapshot.docs.map(doc => doc.data() as UserProfile);
      setUsers(userList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      setUpdatingId(userId);
      await userService.updateUserRole(userId, newRole);
      setEditingRoleId(null);
    } catch (error) {
      console.error("Error updating role:", error);
      alert("Failed to update user authorization level.");
    } finally {
      setUpdatingId(null);
    }
  };

  const openDeleteModal = (userId: string, userName: string) => {
    setConfirmModal({ isOpen: true, userId, userName });
  };

  const confirmDeleteUser = async () => {
    if (!confirmModal) return;
    
    const { userId } = confirmModal;
    try {
      setDeletingId(userId);
      setConfirmModal(null);
      await deleteDoc(doc(db, 'users', userId));
    } catch (error) {
      console.error("Error terminating user:", error);
      alert("E-500: Terminal action failed. System parity error.");
    } finally {
      setDeletingId(null);
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-500/20 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]';
      case 'INSTRUCTOR': return 'bg-forge-cyan/20 text-forge-cyan shadow-[0_0_10px_rgba(0,229,255,0.2)]';
      case 'EMPLOYER': return 'bg-forge-purple/20 text-forge-purple shadow-[0_0_10px_rgba(168,85,247,0.2)]';
      default: return 'bg-forge-green/20 text-forge-green shadow-[0_0_10px_rgba(0,255,163,0.2)]';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-forge-bg relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-5 h-5 rounded overflow-hidden flex items-center justify-center border border-forge-cyan/20">
              <img src="/favicon-16x16.png" alt="SF" className="w-4 h-4 object-contain" />
            </div>
            <span className="text-[10px] uppercase font-black text-forge-cyan tracking-[0.3em] text-glow">SkillForge Admin Console</span>
          </div>
          <h1 className="text-5xl font-display font-bold text-white tracking-tighter uppercase">
            Forge <span className="text-forge-cyan">Command</span>
          </h1>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-bold text-forge-text-dim tracking-widest uppercase mb-1">Authorization Status</div>
          <div className="flex items-center gap-2 justify-end">
            <div className="w-2 h-2 rounded-full bg-forge-green animate-pulse shadow-[0_0_8px_#00FFA3]" />
            <span className="text-xs font-mono text-white">LEVEL 04 RED_CLEARANCE</span>
          </div>
        </div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Operations', value: users.length.toString(), icon: Users, color: 'text-forge-cyan' },
          { label: 'Instuctor Nodes', value: users.filter(u => u.role === 'INSTRUCTOR').length.toString(), icon: Activity, color: 'text-forge-purple' },
          { label: 'Student Users', value: users.filter(u => !u.role || u.role === 'STUDENT').length.toString(), icon: Database, color: 'text-forge-green' },
          { label: 'Global Uptime', value: '99.99%', icon: Globe, color: 'text-forge-cyan' },
        ].map((stat, i) => (
          <div key={i} className="glass-card border border-white/5 p-6 rounded-2xl group hover:border-white/20 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-xl bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-forge-text-dim uppercase tracking-tighter">Live Sync</span>
            </div>
            <div className="text-2xl font-display font-bold text-white mb-1">{stat.value}</div>
            <div className="text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Management Controls */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-forge-surface-card border border-white/5 rounded-3xl p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <h3 className="text-xl font-black text-white uppercase tracking-tight">Access Control</h3>
              
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                {(['STUDENT', 'INSTRUCTOR', 'ADMIN', 'EMPLOYER'] as const).map((tab) => {
                  const count = users.filter(u => (u.role || 'STUDENT') === tab).length;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveUserTab(tab)}
                      className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeUserTab === tab 
                          ? 'bg-forge-cyan text-forge-bg shadow-[0_0_15px_rgba(0,229,255,0.3)]' 
                          : 'text-forge-text-dim hover:text-white'
                      }`}
                    >
                      {tab}s
                      <span className={`px-1.5 py-0.5 rounded-full text-[8px] ${
                        activeUserTab === tab ? 'bg-black/20' : 'bg-white/10'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="space-y-4">
              {loading ? (
                <div className="py-12 flex flex-col items-center justify-center gap-4 opacity-50">
                  <div className="w-8 h-8 rounded-full border-2 border-forge-cyan border-t-transparent animate-spin" />
                  <span className="text-[10px] font-mono tracking-widest text-forge-text-dim">SCANNING DATABASE...</span>
                </div>
              ) : users.filter(u => (u.role || 'STUDENT') === activeUserTab).length === 0 ? (
                <div className="py-12 text-center text-forge-text-dim text-xs">
                  No {activeUserTab.toLowerCase()} records found in current sector.
                </div>
              ) : (
                users
                  .filter(u => (u.role || 'STUDENT') === activeUserTab)
                  .map((u) => (
                  <div key={u.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/[0.08] transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        {u.avatarUrl ? (
                          <img src={u.avatarUrl} alt="" className="w-10 h-10 rounded-full border border-white/10" />
                        ) : (
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${u.role === 'ADMIN' ? 'bg-red-500/20' : 'bg-forge-cyan/20'}`}>
                            <Users className={`w-5 h-5 ${u.role === 'ADMIN' ? 'text-red-500' : 'text-forge-cyan'}`} />
                          </div>
                        )}
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-forge-bg rounded-full flex items-center justify-center border border-white/10">
                          {u.role === 'ADMIN' ? <ShieldCheck className="w-2 h-2 text-red-500" /> : <UserCheck className="w-2 h-2 text-forge-cyan" />}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white mb-0.5 flex items-center gap-2">
                          {u.fullName || u.username}
                          {u.id === userProfile?.id && (
                            <span className="text-[8px] px-1 py-0.5 bg-white/10 text-forge-cyan rounded font-black uppercase tracking-[0.2em]">
                              Current Session
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider ${getRoleBadge(u.role)}`}>
                            {u.role || 'STUDENT'}
                          </span>
                          <span className="text-[9px] text-forge-text-dim font-mono">{u.email}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 items-center">
                      {updatingId === u.id ? (
                        <div className="w-4 h-4 border-2 border-forge-cyan border-t-transparent animate-spin rounded-full m-2" />
                      ) : editingRoleId === u.id ? (
                        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 animate-in fade-in slide-in-from-right-2">
                          {(['STUDENT', 'INSTRUCTOR', 'ADMIN', 'EMPLOYER'] as const).map((role) => (
                             <button 
                               key={role}
                               onClick={() => handleRoleChange(u.id, role)}
                               disabled={u.role === role}
                               className={`px-2 py-1 border rounded text-[8px] font-black uppercase transition-all ${
                                 u.role === role 
                                   ? 'bg-white/20 border-white/40 text-white cursor-default opacity-50' 
                                   : role === 'ADMIN' ? 'bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500/20' :
                                     role === 'INSTRUCTOR' ? 'bg-forge-cyan/10 border-forge-cyan/20 text-forge-cyan hover:bg-forge-cyan/20' :
                                     role === 'EMPLOYER' ? 'bg-forge-purple/10 border-forge-purple/20 text-forge-purple hover:bg-forge-purple/20' :
                                     'bg-forge-green/10 border-forge-green/20 text-forge-green hover:bg-forge-green/20'
                               }`}
                               title={`Set role to ${role}`}
                             >
                               {role === 'EMPLOYER' ? 'Hiring' : role}
                             </button>
                          ))}
                          <button 
                            onClick={() => setEditingRoleId(null)}
                            className="p-1 px-2 text-forge-text-dim hover:text-white transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <button 
                            onClick={() => setEditingRoleId(u.id)}
                            className="p-2 hover:bg-white/5 rounded-lg text-forge-text-dim transition-colors group-hover:text-forge-cyan"
                            title="Modify Authorization Level"
                          >
                            <UserCog className="w-4 h-4" />
                          </button>
                          <div className="h-4 w-[1px] bg-white/10 mx-1"></div>
                          <button className="p-2 hover:bg-white/5 rounded-lg text-forge-text-dim transition-colors group-hover:text-white" title="Lock Account">
                            <Lock className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      {u.role !== 'ADMIN' && (
                        <button 
                          onClick={() => openDeleteModal(u.id, u.fullName || u.username)}
                          disabled={deletingId === u.id}
                          className={`p-2 rounded-lg transition-all hover:bg-red-500/10 text-forge-text-dim hover:text-red-500`}
                          title="TERMINATE ACCESS"
                        >
                          {deletingId === u.id ? <div className="w-4 h-4 border-2 border-red-500 border-t-transparent animate-spin rounded-full" /> : <Trash2 className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-forge-surface-card border border-white/5 rounded-3xl p-8">
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">Curriculum Infrastructure</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 glass border border-white/5 rounded-2xl hover:border-forge-cyan/30 transition-all cursor-pointer group">
                <BookOpen className="w-8 h-8 text-forge-cyan mb-4 group-hover:scale-110 transition-transform" />
                <div className="text-lg font-bold text-white mb-1">Course Logic</div>
                <div className="text-[10px] text-forge-text-dim uppercase tracking-widest font-bold">Architect global roadmap</div>
              </div>
              <div className="p-6 glass border border-white/5 rounded-2xl hover:border-forge-purple/30 transition-all cursor-pointer group">
                <TrendingUp className="w-8 h-8 text-forge-purple mb-4 group-hover:scale-110 transition-transform" />
                <div className="text-lg font-bold text-white mb-1">Recruitment Analytics</div>
                <div className="text-[10px] text-forge-text-dim uppercase tracking-widest font-bold">Market demand signals</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Activity */}
        <div className="space-y-8">
          <div className="glass-card border border-white/5 rounded-3xl p-8">
            <h3 className="text-xl font-display font-bold text-white uppercase tracking-tight mb-6">System Logs</h3>
            <div className="space-y-6">
              {[
                { time: '14:22', msg: 'Security patch deployed v2.0.4', type: 'system' },
                { time: '14:05', msg: 'Admin session escalation verified', type: 'security' },
                { time: '13:58', msg: 'New Apprentice enrollment: SF-4', type: 'user' },
                { time: '13:42', msg: 'Neural optimization complete', type: 'system' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4">
                  <div className="text-[10px] font-mono text-forge-cyan mt-1 font-bold">{log.time}</div>
                  <div className="text-xs text-forge-text-dim leading-relaxed font-medium">{log.msg}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-forge-cyan rounded-3xl p-8 text-forge-bg shadow-[0_0_30px_rgba(0,229,255,0.2)]">
            <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-4 italic">Security Notice</h3>
            <p className="text-sm font-bold mb-6 leading-tight">
              All administrative actions are logged and encrypted. Unauthorized access will trigger failsafe protocols.
            </p>
            <div className="w-full h-1 bg-black/20 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-forge-bg animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {confirmModal?.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmModal(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative bg-forge-bg border border-white/10 w-full max-w-md rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight">Security Protocol</h4>
                  <div className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Destructive Action</div>
                </div>
              </div>

              <p className="text-forge-text-dim text-sm leading-relaxed mb-8">
                Are you certain you want to terminate authorization for <span className="text-white font-bold">{confirmModal.userName}</span>? 
                This will remove all account metadata from the core database. This action is <span className="text-red-500 font-bold uppercase underline decoration-2 underline-offset-4">irreversible</span>.
              </p>

              <div className="flex gap-4">
                <button 
                  onClick={() => setConfirmModal(null)}
                  className="flex-1 px-6 py-3 rounded-xl border border-white/5 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
                >
                  Abort
                </button>
                <button 
                  onClick={confirmDeleteUser}
                  className="flex-2 px-6 py-3 rounded-xl bg-red-500 text-white text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                >
                  Terminate Authorization
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
