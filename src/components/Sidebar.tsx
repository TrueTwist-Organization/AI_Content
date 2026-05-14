"use client";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Type,
  AlignLeft,
  UserCircle,
  FileText,
  TrendingUp,
  Save,
  History,
  LogOut,
  Menu,
  X,
  Camera,
  Share2,
  Video,
  MessageCircle,
  Bookmark,
  Briefcase,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useState, useEffect, Suspense } from "react";

import { FaInstagram, FaFacebook, FaYoutube, FaTwitter, FaXTwitter, FaLinkedin, FaPinterest } from "react-icons/fa6";

const getPlatformIcon = (name: string) => {
  switch (name) {
    case "Instagram": return FaInstagram;
    case "Facebook": return FaFacebook;
    case "YouTube": return FaYoutube;
    case "Twitter": return FaXTwitter;
    case "Pinterest": return FaPinterest;
    case "LinkedIn": return FaLinkedin;
    default: return Share2;
  }
};

const platforms = [
  "Instagram",
  "Facebook",
  "YouTube",
  "Twitter",
  "Pinterest",
  "LinkedIn"
];

const platformTools = [
  { name: "Bio", icon: UserCircle, path: "/dashboard/bio" },
  { name: "Blog", icon: FileText, path: "/dashboard/blog" },
  { name: "Caption", icon: Type, path: "/dashboard/caption" },
  { name: "Description", icon: AlignLeft, path: "/dashboard/description" },
  { name: "Image", icon: ImageIcon, path: "/dashboard/image" },
  { name: "Strategy", icon: TrendingUp, path: "/dashboard/strategy" },
];

function SidebarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activePlatform = searchParams?.get("platform");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-0 left-0 w-full glass-card z-50 px-4 py-3 flex items-center justify-between border-b border-gray-800">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="font-bold">ContentForge</span>
        </Link>
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 glass-card border-r border-gray-800 transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-[0]' : '-translate-x-full'} flex flex-col`}>
        {/* Logo (Desktop) */}
        <Link href="/dashboard" className="p-6 hidden md:flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(202,240,8,0.5)]">
            <span className="text-black font-bold text-lg">C</span>
          </div>
          <span className="font-bold text-xl gradient-text">ContentForge AI</span>
        </Link>

        {/* Scrollable Menu */}
        <div className="flex-1 overflow-y-auto px-4 py-4 md:py-0 space-y-2 mt-16 md:mt-0 custom-scrollbar">
          
          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${pathname === "/dashboard" && !activePlatform
                ? "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(202,240,8,0.15)] font-bold tracking-wide"
                : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`}
          >
            <LayoutDashboard size={18} />
            <span className="font-medium text-sm">Dashboard Overview</span>
          </Link>

          <div className="py-2">
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Platforms</p>
            {platforms.map((platform) => {
              const Icon = getPlatformIcon(platform);
              const isActivePlatform = activePlatform === platform;
              
              return (
                <Link
                  key={platform}
                  href={`/dashboard?platform=${platform}`}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all duration-200 mb-1 ${isActivePlatform
                      ? "bg-gray-800 text-white font-bold border-l-2 border-primary"
                      : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={isActivePlatform ? "text-primary" : ""} />
                    <span className="font-medium text-sm tracking-wide">{platform}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="py-2">
           <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Workspace</p>
            <Link
              href="/dashboard/saved"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${pathname === "/dashboard/saved"
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                }`}
            >
              <Save size={18} />
              <span className="font-medium text-sm tracking-wide">Saved Content</span>
            </Link>
            
            <Link
              href="/dashboard/history"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 mt-1 rounded-xl transition-all duration-200 ${pathname === "/dashboard/history"
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                }`}
            >
              <History size={18} />
              <span className="font-medium text-sm tracking-wide">History</span>
            </Link>
          </div>
        </div>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-800">
          <button onClick={() => { localStorage.clear(); window.location.href = '/'; }} className="flex w-full items-center gap-3 px-4 py-3 text-red-400/80 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200">
            <LogOut size={18} />
            <span className="font-medium text-sm tracking-wide">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default function Sidebar() {
  return (
    <Suspense fallback={<div className="w-64 glass-card border-r border-gray-800 h-full"></div>}>
      <SidebarContent />
    </Suspense>
  )
}
