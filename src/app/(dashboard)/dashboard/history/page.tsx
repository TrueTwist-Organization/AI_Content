"use client";
import { useState, useEffect } from "react";
import { Search, Filter, Play, FileText, Image as ImageIcon, X, Trash2 } from "lucide-react";
import BackButton from "@/components/BackButton";

export default function HistoryPage() {
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    // Simulate user isolation
    const currentUser = localStorage.getItem("cf_user") || "demo_user";
    
    // Load history data
    const history = localStorage.getItem("cf_history_v2");
    if (!history) {
      localStorage.setItem("cf_history_v2", JSON.stringify([]));
      setItems([]);
    } else {
      const parsed = JSON.parse(history);
      setItems(parsed.filter((item: any) => item.userId === currentUser));
    }
  }, []);

  const handleDelete = (id: number) => {
    if (!window.confirm("Delete this history record?")) return;
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    
    const allHistory = JSON.parse(localStorage.getItem("cf_history_v2") || "[]");
    const updatedStorage = allHistory.filter((item: any) => item.id !== id);
    localStorage.setItem("cf_history_v2", JSON.stringify(updatedStorage));
  };

  const filteredItems = items.filter(item => 
    item.topic.toLowerCase().includes(search.toLowerCase()) || 
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500 relative">
      <BackButton />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Generation History</h1>
          <p className="text-gray-400">Review, search, and manage your past generated content.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search history..."
              className="w-full bg-black/40 backdrop-blur-md border border-gray-700/50 rounded-xl py-2 pl-10 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <button className="bg-black/40 border border-gray-700/50 p-2.5 rounded-xl hover:bg-gray-800 transition-colors text-gray-300 backdrop-blur-md">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-gray-800/50 backdrop-blur-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black/40 border-b border-gray-800/80 text-sm text-gray-400">
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Topic / Prompt</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">No history found.</td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const Icon = item.type === "Image" ? ImageIcon : FileText;
                  return (
                    <tr key={item.id} className="hover:bg-primary/5 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 bg-black/50 rounded-lg ${item.color || 'text-primary'}`}>
                            <Icon size={16} />
                          </div>
                          <span className="font-medium text-white">{item.type}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-300 truncate max-w-[150px] md:max-w-[300px]">
                        {item.topic}
                      </td>
                      <td className="p-4 text-gray-400 text-sm">
                        {item.date}
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setSelectedItem(item)} className="text-primary hover:text-white flex items-center gap-1 text-sm font-bold bg-primary/10 px-3 py-1.5 rounded-lg transition-colors">
                            <Play size={14} /> View
                          </button>
                          <button onClick={() => handleDelete(item.id)} className="text-gray-400 hover:text-red-400 p-1.5 hover:bg-black/50 rounded-lg transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-card border border-primary/30 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 sm:p-6 border-b border-gray-800 gap-3 sm:gap-0">
              <div>
                <h3 className="text-xl font-bold text-white">{selectedItem.topic}</h3>
                <p className="text-sm text-primary">{selectedItem.type} • {selectedItem.date}</p>
              </div>
              <button onClick={() => setSelectedItem(null)} className="text-gray-400 hover:text-white p-2 bg-black/50 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {selectedItem.type === "Image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={selectedItem.content} alt={selectedItem.topic} className="w-full h-auto rounded-xl" />
              ) : (
                <div className="bg-black/40 p-4 rounded-xl text-gray-200 whitespace-pre-wrap border border-gray-800/50">
                  {selectedItem.content}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
