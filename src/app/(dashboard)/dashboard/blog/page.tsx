"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useState } from "react";
import { FileText, Wand2, RefreshCw, Copy, Save, Download } from "lucide-react";
import { generateBlog } from "@/actions/generate";
import { saveToHistory, saveContent } from "@/lib/storage";
import BackButton from "@/components/BackButton";

function BlogGeneratorPageContent() {
  const searchParams = useSearchParams();
  const platform = searchParams?.get('platform');
  const handle = searchParams?.get('handle');
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);
  const [blogPost, setBlogPost] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setLoading(true);
    
    try {
      const { response, error } = await generateBlog(topic, keywords, tone, platform, handle);
      if (error) {
        alert(error);
      } else if (response) {
        setBlogPost(response);
        saveToHistory("Blog", topic, response);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating blog.");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!blogPost) return;
    const blob = new Blob([blogPost], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `blog-post-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <BackButton />
      <div>
        <h1 className="text-3xl font-bold mb-2">{platform ? `${platform} ` : ''}Blog Generator</h1>
        <p className="text-gray-400">Generate fully structured, SEO-optimized blog posts in seconds.</p>
      </div>

      <div className="glass-card p-6 md:p-8 rounded-2xl">
        <form onSubmit={handleGenerate} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Blog Topic / Title</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 5 Trends in Modern Jewellery for 2024"
              className="w-full bg-gray-900 border border-gray-700 rounded-xl py-4 pl-4 pr-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Keywords (Optional)</label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g. luxury, aesthetic, gold"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Tone of Voice</label>
              <select 
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <option>Professional</option>
                <option>Engaging</option>
                <option>Informative</option>
                <option>Humorous</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !topic}
            className="w-full gradient-button text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <RefreshCw className="animate-spin" size={20} />
            ) : (
              <Wand2 size={20} />
            )}
            {loading ? "Writing Blog..." : "Generate Blog Post"}
          </button>
        </form>
      </div>

      {blogPost && (
        <div className="glass-card border border-gray-800 rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-gray-900/80 border-b border-gray-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h3 className="font-bold flex items-center gap-2 text-accent">
              <FileText size={18} /> Generated Blog Post
            </h3>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                <Copy size={16} /> Copy
              </button>
              <button onClick={() => { if(blogPost) saveContent("Blog", topic, blogPost); alert("Saved!"); }} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                <Save size={16} /> Save
              </button>
              <button onClick={handleExport} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium text-gray-300 hover:text-white">
                <Download size={16} /> Export
              </button>
            </div>
          </div>
          <div className="p-8 prose prose-invert max-w-none text-gray-300 whitespace-pre-wrap font-sans text-base leading-loose">
            {blogPost}
          </div>
        </div>
      )}
    </div>
  );
}


export default function BlogGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <BlogGeneratorPageContent />
    </Suspense>
  );
}
