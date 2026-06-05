import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeType = 'INDUSTRIAL' | 'MIDNIGHT' | 'PAPER';

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeType>(() => {
    return (localStorage.getItem('forge_theme') as ThemeType) || 'INDUSTRIAL';
  });

  useEffect(() => {
    localStorage.setItem('forge_theme', theme);
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme.toLowerCase());
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
