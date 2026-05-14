"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Copy, Save, RefreshCw, Wand2, Check, Search, Hash } from "lucide-react";
import { generateContent } from "@/actions/generate";
import BackButton from "@/components/BackButton";
import { saveToHistory, saveContent } from "@/lib/storage";

function HashtagGeneratorContent() {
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
      const { response, error } = await generateContent(topic, "Hashtag Optimizer", platform, handle);
      if (error) {
        alert(error);
      } else if (response) {
        setResult(response);
        saveToHistory("Hashtags", topic, response);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating hashtags.");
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
          {platform ? `${platform} ` : ''}Hashtag Optimizer <Search className="text-indigo-500" />
        </h1>
        <p className="text-gray-400">Find the perfect mix of trending and niche hashtags for maximum visibility.</p>
      </div>

      <div className="glass-card p-6 md:p-8 rounded-2xl">
        <form onSubmit={handleGenerate} className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">Enter your post topic or niche</label>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Minimalist photography tips"
              className="flex-1 bg-gray-900 border border-gray-700 rounded-xl py-4 flex pl-4 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !topic}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? <RefreshCw className="animate-spin" size={20} /> : <Wand2 size={20} />}
              {loading ? "Optimizing..." : "Analyze Hashtags"}
            </button>
          </div>
        </form>
      </div>

      {result && (
        <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
           <div className="bg-gray-900/80 border-b border-gray-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h3 className="font-bold flex items-center gap-2 text-indigo-400">
              <Hash size={18} /> Optimized Hashtags
            </h3>
            <div className="flex gap-2">
              <button onClick={handleCopy} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                {copied ? <Check size={16} className="text-indigo-500" /> : <Copy size={16} />} {copied ? 'Copied!' : 'Copy'}
              </button>
              <button onClick={() => { saveContent("Hashtags", topic, result); setSaved(true); }} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                {saved ? <Check size={16} className="text-indigo-400" /> : <Save size={16} />} {saved ? 'Saved!' : 'Save'}
              </button>
            </div>
          </div>
          <div className="p-8 text-indigo-300 whitespace-pre-wrap font-mono text-lg leading-relaxed flex flex-wrap gap-2">
             {result.split(' ').map((tag, i) => (
                <span key={i} className="bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-lg hover:bg-indigo-500/20 transition-colors cursor-default">
                  {tag.startsWith('#') ? tag : `#${tag}`}
                </span>
             ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function HashtagGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <HashtagGeneratorContent />
    </Suspense>
  );
}
