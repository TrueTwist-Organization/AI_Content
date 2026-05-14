"use client";
import { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });
  const { theme } = useTheme();

  useEffect(() => {
    const updatePosition = (e: PointerEvent) => {
      // Use clientX and clientY for position relative to the viewport
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // pointermove works for both mouse on desktop and touch/finger on mobile and tablet
    window.addEventListener("pointermove", updatePosition);
    return () => window.removeEventListener("pointermove", updatePosition);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] transition-colors duration-500"
      style={{
        background: `radial-gradient(500px circle at ${position.x}px ${position.y}px, ${theme.primary}20, transparent 40%)`,
      }}
    />
  );
}
