"use client";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Copy, Save, RefreshCw, Wand2, Check, TrendingUp, Target, Users, BookOpen, Clock, Activity, Zap, PlayCircle, Image as ImageIcon, Heart, PieChartIcon } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { generateStrategyData } from "@/actions/generate";
import { saveToHistory, saveContent } from "@/lib/storage";

import BackButton from "@/components/BackButton";

function StrategyContent() {
  const searchParams = useSearchParams();
  const platform = searchParams?.get('platform');
  const handle = searchParams?.get('handle');
  
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState<any>(null);
  
  const COLORS = ['#D1FF4D', '#A78BFA', '#F472B6', '#38BDF8', '#FBBF24', '#34D399'];
  
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setLoading(true);
    setResultData(null);
    
    try {
      const { response, error } = await generateStrategyData(topic, platform, handle);
      if (error) {
        alert(error);
      } else if (response) {
        try {
          const parsed = JSON.parse(response);
          setResultData(parsed);
          saveToHistory("Strategy", topic, response); // Save raw JSON string
        } catch (e) {
          alert("Failed to parse strategy data. Please try again.");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating strategy.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!resultData) return;
    navigator.clipboard.writeText(resultData.executive_summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };                                                                                                          
                                                                                                                                                                                          
  const getSuggestions = (p?: string | null) => {                                                                                                                                           
    switch (p?.toLowerCase()) {                                                                                                                                                             
      case "linkedin":                                                                                                                                                                      
        return ["B2B lead generation", "Thought leadership strategy", "Company page growth", "Professional networking"];                                                                    
      case "youtube":                                                                                                                                                                       
        return ["Channel subscriber growth", "New video series launch", "Search & SEO strategy", "Audience retention plan"];                                                                
      case "instagram":                                                                                                                                                                     
        return ["Reels viral growth", "Influencer collaboration", "Visual aesthetic overhaul", "Store conversion plan"];                                                                    
      case "facebook":                                                                                                                                                                      
        return ["Community group engagement", "Local business awareness", "Ad spend optimization", "Event promotion"];                                                                      
      case "twitter":                                                                                                                                                                       
        return ["Viral thread strategy", "Industry networking", "Real-time engagement", "Product launch build-up"];                                                                         
      case "pinterest":                                                                                                                                                                     
        return ["E-commerce traffic driver", "Seasonal product boards", "Inspirational visibility", "Pin save optimization"];                                                               
      default:                                                                                                                                                                              
        return ["30-day organic growth", "New product launch", "Brand awareness campaign", "Audience engagement boost"];                                                                    
    }                                                                                                                                                                                       
  };                                                                                                                                                                                        
                                                                                                                                                                                          
  const suggestions = getSuggestions(platform);                                                                                                                                             
                                                                                                                                                                                          
  return (                                                                                                                                                                                  
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500 pb-10">
      <BackButton />
      <div className="px-1">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{platform ? `${platform} ` : ''}Strategy Planner</h1>
        <p className="text-gray-400 text-sm sm:text-base">Generate an AI-powered content strategy with visual scheduling.</p>
      </div>

      <div className="glass-card p-5 sm:p-8 rounded-2xl">
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="flex flex-col space-y-3 mb-1">
             <label className="block text-sm font-medium text-gray-300">What is the goal or focus of your strategy?</label>
             <div className="flex flex-wrap gap-2">
               <span className="text-xs text-gray-500 flex items-center mr-1">💡 Quick Select:</span>
               {suggestions.map(suggestion => (
                 <button
                    key={suggestion}
                    type="button"
                    onClick={() => setTopic(suggestion)}
                    className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-gray-800/80 text-gray-300 hover:bg-blue-500/20 hover:text-blue-300 transition-colors border border-gray-700 hover:border-blue-500/30"
                 >
                   {suggestion}
                 </button>
               ))}
             </div>
           </div>
           <div className="flex flex-col sm:flex-row gap-4">
             <input
               type="text"
               value={topic}
               onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. 30-day growth plan"
               className="flex-1 bg-gray-900 border border-gray-700 rounded-xl py-3 sm:py-4 pl-4 text-sm sm:text-base text-white focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
             />
             <button
                type="submit"
                disabled={loading || !topic}
                className="gradient-button text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {loading ? <RefreshCw className="animate-spin" size={18} /> : <Wand2 size={18} />}
                {loading ? "Generating..." : "Generate Strategy"}
              </button>
           </div>
          </form>
       </div>

      {resultData && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5">
           {/* Executive Summary & Audience Row */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Executive Summary */}
              <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden lg:col-span-2 flex flex-col">
                <div className="bg-gray-900/80 border-b border-gray-800 px-5 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                  <h3 className="font-bold flex items-center gap-2 text-primary">
                    <TrendingUp size={18} /> Executive Summary
                  </h3>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button onClick={handleCopy} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-gray-800/50 hover:bg-gray-800 rounded-lg transition-colors text-xs font-medium text-gray-300 hover:text-white border border-gray-700">
                      {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button onClick={() => { saveContent("Strategy", topic, JSON.stringify(resultData)); setSaved(true); }} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-gray-800/50 hover:bg-gray-800 rounded-lg transition-colors text-xs font-medium text-gray-300 hover:text-white border border-gray-700">
                      {saved ? <Check size={14} className="text-secondary" /> : <Save size={14} />} {saved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>
                <div className="p-5 sm:p-6 text-gray-300 whitespace-pre-wrap font-sans text-sm sm:text-base leading-relaxed bg-gray-900/30 flex-1">
                  {resultData.executive_summary}
                </div>
              </div>

              {/* Target Audience */}
              <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden">
                <div className="bg-gray-900/80 border-b border-gray-800 px-6 py-4">
                  <h3 className="font-bold flex items-center gap-2 text-pink-400">
                    <Users size={18} /> Target Audience
                  </h3>
                </div>
                <div className="p-6 bg-gray-900/30 space-y-5">
                  <div>
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-1">Demographics</p>
                    <p className="text-gray-200 font-medium text-sm sm:text-base">{resultData.target_audience?.demographics}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-1">Primary Desire</p>
                    <p className="text-pink-300 font-medium text-sm sm:text-base">{resultData.target_audience?.primary_desire}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-2">Pain Points</p>
                    <ul className="space-y-1.5">
                      {resultData.target_audience?.pain_points?.map((pt: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-400">
                          <span className="text-pink-500/50 mt-1">•</span> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
           </div>

           {/* Content Pillars */}
           <div className="space-y-4">
             <h3 className="text-xl font-bold flex items-center gap-2 text-secondary">
               <Target size={22} /> Content Pillars
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {resultData.content_pillars?.map((pillar: any, index: number) => {
                  const icons = [<BookOpen size={24}/>, <PlayCircle size={24}/>, <Heart size={24}/>, <Zap size={24}/>, <ImageIcon size={24}/>];
                  const icon = icons[index % icons.length];
                  return (
                    <div key={index} className="glass-card border border-gray-800/60 p-6 rounded-2xl hover:border-gray-600 transition-colors">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-gray-800 rounded-xl" style={{color: COLORS[index % COLORS.length]}}>{icon}</div>
                        <span className="font-bold text-gray-200 bg-gray-800 px-3 py-1 rounded-full text-xs">{pillar.weight}%</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-100 mb-2">{pillar.title}</h4>
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{pillar.description}</p>
                    </div>
                  )
               })}
             </div>

             {/* Dynamic Pie Chart for Content Pillars */}
             {resultData.content_pillars && resultData.content_pillars.length > 0 && (
               <div className="mt-8 glass-card border border-gray-800 rounded-2xl p-5 sm:p-6">
                 <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-white">
                   <PieChartIcon size={20} className="text-primary" /> Content Breakdown
                 </h3>
                 <div className="h-[350px] sm:h-[400px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={resultData.content_pillars.map((p: any) => ({
                           name: p.title,
                           value: parseFloat(p.weight?.toString().replace(/[^0-9.]/g, '') || "0")
                         }))}
                         cx="50%"
                         cy="45%"
                         innerRadius={60}
                         outerRadius={100}
                         paddingAngle={5}
                         dataKey="value"
                         stroke="none"
                       >
                         {resultData.content_pillars.map((entry: any, index: number) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                         ))}
                       </Pie>
                       <Tooltip
                         contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '0.5rem', color: '#fff' }}
                         itemStyle={{ color: '#fff' }}
                         formatter={(value) => [`${value}%`, 'Weight']}
                       />
                       <Legend 
                         verticalAlign="bottom" 
                         align="center" 
                         iconType="circle" 
                         wrapperStyle={{paddingTop: '30px', fontSize: '11px', lineHeight: '20px'}} 
                       />
                     </PieChart>
                   </ResponsiveContainer>
                 </div>
               </div>
             )}
           </div>

           {/* Roadmap & KPIs */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Actionable Roadmap */}
              <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden flex flex-col">
                <div className="bg-gray-900/80 border-b border-gray-800 px-6 py-4">
                  <h3 className="font-bold flex items-center gap-2 text-accent">
                    <Clock size={18} /> Execution Roadmap
                  </h3>
                </div>
                <div className="p-4 sm:p-6 bg-gray-900/30 flex-1">
                   <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-accent before:to-gray-800">
                      {resultData.roadmap?.map((step: any, i: number) => (
                        <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-gray-900 bg-accent text-gray-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110">
                            <span className="text-[10px] font-bold">{i+1}</span>
                          </div>
                          <div className="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-800 bg-gray-900/50 shadow-lg hover:border-accent/30 transition-colors">
                            <div className="mb-2">
                              <span className="font-bold text-accent text-xs uppercase tracking-widest">{step.phase}</span>
                            </div>
                            <div className="text-gray-300 text-sm leading-relaxed">{step.action}</div>
                          </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* KPIs & Goals */}
              <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden flex flex-col">
                <div className="bg-gray-900/80 border-b border-gray-800 px-6 py-4">
                  <h3 className="font-bold flex items-center gap-2 text-teal-400">
                    <Activity size={18} /> Core KPIs & Metrics
                  </h3>
                </div>
                <div className="p-6 bg-gray-900/30 flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {resultData.kpis?.map((kpi: any, idx: number) => (
                    <div key={idx} className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-5 flex flex-col justify-center items-center text-center break-words overflow-hidden w-full transition-all hover:bg-gray-800/60">
                      <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-2">{kpi.metric}</p>
                      <p className="text-lg sm:text-xl font-bold font-mono text-teal-300 break-words w-full">{kpi.target}</p>
                    </div>
                  ))}
                </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

export default function StrategyGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <StrategyContent />
    </Suspense>
  );
}
