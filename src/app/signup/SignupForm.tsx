"use client";
import Link from "next/link";
import { useState } from "react";
import { Mail, Lock, Loader2, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import TransparentImage from "@/components/TransparentImage";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulating signup
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("cf_user", email);
      
      // Admin Detection Logic
      if (email.toLowerCase().includes("admin") || email === "admin@contentforge.ai") {
        router.push("/admin/dashboard");
      } else {
        router.push("/dashboard");
      }
    }, 1500);
  };

  const handleGoogleSignup = () => {
    setLoading(true);
    // Simulating Google signup
    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-3 sm:px-6 relative overflow-hidden">
      {/* Background decorations - subtle glows that sit on top of the global Background3D */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary/8 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-secondary/8 blur-[150px] rounded-full" />
      </div>

      <Link href="/" className="absolute top-4 left-4 sm:top-8 sm:left-8 text-lg sm:text-2xl font-bold flex items-center gap-2 z-50">
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_20px_var(--glow)]">
          <span className="text-white font-bold text-base sm:text-lg">C</span>
        </div>
        <span className="gradient-text font-black tracking-tight">ContentForge AI</span>
      </Link>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center relative z-10 py-16 sm:py-12">
        {/* Left Column: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-card w-full max-w-sm mx-auto p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-[2rem] relative backdrop-blur-xl order-2 lg:order-1"
        >
          <div className="text-center mb-5">
            <h2 className="text-2xl font-black mb-2 text-white tracking-tight">Create Account</h2>
            <p className="text-gray-400 text-sm font-medium">Join our community of AI creators</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-3">
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-300 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-600"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2 text-gray-300 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-600"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2 text-gray-300 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full gradient-button py-2.5 rounded-xl font-black text-sm flex justify-center items-center gap-2 mt-3"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : "Get Started Now →"}
            </button>
          </form>

          <div className="my-5 flex items-center before:flex-1 before:border-t before:border-white/10 after:flex-1 after:border-t after:border-white/10">
            <span className="px-4 text-xs font-bold text-gray-600 uppercase tracking-widest">OR</span>
          </div>

          <button 
            onClick={handleGoogleSignup}
            type="button"
            disabled={loading}
            className="w-full bg-white hover:bg-gray-100 text-gray-900 py-2.5 rounded-xl font-bold text-sm flex justify-center items-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <p className="mt-5 text-center text-gray-400 text-sm font-medium">
            Already a member?{" "}
            <Link href="/login" className="text-primary hover:text-secondary transition-colors font-bold border-b-2 border-primary/20 hover:border-primary">
              Log in
            </Link>
          </p>
        </motion.div>

        {/* Right Column: 3D Robot Image */}
        <motion.div 
          initial={{ opacity: 0, x: 50, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center justify-center relative order-1 lg:order-2 mb-8 lg:mb-0"
        >
          {/* Main Aura - matches the cosmic background */}
          <div className="absolute inset-0 blur-[150px] rounded-full scale-150 animate-pulse" 
               style={{ background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', opacity: 0.15 }} />
          
          {/* Animated Robot - black bg removed via canvas pixel processing */}
          <motion.div
            animate={{
              y: [0, -30, 0],
              rotate: [0, 2, 0, -2, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10 flex items-center justify-center"
          >
            <TransparentImage 
              src="/auth-robot.png" 
              alt="AI Assistant" 
              className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[500px] lg:h-[500px] object-contain"
              threshold={40}
            />
          </motion.div>

          {/* Holographic Base */}
          <div className="w-40 sm:w-48 lg:w-64 h-10 sm:h-12 lg:h-16 rounded-[100%] border-[2px] lg:border-[3px] opacity-50 blur-[2px] mt-[-30px] sm:mt-[-40px] lg:mt-[-60px] relative z-0"
               style={{ borderColor: 'var(--primary)', boxShadow: "0 0 50px var(--glow), inset 0 0 30px var(--glow)" }} />
          
          <div className="mt-6 lg:mt-12 text-center relative z-10">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white mb-2 tracking-tight">Meet your AI Assistant</h3>
            <p className="text-gray-400 text-sm lg:text-base font-medium max-w-sm px-4">Our advanced neural network is ready to help you create viral content in seconds.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
