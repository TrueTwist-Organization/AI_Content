"use client";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Copy, Save, RefreshCw, Wand2, Check, CalendarClock, CalendarDays, Clock, HelpCircle, AlertCircle, TrendingUp } from "lucide-react";
import { generateScheduleData } from "@/actions/generate";
import { saveToHistory, saveContent } from "@/lib/storage";

import BackButton from "@/components/BackButton";

function ScheduleContent() {
  const searchParams = useSearchParams();
  const platform = searchParams?.get('platform');
  const handle = searchParams?.get('handle');
  
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState<any>(null);
  
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setLoading(true);
    setResultData(null);
    setSaved(false);
    
    try {
      const { response, error } = await generateScheduleData(topic, platform, handle);
      if (error) {
        alert(error);
      } else if (response) {
        try {
          const parsed = JSON.parse(response);
          setResultData(parsed);
          saveToHistory("Smart Scheduling", topic, response);
        } catch (e) {
          alert("Failed to parse schedule data. Please try again.");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating schedule.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!resultData) return;
    navigator.clipboard.writeText(resultData.markdown_overview);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getSuggestions = (p?: string | null) => {
    switch (p?.toLowerCase()) {
      case "linkedin":
        return ["Weekly industry insights", "Product feature countdown", "Employee spotlight series", "Monthly newsletter recap"];
      case "youtube":
        return ["Daily Shorts series", "Weekly long-form tutorials", "Community poll updates", "Behind-the-scenes teasers"];
      case "instagram":
        return ["7-day Reels blitz", "User-generated content week", "Product launch countdown", "Educational Carousel series"];
      default:
        return ["30-day organic growth", "Weekly brand building", "Holiday promotion blitz", "Content variety mix"];
    }
  };

  const suggestions = getSuggestions(platform);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <BackButton />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black mb-2 flex items-center gap-3 tracking-tight">
            {platform ? <span className="text-teal-400">{platform}</span> : 'Smart'} Scheduling 
            <div className="p-2 bg-teal-500/10 rounded-xl border border-teal-500/20">
              <CalendarClock className="text-teal-400" size={28} />
            </div>
          </h1>
          <p className="text-gray-400 max-w-xl text-lg">AI-optimized posting schedule designed to hit peak engagement windows for your specific audience.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-gray-900/50 backdrop-blur-md border border-gray-800 p-4 rounded-2xl">
          <div className="w-12 h-12 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 border border-teal-500/30">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Global Peak Time</p>
            <p className="text-white font-mono font-bold text-lg">6:00 PM - 9:00 PM</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 md:p-10 rounded-3xl relative overflow-hidden group">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-teal-500/5 blur-[100px] rounded-full group-hover:bg-teal-500/10 transition-colors pointer-events-none" />
        
        <form onSubmit={handleGenerate} className="space-y-6 relative z-10">
           <div className="space-y-3">
             <label className="block text-sm font-bold text-gray-300 uppercase tracking-wider">What is your scheduling objective?</label>
             <div className="flex flex-wrap gap-2">
               {suggestions.map(suggestion => (
                 <button
                   key={suggestion}
                   type="button"
                   onClick={() => setTopic(suggestion)}
                   className="text-xs px-4 py-2 rounded-full bg-gray-800/40 text-gray-400 hover:bg-teal-500/20 hover:text-teal-300 transition-all border border-gray-700/50 hover:border-teal-500/30 font-medium"
                 >
                   {suggestion}
                 </button>
               ))}
             </div>
           </div>

           <div className="flex flex-col sm:flex-row gap-4">
             <div className="flex-1 relative">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. 30-day launch strategy for a skincare brand"
                  className="w-full bg-black/40 border border-gray-700/50 rounded-2xl py-4 pl-6 pr-4 text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/50 placeholder:text-gray-500 text-lg transition-all"
                />
             </div>
             <button
                type="submit"
                disabled={loading || !topic}
                className="bg-teal-500 hover:bg-teal-400 text-black px-10 py-4 rounded-2xl font-black flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95 shadow-xl shadow-teal-500/10"
              >
                {loading ? <RefreshCw className="animate-spin" size={20} /> : <Wand2 size={20} />}
                {loading ? "Optimizing..." : "Magic Schedule"}
              </button>
           </div>
         </form>
       </div>

      {resultData && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
           {/* Summary Stats Row */}
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="glass-card p-5 rounded-2xl border border-gray-800/50">
                <p className="text-gray-500 text-xs font-bold uppercase mb-1">Total Posts</p>
                <p className="text-2xl font-black text-white">{resultData.schedule_items?.length || 0}</p>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-gray-800/50">
                <p className="text-gray-500 text-xs font-bold uppercase mb-1">Avg. Frequency</p>
                <p className="text-2xl font-black text-teal-400">1.2/day</p>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-gray-800/50">
                <p className="text-gray-500 text-xs font-bold uppercase mb-1">Reach Potential</p>
                <p className="text-2xl font-black text-blue-400">+45%</p>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-gray-800/50">
                <p className="text-gray-500 text-xs font-bold uppercase mb-1">Optimal Platform</p>
                <p className="text-xl font-black text-purple-400 uppercase tracking-tighter">{platform || 'Omnichannel'}</p>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Detailed Overview */}
              <div className="lg:col-span-2 glass-card border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                 <div className="bg-gray-900/80 border-b border-gray-800 px-6 py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="font-black flex items-center gap-2 text-teal-400 tracking-tight text-xl">
                    <CalendarDays size={22} /> Strategic Roadmap
                  </h3>
                  <div className="flex gap-2">
                    <button onClick={handleCopy} className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all text-sm font-bold text-white border border-gray-700">
                      {copied ? <Check size={16} className="text-teal-400" /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button onClick={() => { saveContent("Smart Scheduling", topic, JSON.stringify(resultData)); setSaved(true); }} className="flex items-center gap-2 px-4 py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 rounded-xl transition-all text-sm font-bold border border-teal-500/20">
                      {saved ? <Check size={16} /> : <Save size={16} />} {saved ? 'Saved' : 'Save Plan'}
                    </button>
                  </div>
                </div>
                <div className="p-8 text-gray-300 whitespace-pre-wrap font-medium text-lg leading-relaxed bg-gray-900/30">
                  {resultData.markdown_overview}
                </div>
              </div>

              {/* Timing Insights Sidebar */}
              <div className="space-y-6">
                <div className="glass-card p-6 rounded-3xl border border-teal-500/20 bg-teal-500/5">
                  <h4 className="font-black text-white mb-4 flex items-center gap-2">
                    <Clock size={18} className="text-teal-400" /> Peak Engagement
                  </h4>
                  <div className="space-y-4">
                    {[
                      { l: 'Mon', p: '85%' },
                      { l: 'Wed', p: '95%' },
                      { l: 'Fri', p: '90%' },
                      { l: 'Sun', p: '70%' },
                    ].map(day => (
                      <div key={day.l} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-gray-500 uppercase">
                          <span>{day.l}</span>
                          <span className="text-teal-400">{day.p}</span>
                        </div>
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-teal-500 rounded-full" style={{ width: day.p }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4">
                   <div className="flex items-center gap-3 text-amber-400">
                      <AlertCircle size={20} />
                      <p className="font-bold text-sm">AI Tip</p>
                   </div>
                   <p className="text-sm text-gray-400 leading-relaxed font-medium">
                     For {platform || 'Social Media'}, consistent posting at 09:00 AM PST generates 3.2x more comments than evening posts.
                   </p>
                </div>
              </div>
           </div>

           {/* Schedule Display */}
           <div className="glass-card border border-gray-800 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-gray-900/80 border-b border-gray-800 px-5 sm:px-8 py-4 sm:py-6">
                <h3 className="font-black flex items-center gap-3 text-white tracking-tight text-lg sm:text-2xl">
                  <CalendarDays size={22} className="text-teal-400 sm:w-7 sm:h-7" /> Weekly Content Pipeline
                </h3>
              </div>
              
              {/* Desktop Table View (Hidden on mobile) */}
              <div className="hidden lg:block p-0 bg-gray-900/10 overflow-x-auto custom-scrollbar">
                 {resultData.schedule_items && (
                    <table className="w-full text-left border-collapse min-w-[900px]">
                      <thead>
                        <tr className="bg-gray-900/50 text-gray-500 text-xs font-black uppercase tracking-widest border-b border-gray-800">
                          <th className="py-5 px-8">Schedule</th>
                          <th className="py-5 px-8">Content Type</th>
                          <th className="py-5 px-8">Hook Topic</th>
                          <th className="py-5 px-8">Meta Data</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-800/50">
                        {resultData.schedule_items.map((row: any, i: number) => (
                           <tr key={i} className="hover:bg-teal-500/[0.02] transition-colors group">
                             <td className="py-6 px-8">
                                <div className="font-black text-white group-hover:text-teal-400 transition-colors uppercase tracking-tighter text-lg">{row.day}</div>
                                <div className="text-sm font-mono text-gray-500 flex items-center gap-1 opacity-70">
                                  <Clock size={12} /> {row.time}
                                </div>
                             </td>
                             <td className="py-6 px-8">
                               <span className="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap shadow-sm shadow-teal-500/5">
                                  {row.type}
                               </span>
                             </td>
                             <td className="py-6 px-8">
                                <div className="font-bold text-gray-200 text-lg mb-1 group-hover:translate-x-1 transition-transform">{row.topic}</div>
                                <p className="text-gray-500 text-sm max-w-md line-clamp-2 italic font-medium">"{row.caption_snippet}"</p>
                             </td>
                             <td className="py-6 px-8">
                                <div className="flex flex-wrap gap-1.5">
                                   {row.hashtags?.split(' ').slice(0,3).map((tag: string, tid: number) => (
                                      <span key={tid} className="text-blue-500/70 text-[10px] font-bold px-2 py-0.5 bg-blue-500/5 rounded border border-blue-500/10">{tag}</span>
                                   ))}
                                </div>
                             </td>
                           </tr>
                        ))}
                      </tbody>
                    </table>
                 )}
              </div>

              {/* Mobile Card View (Hidden on desktop) */}
              <div className="lg:hidden divide-y divide-gray-800/50 bg-gray-900/20">
                {resultData.schedule_items?.map((row: any, i: number) => (
                  <div key={i} className="p-5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-black text-teal-400 uppercase tracking-tighter text-xl leading-none">{row.day}</div>
                        <div className="text-xs font-mono text-gray-500 mt-1 flex items-center gap-1">
                          <Clock size={12} /> {row.time}
                        </div>
                      </div>
                      <span className="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                        {row.type}
                      </span>
                    </div>
                    
                    <div>
                      <div className="font-bold text-gray-100 text-base mb-1">{row.topic}</div>
                      <p className="text-gray-400 text-sm italic line-clamp-3 leading-relaxed">"{row.caption_snippet}"</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {row.hashtags?.split(' ').slice(0, 4).map((tag: string, tid: number) => (
                        <span key={tid} className="text-blue-400/80 text-[10px] font-bold px-2 py-0.5 bg-blue-500/5 rounded border border-blue-500/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
        </div>
      )}
    </div>
  );
}

export default function ScheduleGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <ScheduleContent />
    </Suspense>
  );
}
