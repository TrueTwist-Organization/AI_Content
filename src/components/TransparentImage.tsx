"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Component that removes black background from an image using canvas pixel manipulation.
 * Iterates through every pixel and sets dark pixels to transparent.
 */
export default function TransparentImage({ 
  src, 
  alt, 
  className = "",
  threshold = 45 // pixels darker than this (per channel) become transparent
}: { 
  src: string; 
  alt: string; 
  className?: string;
  threshold?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      canvas.width = img.width;
      canvas.height = img.height;
      
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      
      ctx.drawImage(img, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // If pixel is dark (near black), make it transparent
        if (r < threshold && g < threshold && b < threshold) {
          data[i + 3] = 0; // Set alpha to 0
        } else if (r < threshold * 2 && g < threshold * 2 && b < threshold * 2) {
          // Semi-dark pixels get partial transparency for smooth edges
          const brightness = (r + g + b) / 3;
          const alpha = Math.min(255, (brightness / (threshold * 2)) * 255);
          data[i + 3] = Math.round(alpha);
        }
      }
      
      ctx.putImageData(imageData, 0, 0);
      setLoaded(true);
    };
    img.src = src;
  }, [src, threshold]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
    />
  );
}
