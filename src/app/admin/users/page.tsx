"use client";
import { useEffect, useState } from "react";
import { getAllUsers } from "@/actions/admin";
import { User, Zap, Mail, Calendar, Shield, CreditCard, Search, MoreVertical, Filter } from "lucide-react";

export default function UserManagementPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllUsers().then(setUsers);
  }, []);

  const togglePremium = (userId: string) => {
    setUsers(users.map(u => 
      u.id === userId 
      ? { ...u, plan: u.plan === "Premium" ? "Free" : "Premium" } 
      : u
    ));
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">User <span className="gradient-text">Management</span></h2>
          <p className="text-gray-400 mt-2">Oversee account status and subscription levels.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search users..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-900 border border-gray-800 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary w-64"
            />
          </div>
          <button className="bg-gray-900 border border-gray-800 p-3 rounded-2xl hover:bg-gray-800 transition-colors">
            <Filter size={20} className="text-gray-400" />
          </button>
        </div>
      </header>

      <div className="glass-card rounded-3xl border-gray-800/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800/50 bg-gray-900/40">
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-gray-500">User Details</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-gray-500">Subscription</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-gray-500">Joined</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-gray-500">Status</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/30">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-primary/[0.02] transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-white mb-0.5">{user.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1"><Mail size={12} /> {user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      user.plan === "Premium" ? "bg-primary/20 text-primary border border-primary/30" : "bg-gray-800 text-gray-400 border border-gray-700"
                    }`}>
                      {user.plan === "Premium" && <Zap size={10} />}
                      {user.plan}
                    </span>
                  </td>
                  <td className="p-6 text-sm text-gray-400">
                    <span className="flex items-center gap-2"><Calendar size={14} /> {user.joined}</span>
                  </td>
                  <td className="p-6">
                    <span className={`w-2 h-2 rounded-full inline-block mr-2 ${user.status === "Active" ? "bg-green-400 shadow-[0_0_8px_#22c55e]" : "bg-red-400 shadow-[0_0_8px_#ef4444]"}`} />
                    <span className="text-sm font-medium">{user.status}</span>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => togglePremium(user.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                          user.plan === "Premium" 
                          ? "border-red-400/30 text-red-100 hover:bg-red-400/10" 
                          : "border-primary/30 text-primary-foreground hover:bg-primary/10"
                        }`}
                      >
                        {user.plan === "Premium" ? "Demote to Free" : "Upgrade to Premium"}
                      </button>
                      <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-500">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
