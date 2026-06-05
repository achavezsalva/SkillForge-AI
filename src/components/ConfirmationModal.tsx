import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, X, ShieldAlert } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  confirmVariant?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm Action',
  confirmVariant = 'danger',
  isLoading = false
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-forge-card border border-forge-border p-8 shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-forge-text-dim hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                confirmVariant === 'danger' ? 'bg-forge-error/10 text-forge-error' : 'bg-forge-orange/10 text-forge-orange'
              }`}>
                {confirmVariant === 'danger' ? <ShieldAlert className="w-8 h-8" /> : <AlertTriangle className="w-8 h-8" />}
              </div>

              <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                {title}
              </h3>
              
              <div className="px-4 py-2 border-y border-forge-border mb-6">
                <p className="text-[10px] font-black text-forge-text-dim uppercase tracking-[0.2em]">
                  Security Protocol Enforcement
                </p>
              </div>

              <p className="text-forge-text-muted text-sm leading-relaxed mb-8">
                {message}
              </p>

              <div className="grid grid-cols-2 gap-4 w-full">
                <button
                  onClick={onClose}
                  className="px-6 py-3 border border-forge-border text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/5 transition-all"
                >
                  Terminate
                </button>
                <button
                  onClick={onConfirm}
                  disabled={isLoading}
                  className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all shadow-lg ${
                    confirmVariant === 'danger' 
                      ? 'bg-forge-error text-white hover:bg-forge-error/90 shadow-forge-error/20' 
                      : 'bg-forge-orange text-black hover:bg-forge-orange/90 shadow-forge-orange/20'
                  } disabled:opacity-50`}
                >
                  {isLoading ? 'Processing...' : confirmLabel}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
