"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Copy, Save, Edit, RefreshCw, Wand2, Check } from "lucide-react";
import { generateAllContent } from "@/actions/generate";
import { saveToHistory, saveContent } from "@/lib/storage";

type ContentResult = {
  type: string;
  content: string;
};

function ContentGeneratorPageContent() {
  // useSearchParams inside Suspense normally but for simplicity we wrap or ignore warnings or provide simple fallback.
  // We'll use a standard approach for Nextjs client components with search params
  return <ContentGenerator />;
}

import BackButton from "@/components/BackButton";

function ContentGenerator() {
  const searchParams = useSearchParams();
  const platform = searchParams?.get('platform');
  const handle = searchParams?.get('handle');
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ContentResult[]>([]);


  useEffect(() => {
    const q = searchParams.get("topic");
    if (q) setTopic(q);
  }, [searchParams]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setLoading(true);
    setResults([]);
    
    try {
      const { results, error } = await generateAllContent(topic, platform, handle);
      if (error) {
        alert(error);
      } else if (results) {
        setResults(results);
        results.forEach(r => saveToHistory(r.type, topic, r.content));
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating content.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl max-auto space-y-6 animate-in fade-in duration-500">
      <BackButton />
      <div>
        <h1 className="text-3xl font-bold mb-2">{platform ? `${platform} ` : ''}AI Content Generator</h1>
        <p className="text-gray-400">Generate multiple types of content from a single topic or idea.</p>
      </div>

      <div className="glass-card p-6 md:p-8 rounded-2xl">
        <form onSubmit={handleGenerate} className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">Enter Topic</label>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. modern jewellery brand"
              className="flex-1 bg-gray-900 border border-gray-700 rounded-xl py-4 flex pl-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              disabled={loading || !topic}
              className="gradient-button text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <RefreshCw className="animate-spin" size={20} />
              ) : (
                <Wand2 size={20} />
              )}
              {loading ? "Generating..." : "Generate Content"}
            </button>
          </div>
        </form>
      </div>

      {/* Results Container */}
      {results.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Generated Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((result, idx) => (
              <ResultCard key={idx} result={result} delay={idx * 100} topic={topic} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ResultCard({ result, delay, topic }: { result: ContentResult, delay: number, topic: string }) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    saveContent(result.type, topic, result.content);
    setSaved(true);
  };

  return (
    <div 
      className="glass-card p-6 rounded-2xl flex flex-col border border-gray-800 animate-in fade-in slide-in-from-bottom-4" 
      style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-primary">{result.type}</h3>
        <div className="flex items-center gap-1">
          <button onClick={handleCopy} className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white" title="Copy">
            {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
          </button>
          <button onClick={handleSave} className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white" title="Save">
            {saved ? <Check size={16} className="text-secondary" /> : <Save size={16} />}
          </button>
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white" title="Edit">
            <Edit size={16} />
          </button>
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white" title="Regenerate">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>
      <div className="bg-gray-900/50 rounded-xl p-4 flex-1 text-gray-300 whitespace-pre-wrap text-sm leading-relaxed border border-gray-800/50">
        {typeof result.content === 'object' ? JSON.stringify(result.content, null, 2) : result.content}
      </div>
    </div>
  );
}


export default function ContentGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <ContentGeneratorPageContent />
    </Suspense>
  );
}
