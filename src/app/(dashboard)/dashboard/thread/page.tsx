"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Copy, Save, RefreshCw, Wand2, Check, Type, Layers } from "lucide-react";
import { generateContent } from "@/actions/generate";
import BackButton from "@/components/BackButton";
import { saveToHistory, saveContent } from "@/lib/storage";

function ThreadGeneratorContent() {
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
      const { response, error } = await generateContent(topic, "Thread", platform, handle);
      if (error) {
        alert(error);
      } else if (response) {
        setResult(response);
        saveToHistory("Thread", topic, response);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating thread.");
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
          {platform ? `${platform} ` : ''}Thread Generator <Type className="text-sky-500" />
        </h1>
        <p className="text-gray-400">Turn any idea into a high-engagement viral thread with hooks and transitions.</p>
      </div>

      <div className="glass-card p-6 md:p-8 rounded-2xl">
        <form onSubmit={handleGenerate} className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">What is the core topic of your thread?</label>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 10 productivity hacks I wish I knew at 20"
              className="flex-1 bg-gray-900 border border-gray-700 rounded-xl py-4 flex pl-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            />
            <button
              type="submit"
              disabled={loading || !topic}
              className="bg-sky-600 hover:bg-sky-500 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? <RefreshCw className="animate-spin" size={20} /> : <Wand2 size={20} />}
              {loading ? "Writing Thread..." : "Generate Thread"}
            </button>
          </div>
        </form>
      </div>

      {result && (
        <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
           <div className="bg-gray-900/80 border-b border-gray-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h3 className="font-bold flex items-center gap-2 text-sky-400">
              <Layers size={18} /> Viral Thread Result
            </h3>
            <div className="flex gap-2">
              <button onClick={handleCopy} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                {copied ? <Check size={16} className="text-sky-500" /> : <Copy size={16} />} {copied ? 'Copied!' : 'Copy'}
              </button>
              <button onClick={() => { saveContent("Thread", topic, result); setSaved(true); }} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                {saved ? <Check size={16} className="text-sky-400" /> : <Save size={16} />} {saved ? 'Saved!' : 'Save'}
              </button>
            </div>
          </div>
          <div className="p-3 sm:p-8 space-y-6 bg-black/20">
             {result.split('\n\n').filter(p => p.trim().length > 10).map((post, i) => {
                const cleanPost = post
                  .replace(/^\d+[\.\)]\s*/, '') // Remove numbers
                  .replace(/^[-*+>]\s*/, '')    // Remove bullet points/quotes
                  .replace(/[*_~`]/g, '')       // Remove all markdown symbols
                  .trim();
                
                return (
                  <div key={i} className="bg-gray-900/60 p-5 sm:p-7 rounded-2xl border border-gray-800/80 relative shadow-xl backdrop-blur-sm group hover:border-sky-500/30 transition-all overflow-hidden">
                     <div className="absolute -top-3 left-5 sm:left-6 bg-sky-600 text-white text-[9px] sm:text-[10px] font-black px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md uppercase tracking-widest shadow-lg group-hover:bg-sky-500 transition-colors">
                        Post {i + 1}
                     </div>
                     <p className="text-gray-200 text-sm sm:text-lg leading-relaxed font-medium break-words">
                        {cleanPost}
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

export default function ThreadGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <ThreadGeneratorContent />
    </Suspense>
  );
}
