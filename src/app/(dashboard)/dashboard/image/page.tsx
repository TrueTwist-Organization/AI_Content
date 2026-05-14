"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useState } from "react";
import { Download, Save, RefreshCw, Wand2, ImageIcon, Check } from "lucide-react";
import { generateImageAction } from "@/actions/generate";
import { saveToHistory, saveContent } from "@/lib/storage";

import BackButton from "@/components/BackButton";

function ImageGeneratorPageContent() {
  const searchParams = useSearchParams();
  const platform = searchParams?.get('platform');
  const handle = searchParams?.get('handle');
  
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [aspectRatio, setAspectRatio] = useState("1:1");

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `contentforge-generated-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt) return;
    setLoading(true);
    
    try {
      const { response, error } = await generateImageAction(prompt, aspectRatio, platform, handle);
      if (error) {
        alert(error);
      } else if (response) {
        setImageUrl(response);
        saveToHistory("Image", prompt, response);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating the image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      <BackButton />
      <div>
        <h1 className="text-3xl font-bold mb-2">{platform ? `${platform} ` : ''}AI Image Generator</h1>
        <p className="text-gray-400">Describe what you want to see, and let our advanced AI create it.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Image Description</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. A realistic modern minimalist living room with neon accents, unreal engine 5, 4k resolution"
                  rows={6}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</label>
                <select 
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white focus:outline-none focus:border-secondary"
                >
                  <option value="1:1">1:1 (Square)</option>
                  <option value="16:9">16:9 (Landscape)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading || !prompt}
                className="w-full gradient-button text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {loading ? (
                  <RefreshCw className="animate-spin" size={20} />
                ) : (
                  <Wand2 size={20} />
                )}
                {loading ? "Generating Image..." : "Generate Image"}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className={`glass-card w-full ${
            aspectRatio === "16:9" ? "aspect-video" : 
            aspectRatio === "9:16" ? "aspect-[9/16]" : 
            "aspect-square"
          } rounded-2xl flex flex-col items-center justify-center border border-gray-800 overflow-hidden relative group transition-all duration-300`}>
            {imageUrl ? (
              <div className="w-full h-full flex flex-col">
                <div className="flex-1 min-h-0 relative group">
                  <img src={imageUrl} alt="Generated" className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center justify-center gap-4 backdrop-blur-sm">
                    <ActionButton icon={<Download />} label="Download" onClick={handleDownload} />
                    <ActionButton icon={<Save />} label="Save" onClick={() => { if(imageUrl) saveContent("Image", prompt, imageUrl); }} />
                    <ActionButton icon={<RefreshCw />} label="Regenerate" onClick={() => handleGenerate()} />
                  </div>
                </div>
                {/* Mobile Action Bar */}
                <div className="flex md:hidden bg-gray-900/90 border-t border-gray-800 p-4 justify-around items-center">
                  <button onClick={handleDownload} className="flex flex-col items-center gap-1 text-primary">
                    <Download size={20} />
                    <span className="text-[10px] uppercase font-bold">Download</span>
                  </button>
                  <button onClick={() => { if(imageUrl) saveContent("Image", prompt, imageUrl); }} className="flex flex-col items-center gap-1 text-secondary">
                    <Save size={20} />
                    <span className="text-[10px] uppercase font-bold">Save</span>
                  </button>
                  <button onClick={() => handleGenerate()} className="flex flex-col items-center gap-1 text-accent">
                    <RefreshCw size={20} />
                    <span className="text-[10px] uppercase font-bold">Retry</span>
                  </button>
                </div>
              </div>
            ) : loading ? (
              <div className="flex flex-col items-center gap-4 text-secondary">
                <RefreshCw size={48} className="animate-spin" />
                <p className="font-medium animate-pulse">Creating your masterpiece...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 text-gray-500">
                <ImageIcon size={64} className="opacity-50" />
                <p>Your generated image will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (onClick) onClick();
    setClicked(true);
    setTimeout(() => setClicked(false), 2000);
  };

  return (
    <button 
      onClick={handleClick}
      className={`glass-card p-4 rounded-full flex flex-col items-center gap-2 transition-transform hover:scale-110 ${clicked ? 'text-accent border-accent' : 'text-white border-gray-600'}`}
    >
      {clicked ? <Check size={24} /> : icon}
      <span className="text-xs font-medium">{clicked ? 'Done!' : label}</span>
    </button>
  );
}


export default function ImageGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <ImageGeneratorPageContent />
    </Suspense>
  );
}
