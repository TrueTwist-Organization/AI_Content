"use client";
import Link from "next/link";
import { Type, ImageIcon, Hash, AlignLeft, UserCircle, FileText, LayoutTemplate, Sparkles } from "lucide-react";

export default function AllToolsPage() {
  const tools = [
    {
      title: "AI Content Generator",
      description: "Generate all-in-one content: captions, hashtags, bio and more.",
      href: "/dashboard/content",
      icon: <Type className="text-white" size={24} />,
      color: "bg-primary"
    },
    {
      title: "Image Generator",
      description: "Create stunning and photorealistic visuals with Stability AI.",
      href: "/dashboard/image",
      icon: <ImageIcon className="text-white" size={24} />,
      color: "bg-secondary"
    },
    {
      title: "Caption Generator",
      description: "Write engaging and catchy captions for your social media posts.",
      href: "/dashboard/caption",
      icon: <Type className="text-white" size={24} />,
      color: "bg-accent"
    },
    {
      title: "Hashtag Generator",
      description: "Find the perfect trending hashtags to maximize your reach.",
      href: "/dashboard/hashtag",
      icon: <Hash className="text-white" size={24} />,
      color: "bg-blue-500"
    },
    {
      title: "Description Generator",
      description: "Generate compelling product or video descriptions instantly.",
      href: "/dashboard/description",
      icon: <AlignLeft className="text-white" size={24} />,
      color: "bg-green-500"
    },
    {
      title: "Bio Generator",
      description: "Generate creative profile bios for Instagram, Twitter, and TikTok.",
      href: "/dashboard/bio",
      icon: <UserCircle className="text-white" size={24} />,
      color: "bg-purple-500"
    },
    {
      title: "Blog Generator",
      description: "Write full SEO-optimized blog posts in seconds.",
      href: "/dashboard/blog",
      icon: <FileText className="text-white" size={24} />,
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <LayoutTemplate className="text-primary" /> All AI Tools
        </h1>
        <p className="text-gray-400">Explore our complete collection of AI-powered content generation tools.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tools.map((tool, idx) => (
          <Link key={idx} href={tool.href} className="group glass-card p-6 rounded-2xl border border-gray-800 hover:border-gray-500 transition-all flex flex-col h-full bg-black/40 backdrop-blur-md">
            <div className={`w-12 h-12 ${tool.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg`}>
              {tool.icon}
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors flex items-center justify-between">
              {tool.title}
            </h3>
            <p className="text-sm text-gray-400 flex-grow leading-relaxed">{tool.description}</p>
            <div className="mt-4 flex justify-end">
              <span className="text-xs font-semibold text-gray-500 group-hover:text-white transition-colors flex items-center gap-1">
                Use Tool <Sparkles size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
