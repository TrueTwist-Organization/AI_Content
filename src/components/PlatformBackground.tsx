"use client";

import { useSearchParams } from "next/navigation";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaXTwitter, FaLinkedin, FaPinterest } from "react-icons/fa6";
import { Lock } from "lucide-react";
import { useEffect, useState } from "react";

const getPlatformTheme = (p: string | null) => {
  if (!p) return null;
  const pLower = p.toLowerCase();
  switch (pLower) {
    case 'facebook': return { 
      primary: '#2563EB', secondary: '#3B82F6', accent: '#60A5FA', 
      glow: 'rgba(37, 99, 235, 0.4)', icon: FaFacebook, bgGlow: 'rgba(37, 99, 235, 0.12)',
      backgroundColor: '#040E29', cardBackground: 'rgba(15, 25, 55, 0.7)'
    };
    case 'instagram': return { 
      primary: '#D946EF', secondary: '#F43F5E', accent: '#F59E0B', 
      glow: 'rgba(217, 70, 239, 0.4)', icon: FaInstagram, bgGlow: 'rgba(217, 70, 239, 0.12)',
      backgroundColor: '#1A0313', cardBackground: 'rgba(40, 10, 30, 0.7)'
    };
    case 'youtube': return { 
      primary: '#DC2626', secondary: '#EF4444', accent: '#F87171', 
      glow: 'rgba(220, 38, 38, 0.4)', icon: FaYoutube, bgGlow: 'rgba(220, 38, 38, 0.12)',
      backgroundColor: '#1A0505', cardBackground: 'rgba(40, 10, 10, 0.7)'
    };
    case 'twitter': return { 
      primary: '#FFFFFF', secondary: '#F1F5F9', accent: '#E2E8F0', 
      glow: 'rgba(255, 255, 255, 0.3)', icon: FaXTwitter, bgGlow: 'rgba(255, 255, 255, 0.08)',
      backgroundColor: '#000000', cardBackground: 'rgba(15, 15, 15, 0.8)'
    };
    case 'linkedin': return { 
      primary: '#1D4ED8', secondary: '#2563EB', accent: '#3B82F6', 
      glow: 'rgba(29, 78, 216, 0.4)', icon: FaLinkedin, bgGlow: 'rgba(29, 78, 216, 0.12)',
      backgroundColor: '#020B1E', cardBackground: 'rgba(10, 20, 45, 0.7)'
    };
    case 'pinterest': return { 
      primary: '#E11D48', secondary: '#F43F5E', accent: '#FB7185', 
      glow: 'rgba(225, 29, 72, 0.4)', icon: FaPinterest, bgGlow: 'rgba(225, 29, 72, 0.12)',
      backgroundColor: '#1F0408', cardBackground: 'rgba(45, 10, 15, 0.7)'
    };
    default: return { 
      primary: '#38BDF8', secondary: '#818CF8', accent: '#F472B6', 
      glow: 'rgba(56, 189, 248, 0.5)', icon: Lock, bgGlow: 'rgba(255, 255, 255, 0.05)',
      backgroundColor: '#020617', cardBackground: 'rgba(11, 17, 32, 0.7)'
    };
  }
};

export default function PlatformBackground() {
  const searchParams = useSearchParams();
  const platform = searchParams?.get("platform");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Dynamically override the global theme when a platform is selected
    if (platform) {
      const theme = getPlatformTheme(platform);
      if (theme) {
        document.documentElement.style.setProperty('--primary', theme.primary);
        document.documentElement.style.setProperty('--secondary', theme.secondary);
        document.documentElement.style.setProperty('--accent', theme.accent);
        document.documentElement.style.setProperty('--glow', theme.glow);
        document.documentElement.style.setProperty('--background', theme.backgroundColor);
        document.documentElement.style.setProperty('--card-background', theme.cardBackground);
      }
    } else {
      // Revert to defaults (clearing the inline styles falls back to globals.css variables)
      document.documentElement.style.removeProperty('--primary');
      document.documentElement.style.removeProperty('--secondary');
      document.documentElement.style.removeProperty('--accent');
      document.documentElement.style.removeProperty('--glow');
      document.documentElement.style.removeProperty('--background');
      document.documentElement.style.removeProperty('--card-background');
    }
    
    return () => {
      // Cleanup on unmount
      document.documentElement.style.removeProperty('--primary');
      document.documentElement.style.removeProperty('--secondary');
      document.documentElement.style.removeProperty('--accent');
      document.documentElement.style.removeProperty('--glow');
      document.documentElement.style.removeProperty('--background');
      document.documentElement.style.removeProperty('--card-background');
    }
  }, [platform]);

  if (!mounted || !platform) return null;

  const theme = getPlatformTheme(platform);
  if (!theme) return null;

  const { bgGlow, icon: BackgroundIcon } = theme;

  // Generate a scattered pattern of small icons
  const iconPattern = Array.from({ length: 40 }).map((_, i) => {
    // Use pseudo-random consistent positions
    const top = ((i * 17) % 100) + '%';
    const left = ((i * 23) % 100) + '%';
    const size = ((i % 3) * 10 + 20) + 'px'; // Mix of 20px, 30px, 40px
    const opacity = (i % 2 === 0) ? 0.04 : 0.02;
    const animationDelay = (i % 5) + 's';
    const animationDuration = (10 + (i % 10)) + 's';

    return (
      <div 
        key={i} 
        className="absolute pointer-events-none mix-blend-screen animate-pulse"
        style={{
          top, left, fontSize: size, opacity,
          animationDelay, animationDuration
        }}
      >
        <BackgroundIcon />
      </div>
    );
  });

  return (
    <>
      <div 
        className="fixed inset-0 pointer-events-none z-[-1] transition-colors duration-1000 md:ml-64"
        style={{ 
          background: `radial-gradient(circle at center, ${bgGlow} 0%, transparent 80%)` 
        }}
      />
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden md:ml-64">
        {iconPattern}
      </div>
    </>
  );
}
