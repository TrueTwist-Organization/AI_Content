"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";

function TypewriterTerminal({ texts }: { texts: string[] }) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (!texts || texts.length === 0) return;
    const currentFullText = texts[textIndex];
    let speed = 50;
    
    if (isDeleting) {
      speed = 25; // delete faster
    } else if (charIndex === currentFullText.length) {
      speed = 1500; // wait before delete
    }

    const timer = setTimeout(() => {
      if (isDeleting) {
        if (charIndex > 0) {
          setCharIndex(charIndex - 1);
          setText(currentFullText.substring(0, charIndex - 1));
        } else {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        }
      } else {
        if (charIndex < currentFullText.length) {
          setCharIndex(charIndex + 1);
          setText(currentFullText.substring(0, charIndex + 1));
        } else {
          setIsDeleting(true);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex, texts]);

  return (
    <div className="p-4 md:p-5 font-mono text-sm h-full w-full bg-[#020617] text-gray-300 flex flex-col justify-start text-left">
      <div className="text-gray-500 mb-3 text-xs md:text-sm">$ contentforge generate --type text</div>
      <div className="flex items-start">
        <span className="mr-2 font-bold" style={{ color: 'var(--primary)' }}>{'>'}</span>
        <span className="leading-relaxed">
          {text}
          <span className="animate-pulse w-2 h-4 inline-block ml-1 align-middle" style={{ backgroundColor: 'var(--primary)' }}></span>
        </span>
      </div>
    </div>
  );
}

function AnimatedAnalytics() {
  return (
    <div className="p-5 h-full w-full bg-[#020617] flex flex-col justify-between">
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm font-bold text-white">Engagement Prediction</div>
        <div className="text-xs px-2 py-1 rounded-full" style={{ color: 'var(--primary)', backgroundColor: 'var(--glow)' }}>+42.8%</div>
      </div>
      
      <div className="flex-1 flex items-end justify-between gap-2 md:gap-3 px-2">
        {[40, 70, 45, 90, 65, 100, 80].map((height, i) => (
          <motion.div 
            key={i}
            initial={{ height: "10%" }}
            whileInView={{ height: `${height}%` }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 10, 
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 1.5
            }}
            className="w-full rounded-t-sm relative group/bar"
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), var(--primary))', boxShadow: '0 0 10px var(--glow)' }}
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 text-[10px] bg-white text-black px-1.5 rounded font-bold transition-opacity">
              {height}k
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="flex justify-between mt-4 pt-4 border-t border-gray-800/50">
        <div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Reach</div>
          <div className="text-sm font-bold text-white">124,592</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Avg Clicks</div>
          <div className="text-sm font-bold text-white">8,291</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">New Leads</div>
          <div className="text-sm font-bold" style={{ color: 'var(--primary)' }}>342</div>
        </div>
      </div>
    </div>
  );
}

export default function FeatureCard3D({ icon, title, description, videoSrc, typingTexts, showAnalytics }: { icon: React.ReactNode, title: string, description: string, videoSrc?: string, typingTexts?: string[], showAnalytics?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "0%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "0%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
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
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ once: true }}
      variants={{
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
        hover: { scale: 1.01, transition: { duration: 0.3 } }
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative w-full perspective-[1200px]"
    >
      <div 
        className="relative w-full glass-card p-8 md:p-12 rounded-3xl overflow-hidden border border-gray-800 transition-all duration-500 shadow-xl"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div 
          className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.06) 0%, transparent 60%)`,
          }}
        />

        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl transition-colors duration-500 opacity-20" style={{ backgroundColor: 'var(--primary)' }} />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12" style={{ transformStyle: "preserve-3d" }}>
          <div className="flex-1 w-full text-left" style={{ transform: "translateZ(30px)" }}>
            <motion.div 
              variants={{
                initial: { rotateZ: 0 },
                hover: { rotateZ: 5, scale: 1.1, transform: "translateZ(50px)" }
              }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              className="mb-6 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 transition-colors shadow-lg"
              style={{ backgroundColor: 'var(--card-bg-color)' }}
            >
              <div className="text-white group-hover:scale-110 transition-transform" style={{ color: 'var(--primary)' }}>
                {icon}
              </div>
            </motion.div>
            
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white flex flex-wrap gap-[0.25em]" style={{ transformStyle: "preserve-3d" }}>
              {title.split(" ").map((word, wordIndex) => (
                <span key={wordIndex} className="flex" style={{ transformStyle: "preserve-3d" }}>
                  {word.split("").map((letter, letterIndex) => (
                    <motion.span
                      key={letterIndex}
                      variants={{
                        initial: { z: 0, color: "#ffffff" },
                        hover: { z: 50, color: "var(--primary)", textShadow: "0px 10px 20px var(--glow)" }
                      }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 400, 
                        damping: 10, 
                        delay: (wordIndex * 5 + letterIndex) * 0.02 
                      }}
                      className="inline-block origin-bottom"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h3>
            
            <motion.p className="text-secondary-foreground text-xl max-w-xl leading-relaxed">
              {description}
            </motion.p>
          </div>

          {(videoSrc || typingTexts || showAnalytics) && (
            <motion.div 
              variants={{
                initial: { z: 0, rotateY: 0 },
                hover: { z: 80, rotateY: -15, scale: 1.05 }
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-full sm:w-[280px] md:w-[340px] shrink-0 rounded-2xl overflow-hidden border-2 border-gray-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:shadow-[0_20px_50px_var(--glow)] relative bg-[#020617] flex flex-col transition-all duration-500" 
              style={{ minHeight: "220px", borderColor: 'rgba(255,255,255,0.05)' }}
            >
              <div className="w-full h-8 bg-gray-900/80 backdrop-blur-md z-10 flex items-center px-4 gap-2 border-b border-gray-800 shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-500/90 shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/90 shadow-[0_0_5px_rgba(234,179,8,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/90 shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
              </div>
              
              <div className="relative flex-1 w-full flex overflow-hidden">
                {typingTexts ? (
                  <TypewriterTerminal texts={typingTexts} />
                ) : showAnalytics ? (
                  <AnimatedAnalytics />
                ) : (
                  <div className="w-full h-full flex flex-col group/video cursor-pointer relative">
                    <div className="relative w-full flex-1 min-h-[220px]">
                      <video src={videoSrc} autoPlay loop muted={true} playsInline className="w-full h-full object-cover absolute inset-0" />
                      <motion.div initial={{ opacity: 0, scale: 0.5 }} whileHover={{ opacity: 1, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-opacity duration-300 z-20">
                        <Heart className="text-white fill-white w-24 h-24 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]" />
                      </motion.div>
                    </div>
                    <div className="w-full bg-[#020617] p-3 border-t border-gray-800 z-10 shrink-0">
                      <div className="flex justify-between items-center w-full">
                        <div className="flex gap-4">
                          <Heart className="w-6 h-6 text-white hover:text-red-500 hover:fill-red-500 transition-colors drop-shadow-md" />
                          <MessageCircle className="w-6 h-6 text-white hover:text-gray-300 transition-colors" />
                          <Send className="w-6 h-6 text-white hover:text-gray-300 transition-colors" />
                        </div>
                        <Bookmark className="w-6 h-6 text-white hover:text-gray-300 transition-colors" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
