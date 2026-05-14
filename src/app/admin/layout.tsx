"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Users, Settings, LogOut, ShieldCheck, Globe, Menu, X } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Overview", icon: <LayoutDashboard size={20} />, path: "/admin/dashboard" },
    { name: "User Management", icon: <Users size={20} />, path: "/admin/users" },
    { name: "Platform Stats", icon: <Globe size={20} />, path: "/admin/platforms" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row relative">
      <div className="fixed inset-0 bg-[#050505] pointer-events-none -z-10" />
      {/* Mobile Header */}
      {!isSidebarOpen && (
        <div className="md:hidden flex items-center justify-between p-4 glass-card m-3 rounded-2xl border-gray-800/50 z-50 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-primary" size={24} />
            <span className="font-bold">AdminForge</span>
          </div>
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-gray-800 rounded-lg text-white">
            <Menu size={24} />
          </button>
        </div>
      )}

      {/* Sidebar - Collapsible on Mobile */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-40
        w-80 h-[100dvh] md:h-screen p-3 transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="glass-card h-full rounded-[2rem] border border-gray-800/50 flex flex-col overflow-hidden bg-[#0a0a0a]/90 backdrop-blur-xl">
          <Link href="/admin/dashboard" className="p-8 border-b border-gray-800/50 flex items-center justify-between hover:bg-gray-800/30 transition-colors group/header">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30 group-hover/header:scale-110 transition-transform">
                <ShieldCheck className="text-primary" size={24} />
              </div>
              <div>
                <h1 className="font-bold text-xl tracking-tight">Admin<span className="text-primary">Forge</span></h1>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Management v2.0</p>
              </div>
            </div>
            <button onClick={(e) => { e.preventDefault(); setIsSidebarOpen(false); }} className="md:hidden p-2 hover:bg-gray-800 rounded-lg">
              <X size={20} />
            </button>
          </Link>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto mt-4 custom-scrollbar">
            {menuItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-medium ${
                  pathname === item.path 
                  ? "bg-primary text-gray-900 shadow-lg shadow-primary/40 scale-[1.02]" 
                  : "text-gray-400 hover:text-white hover:bg-gray-800/40"
                }`}
              >
                <span className={pathname === item.path ? "text-gray-900" : "text-primary/70"}>{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="p-6 border-t border-gray-800/50">
            <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all font-medium text-left">
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-30 md:hidden backdrop-blur-md"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 w-full max-w-full overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
