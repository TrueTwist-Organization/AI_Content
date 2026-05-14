"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeColors = {
  primary: string;
  glow: string;
  secondary: string;
  card: string;
};

type ThemeContextType = {
  theme: ThemeColors;
  setTheme: (colors: ThemeColors) => void;
};

const defaultTheme: ThemeColors = {
  primary: '#818CF8', // Default indigo
  glow: 'rgba(129, 140, 248, 0.5)',
  secondary: '#0F172A', // Default background
  card: 'rgba(11, 17, 32, 0.7)', // Default card
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeColors>(defaultTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', theme.primary);
    root.style.setProperty('--primary-glow', theme.glow);
    root.style.setProperty('--secondary-color', theme.secondary);
    root.style.setProperty('--card-bg-color', theme.card);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
