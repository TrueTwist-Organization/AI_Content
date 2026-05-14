"use client";
import { useState, useEffect, Suspense } from "react";
import { Copy, FileText, ImageIcon, Search, Zap, Loader2, Type, AlignLeft, UserCircle, TrendingUp, Lock, CheckCircle2, AlertCircle, CalendarClock } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { fetchSocialProfile, SocialProfile } from "@/actions/social";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaXTwitter, FaLinkedin, FaPinterest } from "react-icons/fa6";
import BackButton from "@/components/BackButton";

function DashboardContent() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [connectedProfiles, setConnectedProfiles] = useState<Record<string, SocialProfile>>({});
  const [authHandle, setAuthHandle] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const platform = searchParams?.get("platform");

  useEffect(() => {
    const stored = localStorage.getItem("connectedProfiles");
    if (stored) {
      setConnectedProfiles(JSON.parse(stored));
    } else {
      // Migrate old string auth
      const oldStored = localStorage.getItem("connectedPlatforms");
      if (oldStored) {
        const oldData = JSON.parse(oldStored);
        const migrated: Record<string, SocialProfile> = {};
        for (const [p, h] of Object.entries(oldData)) {
          migrated[p] = { username: h as string, fullName: h as string, platform: p, bio: "", followers: 0, following: 0, posts: 0, profilePic: "", verified: false };
        }
        setConnectedProfiles(migrated);
      }
    }
  }, []);

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!platform || !authHandle) return;
    
    setAuthLoading(true);
    setAuthError("");
    
    try {
      const { profile, error } = await fetchSocialProfile(authHandle, platform);
      
      if (error) {
        setAuthError(error);
      } else if (profile) {
        const newConnected = { ...connectedProfiles, [platform]: profile };
        setConnectedProfiles(newConnected);
        localStorage.setItem("connectedProfiles", JSON.stringify(newConnected));
        setAuthHandle("");
      }
    } catch (err: any) {
      setAuthError(err.message || "Failed to connect to platform");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleDisconnect = () => {
    if (!platform) return;
    const newConn = {...connectedProfiles};
    delete newConn[platform];
    setConnectedProfiles(newConn);
    localStorage.setItem("connectedProfiles", JSON.stringify(newConn));
  };

  const handleQuickGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea) return;
    setLoading(true);
    // Simulate generation and pass query param
    setTimeout(() => {
      setLoading(false);
      const handleParam = platform && connectedProfiles[platform] ? `&handle=${encodeURIComponent(connectedProfiles[platform].username)}` : '';
      router.push(`/dashboard/content?topic=${encodeURIComponent(idea)}${platform ? `&platform=${platform}` : ''}${handleParam}`);
    }, 1500);
  };

  const getPlatformTools = (p: string, profile?: SocialProfile) => {
    const handleQ = profile ? `&handle=${encodeURIComponent(profile.username)}` : "";
    return [
      { title: "Bio", description: `Generate a perfect profile bio for ${p}.`, icon: <UserCircle className="text-white" size={20} />, href: `/dashboard/bio?platform=${p}${handleQ}`, color: "bg-blue-500" },
      { title: "Blog", description: `Write full SEO-optimized blogs tailored to ${p}.`, icon: <FileText className="text-white" size={20} />, href: `/dashboard/blog?platform=${p}${handleQ}`, color: "bg-green-500" },
      { title: "Caption", description: `Generate high-converting captions for ${p}.`, icon: <Type className="text-white" size={20} />, href: `/dashboard/caption?platform=${p}${handleQ}`, color: "bg-purple-500" },
      { title: "Description", description: `Write detailed product or video descriptions for ${p}.`, icon: <AlignLeft className="text-white" size={20} />, href: `/dashboard/description?platform=${p}${handleQ}`, color: "bg-yellow-500" },
      { title: "Image", description: `Create stunning visuals perfect for ${p}.`, icon: <ImageIcon className="text-white" size={20} />, href: `/dashboard/image?platform=${p}${handleQ}`, color: "bg-pink-500" },
      { title: "Ad Copy", description: `World-class persuasive ad copy for ${p}.`, icon: <Zap className="text-white" size={20} />, href: `/dashboard/adcopy?platform=${p}${handleQ}`, color: "bg-orange-500" },
      { title: "Hashtag Optimizer", description: `SEO-friendly trending hashtags for ${p}.`, icon: <Search className="text-white" size={20} />, href: `/dashboard/hashtag?platform=${p}${handleQ}`, color: "bg-indigo-500" },
      // Show Thread Generator only for Instagram, Twitter, and LinkedIn
      ...(p === "Instagram" || p === "Twitter" || p === "LinkedIn" ? [{ 
        title: "Thread Generator", 
        description: `Viral multi-post threads for ${p}.`, 
        icon: <Type className="text-white" size={20} />, 
        href: `/dashboard/thread?platform=${p}${handleQ}`, 
        color: "bg-sky-500" 
      }] : []),
      { title: "Viral Hooks", description: `Stop-the-scroll magnetic hooks for ${p}.`, icon: <TrendingUp className="text-white" size={20} />, href: `/dashboard/hooks?platform=${p}${handleQ}`, color: "bg-rose-500" },
      { title: "Smart Scheduling", description: `AI-powered auto scheduling for ${p}.`, icon: <CalendarClock className="text-white" size={20} />, href: `/dashboard/schedule?platform=${p}${handleQ}`, color: "bg-teal-500" },
      { title: "Strategy", description: `Generate a full content strategy for ${p}.`, icon: <TrendingUp className="text-white" size={20} />, href: `/dashboard/strategy?platform=${p}${handleQ}`, color: "bg-red-500", large: p === "Pinterest" || p === "YouTube" || p === "Facebook" },
    ];
  };

  if (platform) {
    const isConnected = !!connectedProfiles[platform];

    if (!isConnected) {
      return (
        <>
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center justify-center min-h-[70vh]">
            <div className="glass-card p-10 md:p-14 rounded-3xl max-w-md w-full relative overflow-hidden backdrop-blur-2xl">
              {(() => {
                const getPlatformIcon = (p: string) => {
                  switch (p?.toLowerCase()) {
                    case 'facebook': return { bg: 'bg-blue-600 shadow-blue-500/20', icon: <FaFacebook size={28} className="text-white" /> };
                    case 'instagram': return { bg: 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-pink-500/20', icon: <FaInstagram size={28} className="text-white" /> };
                    case 'youtube': return { bg: 'bg-red-600 shadow-red-500/20', icon: <FaYoutube size={28} className="text-white" /> };
                    case 'twitter': return { bg: 'bg-white shadow-gray-200/20', icon: <FaXTwitter size={28} className="text-black" /> };
                    case 'linkedin': return { bg: 'bg-blue-700 shadow-blue-500/20', icon: <FaLinkedin size={28} className="text-white" /> };
                    case 'pinterest': return { bg: 'bg-red-500 shadow-red-500/20', icon: <FaPinterest size={28} className="text-white" /> };
                    default: return { bg: 'bg-gray-800 shadow-gray-500/20', icon: <Lock size={28} className="text-white" /> };
                  }
                };
                const { bg, icon } = getPlatformIcon(platform);
                return (
                  <div className="flex flex-col items-center mb-8">
                    <div className={`w-16 h-16 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      {icon}
                    </div>
                    <h2 className="text-2xl font-bold">Log into {platform}</h2>
                    <p className="text-gray-400 text-sm mt-2 text-center text-balance">
                      Connect your account to enable highly personalized AI content generation.
                    </p>
                  </div>
                );
              })()}
              
              <form onSubmit={async (e) => {
                e.preventDefault();
                if (!authHandle) return;
                setAuthLoading(true);
                setAuthError("");
                
                // Simulate real auth delay
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                try {
                  const { profile, error } = await fetchSocialProfile(authHandle, platform);
                  if (error) {
                    setAuthError(error);
                  } else if (profile) {
                    const newConnected = { ...connectedProfiles, [platform]: profile };
                    setConnectedProfiles(newConnected);
                    localStorage.setItem("connectedProfiles", JSON.stringify(newConnected));
                    setAuthHandle("");
                  }
                } catch (err: any) {
                  setAuthError(err.message || "Failed to connect to platform");
                } finally {
                  setAuthLoading(false);
                }
              }} className="flex flex-col gap-4">
                
                <div className="space-y-1">
                  <input
                    type="text"
                    required
                    value={authHandle}
                    onChange={(e) => setAuthHandle(e.target.value)}
                    placeholder="Phone number, username, or email"
                    className="w-full bg-gray-900/50 backdrop-blur-md border border-gray-700/50 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder:text-gray-500 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    className="w-full bg-gray-900/50 backdrop-blur-md border border-gray-700/50 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder:text-gray-500 transition-all"
                  />
                </div>
                
                {authError && (
                  <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-3 rounded-xl text-sm font-medium justify-center">
                    <AlertCircle size={16} /> {authError}
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={!authHandle || authLoading}
                  className={`${platform === 'Twitter' ? 'bg-white text-black' : 'bg-primary text-white'} px-8 py-3.5 mt-2 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed w-full shadow-lg transition-all`}
                >
                  {authLoading ? <Loader2 className="animate-spin" size={18} /> : null}
                  {authLoading ? "Authenticating..." : "Log in"}
                </button>

                <div className="flex items-center my-4">
                  <div className="flex-grow border-t border-gray-800"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-500 text-sm font-semibold">OR</span>
                  <div className="flex-grow border-t border-gray-800"></div>
                </div>

                <button type="button" className={`text-sm ${platform === 'Twitter' ? 'text-white' : 'text-primary'} hover:brightness-110 font-semibold mb-2 flex items-center gap-2 justify-center transition-all`}>
                  Log in with {platform}
                </button>
                
                <button type="button" className="text-xs text-gray-400 hover:text-white transition-colors">
                  Forgot password?
                </button>
              </form>
            </div>
            
            <div className="glass-card px-10 py-5 rounded-2xl max-w-md w-full text-center backdrop-blur-2xl">
              <p className="text-sm text-gray-400">
                Don't have an account? <span className={`${platform === 'Twitter' ? 'text-white' : 'text-primary'} font-semibold cursor-pointer hover:brightness-110 transition-all`}>Sign up</span>
              </p>
            </div>
          </div>
        </>
      );
    }

    const profile = connectedProfiles[platform];
    const tools = getPlatformTools(platform, profile);

    return (
      <>
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <BackButton />
          <div className="flex justify-between items-center sm:items-end flex-col sm:flex-row gap-6 mb-4 glass-card p-5 sm:p-0 sm:bg-transparent sm:border-0 backdrop-blur-2xl">
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 text-center sm:text-left w-full">
              {profile.profilePic ? (
                <img src={profile.profilePic} alt={profile.fullName} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-primary object-cover shadow-lg" />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-primary bg-gray-800 flex items-center justify-center shadow-lg">
                  <UserCircle size={32} className="text-gray-400" />
                </div>
              )}
              <div className="flex-1 min-w-0 w-full">
                <h1 className="text-xl sm:text-3xl font-black mb-1 flex items-center justify-center sm:justify-start gap-2 break-words text-white drop-shadow-md">
                  <span className="truncate max-w-[250px] sm:max-w-none">{profile.fullName || profile.username}</span>
                  {profile.verified && <CheckCircle2 size={18} className="text-blue-400 flex-shrink-0" />}
                </h1>
                <p className="text-gray-300 text-xs sm:text-sm font-medium drop-shadow-sm">
                  Connected to <span className="text-white font-bold">@{profile.username}</span> <span className="hidden sm:inline">•</span> <br className="sm:hidden" /> {profile.followers.toLocaleString()} Followers
                </p>
              </div>
            </div>
            
            <button 
              onClick={handleDisconnect}
              className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all border border-red-500/20 whitespace-nowrap uppercase tracking-widest shadow-lg shadow-red-500/5 bg-gray-900/50 backdrop-blur-md"
            >
              Disconnect
            </button>
          </div>
          
          {profile.bio && (
            <div className="glass-card p-4 rounded-xl text-sm text-gray-200 italic border-l-4 border-l-primary/50 backdrop-blur-2xl">
               "{profile.bio}"
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 relative z-10">
            {tools.map((tool: any) => (
              <ToolCard 
                key={tool.title}
                title={tool.title} 
                description={tool.description}
                href={tool.href}
                icon={tool.icon}
                color={tool.color}
                large={tool.large}
              />
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back! 👋</h1>
        <p className="text-gray-400">Here's an overview of your content generation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Generated Content" value="1,248" icon={<FileText className="text-primary" />} />
        <StatCard title="Total Generated Images" value="342" icon={<ImageIcon className="text-secondary" />} />
        <StatCard title="Saved Content" value="89" icon={<Copy className="text-accent" />} />
        <StatCard title="Usage Credits" value="3,500" icon={<Zap className="text-yellow-400" />} subtitle="Resets in 12 days" />
      </div>

      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Popular Tools</h2>
          <Link href="/dashboard/tools" className="text-primary hover:text-secondary transition-colors text-sm font-medium">View All Tools</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ToolCard 
            title="AI Content Generator" 
            description="Generate all-in-one content: captions, hashtags, bio and more."
            href="/dashboard/content"
            icon={<Type className="text-white" size={20} />}
            color="bg-primary"
          />
          <ToolCard 
            title="Image Generator" 
            description="Create stunning visuals with Stability AI."
            href="/dashboard/image"
            icon={<ImageIcon className="text-white" size={20} />}
            color="bg-secondary"
          />
          <ToolCard 
            title="Blog Generator" 
            description="Write full SEO-optimized blog posts in seconds."
            href="/dashboard/blog"
            icon={<FileText className="text-white" size={20} />}
            color="bg-accent"
          />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}

function StatCard({ title, value, icon, subtitle }: { title: string, value: string, icon: React.ReactNode, subtitle?: string }) {
  return (
    <div className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-gray-800 rounded-xl">
          {icon}
        </div>
      </div>
      <h3 className="text-3xl font-bold mb-1">{value}</h3>
      <p className="text-gray-400 text-sm font-medium">{title}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-2">{subtitle}</p>}
    </div>
  );
}

function ToolCard({ title, description, href, icon, color, large }: { title: string, description: string, href: string, icon: React.ReactNode, color: string, large?: boolean }) {
  return (
    <Link href={href} className={`group glass-card p-6 rounded-2xl border border-gray-800 hover:border-gray-600 transition-all flex flex-col h-full ${large ? 'md:col-span-2 lg:col-span-3' : ''}`}>
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </Link>
  );
}
