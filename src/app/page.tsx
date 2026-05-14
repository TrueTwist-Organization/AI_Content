import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import ClientHero3D from "@/components/ClientHero3D";
import FeatureCardMini3D from "@/components/FeatureCardMini3D";
import { CheckCircle, Zap, Image as ImageIcon, FileText, BarChart, Globe, Mail, MessageSquare, Heart } from "lucide-react";
import * as motion from "framer-motion/client";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-8 md:pt-28 md:pb-12 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 items-center">
          {/* Left Text */}
          <div className="text-left text-center lg:text-left">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-black text-primary uppercase tracking-widest transition-colors duration-500">
              <span className="text-primary mr-2">✦</span> AI Powered Content Creation
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight text-white">
              All-in-One <br />
              <span className="gradient-text">AI Content</span><br />
              Creation Platform
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Generate blogs, hashtags, viral hooks, images, strategies and schedule posts across all major platforms – in seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <Link href="/signup" className="gradient-button px-10 py-5 rounded-2xl font-black text-lg w-full sm:w-auto shadow-[0_20px_40px_-10px_rgba(99,102,241,0.5)]">
                Start Creating for Free →
              </Link>
            </div>
          </div>

          {/* Right 3D Animation */}
          <div className="relative flex justify-center lg:justify-end w-full -mt-12 sm:-mt-16 md:mt-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative z-10 w-full max-w-[600px]">
              <ClientHero3D />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6 gradient-text">Powerful Features for Creators</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">Everything you need to dominate social media, powered by the most advanced AI models on the planet.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCardMini3D 
              title="AI Blog Writer" 
              description="Create SEO-friendly blog posts in seconds." 
              imagePath="/icons/blog.png" 
              color="#A855F7" 
            />
            <FeatureCardMini3D 
              title="Hashtag Generator" 
              description="Find trending & relevant hashtags instantly." 
              imagePath="/icons/hashtag.png" 
              color="#EC4899" 
            />
            <FeatureCardMini3D 
              title="Viral Hooks" 
              description="Create attention-grabbing hooks that go viral." 
              imagePath="/icons/viral.png" 
              color="#F97316" 
            />
            <FeatureCardMini3D 
              title="Content Strategy" 
              description="Plan, analyze & grow with smart strategies." 
              imagePath="/icons/strategy.png" 
              color="#3B82F6" 
            />
            <FeatureCardMini3D 
              title="Smart Scheduling" 
              description="Schedule & publish posts at the perfect time." 
              imagePath="/icons/scheduling.png" 
              color="#14B8A6" 
            />
            <FeatureCardMini3D 
              title="AI Image Generator" 
              description="Generate stunning images with AI magic." 
              imagePath="/icons/image.png" 
              color="#8B5CF6" 
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 relative z-10">
        <div className="absolute inset-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">Simple, transparent pricing</h2>
            <p className="text-secondary-foreground">Start for free, upgrade when you need more power.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            <PricingCard3D title="Free" price="$0" features={["10 AI Generations/mo", "Basic Text Tools", "Standard Support"]} />
            <PricingCard3D title="Pro" price="$29" features={["100 AI Generations/mo", "Image Generation", "Content Strategy Tool", "Priority Support"]} highlighted />
            <PricingCard3D title="Business" price="$99" features={["Unlimited Generations", "Custom Templates", "Team Collaboration", "24/7 Phone Support"]} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import FeatureCard3D from "@/components/FeatureCard3D";
import PricingCard3D from "@/components/PricingCard3D";
import { HeroTextRotator, HeroBadges } from "@/components/HeroFeatures";

function SocialLink({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <Link href={href} className="w-10 h-10 rounded-full bg-gray-900/80 border border-gray-800/80 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/50 transition-all hover:-translate-y-1">
      {icon}
    </Link>
  );
}

function FooterLink({ text, href }: { text: string, href: string }) {
  return (
    <li>
      <Link href={href} className="text-gray-400 hover:text-primary transition-colors text-sm">
        {text}
      </Link>
    </li>
  );
}
