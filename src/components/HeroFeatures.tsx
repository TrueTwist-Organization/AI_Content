"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const words = ["Blogs", "Images", "Scheduling", "Hashtags", "Ad Copy", "Strategy"];

const badges = [
  { text: "AI Blogs", icon: "✍️" },
  { text: "Image Gen", icon: "🎨" },
  { text: "Scheduling", icon: "📅" },
  { text: "Hashtags", icon: "#️⃣" },
  { text: "Strategy", icon: "📈" },
];

export function HeroTextRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex relative w-[180px] md:w-[260px] justify-start items-center h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={index}
          initial={{ y: 50, opacity: 0, rotateX: -90 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: -50, opacity: 0, rotateX: 90 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="absolute left-0 text-[#38BDF8] drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HeroBadges() {
  return (
    <div className="flex flex-wrap gap-3 mt-8 mb-10 justify-center lg:justify-start">
      {badges.map((badge, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15, delay: i * 0.1 }}
          whileHover={{ scale: 1.1, y: -5 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-gray-700/50 hover:border-[#38BDF8]/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.2)] shadow-lg cursor-pointer transition-colors"
        >
          <span className="text-lg drop-shadow-md">{badge.icon}</span>
          <span className="text-sm font-semibold text-gray-200">{badge.text}</span>
        </motion.div>
      ))}
    </div>
  );
}
