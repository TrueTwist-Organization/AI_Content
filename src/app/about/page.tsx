import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Zap, Shield, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="pt-32 px-6 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20 px-2">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 gradient-text break-words">About ContentForge AI</h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We are building the smartest, fastest, and most creative AI assistant tailored specifically for modern creators, marketers, and businesses.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              At ContentForge, we believe that creating high-quality content shouldn't be a bottleneck for your ideas. Our mission is to democratize professional content creation by placing state-of-the-art AI generation tools right at your fingertips.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Whether you are an aspiring influencer struggling with captions, a blogger needing SEO-optimized articles, or a marketer formulating campaigns, our platform acts as your personal AI creative team—available 24/7.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
            <div className="glass-card p-2 rounded-2xl relative z-10 border border-gray-800">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                alt="Team working" 
                className="rounded-xl w-full h-[300px] object-cover opacity-80"
              />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ValueCard 
              icon={<Zap className="text-secondary" size={28} />}
              title="Speed"
              description="Deploy creative campaigns and content in seconds, not weeks."
            />
            <ValueCard 
              icon={<Shield className="text-accent" size={28} />}
              title="Quality First"
              description="We refine our AI models to consistently produce human-like, engaging output."
            />
            <ValueCard 
              icon={<Users className="text-primary" size={28} />}
              title="Creator Centric"
              description="Every feature we build starts with the creator's needs in mind."
            />
            <ValueCard 
              icon={<Globe className="text-blue-400" size={28} />}
              title="Accessibility"
              description="Premium features shouldn't mean prohibitive pricing. AI is for everyone."
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass-card p-8 rounded-2xl border border-gray-800/80 hover:border-gray-600 transition-colors">
      <div className="mb-6 w-14 h-14 bg-gray-900/80 rounded-xl flex items-center justify-center border border-gray-800">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
