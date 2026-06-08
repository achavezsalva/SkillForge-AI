import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, LogIn, Sparkles, ShieldCheck, Zap, Mail, Lock, UserPlus } from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';

import { AuthTransition } from './AuthTransition';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { signIn, signInEmail, signUpEmail } = useFirebase();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('achavezsalva@gmail.com');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [selectedRole, setSelectedRole] = useState<'STUDENT' | 'INSTRUCTOR' | 'INVESTOR'>('STUDENT');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const formatError = (errMsg: string) => {
    if (errMsg.includes('auth/invalid-credential')) {
      return 'INCORRECT CREDENTIALS: THE EMAIL OR PASSWORD ENTERED DOES NOT MATCH OUR RECORDS. PLEASE VERIFY OR REGISTER A NEW IDENTITY.';
    }
    if (errMsg.includes('auth/user-not-found')) {
      return 'IDENTITY NOT FOUND: THIS EMAIL IS NOT REGISTERED. PLEASE INITIALIZE REGISTRATION.';
    }
    if (errMsg.includes('auth/wrong-password')) {
       return 'ACCESS DENIED: INVALID PASSWORD FOR THIS IDENTITY.';
    }
    return errMsg.toUpperCase();
  };

  const handleSuccess = () => {
    setSuccess(true);
    setTimeout(() => {
      onClose();
      setSuccess(false);
    }, 3200);
  };

  const handleGoogleAuth = async () => {
    try {
      setLoading(true);
      setError(null);
      await signIn();
      handleSuccess();
    } catch (err: any) {
      setError(formatError(err.message || 'Google authentication failed'));
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    try {
      setLoading(true);
      setError(null);
      if (isSignUp) {
        if (!fullName || !username) {
          setError('NAME AND USERNAME ARE REQUIRED FOR REGISTRATION.');
          setLoading(false);
          return;
        }
        await signUpEmail(email, password, fullName, username, selectedRole);
      } else {
        await signInEmail(email, password);
      }
      handleSuccess();
    } catch (err: any) {
      setError(formatError(err.message || 'Authentication failed'));
      setLoading(false);
    }
  };

  if (loading || success) {
    return (
      <AnimatePresence>
        {isOpen && (
          <AuthTransition 
            type={success ? 'success' : 'loading'} 
            onComplete={() => {
              if (success) {
                // Already handled by the second timeout in handleEmailAuth if needed, 
                // but let's be safe
              }
            }}
          />
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-forge-bg border border-forge-border overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-forge-orange" />
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-forge-text-dim hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-forge-bg overflow-hidden flex items-center justify-center border border-forge-orange/20 shadow-[0_0_20px_rgba(255,152,0,0.1)]">
                  <img src="/android-chrome-192x192.png" alt="SkillForge" className="w-12 h-12 rounded-xl" />
                </div>
              </div>

              <div className="text-center mb-6">
                <h2 className="text-xl font-serif italic text-white mb-2">
                  {isSignUp ? 'Initialize User Identity' : 'Secure Core Access'}
                </h2>
                <p className="text-forge-text-dim text-[10px] uppercase font-bold tracking-widest">
                  {isSignUp ? 'Registration Protocol Active' : 'Authentication Required'}
                </p>
              </div>

              {error && (
                <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[9px] uppercase font-bold text-center tracking-widest">
                  {error}
                </div>
              )}

              <form onSubmit={handleEmailAuth} className="space-y-4">
                {isSignUp && (
                  <>
                    <div className="space-y-2 mb-4">
                      <label className="text-[9px] uppercase font-bold text-forge-text-dim tracking-widest">Select Path</label>
                      <div className="grid grid-cols-3 gap-3">
                        <RoleButton 
                          active={selectedRole === 'STUDENT'} 
                          onClick={() => setSelectedRole('STUDENT')}
                          label="Apprentice"
                        />
                        <RoleButton 
                          active={selectedRole === 'INSTRUCTOR'} 
                          onClick={() => setSelectedRole('INSTRUCTOR')}
                          label="Instructor"
                        />
                        <RoleButton 
                          active={selectedRole === 'INVESTOR'} 
                          onClick={() => setSelectedRole('INVESTOR')}
                          label="Investor"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase font-bold text-forge-text-dim tracking-widest">Full Name</label>
                        <input 
                          required
                          type="text" 
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full bg-white/5 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase font-bold text-forge-text-dim tracking-widest">Username</label>
                        <input 
                          required
                          type="text" 
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="johndoe_ai"
                          className="w-full bg-white/5 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <label className="text-[9px] uppercase font-bold text-forge-text-dim tracking-widest">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] uppercase font-bold text-forge-text-dim tracking-widest">Password</label>
                  <input 
                    required
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-forge-border px-4 py-3 text-sm text-white focus:border-forge-orange/50 outline-none transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-forge-orange text-black h-12 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all text-[10px] disabled:opacity-50 mt-4"
                >
                  {loading ? 'Processing...' : isSignUp ? <><UserPlus className="w-4 h-4" /> Initialize Identity</> : <><LogIn className="w-4 h-4" /> Authenticate</>}
                </button>

                {!isSignUp && (
                  <button 
                    type="button"
                    onClick={handleGoogleAuth}
                    disabled={loading}
                    className="w-full bg-white/5 border border-white/10 text-white h-12 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 active:scale-95 transition-all text-[10px] disabled:opacity-50"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="currentColor" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with SkillForge (Google)
                  </button>
                )}

                <div className="flex flex-col gap-3 pt-6 border-t border-forge-border">
                  <button 
                    type="button"
                    onClick={() => {
                      setIsSignUp(!isSignUp);
                      setError(null);
                    }}
                    className="text-[9px] uppercase font-bold text-forge-orange tracking-[0.2em] hover:brightness-125 transition-all"
                  >
                    {isSignUp ? 'Already identified? Secure Access' : 'New Identity? Initialize Registration'}
                  </button>
                </div>
              </form>
              <p className="mt-8 text-center text-[10px] text-forge-text-dim uppercase tracking-[0.2em]">
                By continuing, you agree to our <span className="text-white hover:underline cursor-pointer">Terms of Service</span>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

function RoleButton({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`py-3 px-4 text-[9px] uppercase font-black tracking-widest border transition-all ${
        active 
          ? 'bg-forge-orange border-forge-orange text-black' 
          : 'bg-white/5 border-forge-border text-forge-text-dim hover:text-white'
      }`}
    >
      {label}
    </button>
  );
}

function FeatureItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-3 text-forge-text-muted text-xs font-medium">
      <div className="w-8 h-8 rounded-full bg-forge-orange/5 border border-forge-orange/10 flex items-center justify-center">
        {icon}
      </div>
      {text}
    </div>
  );
}
