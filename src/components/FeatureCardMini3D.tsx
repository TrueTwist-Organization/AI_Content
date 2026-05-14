"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FeatureCardMini3D({ title, description, imagePath, color }: { title: string, description: string, imagePath: string, color: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative glass-card p-8 rounded-[2.5rem] flex flex-col items-center text-center transition-all duration-700 hover:-translate-y-4 h-[480px]"
    >
      {/* Visual Area */}
      <div className="w-full h-64 relative mb-8 flex items-center justify-center overflow-hidden">
        {/* Glow Aura behind the icon */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 blur-[50px] rounded-full" 
             style={{ background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)` }} />
        
        {/* Holographic Base Ring */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-40 h-10 rounded-[100%] border-[2px] border-white/5 opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
             style={{ borderColor: color, boxShadow: `0 0 40px ${color}` }} />
        
        {/* 3D Icon Image with Floating & Tilt Animation */}
        <motion.div 
          className="relative z-10 w-56 h-56 flex items-center justify-center"
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          whileHover={{ 
            scale: 1.15,
            rotateY: 15,
            rotateX: -10,
            z: 50
          }}
          style={{ transformStyle: "preserve-3d", mixBlendMode: "screen" }}
        >
          <Image 
            src={imagePath} 
            alt={title} 
            fill 
            className="object-contain contrast-[1.3] brightness-90"
            priority
          />
        </motion.div>
      </div>

      {/* Content Area */}
      <h3 className="text-2xl font-black mb-4 text-white tracking-tight">{title}</h3>
      <p className="text-base text-gray-400 leading-relaxed max-w-[220px] font-medium">{description}</p>
      
      {/* Dynamic Glow Background Overlay */}
      <div className="absolute inset-0 z-[-1] opacity-0 group-hover:opacity-10 transition-opacity duration-700 rounded-[2.5rem]"
           style={{ background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)` }} />
    </motion.div>
  );
}
