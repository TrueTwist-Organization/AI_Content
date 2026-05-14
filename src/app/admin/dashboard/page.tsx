"use client";
import { useEffect, useState } from "react";
import { Users, Zap, TrendingUp, Smartphone, Camera, Video, MessageCircle, Globe, Bookmark, Briefcase } from "lucide-react";
import { getAdminStats, AdminStats } from "@/actions/admin";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    getAdminStats().then(setStats);
  }, []);

  if (!stats) return <div className="p-8 text-center text-gray-500">Loading platform data...</div>;

  const quickStats = [
    { label: "Total Platform Users", value: stats.totalUsers, icon: <Users className="text-primary" />, trend: "+12%" },
    { label: "Premium Accounts", value: stats.premiumUsers, icon: <Zap className="text-secondary" />, trend: "+5%" },
    { label: "AI Generations", value: stats.totalGenerations.toLocaleString(), icon: <TrendingUp className="text-accent" />, trend: "+24%" },
  ];

  const COLORS = ['#D1FF4D', '#A855F7', '#3B82F6', '#EF4444', '#F59E0B', '#10B981'];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">Executive <span className="gradient-text">Overview</span></h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Global metrics across all integrated social platforms.</p>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Last Updated</p>
          <p className="font-mono text-primary">Just now</p>
        </div>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickStats.map((stat, i) => (
          <div key={i} className="glass-card p-6 sm:p-8 rounded-3xl border border-gray-800/50 relative overflow-hidden group hover:border-primary/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
              {stat.icon}
            </div>
            <p className="text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-3">
              <h3 className="text-3xl sm:text-4xl font-bold">{stat.value}</h3>
              <span className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-gray-800/50">
          <h3 className="text-xl font-bold mb-8">User Distribution by Platform</h3>
          <div className="h-[300px] sm:h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={stats.platformStats} 
                layout="vertical"
                margin={{ left: 10, right: 30, top: 0, bottom: 0 }}
              >
                <XAxis type="number" hide axisLine={false} />
                <YAxis 
                  dataKey="name" 
                  type="category"
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  width={70}
                />
                <Tooltip 
                  cursor={false}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #334155', color: '#fff' }}
                />
                <Bar 
                  dataKey="users" 
                  name="Generations"
                  radius={[0, 10, 10, 0]} 
                  barSize={25}
                >
                  {stats.platformStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-gray-800/50 flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold mb-4">Account Types</h3>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Premium', value: stats.premiumUsers },
                    { name: 'Free', value: stats.totalUsers - stats.premiumUsers }
                  ]}
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                   <Cell fill="#D1FF4D" />
                   <Cell fill="#1e293b" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-3xl font-bold text-primary">{stats.totalUsers > 0 ? Math.round((stats.premiumUsers / stats.totalUsers) * 100) : 0}%</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest text-center">Premium</p>
            </div>
          </div>
          <div className="flex gap-6 mt-4">
             <div className="flex items-center gap-2">
               <div className="w-3 h-3 bg-primary rounded-full" />
               <span className="text-[10px] text-gray-400 uppercase tracking-wider">Premium ({stats.premiumUsers})</span>
             </div>
             <div className="flex items-center gap-2">
               <div className="w-3 h-3 bg-gray-800 rounded-full" />
               <span className="text-[10px] text-gray-400 uppercase tracking-wider">Free ({stats.totalUsers - stats.premiumUsers})</span>
             </div>
          </div>
        </div>
      </div>

      {/* Platform Drilldown Section */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold">Platform Drilldown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.platformStats.map((p, i) => (
            <Link key={i} href={`/admin/platforms?name=${p.name}`} className="glass-card p-6 rounded-2xl hover:border-primary/50 transition-all group border border-gray-800/50">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                  {p.name === "Instagram" && <Camera size={20} />}
                  {p.name === "Facebook" && <Globe size={20} />}
                  {p.name === "YouTube" && <Video size={20} />}
                  {p.name === "Twitter" && <MessageCircle size={20} />}
                  {p.name === "Pinterest" && <Bookmark size={20} />}
                  {p.name === "LinkedIn" && <Briefcase size={20} />}
                </div>
                <span className="text-[10px] text-gray-500 font-mono">#{i + 1}</span>
              </div>
              <p className="font-bold text-white group-hover:translate-x-1 transition-transform">{p.name}</p>
              <p className="text-xs text-gray-400 mt-1">{p.users} Users Active</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold">Recent Activity</h3>
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest bg-gray-900 px-3 py-1 rounded-full border border-gray-800">Live Feed</span>
        </div>
        <div className="glass-card rounded-[2rem] border border-gray-800/50 overflow-hidden bg-gray-900/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-800/50 bg-gray-900/60">
                  <th className="p-5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">User Identity</th>
                  <th className="p-5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Tool</th>
                  <th className="p-5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Platform</th>
                  <th className="p-5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/30">
                {stats.recentActivity.map((activity) => (
                  <tr key={activity.id} className="hover:bg-primary/[0.03] transition-colors group">
                    <td className="p-5 text-sm font-medium text-gray-200">{activity.user}</td>
                    <td className="p-5">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border border-primary/20">
                        {activity.tool}
                      </span>
                    </td>
                    <td className="p-5 text-sm text-gray-400">{activity.platform}</td>
                    <td className="p-5 text-xs text-gray-500 font-mono">{activity.date}</td>
                  </tr>
                ))}
                {stats.recentActivity.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-10 text-center text-gray-600 italic text-sm">No recent activity found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function Link({ href, children, ...props }: any) {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
