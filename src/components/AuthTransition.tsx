import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Cpu, Database, Network, Lock, Unlock, Sparkles, Terminal, LogOut } from 'lucide-react';

interface AuthTransitionProps {
  type: 'loading' | 'success' | 'logout';
  onComplete?: () => void;
}

export const AuthTransition: React.FC<AuthTransitionProps> = ({ type, onComplete }) => {
  const [dots, setDots] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          if ((type === 'success' || type === 'logout') && onComplete) {
            // Give a little extra time to see the success state
            setTimeout(onComplete, type === 'logout' ? 500 : 1000);
          }
          return 100;
        }
        return prev + (type === 'success' ? 5 : type === 'logout' ? 8 : 2);
      });
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [type, onComplete]);

  return (
    <div className="fixed inset-0 z-[200] bg-forge-bg flex items-center justify-center overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Cyberpunk Decorative Elements */}
      <div className="absolute top-0 left-0 w-full p-4 border-b border-white/5 flex justify-between items-center bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-forge-cyan" />
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-forge-cyan">System Protocol: {type === 'loading' ? 'AUTH_SYNC' : type === 'logout' ? 'SESSION_TERMINATE' : 'IDENTITY_VERIFIED'}</span>
        </div>
        <div className="text-[10px] font-mono uppercase text-white/40">
          SECURE_NODE_07
        </div>
      </div>

      <div className="relative w-full max-w-sm px-6 text-center">
        <AnimatePresence mode="wait">
          {type === 'loading' || type === 'logout' ? (
            <motion.div
              key={type}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="space-y-8"
            >
              {/* HUD Circle Animation */}
              <div className="relative w-32 h-32 mx-auto">
                <motion.div 
                  animate={{ rotate: type === 'logout' ? -360 : 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className={`absolute inset-0 border-2 border-dashed rounded-full ${type === 'logout' ? 'border-red-500/30' : 'border-forge-orange/30'}`}
                />
                <motion.div 
                  animate={{ rotate: type === 'logout' ? 360 : -360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 border border-forge-cyan/20 rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  {type === 'logout' ? (
                    <LogOut className="w-10 h-10 text-red-500 animate-pulse" />
                  ) : (
                    <Cpu className="w-10 h-10 text-forge-orange animate-pulse" />
                  )}
                </div>
                
                {/* HUD Scanning Line */}
                <motion.div 
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className={`absolute left-0 right-0 h-[1px] shadow-[0_0_10px_rgba(0,229,255,0.5)] z-10 ${type === 'logout' ? 'bg-red-500/50' : 'bg-forge-cyan/50'}`}
                />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-bold tracking-widest uppercase text-white">
                  {type === 'logout' ? 'Terminating SkillForge Link' : 'Initializing SkillForge Access'}{dots}
                </h2>
                <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-forge-cyan uppercase tracking-tighter">
                  {type === 'logout' ? (
                    <>
                      <span className="flex items-center gap-1 text-red-400"><Lock className="w-3 h-3" /> Closing Secure Tunnel</span>
                      <span className="opacity-30">|</span>
                      <span className="flex items-center gap-1 text-red-400">Wiping Cache</span>
                    </>
                  ) : (
                    <>
                      <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Encrypting Link</span>
                      <span className="opacity-30">|</span>
                      <span className="flex items-center gap-1"><Database className="w-3 h-3" /> Fetching Profile</span>
                    </>
                  )}
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="relative pt-4">
                <div className="h-1 bg-white/5 border border-white/10 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className={`h-full shadow-[0_0_15px_rgba(255,107,0,0.5)] ${type === 'logout' ? 'bg-red-500 shadow-red-500/50' : 'bg-forge-orange'}`}
                  />
                </div>
                <div className="flex justify-between mt-2 font-mono text-[8px] text-white/40">
                  <span>{type === 'logout' ? 'WIPE' : 'LOAD'}_MEM: {progress}%</span>
                  <span>BIT_RATE: 12.4 GB/S</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Success Badge */}
              <div className="relative w-32 h-32 mx-auto">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="absolute inset-0 bg-forge-cyan/10 border-2 border-forge-cyan rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.2)]"
                >
                  <Unlock className="w-12 h-12 text-forge-cyan" />
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 2] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 border border-forge-cyan rounded-full"
                />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-forge-cyan/10 border border-forge-cyan/20 rounded-full mb-2">
                  <ShieldCheck className="w-3 h-3 text-forge-cyan" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-forge-cyan">Identity Verified</span>
                </div>
                <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase italic">
                  Access Granted
                </h2>
                <p className="text-forge-text-dim text-xs font-medium max-w-[250px] mx-auto leading-relaxed">
                  Welcome to SkillForge AI. Your personalized neural workspace is now synchronized.
                </p>
              </div>

              {/* Feature Sync List */}
              <div className="grid grid-cols-2 gap-2 text-[8px] font-mono text-white/60 uppercase text-left pt-6 max-w-[280px] mx-auto">
                <div className="flex items-center gap-2 bg-white/5 p-2 border border-white/5">
                  <div className="w-1 h-1 bg-forge-cyan animate-pulse" />
                  Tutor Link: OK
                </div>
                <div className="flex items-center gap-2 bg-white/5 p-2 border border-white/5">
                  <div className="w-1 h-1 bg-forge-cyan animate-pulse" />
                  Assets: SYNCED
                </div>
                <div className="flex items-center gap-2 bg-white/5 p-2 border border-white/5">
                  <div className="w-1 h-1 bg-forge-cyan animate-pulse" />
                  SkillForge Core: ONLINE
                </div>
                <div className="flex items-center gap-2 bg-white/5 p-2 border border-white/5">
                  <div className="w-1 h-1 bg-forge-cyan animate-pulse" />
                  Neural: ACTIVE
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Side Status Indicators */}
      <div className="absolute bottom-8 left-8 flex flex-col gap-1">
        {[1,2,3,4,5].map(i => (
          <div key={i} className="h-[2px] w-4 bg-white/10" style={{ opacity: Math.random() }} />
        ))}
      </div>
      
      <div className="absolute top-1/2 right-8 -translate-y-1/2 flex flex-col gap-4">
        <div className="writing-vertical text-[8px] font-mono text-white/20 uppercase tracking-[0.5em]">
          SKILLFORGE_OS_V4.2
        </div>
      </div>
    </div>
  );
};
