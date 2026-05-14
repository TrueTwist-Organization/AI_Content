"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Copy, Save, RefreshCw, Wand2, Check, TrendingUp, Anchor } from "lucide-react";
import { generateContent } from "@/actions/generate";
import BackButton from "@/components/BackButton";
import { saveToHistory, saveContent } from "@/lib/storage";

function ViralHooksGeneratorContent() {
  const searchParams = useSearchParams();
  const platform = searchParams?.get('platform');
  const handle = searchParams?.get('handle');
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setLoading(true);
    setSaved(false);
    
    try {
      const { response, error } = await generateContent(topic, "Viral Hook", platform, handle);
      if (error) {
        alert(error);
      } else if (response) {
        setResult(response);
        saveToHistory("Viral Hooks", topic, response);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating hooks.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <BackButton />
      <div>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          {platform ? `${platform} ` : ''}Viral Hooks Generator <TrendingUp className="text-rose-500" />
        </h1>
        <p className="text-gray-400">Stop the scroll with magnetic hooks that force your audience to pay attention.</p>
      </div>

      <div className="glass-card p-6 md:p-8 rounded-2xl">
        <form onSubmit={handleGenerate} className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">What is your video or post about?</label>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 5 hidden morning habits for 10x energy"
              className="flex-1 bg-gray-900 border border-gray-700 rounded-xl py-4 flex pl-4 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
            <button
              type="submit"
              disabled={loading || !topic}
              className="bg-rose-600 hover:bg-rose-500 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? <RefreshCw className="animate-spin" size={20} /> : <Wand2 size={20} />}
              {loading ? "Hooking..." : "Generate Hooks"}
            </button>
          </div>
        </form>
      </div>

      {result && (
        <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
           <div className="bg-gray-900/80 border-b border-gray-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h3 className="font-bold flex items-center gap-2 text-rose-400">
              <Anchor size={18} /> Scrool-Stopping Hooks
            </h3>
            <div className="flex gap-2">
              <button onClick={handleCopy} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                {copied ? <Check size={16} className="text-rose-500" /> : <Copy size={16} />} {copied ? 'Copied!' : 'Copy'}
              </button>
              <button onClick={() => { saveContent("Viral Hooks", topic, result); setSaved(true); }} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                {saved ? <Check size={16} className="text-rose-400" /> : <Save size={16} />} {saved ? 'Saved!' : 'Save'}
              </button>
            </div>
          </div>
          <div className="p-3 sm:p-8 space-y-4 bg-black/20">
             {result.split('\n').filter(line => line.trim() && line.length > 5).map((hook, i) => {
                const cleanHook = hook
                  .replace(/^\d+[\.\)]\s*/, '') // Remove numbers
                  .replace(/^[-*+>]\s*/, '')    // Remove bullet points/quotes
                  .replace(/[*_~`]/g, '')       // Remove all markdown symbols (*, _, ~, `)
                  .replace(/^hook\s*:?\s*/i, '') // Remove "Hook:" prefix if present
                  .trim();
                
                return (
                  <div key={i} className="flex items-start gap-3 sm:gap-4 bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/60 hover:border-rose-500/40 transition-all group shadow-sm overflow-hidden">
                     <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-black text-[10px] sm:text-xs flex-shrink-0 mt-0.5 shadow-inner">
                        {i + 1}
                     </div>
                     <p className="text-gray-200 text-sm sm:text-lg font-medium leading-relaxed group-hover:text-white transition-colors break-words overflow-hidden">
                       {cleanHook}
                     </p>
                  </div>
                )
             })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ViralHooksGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <ViralHooksGeneratorContent />
    </Suspense>
  );
}
