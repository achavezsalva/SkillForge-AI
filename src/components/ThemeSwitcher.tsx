import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Box, Moon, Sun, Monitor, Check } from 'lucide-react';
import { useTheme, ThemeType } from '../contexts/ThemeContext';

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  const themes: { id: ThemeType; name: string; icon: React.ReactNode; color: string }[] = [
    { id: 'INDUSTRIAL', name: 'Industrial Forge', icon: <Box className="w-4 h-4" />, color: '#F27D26' },
    { id: 'MIDNIGHT', name: 'Midnight Ethereal', icon: <Moon className="w-4 h-4" />, color: '#06b6d4' },
    { id: 'PAPER', name: 'Paper & Ink', icon: <Sun className="w-4 h-4" />, color: '#15803d' },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 bg-forge-card border border-forge-border p-2 min-w-[200px] shadow-2xl backdrop-blur-xl"
          >
            <div className="px-3 py-2 border-b border-forge-border mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-forge-text-dim">Forge Aesthetics</span>
            </div>
            <div className="space-y-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-all group ${
                    theme === t.id 
                      ? 'bg-forge-orange/10 text-forge-orange' 
                      : 'text-forge-text-muted hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div style={{ color: t.color }}>{t.icon}</div>
                    {t.name}
                  </div>
                  {theme === t.id && <Check className="w-3 h-3" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-2xl transition-all duration-500 flex items-center justify-center group ${
          isOpen ? 'bg-forge-orange rotate-90' : 'bg-forge-card hover:bg-forge-nav border border-forge-border'
        }`}
      >
        <Palette className={`w-6 h-6 transition-all ${isOpen ? 'text-black' : 'text-forge-orange group-hover:scale-110'}`} />
      </button>
    </div>
  );
};
