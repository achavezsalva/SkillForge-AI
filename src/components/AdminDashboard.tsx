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
  ShieldAlert,
  X
} from 'lucide-react';
import { collection, query, onSnapshot, deleteDoc, doc, orderBy, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { User } from 'firebase/auth';
import { UserProfile, FounderInfo, UserRole } from '../types';

import { userService } from '../services/userService';
import { AnimatePresence, motion } from 'motion/react';

interface AdminDashboardProps {
  user: User | null;
  userProfile: UserProfile | null;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, userProfile }) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [founderInfo, setFounderInfo] = useState<FounderInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSavingFounder, setIsSavingFounder] = useState(false);

  const [founderForm, setFounderForm] = useState<FounderInfo>({
    name: '',
    role: 'Founder & CEO',
    company: 'SkillForge AI Inc.',
    bio: '',
    imageUrl: '',
    updatedAt: new Date().toISOString()
  });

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
  const [activeTab, setActiveTab] = useState<'USERS' | 'SITE_CONFIG' | 'PERFORMANCE'>('USERS');
  const [activeUserTab, setActiveUserTab] = useState<'STUDENT' | 'INSTRUCTOR' | 'ADMIN' | 'EMPLOYER' | 'INVESTOR'>('STUDENT');
  const [roleEditModal, setRoleEditModal] = useState<{
    isOpen: boolean;
    userId: string;
    userName: string;
    currentRole: UserRole;
  } | null>(null);

  useEffect(() => {
    if (!isAuthorized) return;

    const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubscribeUsers = onSnapshot(q, (snapshot) => {
      const userList = snapshot.docs.map(doc => doc.data() as UserProfile);
      setUsers(userList);
      setLoading(false);
    }, (error) => {
      console.error("Critical: User synchronization failed", error);
      setLoading(false);
    });

    const unsubscribeFounder = onSnapshot(doc(db, 'system_settings', 'founder'), (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as FounderInfo;
        setFounderInfo(data);
        setFounderForm(data);
      }
    }, (error) => {
      console.error("Critical: Founder metadata sync failed", error);
    });

    return () => {
      unsubscribeUsers();
      unsubscribeFounder();
    };
  }, [isAuthorized]);

  const handleUpdateFounder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingFounder(true);
    try {
      await setDoc(doc(db, 'system_settings', 'founder'), {
        ...founderForm,
        updatedAt: new Date().toISOString()
      });
      alert("Founder profile successfully synchronized across SkillForge network.");
    } catch (error) {
      console.error("Error updating founder:", error);
      alert("Critical Error: Failed to update site metadata.");
    } finally {
      setIsSavingFounder(false);
    }
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      setUpdatingId(userId);
      await userService.updateUserRole(userId, newRole);
      setEditingRoleId(null);
      setRoleEditModal(null);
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
      case 'INVESTOR': return 'bg-forge-orange/20 text-forge-orange shadow-[0_0_10px_rgba(255,145,0,0.2)]';
      default: return 'bg-forge-green/20 text-forge-green shadow-[0_0_10px_rgba(0,255,163,0.2)]';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-forge-bg relative overflow-hidden">
      <div className="scanline" />
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-16 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-6 rounded-lg overflow-hidden flex items-center justify-center border border-forge-cyan/30 neon-border-cyan">
              <img src="/favicon-16x16.png" alt="SF" className="w-5 h-5 object-contain" />
            </div>
            <span className="text-[10px] uppercase font-black text-forge-cyan tracking-[0.4em] neon-text-cyan">Sector: ADMIN_COMMAND_X</span>
          </div>
          <h1 className="text-6xl font-display font-bold text-white tracking-tighter uppercase mb-2">
            Forge <span className="text-forge-cyan glow-cyan">Command</span>
          </h1>
          <p className="text-xs text-forge-text-muted font-light tracking-widest uppercase">System Control & Operations Interface</p>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-black text-forge-text-dim tracking-[0.3em] uppercase mb-2">Sync Status: Active</div>
          <div className="flex items-center gap-3 justify-end px-4 py-2 glass rounded-xl border border-forge-green/20">
            <div className="w-2 h-2 rounded-full bg-forge-green animate-pulse shadow-[0_0_10px_#00FFA3]" />
            <span className="text-[11px] font-mono font-bold text-white tracking-tight">CLEARANCE_L4_RED</span>
          </div>
        </div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16 relative z-10">
        {[
          { label: 'Total Operations', value: users.length.toString(), icon: Users, accent: 'cyan' },
          { label: 'Instuctor Nodes', value: users.filter(u => u.role === 'INSTRUCTOR').length.toString(), icon: Activity, accent: 'purple' },
          { label: 'Founder Profile', value: founderInfo ? 'SYNCED' : 'UNSET', icon: UserCog, accent: 'orange' },
          { label: 'Global Uptime', value: '99.99%', icon: Globe, accent: 'green' },
        ].map((stat, i) => (
          <div key={i} className="glass-card border border-white/5 p-8 rounded-3xl group hover:border-white/20 transition-all relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-forge-${stat.accent} to-transparent opacity-30 group-hover:opacity-100 transition-opacity`} />
            <div className="flex items-start justify-between mb-6">
              <div className={`p-3 rounded-2xl bg-forge-${stat.accent}-soft text-forge-${stat.accent}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[9px] font-black text-forge-text-dim uppercase tracking-widest">Live Flow</span>
                <div className={`w-1 h-1 rounded-full bg-forge-${stat.accent} animate-pulse mt-1`} />
              </div>
            </div>
            <div className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tighter">{stat.value}</div>
            <div className="text-[10px] font-black text-forge-text-dim uppercase tracking-[0.2em]">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-8 mb-12 border-b border-white/5 pb-px relative z-10">
        {(['USERS', 'SITE_CONFIG', 'PERFORMANCE'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-2 py-4 text-[10px] font-black uppercase tracking-[0.4em] transition-all relative ${
              activeTab === tab ? 'text-forge-cyan' : 'text-forge-text-dim hover:text-white'
            }`}
          >
            {tab.replace('_', ' ')}
            {activeTab === tab && (
              <motion.div 
                layoutId="activeTabAdmin" 
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-forge-cyan shadow-[0_0_15px_#00E5FF]" 
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative z-10">
        {activeTab === 'USERS' ? (
          <>
            {/* Management Controls */}
            <div className="lg:col-span-2">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-64 shrink-0 space-y-6">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tight mb-1">Access Control</h3>
                    <p className="text-[10px] text-forge-text-dim font-black uppercase tracking-widest">Authorization Governance</p>
                  </div>
                  
                  <div className="flex flex-col gap-2 p-1 rounded-2xl bg-white/5 border border-white/10 glass">
                    {(['STUDENT', 'INSTRUCTOR', 'ADMIN', 'EMPLOYER', 'INVESTOR'] as const).map((tab) => {
                      const count = users.filter(u => (u.role || 'STUDENT') === tab).length;
                      return (
                        <button
                          key={tab}
                          onClick={() => setActiveUserTab(tab)}
                          className={`w-full px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-between gap-3 ${
                            activeUserTab === tab 
                              ? 'bg-forge-cyan text-forge-bg shadow-[0_0_20px_rgba(0,229,255,0.2)]' 
                              : 'text-forge-text-dim hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span>{tab}s</span>
                          <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold transition-colors ${
                            activeUserTab === tab ? 'bg-black/20 text-forge-bg' : 'bg-white/10 text-forge-text-dim'
                          }`}>
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                
                <div className="flex-1 glass-card border border-white/5 rounded-3xl p-8 space-y-4 w-full min-h-[500px]">
                  {loading ? (
                    <div className="py-24 flex flex-col items-center justify-center gap-4 opacity-50">
                      <div className="w-8 h-8 rounded-full border-2 border-forge-cyan border-t-transparent animate-spin" />
                      <span className="text-[10px] font-mono tracking-widest text-forge-text-dim">SCANNING DATABASE...</span>
                    </div>
                  ) : users.filter(u => (u.role || 'STUDENT') === activeUserTab).length === 0 ? (
                    <div className="py-24 text-center text-forge-text-dim text-xs italic">
                      Sector empty: No {activeUserTab.toLowerCase()} records found.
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
                          ) : (
                            <div className="flex items-center gap-1">
                              {u.role !== 'ADMIN' && (
                                <button 
                                  onClick={() => setRoleEditModal({
                                    isOpen: true,
                                    userId: u.id,
                                    userName: u.fullName || u.username || 'Identity System',
                                    currentRole: (u.role || 'STUDENT') as UserRole
                                  })}
                                  className="p-2 hover:bg-white/5 rounded-lg text-forge-text-dim transition-colors group-hover:text-forge-cyan"
                                  title="Modify Authorization Level"
                                >
                                  <UserCog className="w-4 h-4" />
                                </button>
                              )}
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
            </div>
          </>
        ) : activeTab === 'SITE_CONFIG' ? (
            <div className="lg:col-span-2 space-y-10">
              <div className="glass-card border border-white/5 rounded-3xl p-10">
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-3 bg-forge-orange-soft rounded-2xl">
                    <UserCog className="w-8 h-8 text-forge-orange" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tight mb-1">Founder Metadata</h3>
                    <p className="text-[10px] text-forge-text-dim font-black uppercase tracking-widest">Core Site Identity Configuration</p>
                  </div>
                </div>

                <form onSubmit={handleUpdateFounder} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-forge-text-dim uppercase tracking-[0.2em]">Primary Identifier</label>
                      <input 
                        type="text" 
                        value={founderForm.name}
                        onChange={(e) => setFounderForm({ ...founderForm, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-forge-orange/50 outline-none transition-all font-bold placeholder:text-white/10"
                        placeholder="Founder Name"
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-forge-text-dim uppercase tracking-[0.2em]">Visual Data Stream (Avatar URL)</label>
                      <input 
                        type="url" 
                        value={founderForm.imageUrl}
                        onChange={(e) => setFounderForm({ ...founderForm, imageUrl: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-forge-orange/50 outline-none transition-all font-mono text-xs placeholder:text-white/10"
                        placeholder="https://..."
                        required
                      />
                    </div>
                  </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">Professional Title</label>
                    <input 
                      type="text" 
                      value={founderForm.role}
                      onChange={(e) => setFounderForm({ ...founderForm, role: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-forge-orange/50 outline-none transition-colors font-bold"
                      placeholder="e.g. Founder & CEO"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">Company Name</label>
                    <input 
                      type="text" 
                      value={founderForm.company}
                      onChange={(e) => setFounderForm({ ...founderForm, company: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-forge-orange/50 outline-none transition-colors font-bold"
                      placeholder="e.g. SkillForge AI Inc."
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">Founder's Vision / Mission Statement</label>
                  <textarea 
                    value={founderForm.bio}
                    onChange={(e) => setFounderForm({ ...founderForm, bio: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-forge-orange/50 outline-none transition-colors font-serif resize-none h-40"
                    placeholder="Enter the visionary statement for SkillForge AI..."
                    required
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSavingFounder}
                  className="w-full py-4 bg-forge-orange text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-forge-orange/90 transition-all shadow-lg shadow-forge-orange/20 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSavingFounder ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                      SYNCHRONIZING SITE METADATA...
                    </>
                  ) : (
                    <>
                      <Database className="w-4 h-4" />
                      Update Founder Profile
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-3xl p-8 flex items-center gap-6">
               <div className="w-24 h-24 rounded-full overflow-hidden grayscale border border-forge-orange/20 shrink-0">
                  <img src={founderForm.imageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop"} alt="Preview" className="w-full h-full object-cover" />
               </div>
               <div>
                  <div className="text-[10px] font-black text-forge-orange uppercase tracking-[0.3em] mb-2">Live Preview</div>
                  <h4 className="text-xl font-black text-white tracking-tighter uppercase mb-1">{founderForm.name || "UNSET NAME"}</h4>
                  <p className="text-[10px] font-bold text-forge-text-dim uppercase tracking-widest">{founderForm.role} @ {founderForm.company}</p>
               </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-2 py-20 text-center glass border border-white/5 rounded-3xl">
             <Activity className="w-12 h-12 text-forge-cyan mx-auto mb-6 opacity-20" />
             <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Performance Monitoring</h3>
             <p className="text-xs text-forge-text-dim tracking-widest font-mono">System telemetry integration pending v2.1.0 release.</p>
          </div>
        )}

        {/* Sidebar Activity */}
        <div className="space-y-10 relative z-10">
          <div className="glass-card border border-white/5 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-display font-bold text-white uppercase tracking-tight">System Logs</h3>
              <div className="w-2 h-2 rounded-full bg-forge-cyan animate-ping" />
            </div>
            <div className="space-y-8">
              {[
                { time: '14:22', msg: 'Security patch deployed v2.0.4', accent: 'cyan' },
                { time: '14:05', msg: 'Admin session escalation verified', accent: 'purple' },
                { time: '13:58', msg: 'New Apprentice enrollment: SF-4', accent: 'green' },
                { time: '13:42', msg: 'Neural optimization complete', accent: 'orange' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4 relative">
                  <div className={`absolute -left-4 top-1 w-[2px] h-4 bg-forge-${log.accent} opacity-50`} />
                  <div className={`text-[10px] font-mono text-forge-${log.accent} mt-1 font-black`}>{log.time}</div>
                  <div className="text-xs text-forge-text-muted leading-relaxed font-medium tracking-tight">{log.msg}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-forge-cyan blur-[20px] opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative bg-forge-cyan rounded-3xl p-10 text-forge-bg shadow-[0_0_50px_rgba(0,229,255,0.2)] overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck className="w-20 h-20" />
              </div>
              <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-4 italic">Security Guard</h3>
              <p className="text-sm font-bold mb-8 leading-relaxed">
                All administrative actions are logged and biometric-encrypted. Unauthorized access triggers full hardware lockout.
              </p>
              <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden">
                <div className="w-full h-full bg-forge-bg animate-[shimmer_2s_infinite] origin-left" />
              </div>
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

        {/* Role Edit Modal */}
        {roleEditModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setRoleEditModal(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative w-full max-w-md glass-card border border-white/10 rounded-[40px] p-10 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative z-10 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-forge-cyan/10 flex items-center justify-center border border-forge-cyan/20">
                        <ShieldAlert className="w-5 h-5 text-forge-cyan" />
                      </div>
                      <div>
                        <h2 className="text-xl font-display font-black text-white uppercase tracking-tighter">Auth Update</h2>
                        <p className="text-[10px] text-forge-text-dim font-black uppercase tracking-widest">Protocol Reconfiguration</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setRoleEditModal(null)}
                      className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-forge-text-dim hover:text-white hover:bg-white/10 transition-all"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-xs text-forge-text-dim mb-1">Target Identity</p>
                    <p className="text-sm font-bold text-white">{roleEditModal.userName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <p className="text-[9px] font-mono text-forge-text-dim uppercase">Clearance:</p>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider ${getRoleBadge(roleEditModal.currentRole)}`}>
                          {roleEditModal.currentRole}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] text-forge-text-dim font-black uppercase tracking-widest">Assign New Security Clearance</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(['STUDENT', 'INSTRUCTOR', 'INVESTOR', 'EMPLOYER', 'ADMIN'] as UserRole[]).map((role) => (
                      <button
                        key={role}
                        onClick={() => handleRoleChange(roleEditModal.userId, role)}
                        disabled={role === roleEditModal.currentRole}
                        className={`px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border flex flex-col items-center gap-1 group ${
                          role === roleEditModal.currentRole
                            ? 'opacity-50 cursor-not-allowed border-white/5 bg-white/5 text-forge-text-dim'
                            : role === 'ADMIN' ? 'border-red-500/20 hover:border-red-500/50 hover:bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.05)]' :
                              role === 'INVESTOR' ? 'border-forge-orange/20 hover:border-forge-orange/50 hover:bg-forge-orange/10 text-forge-orange shadow-[0_0_15px_rgba(255,145,0,0.05)]' :
                              role === 'INSTRUCTOR' ? 'border-forge-cyan/20 hover:border-forge-cyan/50 hover:bg-forge-cyan/10 text-forge-cyan shadow-[0_0_15px_rgba(0,229,255,0.05)]' :
                              role === 'EMPLOYER' ? 'border-forge-purple/20 hover:border-forge-purple/50 hover:bg-forge-purple/10 text-forge-purple shadow-[0_0_15px_rgba(168,85,247,0.05)]' :
                              'border-forge-green/20 hover:border-forge-green/50 hover:bg-forge-green/10 text-forge-green'
                        }`}
                      >
                        <span>{role === 'EMPLOYER' ? 'Hiring' : role}</span>
                        <span className="text-[8px] opacity-0 group-hover:opacity-100 transition-opacity">Confirm Elevation</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[9px] text-center text-red-500 italic font-bold leading-relaxed uppercase tracking-tighter">
                    Warning: Modification of user clearance will propagate through all SkillForge sub-systems in real-time.
                  </p>
                </div>
              </div>

              {/* Decorative background light */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-forge-cyan/5 blur-[100px] rounded-full" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
