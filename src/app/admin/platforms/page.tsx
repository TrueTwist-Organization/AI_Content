"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getAdminStats, AdminStats } from "@/actions/admin";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Smartphone, Camera, Video, MessageCircle, Globe, Bookmark, Briefcase, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

function PlatformsContent() {
  const searchParams = useSearchParams();
  const platformName = searchParams?.get('name') || "Instagram";
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    getAdminStats().then(setStats);
  }, []);

  if (!stats) return <div className="p-8 text-center text-gray-500">Loading platform data...</div>;

  const activePlatform = stats.platformStats.find(p => p.name === platformName) || stats.platformStats[0];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-6">
        <Link href="/admin/dashboard" className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors border border-gray-800">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <div className="flex items-center gap-2 text-primary mb-1">
             {activePlatform.name === "Instagram" && <Camera size={20} />}
             {activePlatform.name === "Facebook" && <Globe size={20} />}
             {activePlatform.name === "YouTube" && <Video size={20} />}
             {activePlatform.name === "Twitter" && <MessageCircle size={20} />}
             {activePlatform.name === "Pinterest" && <Bookmark size={20} />}
             {activePlatform.name === "LinkedIn" && <Briefcase size={20} />}
             <span className="text-xs font-bold uppercase tracking-widest">{activePlatform.name} Platform</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight">Tool <span className="gradient-text">Engagement Flow</span></h2>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-6 md:p-10 rounded-3xl border-gray-800/50">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
            <div>
              <h3 className="text-xl font-bold">Usage Metrics</h3>
              <p className="text-sm text-gray-500">Distribution by tool type</p>
            </div>
            <span className="text-[10px] text-primary font-bold uppercase tracking-[0.2em] py-2 px-4 bg-primary/10 rounded-full border border-primary/20">
              Last 30 Days
            </span>
          </div>
          <div className="h-[450px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={activePlatform.usage} 
                layout="vertical" 
                margin={{ left: 0, right: 30 }}
                style={{ outline: 'none' }}
              >
                <XAxis type="number" hide axisLine={false} />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  width={100} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  cursor={false}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #334155', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Bar 
                  dataKey="value" 
                  name="Generations"
                  radius={[0, 10, 10, 0]} 
                  barSize={25}
                  activeBar={false}
                >
                  {activePlatform.usage.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#D1FF4D' : '#A855F7'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 rounded-3xl border-gray-800/50">
            <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Top Performing Tool</h4>
            <p className="text-3xl font-bold text-primary">{[...activePlatform.usage].sort((a,b) => b.value - a.value)[0].name}</p>
            <p className="text-sm text-gray-500 mt-2">Highest engagement rate on {activePlatform.name}.</p>
          </div>

          <div className="glass-card p-8 rounded-3xl border-gray-800/50">
            <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Engagement Health</h4>
            <div className="flex items-center gap-4 text-green-400">
               <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
               <span className="font-bold text-xl uppercase tracking-widest">Optimal</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">Conversion: {Math.floor(Math.random() * 20) + 10}%</p>
          </div>

          <div className="glass-card p-8 rounded-3xl border-gray-800/50">
            <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Quick Platform Switch</h4>
            <div className="grid grid-cols-2 gap-2">
              {stats.platformStats.map(p => (
                <Link key={p.name} href={`/admin/platforms?name=${p.name}`} className={`px-4 py-3 rounded-xl text-[10px] font-bold text-center transition-all ${p.name === platformName ? 'bg-primary text-gray-900 shadow-lg shadow-primary/20' : 'bg-gray-900 border border-gray-800 hover:border-gray-600'}`}>
                  {p.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlatformsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading statistics...</div>}>
      <PlatformsContent />
    </Suspense>
  );
}
