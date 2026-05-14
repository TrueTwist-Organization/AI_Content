"use client";
import { useState, useEffect } from "react";
import { Search, FileText, Image as ImageIcon, Trash2, Edit, ExternalLink, X } from "lucide-react";
import BackButton from "@/components/BackButton";

export default function SavedContentPage() {
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    // Simulate user isolation
    const currentUser = localStorage.getItem("cf_user") || "demo_user";
    
    // Load saved data
    const saved = localStorage.getItem("cf_saved_v2");
    if (!saved) {
      localStorage.setItem("cf_saved_v2", JSON.stringify([]));
      setItems([]);
    } else {
      const parsed = JSON.parse(saved);
      setItems(parsed.filter((item: any) => item.userId === currentUser));
    }
  }, []);

  const handleDelete = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this saved content?")) return;
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    
    // Update local storage (keep other users' data)
    const allSaved = JSON.parse(localStorage.getItem("cf_saved_v2") || "[]");
    const updatedStorage = allSaved.filter((item: any) => item.id !== id);
    localStorage.setItem("cf_saved_v2", JSON.stringify(updatedStorage));
  };

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) || 
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500 relative">
      <BackButton />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Saved Content</h1>
          <p className="text-gray-400">View, search, and manage your saved generations.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved content..."
            className="w-full bg-black/40 backdrop-blur-md border border-gray-700/50 rounded-xl py-2 pl-10 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="glass-card p-12 text-center rounded-2xl border border-gray-800">
          <p className="text-gray-400">No saved content found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const Icon = item.type === "Image" ? ImageIcon : FileText;
            return (
              <div key={item.id} className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors flex flex-col group backdrop-blur-xl">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2 bg-black/50 rounded-lg ${item.color || 'text-primary'}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleDelete(item.id)} className="text-gray-400 hover:text-red-400 transition-colors bg-black/50 p-1.5 rounded-md" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-1 line-clamp-1 text-white">{item.title}</h3>
                <p className="text-sm text-gray-400 mb-6">{item.type} • {item.date}</p>
                
                <button 
                  onClick={() => setSelectedItem(item)}
                  className="mt-auto flex items-center justify-center gap-2 w-full py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl text-sm font-bold transition-colors"
                >
                  View Content <ExternalLink size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* View Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-card border border-primary/30 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 sm:p-6 border-b border-gray-800 gap-3 sm:gap-0">
              <div>
                <h3 className="text-xl font-bold text-white">{selectedItem.title}</h3>
                <p className="text-sm text-primary">{selectedItem.type} • {selectedItem.date}</p>
              </div>
              <button onClick={() => setSelectedItem(null)} className="text-gray-400 hover:text-white p-2 bg-black/50 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {selectedItem.type === "Image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={selectedItem.content} alt={selectedItem.title} className="w-full h-auto rounded-xl" />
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
