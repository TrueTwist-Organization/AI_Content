"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PricingCard3D({ title, price, features, highlighted = false }: { title: string, price: string, features: string[], highlighted?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  // 3D rotation based on mouse
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  // Dynamic glare based on mouse position
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "0%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "0%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative w-full perspective-[1200px] ${highlighted ? "z-10" : "z-0 mt-0 md:mt-4"}`}
    >
      <motion.div 
        whileHover={{ scale: highlighted ? 1.05 : 1.02 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`relative w-full h-full p-8 rounded-3xl overflow-hidden glass-card transition-all duration-300 ${
          highlighted 
            ? "border border-[#38BDF8]/60 shadow-[0_0_40px_rgba(56,189,248,0.2)] bg-gradient-to-b from-[#020617] to-[#0B1120]" 
            : "border border-gray-800 hover:border-gray-700 bg-[#020617]/80"
        }`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Dynamic Glare Effect */}
        <motion.div 
          className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.08) 0%, transparent 60%)`,
          }}
        />

        {highlighted && (
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 text-xs font-black px-6 py-1.5 rounded-b-xl shadow-lg"
            style={{ 
              transform: "translateZ(30px)", 
              backgroundColor: "var(--primary)",
              color: "var(--background)", // Contrast with primary
              boxShadow: "0 0 15px var(--glow)"
            }}
          >
            MOST POPULAR
          </div>
        )}

        <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
          {/* Header pushed forward */}
          <div style={{ transform: "translateZ(40px)" }}>
            <h3 className="text-2xl font-bold mb-2 text-white transition-colors" style={{ color: highlighted ? 'var(--primary)' : 'white' }}>{title}</h3>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">{price}</span>
              <span className="text-gray-400 font-medium">/mo</span>
            </div>
          </div>

          {/* Features pushed slightly forward */}
          <ul className="space-y-4 mb-8" style={{ transform: "translateZ(20px)" }}>
            {features.map((feature, i) => (
              <motion.li 
                key={i} 
                className="flex items-center gap-3 text-sm text-gray-300"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div 
                  className={`p-1 rounded-full ${highlighted ? '' : 'bg-gray-800 text-gray-400 group-hover:text-white'}`}
                  style={highlighted ? { backgroundColor: 'var(--glow)', color: 'var(--primary)' } : {}}
                >
                  <CheckCircle size={14} className="stroke-[3]" />
                </div>
                {feature}
              </motion.li>
            ))}
          </ul>

          {/* Button pushed forward a lot */}
          <div style={{ transform: "translateZ(50px)" }}>
            <Link 
              href="/signup" 
              className={`block text-center py-3.5 rounded-xl font-black transition-all shadow-lg ${
                highlighted 
                  ? "gradient-button" 
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
              style={highlighted ? { color: "var(--background)" } : {}}
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
